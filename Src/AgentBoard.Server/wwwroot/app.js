"use strict";(()=>{var sr={sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>',moon:'<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',monitor:'<rect width="20" height="14" x="2" y="3" rx="2"/><line x1="8" x2="16" y1="21" y2="21"/><line x1="12" x2="12" y1="17" y2="21"/>',"chevron-down":'<path d="m6 9 6 6 6-6"/>',"chevron-right":'<path d="m9 18 6-6-6-6"/>',"chevron-up":'<path d="m18 15-6-6-6 6"/>',folder:'<path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/>',"folder-plus":'<path d="M12 10v6M9 13h6"/><path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/>',"git-branch":'<line x1="6" x2="6" y1="3" y2="15"/><circle cx="18" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M18 9a9 9 0 0 1-9 9"/>',"file-text":'<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8M16 13H8M16 17H8"/>',file:'<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/>',image:'<rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/>',play:'<polygon points="6 3 20 12 6 21 6 3"/>',pause:'<rect x="14" y="4" width="4" height="16" rx="1"/><rect x="6" y="4" width="4" height="16" rx="1"/>',refresh:'<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',"rotate-ccw":'<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',check:'<path d="M20 6 9 17l-5-5"/>',x:'<path d="M18 6 6 18M6 6l12 12"/>',plus:'<path d="M5 12h14M12 5v14"/>',search:'<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',filter:'<polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/>',alert:'<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4M12 17h.01"/>',mail:'<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',lock:'<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',unlock:'<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 9.9-1"/>',archive:'<rect width="20" height="5" x="2" y="3" rx="1"/><path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8"/><path d="M10 12h4"/>',"archive-restore":'<rect width="20" height="5" x="2" y="3" rx="1"/><path d="M4 8v11a2 2 0 0 0 2 2h2M20 8v11a2 2 0 0 1-2 2h-2M9 15l3-3 3 3M12 12v9"/>',tag:'<path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z"/><circle cx="7.5" cy="7.5" r=".5" fill="currentColor"/>',clock:'<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',sliders:'<line x1="4" x2="4" y1="21" y2="14"/><line x1="4" x2="4" y1="10" y2="3"/><line x1="12" x2="12" y1="21" y2="12"/><line x1="12" x2="12" y1="8" y2="3"/><line x1="20" x2="20" y1="21" y2="16"/><line x1="20" x2="20" y1="12" y2="3"/><line x1="2" x2="6" y1="14" y2="14"/><line x1="10" x2="14" y1="8" y2="8"/><line x1="18" x2="22" y1="16" y2="16"/>',more:'<circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/>',copy:'<rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',download:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/>',edit:'<path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/>',trash:'<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>',terminal:'<polyline points="4 17 10 11 4 5"/><line x1="12" x2="20" y1="19" y2="19"/>',zap:'<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',link:'<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',eye:'<path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>',"arrow-up":'<path d="m5 12 7-7 7 7"/><path d="M12 19V5"/>',home:'<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>',"hard-drive":'<line x1="22" x2="2" y1="12" y2="12"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/><line x1="6" x2="6.01" y1="16" y2="16"/><line x1="10" x2="10.01" y1="16" y2="16"/>',palette:'<circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/>',bot:'<path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2M20 14h2M15 13v2M9 13v2"/>',"git-merge":'<circle cx="18" cy="18" r="3"/><circle cx="6" cy="6" r="3"/><path d="M6 21V9a9 9 0 0 0 9 9"/>',layers:'<polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/>',flask:'<path d="M10 2v7.527a2 2 0 0 1-.211.896L4.72 20.55a1 1 0 0 0 .9 1.45h12.76a1 1 0 0 0 .9-1.45l-5.069-10.127A2 2 0 0 1 14 9.527V2"/><path d="M8.5 2h7"/><path d="M7 16h10"/>',paperclip:'<path d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.57a2 2 0 0 1-2.83-2.83l8.49-8.48"/>',power:'<path d="M12 2v10"/><path d="M18.4 6.6a9 9 0 1 1-12.77.04"/>'};function ge(e,t=14,n=""){let s=sr[e]||"";return`<svg class="ab-icon${n?` ${n}`:""}" width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${s}</svg>`}var ar=1e3,or=10,Yn=new Map,lt=[],En=new Map,ha=!1;function Ts(e){let t=["a[href]","button:not([disabled])",'input:not([disabled]):not([type="hidden"])',"select:not([disabled])","textarea:not([disabled])",'[tabindex]:not([tabindex="-1"])'].join(",");return Array.from(e.querySelectorAll(t)).filter(n=>n.offsetParent!==null||n===document.activeElement)}function va(){lt.forEach((e,t)=>{let n=document.getElementById(e.id);n&&(n.style.zIndex=String(ar+t*or))})}function ir(e){let t=e.querySelector(".modal-card, .lightbox-card, .drawer-panel");t&&(t.classList.remove("modal-unsaved-shake"),t.offsetWidth,t.classList.add("modal-unsaved-shake"),window.setTimeout(()=>t.classList.remove("modal-unsaved-shake"),380))}function ya(){ha||(ha=!0,window.addEventListener("keydown",e=>{if(lt.length===0)return;let t=lt[lt.length-1],n=document.getElementById(t.id);if(!n||n.classList.contains("hidden")){lt.pop();return}if(e.key==="Escape"){if(Yn.get(t.id)?.closeOnEscape===!1)return;e.preventDefault(),e.stopPropagation(),Xn(t.id,"escape");return}if(e.key==="Tab"){let s=Ts(n);if(s.length===0)return;let r=s[0],i=s[s.length-1],o=document.activeElement;!o||!n.contains(o)?(e.preventDefault(),(e.shiftKey?i:r).focus()):e.shiftKey&&o===r?(e.preventDefault(),i.focus()):!e.shiftKey&&o===i&&(e.preventDefault(),r.focus())}},!0))}function We(e){ya(),Yn.set(e.id,e);let t=document.getElementById(e.id);!t||t.dataset.modalManaged==="1"||(t.dataset.modalManaged="1",t.setAttribute("role","dialog"),t.setAttribute("aria-modal","true"),t.addEventListener("pointerdown",n=>{let s=n.pointerType!=="mouse"||n.button===0;En.set(e.id,s&&n.target===t)}),t.addEventListener("pointercancel",()=>{En.set(e.id,!1)}),t.addEventListener("pointerup",n=>{let s=En.get(e.id)===!0;En.set(e.id,!1),s&&n.target===t&&Xn(e.id,"backdrop")}))}function Re(e,t){ya(),Yn.has(e)||We({id:e});let n=document.getElementById(e);if(!n)return;let s=lt.findIndex(o=>o.id===e),r=null;if(s>=0)r=lt[s].openerEl,lt.splice(s,1);else{let o=document.activeElement;o&&!n.contains(o)&&(r=o)}if(lt.push({id:e,openerEl:r}),va(),n.classList.remove("hidden"),t?.focusSelector){let o=n.querySelector(t.focusSelector);if(o){o.focus();return}}let i=document.activeElement;if(!i||!n.contains(i)){let o=n.querySelector("[autofocus]")||Ts(n)[0];o?o.focus():(n.setAttribute("tabindex","-1"),n.focus())}}function Te(e){let t=document.getElementById(e);t&&t.classList.add("hidden"),En.delete(e);let n=lt.findIndex(r=>r.id===e),s=null;if(n>=0&&(s=lt[n].openerEl,lt.splice(n,1)),va(),s&&s.isConnected&&lt.length===0)s.focus();else if(lt.length>0){let r=document.getElementById(lt[lt.length-1].id);r&&!r.contains(document.activeElement)&&Ts(r)[0]?.focus()}}function Xn(e,t="button"){let n=Yn.get(e),s=document.getElementById(e);return!s||s.classList.contains("hidden")?!0:t==="backdrop"&&n?.closeOnBackdrop===!1?!1:(t==="backdrop"||t==="escape")&&n?.hasUnsavedChanges?.()?(ir(s),A(n.unsavedMessage||"存在未保存的内容，已阻止关闭，请先保存或点击取消按钮。"),!1):(n?.onClose?(n.onClose(t),s.classList.contains("hidden")||Te(e)):Te(e),!0)}function It(e){let t=document.getElementById(e);return!!(t&&!t.classList.contains("hidden"))}function Pn(){for(let e=lt.length-1;e>=0;e--){let t=lt[e].id,n=document.getElementById(t);if(n&&!n.classList.contains("hidden"))return t}return null}var ka={Approved:"已批准",Pending:"待审批",Rejected:"已驳回",Superseded:"已失效/终态关闭"},Cn={None:"无",RebaseConflict:"变基冲突",VerifyFailed:"验证失败",PushRejected:"推送被拒",WorkspaceInvalid:"工作区无效",InternalError:"内部异常",DeliveryVerificationFailed:"交付校验失败",TransientNetworkFailed:"纯网络抖动故障"};function Zn(e,t){let n=(e||"").trim(),s=t?.slice().reverse().find(i=>i.kind==="MergeFailed"||i.kind==="DeliveryMismatch"),r=`${n}
${s?.message||""}`;return r.trim()?/TRANSIENT_NETWORK_FAILED|纯网络故障|瞬时网络故障|纯网络抖动|不计入代码修复失败次数|不会拉起\s*LLM\s*修复会话|svn commit 遇瞬时网络故障/i.test(r)?{kind:"TransientNetworkFailed",label:Cn.TransientNetworkFailed,isTransientNetwork:!0,hint:"远端网络瞬时抖动导致推送/提交失败（代码变更与本地验证均无异常，未计入修复失败次数），待网络恢复后直接重试合入即可。"}:/交付校验未通过|DeliveryVerificationFailed|DeliveryMismatch|READ_ONLY_REVIEW_MUTATED_WORKTREE/i.test(r)?{kind:"DeliveryVerificationFailed",label:Cn.DeliveryVerificationFailed,isTransientNetwork:!1,hint:"交付范围或字节校验未通过（区别于网络故障），请核查改动范围与审阅结论。"}:/推送被拒|PUSH_REJECTED/i.test(r)?{kind:"PushRejected",label:Cn.PushRejected,isTransientNetwork:!1,hint:"上游主干已推进导致推送被拒，需同步最新主干后重交卷。"}:/变基冲突|REBASE_CONFLICT/i.test(r)?{kind:"RebaseConflict",label:Cn.RebaseConflict,isTransientNetwork:!1,hint:"合入主干时发生代码变基冲突，需解决冲突后重新验证提交。"}:/验证失败|VerifyFailed|测试失败/i.test(r)?{kind:"VerifyFailed",label:Cn.VerifyFailed,isTransientNetwork:!1,hint:"合入前构建或测试验证未通过，需修复代码或测试后重新提交。"}:null:null}function nt(e){let t=e?.config?.defaultAdapter?.trim();if(t&&t!=="auto")return t;let n=e?.userConfig?.effectiveDefaultAdapter?.trim();if(n)return n;let s=e?.adapters?.find(i=>i.isAvailable)?.name?.trim();if(s)return s;let r=e?.adapters?.[0]?.name?.trim();return r||"paseo"}var st={Draft:"草稿",Blocked:"等待前置",Queued:"排队就绪",Planning:"规划中",PlanReady:"待审核",Running:"开发中",Waiting:"协作等待",MergeQueued:"等待合入",Done:"已完成",Failed:"需介入",Cancelled:"已撤销"},mn={Draft:"var(--text-faint)",Blocked:"var(--text-muted)",Queued:"var(--border-strong)",Planning:"var(--purple)",PlanReady:"var(--warn)",Running:"var(--info)",Waiting:"var(--orange)",MergeQueued:"var(--cyan)",Done:"var(--ok)",Failed:"var(--err)",Cancelled:"var(--text-faint)"},$a={Instruction:"紧急指令",Question:"提问确认",Reply:"回复",Notice:"提醒"};function es(e,t){return e==="Waiting"&&t==="WorkflowApproval"?"待审批":e==="Waiting"&&t==="HumanAction"?"待人工处理":e==="Waiting"&&t==="UserPaused"?"💤 已休眠":st[e]||e}function a(e){return String(e??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replace(/'/g,"&#39;")}function dt(e){return e?e.slice(0,10):""}function De(e){return e?new Date(e).toLocaleString("zh-CN",{hour12:!1}):"-"}function ts(e){let t=new Date(e),n=String(t.getMonth()+1).padStart(2,"0"),s=String(t.getDate()).padStart(2,"0"),r=String(t.getHours()).padStart(2,"0"),i=String(t.getMinutes()).padStart(2,"0");return`${n}-${s} ${r}:${i}`}function ns(e,t){let n=new Date(e),s=String(n.getHours()).padStart(2,"0"),r=String(n.getMinutes()).padStart(2,"0");if(!t)return`${s}:${r}`;let i=String(n.getMonth()+1).padStart(2,"0"),o=String(n.getDate()).padStart(2,"0");return`${i}-${o} ${s}:${r}`}function Is(e){let t=new Date(e),n=String(t.getMonth()+1).padStart(2,"0"),s=String(t.getDate()).padStart(2,"0"),r=String(t.getHours()).padStart(2,"0"),i=String(t.getMinutes()).padStart(2,"0"),o=String(t.getSeconds()).padStart(2,"0");return`${n}-${s} ${r}:${i}:${o}`}function Ke(e){let t=Math.max(0,Math.round(e));if(t<60)return`${t}s`;let n=Math.floor(t/60),s=t%60;if(n<60)return s>0?`${n}m ${s}s`:`${n}m`;let r=Math.floor(n/60),i=n%60;return i>0?`${r}h ${i}m`:`${r}h`}function Qe(e){return e==null||!Number.isFinite(e)?"":Ke(Math.max(0,e)/1e3)}function ss(e){if(!e)return"-";let t=Math.round((new Date(e).getTime()-Date.now())/1e3);return t<=0?"已超时待唤醒":`剩余 ${Ke(t)}`}var ba=4500,rr=1e4;function lr(e){return/(失败|错误|异常|无法|拒绝|denied|error|failed)/i.test(e)}function A(e,t){let n=document.getElementById("toast");if(!n)return;let s=t?.isError??lr(e),r=t?.durationMs??(s?rr:ba);n._duration=r;let i=()=>{window.clearTimeout(n._t),n._t=void 0},o=()=>{i(),n._t=window.setTimeout(()=>{n._hovered||n.classList.add("hidden")},n._duration??ba)};n._wired||(n._wired=!0,n.addEventListener("mouseenter",()=>{n._hovered=!0,i()}),n.addEventListener("mouseleave",()=>{n._hovered=!1,n.classList.contains("hidden")||o()})),n.classList.toggle("toast-error",s);let l=s?`<span class="toast-icon toast-icon-err">${ge("alert",15)}</span>`:`<span class="toast-icon toast-icon-info">${ge("check",15)}</span>`;n.innerHTML=`${l}<span class="toast-text">${a(e)}</span><button type="button" class="toast-close-btn" title="关闭提示" aria-label="关闭提示">${ge("x",13)}</button>`;let v=n.querySelector(".toast-close-btn");v&&(v.onclick=()=>{i(),n._hovered=!1,n.classList.add("hidden")}),n.classList.remove("hidden"),n._hovered||o()}function Oe(e,t="已复制"){if(!navigator.clipboard){A(e);return}navigator.clipboard.writeText(e).then(()=>A(`${t}：${e}`)).catch(()=>A(e))}function Mt(e){let t=new Map,n=new Set(e.map(o=>o.id));for(let o of e){let l=o.parentId&&n.has(o.parentId)?o.parentId:null,v=t.get(l)||[];v.push(o),t.set(l,v)}for(let o of t.values())o.sort((l,v)=>l.sortOrder-v.sortOrder||l.id-v.id);let s=[],r=new Set,i=(o,l,v)=>{let p=t.get(o)||[];for(let c of p){if(r.has(c.id))continue;r.add(c.id);let m=v?`${v} / ${c.name}`:c.name;s.push({tag:c,depth:l,fullPath:m}),i(c.id,l+1,m)}};return i(null,0,""),s}function Ms(e,t){let n={filterTerminalOnly:e.filterTerminalOnly,includeChildTags:e.includeChildTags,includeArchived:t??!1},s=new Date,r=new Date(Math.ceil(s.getTime()/6e4)*6e4).toISOString();if(e.timePreset==="24h"){let i=Math.ceil(s.getTime()/6e4)*6e4;n.fromUtc=new Date(i-24*36e5).toISOString(),n.toUtc=new Date(i).toISOString()}else if(e.timePreset==="today"){let i=new Date(s.getFullYear(),s.getMonth(),s.getDate());n.fromUtc=i.toISOString(),n.toUtc=r}else if(e.timePreset==="7d")n.fromUtc=new Date(Math.ceil(s.getTime()/6e4)*6e4-7*864e5).toISOString(),n.toUtc=r;else if(e.timePreset==="30d")n.fromUtc=new Date(Math.ceil(s.getTime()/6e4)*6e4-30*864e5).toISOString(),n.toUtc=r;else if(e.timePreset==="custom"&&(e.customFrom&&(n.fromUtc=new Date(e.customFrom).toISOString()),e.customTo)){let i=new Date(e.customTo);i.setHours(23,59,59,999),n.toUtc=i.toISOString()}return e.search.trim()&&(n.search=e.search.trim()),e.selectedTagId!==null&&(n.tagIds=[e.selectedTagId]),n}var Ln=null,wa=!1;function Fe(e,t="确认操作",n="确定",s=!1){let r=document.getElementById("confirmModal"),i=document.getElementById("confirmModalTitle"),o=document.getElementById("confirmModalMessage"),l=document.getElementById("confirmModalOkBtn"),v=document.getElementById("confirmModalCancelBtn"),p=document.getElementById("confirmModalCloseBtn");return!r||!i||!o||!l||!v||!p?Promise.resolve(!1):(Ln&&Ln(!1),wa||(wa=!0,We({id:"confirmModal",onClose:()=>{Ln?.(!1)}})),i.textContent=t,o.textContent=e,l.textContent=n,l.className=s?"btn btn-danger btn-sm":"btn btn-primary btn-sm",new Promise(c=>{let m=!1,g=f=>{m||(m=!0,Ln=null,l.onclick=null,v.onclick=null,p.onclick=null,Te("confirmModal"),c(f))};Ln=g,l.onclick=()=>g(!0),v.onclick=()=>g(!1),p.onclick=()=>g(!1),Re("confirmModal",{focusSelector:"#confirmModalOkBtn"})}))}function An(e){switch(e){case"Healthy":return{label:"✓ 健康跳过",tagClass:"tag-hash",boxClass:"is-healthy"};case"Triggered":return{label:"⚡ 已触发建单",tagClass:"tag-warn",boxClass:"is-triggered"};case"Failed":return{label:"✕ 检查失败",tagClass:"tag-err",boxClass:"is-failed"};default:return{label:"待首次检查",tagClass:"",boxClass:""}}}function Ze(e){return!!(e&&e.hasActiveRepository!==!1&&e.snapshot)}function Bs(){try{let e=(window.location.hash||"").replace(/^#/,"");if(!e)return{};let t=new URLSearchParams(e),n=t.get("view"),s=t.get("ref")||void 0;if(n==="board"||n==="timeline"||n==="workflows")return{view:n,ref:s}}catch{}return{}}function fn(e,t){try{if(e==="workflows"){let n=t?`#view=workflows&ref=${encodeURIComponent(t)}`:"#view=workflows";window.location.hash!==n&&window.history.replaceState(null,"",n)}else window.location.hash.startsWith("#view=")&&window.history.replaceState(null,"",`#view=${e}`)}catch{}}function Sa(e){let t=e.snapshot?(()=>{let{generatedAtUtc:n,...s}=e.snapshot;return s})():null;return JSON.stringify({hasActiveRepository:e.hasActiveRepository!==!1&&!!e.snapshot,activeRepositoryId:e.activeRepositoryId??null,repositories:e.repositories??[],userConfig:e.userConfig??null,snapshot:t,adapters:e.adapters,modelsByAdapter:e.modelsByAdapter,connectedWaiterTaskIds:e.connectedWaiterTaskIds,connectedCollabWaiterTaskIds:e.connectedCollabWaiterTaskIds,connectedMergeWaiterTaskIds:e.connectedMergeWaiterTaskIds,pendingMergeRetryTaskIds:e.pendingMergeRetryTaskIds,testQueue:e.testQueue,mergeQueue:e.mergeQueue,performancePlan:e.performancePlan})}function xa(e,t){let n=!1,s=!1,r=!0,i=!1,o="",l="",v="",p=m=>{t.onFollowAgentRepoMeta({repoName:m.snapshot?.repositoryName||"",boardRevision:typeof m.boardRevision=="number"?m.boardRevision:(m.snapshot?.tasks||[]).reduce((g,f)=>g+(f.revision??1),0),latestSeq:m.latestActivitySeq})};async function c(m=!1,g=!1){if(!(m&&t.getSystemLifecycleMode()==="stopped")){if(n){s=!0,i=i||g,r=r&&m;return}n=!0;try{let f=t.getFilterState(),R=Ms(f,t.getArchivedSectionExpanded()),W=await e.getSnapshot(R),T=Sa(W),M=t.getBoardState(),C=g||!M||T!==o;t.setBoardState(W),o=T,p(W);let x=!1;if(t.getActiveView()==="timeline"&&Ze(W)){let B=f.timePreset==="all"?{...f,timePreset:t.getTimelineRangePreset()}:f,L=Ms(B,t.getTimelineIncludeArchived()),[h,H]=await Promise.all([e.getTimeline(L),e.getLedgerAnalytics({fromUtc:L.fromUtc,toUtc:L.toUtc}).catch(()=>null)]),F=JSON.stringify(h),z=JSON.stringify(H);x=g||!t.getTimelineReport()||F!==l||z!==v,t.setTimelineReport(h),t.setLedgerReport(H),l=F,v=z}C||x?t.onRenderMainView():t.onRenderHeaderAndPopovers(),(Ze(W)&&(!!W.snapshot.hibernateActive||(W.snapshot.userPausedTaskCount??0)>0)||t.isHibernateTrackingActive())&&t.onSyncHibernateStatus(!0);let I=t.getSelectedTaskId();I!==null&&Ze(W)&&await t.onOpenDetailSilent(I),t.getActiveView()==="workflows"&&t.isWorkflowStudioMounted()&&t.onRefreshWorkflowCatalog(),t.onRefreshSessionLocalIfOpen()}catch(f){if(t.isUpdateReconnecting()||t.getSystemLifecycleMode()!=="normal")return;let R=f.message||String(f);t.getBoardState()?m||A(`刷新失败：${R}`):t.onRenderErrorState("暂时无法读取 AgentBoard 数据（将自动重试）",R)}finally{if(n=!1,s){let f=r,R=i;s=!1,r=!0,i=!1,f&&t.getSystemLifecycleMode()==="stopped"||c(f,R)}}}}return t.liveEventCallbacks&&e.setLiveEventCallbacks?.({...t.liveEventCallbacks,onResyncRequired:m=>{t.liveEventCallbacks?.onResyncRequired?.(m),c(!0,!0)}}),{refreshAll:c,resetSignatures(){o="",l="",v=""},connectAndStart(){(async()=>{try{await e.connect(m=>{!m||typeof m!="object"||!("snapshot"in m)&&!("hasActiveRepository"in m)||(t.setBoardState(m),o=Sa(m),p(m),t.onRenderMainView())},()=>{c(!0,!1)},m=>{let g=document.getElementById("bootSubText");g&&!t.getBoardState()&&(g.textContent=m)}),t.getBoardState()||await c(!1,!0),t.onInitialConnected?.()}catch(m){t.onRenderErrorState("连接 AgentBoard 失败",m.message||String(m))}})()},bindHashChange(m){window.addEventListener("hashchange",()=>{let g=Bs();g.view&&(g.view==="workflows"?m.onOpenWorkflowStudio(g.ref):m.onSwitchView(g.view))})}}}function Ta(e){let{batchActionBarEl:t,transport:n,selectedTaskIds:s}=e,r=e.getBoardState();if(!r||!Ze(r)||e.getActiveView()!=="board"){t.classList.add("hidden"),t.innerHTML="";return}let i=r.snapshot.tasks||[],o=new Map(i.map(h=>[h.id,h]));for(let h of[...s])o.has(h)||s.delete(h);if(s.size===0){t.classList.add("hidden"),t.innerHTML="";return}let l=[...s].map(h=>o.get(h)).filter(h=>!!h),v=l.filter(h=>h.status!=="Done"&&h.status!=="Cancelled"),p=l.filter(h=>!h.isArchived&&h.status==="Draft"),c=l.filter(h=>!h.isArchived&&(h.status==="Failed"||h.status==="Cancelled")),m=l.filter(h=>!h.isArchived),g=l.filter(h=>!!h.isArchived),f=l.filter(h=>!h.isArchived&&h.status!=="Done"&&h.status!=="Cancelled"),R=i.filter(h=>!h.isArchived&&["Draft","Blocked","Queued"].includes(h.status));t.classList.remove("hidden"),t.innerHTML=`
    <div class="batch-bar-left">
      <span class="batch-count-pill">已选 <strong>${l.length}</strong> 条工单</span>
      ${R.length>0?`<button type="button" class="btn btn-ghost btn-xs" id="batchSelectNotStartedBtn" title="选中当前全部未开始工单（草稿/阻塞/排队）">全选未开始 (${R.length})</button>`:""}
      <button type="button" class="btn btn-ghost btn-xs" id="batchSelectAllVisibleBtn">全选当前 (${i.length})</button>
      <button type="button" class="btn btn-ghost btn-xs" id="batchClearSelectionBtn">取消选择</button>
    </div>
    <div class="batch-bar-actions">
      <button type="button" class="btn btn-primary btn-xs" id="batchOpenEditBtn" ${v.length===0?'disabled title="所选工单均为终态，无法编辑"':'title="批量修改所选工单属性（未改动字段保持各工单原样）"'}>${ge("edit",12)}<span>批量编辑${v.length>0?` (${v.length})`:""}</span></button>
      ${p.length>0?`<button type="button" class="btn btn-xs" id="batchPublishBtn" title="将所选草稿工单批量发布进入调度">${ge("play",12)}<span>发布 (${p.length})</span></button>`:""}
      ${c.length>0?`<button type="button" class="btn btn-xs" id="batchRetryBtn" title="重新激活所选失败或已撤销工单">${ge("rotate-ccw",12)}<span>重激活 (${c.length})</span></button>`:""}
      ${m.length>0?`<button type="button" class="btn btn-xs" id="batchArchiveBtn" title="批量归档所选工单">${ge("archive",12)}<span>归档 (${m.length})</span></button>`:""}
      ${g.length>0?`<button type="button" class="btn btn-xs" id="batchUnarchiveBtn" title="批量取消归档所选工单">${ge("archive-restore",12)}<span>恢复 (${g.length})</span></button>`:""}
      ${f.length>0?`<button type="button" class="btn btn-danger btn-xs" id="batchCancelBtn" title="批量撤销所选未终结工单">${ge("x",12)}<span>撤销 (${f.length})</span></button>`:""}
    </div>
  `;let W=t.querySelector("#batchSelectNotStartedBtn");W&&(W.onclick=()=>{s.clear();for(let h of R)s.add(h.id);e.onRenderMainView()}),t.querySelector("#batchSelectAllVisibleBtn").onclick=()=>{for(let h of i)s.add(h.id);e.onRenderMainView()},t.querySelector("#batchClearSelectionBtn").onclick=()=>{s.clear(),e.clearLastSelectedTaskId(),e.onRenderMainView()};let T=t.querySelector("#batchOpenEditBtn");T&&(T.onclick=()=>{let h=e.getBoardState();h&&l.length>0&&e.onOpenBatchEdit(h,l)});let M=t.querySelector("#batchPublishBtn");M&&(M.onclick=()=>{(async()=>{try{let h=await n.batchUpdateTasks({taskIds:p.map(H=>H.id),publishDrafts:!0});A(h.message||`已批量发布 ${h.updatedCount} 条草稿工单`),s.clear(),await e.onRefreshAll(!1,!0)}catch(h){A(`批量发布失败：${h.message}`)}})()});let C=async(h,H,F)=>{let z=0,G=[];for(let $ of h)try{await F($),z++}catch(P){let w=P instanceof Error?P.message:String(P);console.warn(`[AgentBoard] 批量${H}工单 #${$.id} 失败:`,P),G.push(`#${$.id}: ${w}`)}return{okCount:z,failures:G}},x=(h,H,F)=>{if(F.length===0)return`已批量${h} ${H} 条工单`;let z=F.slice(0,3).join("；"),G=F.length>3?` 等 ${F.length} 项`:"";return`已${h} ${H} 条工单，${F.length} 条失败（${z}${G}）`},D=t.querySelector("#batchRetryBtn");D&&(D.onclick=()=>{(async()=>{let{okCount:h,failures:H}=await C(c,"重新激活",F=>n.retryTask(F.id));A(x("重新激活",h,H)),s.clear(),await e.onRefreshAll(!1,!0)})()});let I=t.querySelector("#batchArchiveBtn");I&&(I.onclick=()=>{(async()=>{if(await Fe(`确定批量归档已选的 ${m.length} 条工单吗？`,"批量归档工单","确认归档"))try{let H=m.map(G=>G.id),F=await n.archiveTasksBatch(H,!0),z=e.getSelectedTaskId();z!==null&&H.includes(z)&&e.onCloseDetailDrawer(),A(F.message||`已批量归档 ${H.length} 条工单`),s.clear(),await e.onRefreshAll(!1,!0)}catch(H){A(`批量归档失败：${H.message}`)}})()});let B=t.querySelector("#batchUnarchiveBtn");B&&(B.onclick=()=>{(async()=>{try{let h=g.map(F=>F.id),H=await n.archiveTasksBatch(h,!1);A(H.message||`已批量恢复 ${h.length} 条工单`),s.clear(),await e.onRefreshAll(!1,!0)}catch(h){A(`批量恢复失败：${h.message}`)}})()});let L=t.querySelector("#batchCancelBtn");L&&(L.onclick=()=>{(async()=>{if(!await Fe(`确定批量撤销已选的 ${f.length} 条未终结工单吗？（下游依赖将保持阻塞，不自动删除 Worktree）`,"批量撤销工单","确认撤销",!0))return;let{okCount:H,failures:F}=await C(f,"撤销",z=>n.cancelTask(z.id,"KeepDependentsBlocked",!1));A(x("撤销",H,F)),s.clear(),await e.onRefreshAll(!1,!0)})()})}function Rn(e){let t=e.trim();return t.startsWith('"')&&t.endsWith('"')||t.startsWith("'")&&t.endsWith("'")?t.slice(1,-1):t}function dr(e){let t=!1,n=!1;for(let s=0;s<e.length;s++){let r=e[s];if(r==="'"&&!n)t=!t;else if(r==='"'&&!t)n=!n;else if(r==="#"&&!t&&!n&&(s===0||/\s/.test(e[s-1])))return e.slice(0,s).trim()}return e.trim()}function cr(e){if(!e)return[];let t=e.replace(/\r\n/g,`
`).split(`
`),n=[],s=!1,r=-1,i=-1,o=null;for(let l of t){let v=l.trim();if(!v||v.startsWith("#"))continue;let p=l.length-l.trimStart().length;if(!s){p===0&&/^inputs\s*:\s*(#.*)?$/.test(v)&&(s=!0,r=p);continue}if(p<=r)break;let c=dr(v),m=c.indexOf(":");if(m<=0)continue;let g=c.slice(0,m).trim(),f=c.slice(m+1).trim();o===null||p<=i?(o&&n.push(o),i=p,o={name:Rn(g),type:"string",required:!1,defaultValue:f?Rn(f):void 0}):o&&(g==="type"&&f?o.type=Rn(f):g==="required"?o.required=f.toLowerCase()==="true":g==="default"&&f!=="null"&&f!=="~"?o.defaultValue=Rn(f):g==="description"&&f&&(o.description=Rn(f)))}return o&&n.push(o),n}function ur(e){let t=e.layer==="Builtin"?"内置":e.layer==="Repo"?"仓库":"全局",n=e.name&&e.name!==e.bareId?`${e.name} (${e.canonicalRef})`:e.canonicalRef;return`[${t}] ${n}`}function yt(e){return e?e.replace(/^(builtin|global|repo):/i,""):""}function Ct(e,t,n="— 请选择工作流模板 —"){let s=e.filter(l=>!l.kind||l.kind==="Workflow"),r=s.length>0?s:e,i=[`<option value="">${a(n)}</option>`],o=!!(t&&r.some(l=>l.canonicalRef===t));t&&!o&&i.push(`<option value="${a(t)}">${a(t)} (已配置)</option>`);for(let l of r)i.push(`<option value="${a(l.canonicalRef)}">${a(ur(l))}</option>`);return i.join("")}function _t(e,t,n,s){return e.length===0?'<div class="text-faint" style="font-size:11px;">该工作流未声明额外 inputs 参数，将直接使用工单标题、描述与仓库上下文运行。</div>':`<div class="wf-inputs-grid">${e.map(i=>{let o=t[i.name]??i.defaultValue??"",l=i.required?' <span style="color:var(--err);">*</span>':"",v=i.description?`<span class="text-faint" style="font-size:11px;">${a(i.description)}</span>`:"",p=`${s}_wfInput_${i.name.replace(/[^a-zA-Z0-9_-]/g,"_")}`;return`
      <label class="field">
        <span>${a(i.name)}${l} <code class="text-faint">(${a(i.type||"string")})</code></span>
        <input id="${a(p)}" type="text" data-wf-input="${a(i.name)}" value="${a(o)}" placeholder="${a(i.defaultValue??`输入 ${i.name}`)}" ${n?"disabled":""} />
        ${v}
      </label>
    `}).join("")}</div>`}function ht(e){let t={};return e.querySelectorAll("[data-wf-input]").forEach(n=>{let s=n.dataset.wfInput;s&&(t[s]=n.value)}),t}function zt(e){let t={};for(let[n,s]of Object.entries(e)){let r=n.trim();r&&s!==""&&(t[r]=s)}return Object.keys(t).length>0?t:void 0}var Ps=new Map,Cs=new Map;function Ft(){Ps.clear(),Cs.clear()}function tn(e){switch(e){case"Completed":return{cls:"tag-hash",label:"已完成"};case"WaitingApproval":return{cls:"tag-warn",label:"待人工审批"};case"WaitingVerify":return{cls:"tag-wf",label:"等待验证"};case"WaitingMerge":return{cls:"tag-wf",label:"等待合入"};case"Running":return{cls:"tag-wf",label:"运行中"};case"Failed":case"Escalated":return{cls:"tag-err",label:e==="Escalated"?"已升级":"失败"};case"Cancelled":return{cls:"",label:"已取消"};default:return{cls:"",label:e||"未知"}}}function bt(e){switch(e){case"Completed":case"Done":return{cls:"is-done",icon:"✓",label:"已完成"};case"Running":return{cls:"is-running",icon:"●",label:"执行中"};case"WaitingVerify":return{cls:"is-running",icon:"🧪",label:"验证中"};case"WaitingMerge":return{cls:"is-running",icon:"🔀",label:"合入中"};case"WaitingApproval":return{cls:"is-approval",icon:"⏳",label:"待审批"};case"Skipped":return{cls:"is-cancelled",icon:"↷",label:"已跳过"};case"Failed":case"Escalated":return{cls:"is-failed",icon:"✕",label:e==="Escalated"?"升级中断":"失败"};case"Cancelled":return{cls:"is-cancelled",icon:"⊘",label:"已中止"};default:return{cls:"is-pending",icon:"○",label:"待执行"}}}async function Lt(e,t,n=!1){let s=t??"__global__";if(!n){let o=Ps.get(s);if(o)return o}let r=await e.listWorkflows({kind:"workflow"}),i=Array.isArray(r?.workflows)?r.workflows:[];return Ps.set(s,i),i}async function At(e,t,n=!1){if(!t)return[];let s=n?void 0:Cs.get(t);if(s)return s;let r=await e.getWorkflow(t),i;return r.definition&&r.definition.inputs&&typeof r.definition.inputs=="object"?i=Object.entries(r.definition.inputs).map(([o,l])=>({name:o,type:l?.type||"string",required:!!l?.required,defaultValue:l?.default!=null?String(l.default):"",description:l?.description||""})):i=cr(r.yamlContent),Cs.set(t,i),i}function Vt(e){return e==null||!Number.isFinite(e)?"—":e>=1e6?`${(e/1e6).toFixed(2)}M`:e>=1e3?`${(e/1e3).toFixed(1)}k`:String(Math.round(e))}function Es(e){return e==null||!Number.isFinite(e)?"—":e===0?"$0.00":e<.01?`$${e.toFixed(4)}`:`$${e.toFixed(3)}`}function Ia(e){return e==null||!Number.isFinite(e)?"—":`${(e*100).toFixed(1)}%`}function Ma(e){if(e==null||!Number.isFinite(e))return"—";let t=Math.abs(e);return t===0?"0":t>=1e3?e.toFixed(1):t>=10?e.toFixed(2):Number(e.toFixed(4)).toString()}function Ba(e){if(e==null||!Number.isFinite(e))return{text:"—",cls:""};let t=e>0?"+":"",n=e>0?"is-pos":e<0?"is-neg":"";return{text:`${t}${Ma(e)}`,cls:n}}function pr(e){let t=Array.from(new Set([...Object.keys(e.metrics||{}),...Object.keys(e.metricDeltas||{})]));return t.length===0?'<span class="text-faint">—</span>':t.map(n=>{let s=e.metrics?.[n],r=e.metricDeltas?.[n],i=r!==void 0?Ba(r):null;return`<span class="wf-kpi-chip">${a(n)}=${a(Ma(s))}${i?` <span class="wf-kpi-delta ${i.cls}">(${a(i.text)})</span>`:""}</span>`}).join("")}function mr(e){let t=Object.entries(e.metricGainPerMillionTokens||{});return t.length===0?'<span class="text-faint">—</span>':t.map(([n,s])=>{if(s==null||!Number.isFinite(s))return`<span class="wf-kpi-chip">${a(n)}: —</span>`;let r=Ba(s);return`<span class="wf-kpi-chip">${a(n)}: <span class="wf-kpi-delta ${r.cls}">${a(r.text)}/1M</span></span>`}).join("")}function as(e,t={}){let n=t.refreshBtnId?`<button type="button" class="btn btn-ghost btn-xs" id="${a(t.refreshBtnId)}" title="刷新分轮 Token/KPI 账本">↻ 刷新账本</button>`:"";if(t.error)return`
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
        Cache 命中 <strong>${a(Ia(r))}</strong>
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
                  <td class="mono" title="缓存 ${p.cachedTokens} / 总输入 ${p.inputTokens}">${a(Ia(p.cacheHitRate))}${p.cachedTokens>0?` <span class="text-faint">(${a(Vt(p.cachedTokens))})</span>`:""}</td>
                  <td class="mono">${a(Es(p.estimatedCostUsd))}</td>
                  <td>${pr(p)}</td>
                  <td>${mr(p)}</td>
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
      ${s.onOpenTierConfig?`<button type="button" class="btn btn-xs tier-config-link" title="前往用户配置设置 Pro / Flash / Lite 实际 Harness 与模型">${ge("sliders",12)}<span>配置档位</span></button>`:""}
    </div>
  `,e.querySelectorAll("[data-tier-key]").forEach(p=>{p.onclick=()=>{let c=p.dataset.tierKey,m=Dn(t,c);s.onSelectTier(c,m)}});let v=e.querySelector(".tier-config-link");v&&s.onOpenTierConfig&&(v.onclick=()=>s.onOpenTierConfig?.())}var fr={"antigravity-cli":"Antigravity","antigravity-sync":"Antigravity",paseo:"Paseo","remote-bridge":"远程插件","claude-settings":"Claude 配置","codex-config":"Codex 配置","codex-cache":"Codex 缓存",builtin:"内置",config:"项目配置",custom:"自定义",tier:"用户档位"};function gr(e){return e.isCustom||e.source==="custom"?"custom":e.source==="builtin"||e.source==="config"?"builtin":"synced"}function hr(e){return fr[e]||e||"模型"}var gn=null;function gt(e,t){let n=t.boardState,s=t.adapterName||"",r=t.value??"",i=!!t.allowEmpty,o=t.emptyLabel||"（留空 / 跟随默认）",l=!!t.includeTierOptions,v=t.allowCustom!==!1,p=!!t.allowSaveCustom,c=t.placeholder||"选择模型...",m=!1,g=!1,f=!1,R=!1,W="",T=-1,M=null;e.classList.add("ms-host");let C=()=>s&&s!=="auto"&&s!=="tier"?s:nt(n),x=()=>{let d=C();return n?.adapters?.find(u=>u.name.toLowerCase()===d.toLowerCase())||null},D=()=>{let d=C();if(!n?.modelsByAdapter)return[];let u=n.modelsByAdapter[d];if(u)return u;let y=Object.keys(n.modelsByAdapter).find(O=>O.toLowerCase()===d.toLowerCase());return y?n.modelsByAdapter[y]:[]},I=()=>{let d=[],u=new Set;if(l)for(let O of hn){let _=Dn(n,O.key),b=_.isConfigured?`→ ${_.adapterDisplayName} / ${_.modelDisplayName}`:`→ 跟随默认环境 (${_.adapterDisplayName})`;d.push({group:"tier",value:O.key,displayName:`${O.label} 档位`,subtitle:O.key,description:`${O.shortDesc} ${b}`,sourceLabel:"用户档位",tierKey:O.key}),u.add(O.key.toLowerCase())}let y=D();for(let O of y){let _=O.modelId.toLowerCase();l&&u.has(_)||(u.add(_),d.push({group:gr(O),value:O.modelId,displayName:O.displayName||O.modelId,subtitle:O.displayName&&O.displayName!==O.modelId?O.modelId:"",description:O.description||"",sourceLabel:hr(O.source)}))}return d},B=d=>{if(!d)return null;let u=I(),y=u.find(O=>O.value.toLowerCase()===d.toLowerCase());if(y)return y;if(l){let O=nn(d);if(O)return u.find(_=>_.group==="tier"&&_.value===O)||null}return null},L=d=>d?B(d)!==null:i,h=()=>{t.onChange?.(r,{isCustom:m||!!r&&!L(r),saveCustom:g})},H=()=>{R&&(R=!1,W="",T=-1,M&&(M.remove(),M=null),document.removeEventListener("mousedown",F,!0),document.removeEventListener("keydown",z,!0),window.removeEventListener("resize",G),gn===H&&(gn=null),q())},F=d=>{let u=d.target;u&&(e.contains(u)||M?.contains(u)||H())},z=d=>{R&&d.key==="Escape"&&(d.preventDefault(),d.stopPropagation(),H())},G=()=>{if(!M)return;let d=e.querySelector(".ms-trigger");if(!d)return;let u=d.getBoundingClientRect(),y=Math.max(u.width,280),O=Math.min(y,window.innerWidth-20),_=Math.max(10,Math.min(u.left,window.innerWidth-O-10)),b=window.innerHeight-u.bottom-12,E=u.top-12,S=b<220&&E>b,V=Math.max(160,Math.min(340,S?E:b));M.style.width=`${O}px`,M.style.left=`${_}px`,S?(M.style.top="auto",M.style.bottom=`${window.innerHeight-u.top+4}px`):(M.style.bottom="auto",M.style.top=`${u.bottom+4}px`);let Q=M.querySelector(".ms-list");Q&&(Q.style.maxHeight=`${Math.max(120,V-92)}px`)},$=(d,u=!1)=>{r=d,m=u,u||(g=!1),H(),q(),h(),u&&window.setTimeout(()=>{e.querySelector(".ms-custom-input")?.focus()},0)},P=async()=>{let d=C();if(!(!d||f)){f=!0,q(),R&&j();try{let u=await t.transport.refreshAdapterModels(d);n&&(n.modelsByAdapter={...n.modelsByAdapter||{},[u.adapterName||d]:u.models||[]}),t.onModelsRefreshed?.(u.adapterName||d,u.models||[]),A(`已刷新 ${d} 模型列表（${(u.models||[]).length} 个）`)}catch(u){A(`刷新模型失败：${u.message}`)}finally{f=!1,q(),R&&j()}}},w=()=>{let d=W.trim().toLowerCase(),u=[];i&&(!d||o.toLowerCase().includes(d)||"默认".includes(d)||"留空".includes(d))&&u.push({type:"empty"});for(let y of I())(!d||y.displayName.toLowerCase().includes(d)||y.value.toLowerCase().includes(d)||y.description.toLowerCase().includes(d)||y.sourceLabel.toLowerCase().includes(d))&&u.push({type:"entry",entry:y});return u},j=()=>{if(!M)return;let d=M.querySelector(".ms-list");if(!d)return;let u=w();if(u.length===0){d.innerHTML=`<div class="ms-empty">未找到匹配「${a(W)}」的模型${v?"，可在下方手动输入自定义 ID":""}</div>`;return}let y={tier:"用户模型档位（自动匹配实际 Harness + 模型）",synced:"已同步可用模型",builtin:"内置与预设模型",custom:"自定义已保存模型"},O=[],_=0,b=null;for(let E of u){if(E.type==="empty"){let U=!m&&r==="",te=_===T;O.push(`
          <button type="button" class="ms-option${U?" is-selected":""}${te?" is-highlighted":""}" data-ms-idx="${_}" data-ms-val="">
            <div class="ms-option-main">
              <span class="ms-option-name">${a(o)}</span>
            </div>
            ${U?'<span class="ms-check">✓</span>':""}
          </button>
        `),_++;continue}let{entry:S}=E;S.group!==b&&(b=S.group,O.push(`<div class="ms-group-label">${a(y[S.group])}</div>`));let V=!m&&r.toLowerCase()===S.value.toLowerCase(),Q=_===T,se=S.tierKey?`<span class="ms-tier-tag tier-badge-${S.tierKey}">${a(S.tierKey.toUpperCase())}</span>`:"";O.push(`
        <button type="button" class="ms-option${V?" is-selected":""}${Q?" is-highlighted":""}" data-ms-idx="${_}" data-ms-val="${a(S.value)}">
          <div class="ms-option-body">
            <div class="ms-option-main">
              ${se}
              <span class="ms-option-name">${a(S.displayName)}</span>
              ${S.subtitle?`<span class="ms-option-id mono">${a(S.subtitle)}</span>`:""}
              <span class="ms-option-source">${a(S.sourceLabel)}</span>
            </div>
            ${S.description?`<div class="ms-option-desc">${a(S.description)}</div>`:""}
          </div>
          ${V?'<span class="ms-check">✓</span>':""}
        </button>
      `),_++}d.innerHTML=O.join(""),d.querySelectorAll("[data-ms-val]").forEach(E=>{E.onclick=()=>{$(E.dataset.msVal??"",!1)}})},k=()=>{if(R){H();return}gn&&gn!==H&&gn(),gn=H,R=!0,W="",T=-1;let d=x(),u=!!d?.capabilities?.supportsDynamicModelSync,y=C();M=document.createElement("div"),M.className="ms-dropdown",M.innerHTML=`
      <div class="ms-search-row">
        <input type="text" class="ms-search-input" placeholder="搜索 ${a(d?.displayName||y||"")} 模型名称或 ID..." />
        ${u?`<button type="button" class="btn btn-xs ms-dropdown-refresh" title="从 ${a(d?.displayName||y)} 重新拉取模型列表">${ge("refresh",12)}</button>`:""}
      </div>
      <div class="ms-list"></div>
      ${v?`
        <div class="ms-footer">
          <button type="button" class="ms-custom-trigger">+ 手动输入自定义模型 ID</button>
        </div>
      `:""}
    `,document.body.appendChild(M),j(),G(),q();let O=M.querySelector(".ms-search-input");O.oninput=()=>{W=O.value,T=0,j()},O.onkeydown=E=>{let S=w();if(E.key==="ArrowDown")E.preventDefault(),S.length>0&&(T=(T+1)%S.length,j(),M?.querySelector(`[data-ms-idx="${T}"]`)?.scrollIntoView({block:"nearest"}));else if(E.key==="ArrowUp")E.preventDefault(),S.length>0&&(T=T<=0?S.length-1:T-1,j(),M?.querySelector(`[data-ms-idx="${T}"]`)?.scrollIntoView({block:"nearest"}));else if(E.key==="Enter"){E.preventDefault();let V=S[T>=0?T:0];V?$(V.type==="empty"?"":V.entry.value,!1):v&&W.trim()&&$(W.trim(),!0)}};let _=M.querySelector(".ms-dropdown-refresh");_&&(_.onclick=()=>{P()});let b=M.querySelector(".ms-custom-trigger");b&&(b.onclick=()=>{let E=W.trim()||r;$(E,!0)}),window.setTimeout(()=>O.focus(),0),document.addEventListener("mousedown",F,!0),document.addEventListener("keydown",z,!0),window.addEventListener("resize",G)},q=()=>{let u=!!x()?.capabilities?.supportsDynamicModelSync,y=B(r),O="";m?O=`<span class="ms-trigger-text"><span class="ms-option-source">自定义</span><span class="ms-trigger-name mono">${a(r||"手动输入中...")}</span></span>`:r?y?O=`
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
        ${u?`<button type="button" class="btn btn-sm ms-refresh-btn${f?" is-spinning":""}" title="刷新当前运行环境可用模型列表" ${f?"disabled":""}>${ge("refresh",13)}</button>`:""}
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
    `;let _=e.querySelector(".ms-trigger");_.onclick=()=>k();let b=e.querySelector(".ms-refresh-btn");b&&(b.onclick=()=>{P()});let E=e.querySelector(".ms-custom-input");E&&(E.oninput=()=>{r=E.value.trim(),h()});let S=e.querySelector(".ms-save-custom-cb");S&&(S.onchange=()=>{g=S.checked,h()});let V=e.querySelector(".ms-back-picker-btn");V&&(V.onclick=()=>{m=!1,g=!1,q(),k()})};return q(),{getValue:()=>r.trim(),isCustomValue:()=>m||!!r.trim()&&!L(r.trim()),shouldSaveCustom:()=>m&&g,setState(d){d.boardState!==void 0&&(n=d.boardState),d.adapterName!==void 0&&(s=d.adapterName),d.includeTierOptions!==void 0&&(l=d.includeTierOptions),d.allowEmpty!==void 0&&(i=d.allowEmpty),d.value!==void 0&&(r=d.value,m=!1,g=!1),q(),R&&j()},destroy(){H(),e.innerHTML=""}}}var vr={AutoImplement:"自动开发",PlanOnly:"仅制定方案",Workflow:"工作流编排",Manual:"人工参与"};function Ea(e,t,n){let s=document.getElementById("batchEditModal"),r=document.getElementById("batchEditModalTitle"),i=document.getElementById("batchEditModalSub"),o=document.getElementById("batchEditNotice"),l=document.getElementById("batchEditForm"),v=document.getElementById("bePriority"),p=document.getElementById("bePriorityHint"),c=document.getElementById("beMode"),m=document.getElementById("beWorkflowWrap"),g=document.getElementById("beWorkflowId"),f=document.getElementById("beWorkflowMeta"),R=document.getElementById("beClearWorkflow"),W=document.getElementById("beWorkflowInputsHost"),T=document.getElementById("beAutoMerge"),M=document.getElementById("beRequireWalkthrough"),C=document.getElementById("bePreset"),x=document.getElementById("beParentTask"),D=document.getElementById("beModelMode"),I=document.getElementById("beTierShortcutHost"),B=document.getElementById("beModelCustomWrap"),L=document.getElementById("beAdapter"),h=document.getElementById("beModelSelectorHost"),H=document.getElementById("beModelHint"),F=document.getElementById("beTagMode"),z=document.getElementById("beTagPickerWrap"),G=document.getElementById("beTagPicker"),$=document.getElementById("bePublishDraftsWrap"),P=document.getElementById("bePublishDrafts"),w=document.getElementById("bePublishDraftsLabel"),j=document.getElementById("beChangeSummary"),k=document.getElementById("submitBatchEditBtn"),q=null,d=[],u="keep",y=null,O=new Set,_=null,b=[],E=[],S=0,V=()=>{let le=se();return le.length>0&&le.every(ee=>!!ee.workflowRunId)},Q=async le=>{try{let re=se().some(Me=>Me.executionMode==="Workflow"||!!Me.workflowId),ae=c.value==="Workflow"||c.value===""&&re;m.classList.toggle("hidden",!ae);let oe=V();if(c.disabled=oe,g.disabled=oe||R.checked,R.disabled=oe||c.value==="Workflow",c.value==="Workflow"&&(R.checked=!1),!ae){f.textContent="",W.classList.add("hidden"),W.innerHTML="";return}let fe=++S,ke=le!==void 0?le||"":g.value;try{b=await Lt(e,q?.activeRepositoryId)}catch{b=[]}if(fe!==S)return;g.innerHTML=Ct(b,ke,"— 保持各工单原样 —"),g.value=ke;let ve=b.find(Me=>Me.canonicalRef===ke);if(f.textContent=ve?[ve.description,ve.hasCommandVerify?"含 command 验证":""].filter(Boolean).join(" · "):"",!ke||R.checked){E=[],W.classList.add("hidden"),W.innerHTML="";return}W.classList.remove("hidden"),W.innerHTML='<div class="text-faint" style="font-size:11px;">正在加载工作流参数定义…</div>';try{E=await At(e,ke)}catch{E=[]}if(fe!==S)return;W.innerHTML=_t(E,{},oe,"be"),J()}catch{}},se=()=>d.filter(le=>le.status!=="Done"&&le.status!=="Cancelled"),U=(le,ee)=>{let re=le?.closest(".field");re&&re.classList.toggle("is-batch-modified",ee)},te=()=>{if(D.value=u,B.classList.toggle("hidden",u!=="custom"),U(D,u!=="keep"),q){let ee=nt(q),re=q.config?.defaultModel||"pro";u==="keep"?H.textContent="当前未修改：各工单维持各自原有的运行环境与模型。":u==="default"?H.textContent=`将重置为跟随默认配置（当前：${ee} / ${re}），后续默认模型变更时未开始工单会自动同步。`:u==="tier"&&y?H.textContent=`将绑定至用户级 ${y.toUpperCase()} 档位，后续档位映射变更时未开始工单会自动同步。`:H.textContent="将统一设为下方指定的具体运行环境与模型。"}Kt(I,q,{adapterName:u==="custom"?L.value:"auto",model:u==="tier"?y||"":u==="custom"&&_?.getValue()||""},{onSelectTier:(ee,re)=>{u="tier",y=ee,re.isConfigured||A(`${ee.toUpperCase()} 档位尚未自定义，将按当前默认环境解析`),te(),J()},onOpenTierConfig:n?()=>n():void 0});let le=I.querySelector(".tier-shortcut-bar");if(le){let ee=document.createElement("button");ee.type="button",ee.className=`btn btn-xs${u==="keep"?" btn-primary":""}`,ee.textContent=u==="keep"?"✓ 保持原样":"保持原样",ee.onclick=()=>{u="keep",y=null,te(),J()},le.prepend(ee);let re=document.createElement("button");re.type="button",re.className=`btn btn-xs${u==="default"?" btn-primary":""}`,re.textContent=u==="default"?"✓ 跟随默认":"跟随默认",re.onclick=()=>{u="default",y=null,te(),J()},le.appendChild(re)}},Y=(le,ee)=>{if(!q)return;let re=q.modelsByAdapter?.[le]||[],ae=ee||re[0]?.modelId||"";_?_.setState({boardState:q,adapterName:le,value:ae}):_=gt(h,{transport:e,boardState:q,adapterName:le,value:ae,allowEmpty:!1,includeTierOptions:!1,allowCustom:!0,allowSaveCustom:!0,onChange:()=>{J()}})},ie=()=>{let le=F.value;if(z.classList.toggle("hidden",!le),U(F,!!le),!le||!q)return;let ee=Mt(q.snapshot?.tags||[]);if(ee.length===0){G.innerHTML='<span class="task-id">暂无标签（可在“更多 → 标签管理”创建）</span>';return}G.innerHTML=ee.map(({tag:re,depth:ae})=>{let oe=O.has(re.id)?"checked":"";return`
        <label class="picker-row" style="padding-left:${ae*14+4}px;">
          <input type="checkbox" value="${re.id}" ${oe} />
          <span class="color-dot" style="background:${a(re.color)};"></span>
          <span>${a(re.name)}</span>
        </label>
      `}).join(""),G.querySelectorAll('input[type="checkbox"]').forEach(re=>{re.onchange=()=>{let ae=Number(re.value);re.checked?O.add(ae):O.delete(ae),J()}})},pe=()=>{let ee={taskIds:se().map(fe=>fe.id)},re=[],ae=v.value.trim();if(ae!==""&&(ee.priority=Number(ae),re.push(`优先级 → P${ae}`)),U(v,ae!==""),c.value){ee.executionMode=c.value;let fe=vr[c.value]||c.value;re.push(`执行模式 → ${fe}`)}if(U(c,!!c.value),R.checked&&!R.disabled)ee.clearWorkflowId=!0,ee.clearWorkflowInputs=!0,re.push("清空工作流绑定");else if(g.value&&!m.classList.contains("hidden")&&(ee.workflowId=g.value,re.push(`工作流 → ${g.value}`),!V())){let fe=zt(ht(W));fe&&(ee.workflowInputs=fe,re.push(`工作流参数 (${Object.keys(fe).length} 项)`))}if(U(g,!!(g.value||R.checked)),T.value&&(ee.autoMerge=T.value==="true",re.push(`交付方式 → ${ee.autoMerge?"验证合入主干":"仅保留分支"}`)),U(T,!!T.value),M.value&&(ee.requireWalkthrough=M.value==="true",re.push(`Walkthrough → ${ee.requireWalkthrough?"必须提交":"不强制"}`)),U(M,!!M.value),u==="default")ee.useDefaultModel=!0,re.push("模型 → 跟随默认");else if(u==="tier"&&y)ee.adapterName="auto",ee.model=y,re.push(`模型 → ${y.toUpperCase()} 档位`);else if(u==="custom"){let fe=_?.getValue()?.trim()||"";L.value&&fe&&(ee.adapterName=L.value,ee.model=fe,re.push(`模型 → ${L.value} / ${fe}`))}C.value&&(ee.verifyPreset=C.value,re.push(`验证预设 → ${C.value}`)),U(C,!!C.value),x.value==="__clear__"?(ee.clearParentTaskId=!0,re.push("所属父工单 → 设为顶层")):x.value&&(ee.parentTaskId=Number(x.value),re.push(`所属父工单 → #${x.value}`)),U(x,!!x.value);let oe=F.value;return oe==="replace"?(ee.tagIds=[...O],re.push(`标签覆盖 (${O.size} 项)`)):oe==="add"&&O.size>0?(ee.addTagIds=[...O],re.push(`追加标签 (+${O.size})`)):oe==="remove"&&O.size>0&&(ee.removeTagIds=[...O],re.push(`移除标签 (-${O.size})`)),P.checked&&!$.classList.contains("hidden")&&(ee.publishDrafts=!0,re.push("同时发布草稿工单")),{payload:ee,labels:re}},J=()=>{let le=se(),{labels:ee}=pe();if(le.length===0){j.textContent="所选工单均已处于终态（已完成/已撤销），无法进行属性编辑。",k.disabled=!0;return}if(ee.length===0){j.textContent=`尚未改动任何字段（共 ${le.length} 条可编辑工单；仅你修改的字段会被更新，其余维持原样）。`,k.disabled=!0;return}j.textContent=`将更新 ${le.length} 条工单的 ${ee.length} 项改动：${ee.join(" · ")}（其余字段维持各工单原样）。`,k.disabled=!1};v.oninput=J,c.onchange=()=>{Q(),J()},g.onchange=()=>{Q(g.value),J()},R.onchange=()=>{Q(),J()},W.oninput=J,T.onchange=J,M.onchange=J,C.onchange=J,x.onchange=J,P.onchange=J,D.onchange=()=>{let le=D.value;if(u=le,le==="tier"&&!y?y="pro":le!=="tier"&&(y=null),le==="custom"&&q){let ee=L.value||nt(q),re=q.modelsByAdapter?.[ee]||[];Y(ee,_?.getValue()||re[0]?.modelId||q.config?.defaultModel||"pro")}te(),J()},L.onchange=()=>{let le=L.value,ee=_?.getValue()||"",re=q?.modelsByAdapter?.[le]||[],ae=re.some(oe=>oe.modelId.toLowerCase()===ee.toLowerCase());Y(le,ae?ee:re[0]?.modelId||ee),J()},F.onchange=()=>{ie(),J()};let Z=(le,ee)=>{q=le,d=[...ee],u="keep",y=null,O=new Set;let re=se(),ae=d.length-re.length,oe=re.filter(Le=>Le.status==="Draft").length,fe=re.filter(Le=>!!Le.workflowRunId).length;r.textContent=`批量编辑工单（已选 ${d.length} 条）`;let ke=d.slice(0,12).map(Le=>`#${Le.id}`).join("、");i.textContent=`${ke}${d.length>12?` 等共 ${d.length} 条`:""} · 未改动的字段将在各工单内维持原样`;let ve=[];ae>0&&ve.push(`包含 ${ae} 条已终结工单，提交时将自动跳过，仅更新其余 ${re.length} 条未终结工单。`),fe>0&&ve.push(`其中 ${fe} 条工单已启动工作流实例，执行模式与工作流引用不可更改。`),ve.length>0?(o.textContent=`提示：${ve.join(" ")}`,o.classList.remove("hidden")):o.classList.add("hidden"),l.reset(),v.value="";let Me=[...new Set(re.map(Le=>Le.priority))];Me.length===1?p.textContent=`当前一致：P${Me[0]}（留空保持原样）`:Me.length>1?p.textContent=`当前混合：P${Math.min(...Me)} ~ P${Math.max(...Me)}（留空保持各自原样）`:p.textContent="留空保持各工单原样",c.value="",g.innerHTML='<option value="">— 保持各工单原样 —</option>',g.value="",R.checked=!1,E=[],T.value="",M.value="",L.innerHTML=(le.adapters||[]).map(Le=>`<option value="${a(Le.name)}">${a(Le.displayName||Le.name)} (${Le.isAvailable?"就绪":"未连"})</option>`).join(""),L.value=nt(le);let xe=[...new Set(["default",...le.config?.verifyPresets||[],"skip"])];C.innerHTML=['<option value="">— 保持各工单原样 —</option>',...xe.map(Le=>`<option value="${a(Le)}">${Le==="default"?"默认验证":Le==="skip"?"跳过验证":a(Le)}</option>`)].join(""),C.value="";let Ce=new Set(d.map(Le=>Le.id)),Ue=(le.snapshot?.tasks||[]).filter(Le=>!Le.isArchived&&!Ce.has(Le.id)&&Le.status!=="Cancelled");x.innerHTML=['<option value="">— 保持各工单原样 —</option>','<option value="__clear__">设为顶层工单（清空所属父工单）</option>',...Ue.map(Le=>`<option value="${Le.id}">#${Le.id} [${a(st[Le.status]||Le.status)}] ${a(Le.title)}</option>`)].join(""),x.value="",F.value="",z.classList.add("hidden"),oe>0?($.classList.remove("hidden"),P.checked=!1,w.textContent=`同时发布其中 ${oe} 条草稿工单进入调度`):($.classList.add("hidden"),P.checked=!1),te(),Q(""),J(),Re("batchEditModal")},de=()=>{_?.destroy(),_=null,d=[],Te("batchEditModal")};return We({id:"batchEditModal",onClose:de}),document.getElementById("closeBatchEditModalBtn").onclick=de,document.getElementById("cancelBatchEditBtn").onclick=de,l.addEventListener("submit",le=>{le.preventDefault(),(async()=>{try{let{payload:ee,labels:re}=pe();if(ee.taskIds.length===0){A("没有可编辑的未终结工单");return}if(re.length===0){A("请至少修改一个字段后再保存");return}if(u==="custom"){let oe=!!_?.isCustomValue(),fe=!!_?.shouldSaveCustom();oe&&fe&&ee.adapterName&&ee.model&&await e.saveModel(ee.adapterName,ee.model,ee.model,"批量编辑时保存的自定义模型")}k.disabled=!0,k.textContent="正在应用...";let ae=await e.batchUpdateTasks(ee);if(ae.failedTasks&&ae.failedTasks.length>0){let oe=ae.failedTasks[0];A(`${ae.message}（例如 #${oe.taskId}：${oe.error}）`)}else A(ae.message||`已批量更新 ${ae.updatedCount} 条工单`);de(),await t(ae.updatedCount>0)}catch(ee){A(`批量修改失败：${ee.message}`)}finally{k.disabled=!1,k.textContent="应用批量修改"}})()}),{open:Z,refresh:le=>{q=le,s.classList.contains("hidden")||(_?.setState({boardState:le}),te())},close:de}}function Pa(e){return!Number.isFinite(e)||e<=0?"0":e>=1e6?`${(e/1e6).toFixed(1)}M`:e>=1e3?`${(e/1e3).toFixed(1)}k`:String(Math.round(e))}function Ls(e){return e==null||!Number.isFinite(e)?"-":`${Math.round(e*100)}%`}function Ca(e){return e==="Repo"?'<span class="tag tag-branch">Repo</span>':e==="Global"?'<span class="tag tag-plan">Global</span>':'<span class="tag">Builtin</span>'}function La(e){let t=(e||"").toLowerCase();return t==="builtin"?'<span class="tag tag-wf">builtin</span>':t==="verified"?'<span class="tag tag-ok">verified</span>':`<span class="tag tag-warn">${a(e||"draft")}</span>`}function Aa(e){switch(e){case"Pending":return'<span class="tag tag-warn">待审批</span>';case"TrialApproved":return'<span class="tag tag-plan">已准试用</span>';case"Promoted":return'<span class="tag tag-ok">已晋升</span>';case"Rejected":return'<span class="tag tag-err">已拒绝</span>';default:return`<span class="tag">${a(e)}</span>`}}function Ra(e){return e==="CheckPresetProposal"?'<span class="tag tag-warn">CheckPreset 提案</span>':'<span class="tag tag-wf">Draft Brick</span>'}function yr(e,t){let n=e.replace(/\r\n/g,`
`).split(`
`),s=t.replace(/\r\n/g,`
`).split(`
`);if(n.length*s.length>16e4)return[...n.slice(0,120).map((c,m)=>({kind:"del",oldNo:m+1,text:c})),...s.slice(0,120).map((c,m)=>({kind:"add",newNo:m+1,text:c}))];let r=n.length,i=s.length,o=Array.from({length:r+1},()=>new Uint16Array(i+1));for(let c=r-1;c>=0;c--)for(let m=i-1;m>=0;m--)o[c][m]=n[c]===s[m]?o[c+1][m+1]+1:Math.max(o[c+1][m],o[c][m+1]);let l=[],v=0,p=0;for(;v<r&&p<i;)n[v]===s[p]?(l.push({kind:"ctx",oldNo:v+1,newNo:p+1,text:n[v]}),v++,p++):o[v+1][p]>=o[v][p+1]?(l.push({kind:"del",oldNo:v+1,text:n[v]}),v++):(l.push({kind:"add",newNo:p+1,text:s[p]}),p++);for(;v<r;)l.push({kind:"del",oldNo:v+1,text:n[v]}),v++;for(;p<i;)l.push({kind:"add",newNo:p+1,text:s[p]}),p++;return l}function br(e,t){if(e===null)return`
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
    `;let n=yr(e,t),s=n.filter(i=>i.kind==="add").length,r=n.filter(i=>i.kind==="del").length;return`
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
  `}function Da(e,t={}){let n=document.getElementById("brickDraftModal"),s=document.getElementById("closeBrickDraftModalBtn"),r=document.getElementById("brickDraftRefreshBtn"),i=document.getElementById("brickTabCatalogBtn"),o=document.getElementById("brickTabDraftsBtn"),l=document.getElementById("brickTabPromotionsBtn"),v=document.getElementById("brickDraftTabBadge"),p=document.getElementById("brickPromoTabBadge"),c=document.getElementById("brickDraftModalBody"),m="bricks",g=!1,f=[],R="",W="",T="",M=!1,C=!1,x=null,D=new Map,I=[],B="",L="",h=null,H="diff",F="repo",z=!1,G=null,$=[],P=null,w=0,j=0,k=()=>{i.classList.toggle("active",m==="bricks"),o.classList.toggle("active",m==="drafts"),l.classList.toggle("active",m==="promotions");let E=I.filter(S=>S.approvalStatus==="Pending").length;v.textContent=String(E),v.classList.toggle("hidden",E===0),t.onPendingCountChanged?.(E),p.textContent=String($.length),p.classList.toggle("hidden",$.length===0)},q=async E=>{if(D.has(E))return D.get(E);let S=w;try{let V=await e.getBrick(E);return S!==w?null:(D.set(E,V),V)}catch{return null}},d=()=>{let E=R.trim().toLowerCase(),S=[...new Set(f.map(J=>J.brick?.phase).filter(J=>!!J))].sort(),V=f.filter(J=>W&&J.layer!==W||T&&(J.brick?.phase||"")!==T?!1:E?[J.canonicalRef,J.bareId,J.name,J.description,J.brick?.phase||"",...J.brick?.tags||[],...J.brick?.capabilities||[]].join(" ").toLowerCase().includes(E):!0);x&&!V.some(J=>J.canonicalRef===x)?x=V[0]?.canonicalRef??null:!x&&V.length>0&&(x=V[0].canonicalRef);let Q=V.find(J=>J.canonicalRef===x)??null,se=Q?D.get(Q.canonicalRef)??null:null,U=V.length>0?V.map(J=>{let Z=J.canonicalRef===x,de=J.analytics,X=de?de.totalInputTokens+de.totalOutputTokens:0;return`
            <button type="button" class="wf-lib-item ${Z?"is-selected":""}" data-brick-ref="${a(J.canonicalRef)}">
              <div class="wf-lib-item-top">
                <strong class="wf-lib-item-name">${a(J.name||J.bareId)}</strong>
                <span class="action-bar" style="gap:3px;">${Ca(J.layer)}${La(J.trustLevel)}</span>
              </div>
              <div class="wf-lib-item-ref mono">${a(J.canonicalRef)}</div>
              <div class="wf-lib-item-badges">
                ${J.brick?.phase?`<span class="tag tag-plan">${a(J.brick.phase)}</span>`:""}
                ${(J.brick?.capabilities||[]).slice(0,2).map(le=>`<span class="tag tag-ok">⚡ ${a(le)}</span>`).join("")}
                ${(J.brick?.tags||[]).slice(0,2).map(le=>`<span class="tag">#${a(le)}</span>`).join("")}
                ${J.shadowedBy?`<span class="tag tag-warn">被 ${a(J.shadowedBy)} 遮蔽</span>`:""}
                ${J.brick&&!J.brick.enabled?'<span class="tag tag-err">已禁用</span>':""}
              </div>
              <div class="l4-mini-metrics">
                <span>调用 <strong>${de?.invocationCount??0}</strong></span>
                <span>通过率 <strong>${de&&de.invocationCount>0?Ls(de.passRate):"-"}</strong></span>
                <span>均耗 <strong>${de?.averageDurationSeconds?Ke(de.averageDurationSeconds):"-"}</strong></span>
                <span>Token <strong>${X>0?Pa(X):"-"}</strong></span>
              </div>
            </button>
          `}).join(""):'<div class="empty-col" style="padding:18px;">未匹配到符合条件的 Brick 积木。</div>',te='<div class="empty-col" style="padding:20px;">选择左侧一个 Brick 查看能力声明、契约参数、历史统计与 YAML 源码。</div>';if(Q){let J=se?.analytics??Q.analytics,Z=Q.brick,de=J?J.totalInputTokens+J.totalOutputTokens:0,X=Object.entries(Q.inputs||{});te=`
        <div class="l4-detail-head">
          <div style="min-width:0;flex:1;">
            <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
              <strong>${a(Q.name||Q.bareId)}</strong>
              ${Ca(Q.layer)}
              ${La(Q.trustLevel)}
              ${Z?.phase?`<span class="tag tag-plan">阶段: ${a(Z.phase)}</span>`:""}
              ${Q.hasCommandVerify?'<span class="tag tag-warn">含 verify(command)</span>':""}
            </div>
            <div class="mono text-faint" style="font-size:11px;margin-top:3px;">${a(Q.canonicalRef)} · sha:${a(dt(Q.sourceSha256))}</div>
            ${Q.description?`<div class="text-muted" style="font-size:12px;margin-top:4px;">${a(Q.description)}</div>`:""}
          </div>
          <div class="action-bar" style="flex-shrink:0;">
            <button type="button" class="btn btn-xs" id="brickCopyRefBtn">复制引用</button>
            ${t.onOpenWorkflowStudio?'<button type="button" class="btn btn-primary btn-xs" id="brickOpenStudioBtn">在工作流 Studio 打开</button>':""}
          </div>
        </div>

        <div class="l4-kpi-grid">
          <div class="l4-kpi-card">
            <span class="l4-kpi-label">历史调用 / 运行</span>
            <strong class="l4-kpi-val">${J?`${J.invocationCount} / ${J.runCount}`:"0 / 0"}</strong>
          </div>
          <div class="l4-kpi-card">
            <span class="l4-kpi-label">通过率</span>
            <strong class="l4-kpi-val">${J&&J.invocationCount>0?Ls(J.passRate):"-"}</strong>
          </div>
          <div class="l4-kpi-card">
            <span class="l4-kpi-label">平均耗时</span>
            <strong class="l4-kpi-val">${J?.averageDurationSeconds?Ke(J.averageDurationSeconds):"-"}</strong>
          </div>
          <div class="l4-kpi-card">
            <span class="l4-kpi-label">累计 Token / 费用</span>
            <strong class="l4-kpi-val">${de>0?Pa(de):"0"}${J&&J.totalEstimatedCostUsd>0?` · $${J.totalEstimatedCostUsd.toFixed(3)}`:""}</strong>
          </div>
        </div>

        <div class="section">
          <div class="section-head"><h3>能力声明与契约边界</h3></div>
          <div class="l4-meta-rows">
            <div class="l4-meta-row">
              <span class="l4-meta-k">能力声明 (capabilities)</span>
              <div class="l4-chip-wrap">${(Z?.capabilities||[]).length>0?Z.capabilities.map(le=>`<span class="tag tag-ok">⚡ ${a(le)}</span>`).join(""):'<span class="text-faint">无</span>'}</div>
            </div>
            <div class="l4-meta-row">
              <span class="l4-meta-k">标签 (tags)</span>
              <div class="l4-chip-wrap">${(Z?.tags||[]).length>0?Z.tags.map(le=>`<span class="tag">#${a(le)}</span>`).join(""):'<span class="text-faint">无</span>'}</div>
            </div>
            <div class="l4-meta-row">
              <span class="l4-meta-k">兼容载体 (carriers)</span>
              <div class="l4-chip-wrap">${(Z?.compatibleCarriers||[]).length>0?Z.compatibleCarriers.map(le=>`<span class="tag tag-wf">${a(le)}</span>`).join(""):'<span class="text-faint">默认全部</span>'}</div>
            </div>
            <div class="l4-meta-row">
              <span class="l4-meta-k">出口 (exits)</span>
              <div class="l4-chip-wrap">${(Q.exits||[]).length>0?Q.exits.map(le=>`<span class="tag mono">${a(le)}</span>`).join(""):'<span class="text-faint">无</span>'}</div>
            </div>
            ${Z?.workspaceRequirement?`
              <div class="l4-meta-row">
                <span class="l4-meta-k">工作区要求</span>
                <span class="tag mono">${a(Z.workspaceRequirement)}</span>
              </div>
            `:""}
            ${X.length>0?`
              <div class="l4-meta-row">
                <span class="l4-meta-k">输入参数 (inputs)</span>
                <div class="l4-chip-wrap">${X.map(([le,ee])=>`<span class="tag mono" title="${a(ee.description||"")}">${a(le)}${ee.required?"*":""}</span>`).join("")}</div>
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
      `}let Y=c.querySelector("#brickCatalogList"),ie=c.querySelector("#brickCatalogInspector");if(!c.querySelector("#brickCatalogFilterBar")||!Y||!ie){c.innerHTML=`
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
            <input type="checkbox" id="brickShadowedCb" ${M?"checked":""} />
            <span>含被遮蔽</span>
          </label>
          <label class="checkbox-inline" style="font-size:11.5px;">
            <input type="checkbox" id="brickDisabledCb" ${C?"checked":""} />
            <span>含已禁用</span>
          </label>
        </div>
        <div class="wf-lib-split">
          <div class="wf-lib-sidebar">
            <div class="wf-lib-list" id="brickCatalogList"></div>
          </div>
          <div class="wf-lib-inspector" id="brickCatalogInspector"></div>
        </div>
      `;let J=c.querySelector("#brickSearchInput");J&&(J.oninput=()=>{R=J.value,d()});let Z=c.querySelector("#brickLayerSel");Z&&(Z.onchange=()=>{W=Z.value,d()});let de=c.querySelector("#brickPhaseSel");de&&(de.onchange=()=>{T=de.value,d()});let X=c.querySelector("#brickShadowedCb");X&&(X.onchange=()=>{M=X.checked,_()});let le=c.querySelector("#brickDisabledCb");le&&(le.onchange=()=>{C=le.checked,_()}),Y=c.querySelector("#brickCatalogList"),ie=c.querySelector("#brickCatalogInspector")}else{let J=c.querySelector("#brickPhaseSel");if(J){let Z=["",...S],de=Array.from(J.options).map(X=>X.value);(Z.length!==de.length||Z.some((X,le)=>X!==de[le]))&&(J.innerHTML=`<option value="">全部阶段</option>${S.map(X=>`<option value="${a(X)}" ${T===X?"selected":""}>${a(X)}</option>`).join("")}`),J.value=T}}if(Y.innerHTML=U,ie.innerHTML=te,Y.querySelectorAll("[data-brick-ref]").forEach(J=>{J.onclick=()=>{let Z=J.dataset.brickRef||"";if(Z&&(x=Z,d(),!D.has(Z))){let de=w;q(Z).then(X=>{X&&de===w&&m==="bricks"&&x===Z&&d()})}}}),Q&&!se){let J=Q.canonicalRef,Z=w;q(J).then(de=>{de&&Z===w&&m==="bricks"&&x===J&&d()})}ie.querySelector("#brickCopyRefBtn")?.addEventListener("click",()=>{Q&&Oe(Q.canonicalRef,"已复制 Brick 引用")}),ie.querySelector("#brickOpenStudioBtn")?.addEventListener("click",()=>{Q&&(b(),t.onOpenWorkflowStudio?.(Q.canonicalRef))}),ie.querySelector("#brickCopyYamlBtn")?.addEventListener("click",()=>{se?.yamlContent&&Oe(se.yamlContent,"已复制 Brick YAML")})},u=()=>{let E=I.filter(Y=>!(B&&Y.assetKind!==B||L&&Y.approvalStatus!==L));h&&!E.some(Y=>Y.draftId===h)?h=E[0]?.draftId??null:!h&&E.length>0&&(h=E.find(Y=>Y.approvalStatus==="Pending")?.draftId??E[0].draftId);let S=E.find(Y=>Y.draftId===h)??null,V=S&&S.assetKind==="Brick"?f.find(Y=>Y.bareId===S.bareId&&!Y.shadowedBy)??f.find(Y=>Y.bareId===S.bareId)??null:null,Q=V?D.get(V.canonicalRef)??null:null;V&&!Q&&q(V.canonicalRef).then(()=>{m==="drafts"&&h===S?.draftId&&u()});let se=G?`<div class="banner banner-err">${a(G)}</div>`:E.length>0?E.map(Y=>{let ie=Y.draftId===h,pe=Y.approvalStatus==="Pending";return`
              <button type="button" class="wf-lib-item ${ie?"is-selected":""}${pe?" is-approval-item":""}" data-draft-id="${a(Y.draftId)}">
                <div class="wf-lib-item-top">
                  <strong class="wf-lib-item-name">${a(Y.bareId)}</strong>
                  ${Aa(Y.approvalStatus)}
                </div>
                <div class="wf-lib-item-ref mono">${a(Y.draftId)}</div>
                <div class="wf-lib-item-badges">
                  ${Ra(Y.assetKind)}
                  ${Y.sourceTaskId?`<span class="tag">#${Y.sourceTaskId}</span>`:""}
                  <span class="text-faint mono" style="font-size:10px;">sha:${a(dt(Y.contentSha256))}</span>
                </div>
              </button>
            `}).join(""):'<div class="empty-col" style="padding:18px;">暂无待审或历史草稿资产（Draft Brick / CheckPresetProposal）。</div>',U='<div class="empty-col" style="padding:20px;">选择左侧一条草稿资产查看内容 Diff 并进行轻量独立审批。</div>';if(S){let Y=S.approvalStatus==="Pending",ie=S.approvalStatus==="Pending"||S.approvalStatus==="TrialApproved",pe=S.approvalStatus==="Pending"||S.approvalStatus==="TrialApproved",J=S.assetKind==="Brick",Z=H==="diff";U=`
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
            ${J&&t.onOpenWorkflowStudio?'<button type="button" class="btn btn-xs" id="draftOpenPromotedBtn">在 Studio 打开</button>':""}
          </div>
        `:""}

        ${Y||ie||pe?`
          <div class="l4-approval-strip">
            <div class="l4-approval-strip-info">
              <strong>轻量独立审批</strong>
              <span class="text-faint">校验内容指纹 <code>${a(dt(S.contentSha256))}</code>，点击即生效（无重型弹窗打断）。</span>
            </div>
            <div class="action-bar" style="gap:6px;flex-wrap:wrap;">
              ${Y?`<button type="button" class="btn btn-sm" id="draftApproveTrialBtn" ${z?"disabled":""}>✓ 批准试用</button>`:""}
              ${ie?`
                ${J?`
                  <select id="draftTargetLayerSel" class="inline-select" title="晋升目标层" ${z?"disabled":""}>
                    <option value="repo" ${F==="repo"?"selected":""} ${g?"":"disabled"}>晋升至 Repo 层</option>
                    <option value="global" ${F==="global"||!g?"selected":""}>晋升至 Global 层</option>
                  </select>
                `:""}
                <button type="button" class="btn btn-success btn-sm" id="draftPromoteBtn" ${z?"disabled":""}>⬆ 晋升至受信任库</button>
              `:""}
              ${pe?`<button type="button" class="btn btn-danger btn-sm" id="draftRejectBtn" ${z?"disabled":""}>✕ 拒绝</button>`:""}
            </div>
          </div>
        `:""}

        <div class="section">
          <div class="section-head">
            <h3>草稿内容预览与差异</h3>
            <div class="action-bar" style="gap:4px;">
              <div class="view-switch">
                <button type="button" class="view-btn ${Z?"active":""}" id="draftViewDiffBtn">差异对比</button>
                <button type="button" class="view-btn ${Z?"":"active"}" id="draftViewRawBtn">原文</button>
              </div>
              <button type="button" class="btn btn-xs" id="draftCopyContentBtn">复制内容</button>
            </div>
          </div>
          ${Z?br(Q?.yamlContent??null,S.contentText):`<pre class="l4-code-pre mono">${a(S.contentText)}</pre>`}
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
          <option value="Pending" ${L==="Pending"?"selected":""}>待审批 (Pending)</option>
          <option value="TrialApproved" ${L==="TrialApproved"?"selected":""}>已准试用 (TrialApproved)</option>
          <option value="Promoted" ${L==="Promoted"?"selected":""}>已晋升 (Promoted)</option>
          <option value="Rejected" ${L==="Rejected"?"selected":""}>已拒绝 (Rejected)</option>
        </select>
        <span class="text-faint" style="font-size:11.5px;margin-left:auto;">共 ${E.length} 条草稿</span>
      </div>
      <div class="wf-lib-split">
        <div class="wf-lib-sidebar">
          <div class="wf-lib-list">${se}</div>
        </div>
        <div class="wf-lib-inspector">${U}</div>
      </div>
    `,c.querySelector("#draftKindSel")?.addEventListener("change",Y=>{B=Y.target.value,u()}),c.querySelector("#draftStatusSel")?.addEventListener("change",Y=>{L=Y.target.value,u()}),c.querySelectorAll("[data-draft-id]").forEach(Y=>{Y.onclick=()=>{h=Y.dataset.draftId||null,u()}}),!S)return;c.querySelector("#draftCopyShaBtn")?.addEventListener("click",()=>{Oe(S.contentSha256,"已复制草稿 SHA-256 指纹")}),c.querySelector("#draftCopyContentBtn")?.addEventListener("click",()=>{Oe(S.contentText,"已复制草稿内容")}),c.querySelector("#draftViewDiffBtn")?.addEventListener("click",()=>{H="diff",u()}),c.querySelector("#draftViewRawBtn")?.addEventListener("click",()=>{H="raw",u()}),c.querySelector("#draftOpenTaskBtn")?.addEventListener("click",()=>{S.sourceTaskId&&(b(),t.onOpenTaskDetail?.(S.sourceTaskId))}),c.querySelector("#draftOpenPromotedBtn")?.addEventListener("click",()=>{S.promotedTargetRef&&(b(),t.onOpenWorkflowStudio?.(S.promotedTargetRef))}),c.querySelector("#draftTargetLayerSel")?.addEventListener("change",Y=>{F=Y.target.value==="global"?"global":"repo"});let te=async(Y,ie)=>{if(!z){z=!0,u();try{await ie(),Ft(),D.clear(),A(Y),await _(),await t.onLibraryChanged?.()}catch(pe){A(`操作失败：${pe.message}`,{isError:!0})}finally{z=!1,n.classList.contains("hidden")||O()}}};c.querySelector("#draftApproveTrialBtn")?.addEventListener("click",()=>{te(`已批准试用草稿 ${S.bareId}`,()=>e.approveDraftForTrial(S.draftId,{expectedContentSha256:S.contentSha256}))}),c.querySelector("#draftPromoteBtn")?.addEventListener("click",()=>{let Y=S.assetKind==="Brick"?g?F:"global":"repo";te(`已晋升 ${S.bareId} 至受信任库`,()=>e.promoteDraft(S.draftId,{expectedContentSha256:S.contentSha256,targetLayer:Y}))}),c.querySelector("#draftRejectBtn")?.addEventListener("click",()=>{te(`已拒绝草稿 ${S.bareId}`,()=>e.rejectDraft(S.draftId))})},y=()=>{if(P){c.innerHTML=`<div class="banner banner-err">读取 Splice 沉淀建议失败：${a(P)}</div>`;return}if($.length===0){c.innerHTML=`
        <div class="empty-col" style="padding:28px;">
          <div style="font-weight:600;margin-bottom:4px;">暂无 Splice 沉淀建议（SplicePromotionCandidates）</div>
          <div class="text-faint" style="font-size:12px;">
            当某块 Brick 在运行期热插桩（wf splice）中高频出现且插桩后完成率较高时，系统会自动聚合推荐将其沉淀为固化模板或 Recipe（不污染文本经验表）。
          </div>
        </div>
      `;return}c.innerHTML=`
      <div class="l4-promo-list">
        ${$.map(E=>`
          <div class="l4-promo-card">
            <div class="l4-promo-head">
              <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                <span class="tag tag-wf mono">⚡ ${a(E.operation)}</span>
                <strong class="mono">${a(E.brickRef)}</strong>
                <span class="tag">锚点: <code>${a(E.anchorStepId)}${E.anchorExit?`:${a(E.anchorExit)}`:""}</code></span>
              </div>
              <div class="action-bar" style="gap:5px;">
                <span class="tag tag-ok">插桩后完成率 ${Ls(E.postSpliceCompletionRate)} (${E.postSpliceCompletedRunCount}/${E.distinctRunCount})</span>
                <span class="tag">${E.spliceCount} 次 / ${E.distinctTaskCount} 工单</span>
              </div>
            </div>
            <div class="l4-promo-rec">${a(E.recommendation)}</div>
            ${E.workflowIds.length>0?`
              <div class="l4-chip-wrap" style="margin-top:6px;">
                <span class="text-faint" style="font-size:11px;">关联模板：</span>
                ${E.workflowIds.map(S=>`<button type="button" class="btn btn-xs mono" data-promo-wf="${a(S)}">${a(S)}</button>`).join("")}
              </div>
            `:""}
            ${E.sampleReasons.length>0?`
              <div class="l4-promo-reasons">
                <span class="text-faint" style="font-size:11px;">典型插桩原因：</span>
                ${E.sampleReasons.map(S=>`<span class="tag">${a(S)}</span>`).join("")}
              </div>
            `:""}
          </div>
        `).join("")}
      </div>
    `,c.querySelectorAll("[data-promo-wf]").forEach(E=>{E.onclick=()=>{let S=E.dataset.promoWf;S&&(b(),t.onOpenWorkflowStudio?.(S))}})},O=()=>{k(),m==="bricks"?d():m==="drafts"?u():y()},_=async()=>{let E=++w,[S,V,Q]=await Promise.allSettled([e.listBricks({includeShadowed:M,includeDisabled:C}),e.listDrafts({limit:100}),e.getWorkflowAnalytics({carrier:"all",limit:100})]);if(E===w){if(S.status==="fulfilled"&&(f=Array.isArray(S.value?.bricks)?S.value.bricks:[],g=!!S.value?.hasRepoLibrary,g||(F="global")),V.status==="fulfilled")I=Array.isArray(V.value?.drafts)?V.value.drafts:[],G=null;else{I=[];let se=V.reason?.message||String(V.reason||"");G=se.includes("仓库")?"请先选择或关联一个仓库以管理仓外草稿审批。":se}Q.status==="fulfilled"?($=Array.isArray(Q.value?.splicePromotionCandidates)?Q.value.splicePromotionCandidates:[],P=null):($=[],P=Q.reason?.message||String(Q.reason||"")),O()}},b=()=>{Te("brickDraftModal")};return We({id:"brickDraftModal",onClose:b}),s.onclick=b,r.onclick=()=>{D.clear(),_()},i.onclick=()=>{m="bricks",O()},o.onclick=()=>{m="drafts",O()},l.onclick=()=>{m="promotions",O()},{async open(E){E&&(m=E),Re("brickDraftModal"),c.innerHTML='<div class="empty-col" style="padding:24px;">正在加载 Brick 目录、待审草稿与沉淀建议…</div>';try{await _()}catch(S){A(`打开 Brick 与草稿面板失败：${S.message}`)}},async refreshBadge(){let E=++j;try{let S=await e.listDrafts({status:"Pending",limit:50});if(E!==j)return;let V=Array.isArray(S?.drafts)?S.drafts.length:0;t.onPendingCountChanged?.(V)}catch{if(E!==j)return;t.onPendingCountChanged?.(0)}},async refreshIfOpen(){if(n.classList.contains("hidden"))await this.refreshBadge();else{if(z)return;let E=document.activeElement;if(E&&E.id==="brickSearchInput"){await this.refreshBadge();return}await _()}},resetCaches(){w++,j++,f=[],I=[],$=[],D.clear(),x=null,h=null,G=null,P=null},close:b}}function Ha(e,t){let n=(t||"").trim().replace(/^<|>$/g,"");if(!n||n.startsWith("#")||/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(n)||n.startsWith("//"))return null;let s=n.split("#")[0].split("?")[0].replace(/\\/g,"/");if(!s)return null;let r=(e||"").replace(/\\/g,"/").split("/").filter(Boolean);r.length>0&&r.pop();let i=s.startsWith("/")?s.slice(1).split("/"):[...r,...s.split("/")],o=[];for(let l of i)if(!(!l||l===".")){if(l===".."){if(o.length===0)return null;o.pop();continue}o.push(l)}return o.length>0?o.join("/"):null}function Wa(e){let t=(e||"").trim();return/^https?:\/\//i.test(t)||/^mailto:/i.test(t)}function sn(e,t){let n=[],s=e.replace(/`([^`\n]+)`/g,(i,o)=>{let l=n.length;return n.push(`<code>${a(o)}</code>`),`\0CODE${l}\0`}),r=[];return s=s.replace(/!\[([^\]]*)\]\(([^)\s]+)(?:\s+"([^"]*)")?\)/g,(i,o,l,v)=>{let p=r.length,c=Ha(t,l),m=a(o||""),g=v?` title="${a(v)}"`:"";return c?r.push(`<span class="md-img-wrap"><img class="md-img" data-md-rel-img="${a(c)}" alt="${m}"${g} loading="lazy" />${m?`<span class="md-img-caption">${m}</span>`:""}</span>`):Wa(l)?r.push(`<span class="md-img-wrap"><img class="md-img" src="${a(l)}" alt="${m}"${g} loading="lazy" />${m?`<span class="md-img-caption">${m}</span>`:""}</span>`):r.push(`<span class="md-broken-ref">[图片: ${m||a(l)}]</span>`),`\0MEDIA${p}\0`}),s=s.replace(/\[([^\]]+)\]\(([^)\s]+)(?:\s+"([^"]*)")?\)/g,(i,o,l,v)=>{let p=r.length,c=a(o),m=v?` title="${a(v)}"`:"",g=Ha(t,l);return g?r.push(`<a href="#" class="md-rel-link" data-md-rel-link="${a(g)}"${m}>${c}</a>`):Wa(l)?r.push(`<a href="${a(l)}" target="_blank" rel="noopener noreferrer"${m}>${c}</a>`):l.startsWith("#")?r.push(`<a href="${a(l)}"${m}>${c}</a>`):r.push(`<span class="md-file-ref"${m}>${c} <span class="text-faint mono">(${a(l)})</span></span>`),`\0MEDIA${p}\0`}),s=a(s),s=s.replace(/\*\*([^*\n]+)\*\*/g,"<strong>$1</strong>"),s=s.replace(/__([^_\n]+)__/g,"<strong>$1</strong>"),s=s.replace(/~~([^~\n]+)~~/g,"<del>$1</del>"),s=s.replace(/(^|[^*])\*([^*\n]+)\*(?!\*)/g,"$1<em>$2</em>"),s=s.replace(/\u0000MEDIA(\d+)\u0000/g,(i,o)=>r[Number(o)]||""),s=s.replace(/\u0000CODE(\d+)\u0000/g,(i,o)=>n[Number(o)]||""),s}function As(e){return e.trim().replace(/^\|/,"").replace(/\|$/,"").split("|").map(n=>n.trim())}function Fa(e){let t=e.trim();if(!t.includes("|")||!t.includes("-"))return!1;let n=As(t);return n.length>0&&n.every(s=>/^:?-{3,}:?$/.test(s))}function Gt(e,t={}){let n=t.currentRelativePath,s=(e||"").replace(/\r\n/g,`
`).split(`
`),r=[],i=0;for(;i<s.length;){let o=s[i];if(!o.trim()){i++;continue}let l=o.match(/^\s*(`{3,}|~{3,})\s*([^\s`]*)\s*$/);if(l){let c=l[1],m=l[2]||"",g=[];for(i++;i<s.length&&!new RegExp(`^\\s*${c[0]}{${c.length},}\\s*$`).test(s[i]);)g.push(s[i]),i++;i<s.length&&i++;let f=m?`<div class="md-code-head"><span>${a(m)}</span></div>`:"";r.push(`<div class="md-code-block">${f}<pre><code>${a(g.join(`
`))}</code></pre></div>`);continue}let v=o.match(/^(#{1,6})\s+(.+?)\s*#*$/);if(v){let c=v[1].length;r.push(`<h${c}>${sn(v[2],n)}</h${c}>`),i++;continue}if(/^\s*(?:---+|\*\*\*+|___+)\s*$/.test(o)){r.push("<hr />"),i++;continue}if(/^\s*>\s?/.test(o)){let c=[];for(;i<s.length&&/^\s*>\s?/.test(s[i]);)c.push(s[i].replace(/^\s*>\s?/,"")),i++;let m=c[0]?.match(/^\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\]\s*(.*)$/i);if(m){let g=m[1].toUpperCase(),f={NOTE:"说明",TIP:"提示",IMPORTANT:"重要",WARNING:"注意",CAUTION:"警告"},R=[m[2],...c.slice(1)].filter(Boolean).join(`
`);r.push(`<div class="md-alert md-alert-${g.toLowerCase()}"><div class="md-alert-title">${f[g]||g}</div><div class="md-alert-body">${Gt(R,t)}</div></div>`)}else r.push(`<blockquote>${Gt(c.join(`
`),t)}</blockquote>`);continue}if(o.includes("|")&&i+1<s.length&&Fa(s[i+1])){let c=As(o);i+=2;let m=[];for(;i<s.length&&s[i].trim()&&s[i].includes("|");)m.push(As(s[i])),i++;let g=c.map(R=>`<th>${sn(R,n)}</th>`).join(""),f=m.map(R=>`<tr>${c.map((W,T)=>`<td>${sn(R[T]??"",n)}</td>`).join("")}</tr>`).join("");r.push(`<div class="md-table-wrap"><table class="md-table"><thead><tr>${g}</tr></thead><tbody>${f}</tbody></table></div>`);continue}if(/^\s*[-*+]\s+/.test(o)){let c=[];for(;i<s.length&&/^\s*[-*+]\s+/.test(s[i]);){let m=s[i].replace(/^\s*[-*+]\s+/,""),g=m.match(/^\[( |x|X)\]\s+(.*)$/);if(g){let f=g[1].toLowerCase()==="x";c.push(`<li class="md-task-item"><input type="checkbox" disabled ${f?"checked":""} /> <span>${sn(g[2],n)}</span></li>`)}else c.push(`<li>${sn(m,n)}</li>`);i++}r.push(`<ul>${c.join("")}</ul>`);continue}if(/^\s*\d+\.\s+/.test(o)){let c=[];for(;i<s.length&&/^\s*\d+\.\s+/.test(s[i]);){let m=s[i].replace(/^\s*\d+\.\s+/,"");c.push(`<li>${sn(m,n)}</li>`),i++}r.push(`<ol>${c.join("")}</ol>`);continue}let p=[];for(;i<s.length&&s[i].trim()&&!/^\s*(`{3,}|~{3,})/.test(s[i])&&!/^#{1,6}\s+/.test(s[i])&&!/^\s*>\s?/.test(s[i])&&!/^\s*[-*+]\s+/.test(s[i])&&!/^\s*\d+\.\s+/.test(s[i])&&!/^\s*(?:---+|\*\*\*+|___+)\s*$/.test(s[i])&&!(s[i].includes("|")&&i+1<s.length&&Fa(s[i+1]));)p.push(s[i]),i++;r.push(`<p>${p.map(c=>sn(c,n)).join("<br/>")}</p>`)}return r.join(`
`)}function an(e){return!Number.isFinite(e)||e<=0?"0":e>=1e6?`${(e/1e6).toFixed(1)}M`:e>=1e3?`${(e/1e3).toFixed(1)}k`:String(Math.round(e))}function wr(e){let t=new Map,n=[...e].sort((i,o)=>{let l=i.delegationDepth??0,v=o.delegationDepth??0;return l!==v?l-v:new Date(o.createdAtUtc).getTime()-new Date(i.createdAtUtc).getTime()});for(let i of n)t.set(i.runId,{run:i,depth:Math.max(0,i.delegationDepth??0),children:[]});let s=[];for(let i of t.values()){let o=i.run.parentRunId?.trim();o&&o!==i.run.runId&&t.has(o)?t.get(o).children.push(i):s.push(i)}let r=i=>{i.sort((o,l)=>new Date(l.run.createdAtUtc).getTime()-new Date(o.run.createdAtUtc).getTime());for(let o of i)r(o.children)};return r(s),s}function qa(e,t=0){let n=[];for(let s of e)n.push({run:s.run,indent:t,childCount:s.children.length}),s.children.length>0&&n.push(...qa(s.children,t+1));return n}function Oa(e){let t=(e||"").trim();return t?t.includes("degraded")?`<span class="tag tag-warn" title="委派调度已降级">${a(t)}</span>`:`<span class="tag tag-wf">${a(t)}</span>`:'<span class="tag">dispatch:default</span>'}function Na(e){let t=(e||"").trim();return t?t.includes("best_effort")||t.includes("dirty")?`<span class="tag tag-warn" title="隔离降级为尽力而为">${a(t)}</span>`:`<span class="tag tag-ok">${a(t)}</span>`:'<span class="tag">isolation:default</span>'}function kr(e){let t=Object.entries(e);return t.length===0?"":`
    <div class="l4-brief-kv-grid">
      ${t.map(([n,s])=>{let r="";return typeof s=="string"?r=`<div class="l4-brief-val">${a(s)}</div>`:typeof s=="number"||typeof s=="boolean"?r=`<div class="l4-brief-val mono">${a(String(s))}</div>`:Array.isArray(s)?r=s.length>0?`<ul class="l4-brief-list">${s.slice(0,12).map(i=>`<li>${a(typeof i=="string"?i:JSON.stringify(i))}</li>`).join("")}</ul>`:'<span class="text-faint">[]</span>':s&&typeof s=="object"?r=`<pre class="l4-brief-inline-json mono">${a(JSON.stringify(s,null,2))}</pre>`:r='<span class="text-faint">-</span>',`
          <div class="l4-brief-kv-card">
            <div class="l4-brief-k mono">${a(n)}</div>
            ${r}
          </div>
        `}).join("")}
    </div>
  `}function $r(e,t){if(!e||!e.hasMarkdown&&!e.hasJson)return`
      <div class="section">
        <div class="section-head"><h3>Decision Brief 预览</h3></div>
        <div class="text-faint" style="font-size:11.5px;">该只读委派尚未产出 <code>decision-brief.md</code> 或 <code>decision-brief.json</code>。</div>
      </div>
    `;let n=t==="json"?e.hasJson?"json":"md":e.hasMarkdown?"md":"json",s=n==="md"&&e.markdownTruncated||n==="json"&&e.jsonTruncated?'<span class="tag tag-warn">已按安全上限截断预览</span>':"",r=e.parsedJson&&typeof e.parsedJson=="object"?kr(e.parsedJson):"",i=n==="md"&&e.markdownPreview?`<div class="l4-brief-md">${Gt(e.markdownPreview)}</div>`:`<pre class="l4-code-pre mono">${a(e.jsonPreview||e.markdownPreview||"")}</pre>`;return`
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
  `}function Ua(e,t={}){let n=document.getElementById("delegatedWorkflowModal"),s=document.getElementById("closeDelegatedModalBtn"),r=document.getElementById("wfdRefreshBtn"),i=document.getElementById("wfdActiveOnlyCb"),o=document.getElementById("wfdTreeList"),l=document.getElementById("wfdDetailHost"),v=[],p=null,c=null,m="md",g=0,f=0,R=0,W=!1,T=B=>{let L=B.filter(h=>!h.isTerminal).length;t.onCountsChanged?.(L)},M=()=>{let B=i.checked?v.filter(h=>!h.isTerminal):v;if(B.length===0){o.innerHTML=`<div class="empty-col" style="padding:16px;">${i.checked?"暂无活跃的只读委派（wfd_*）。取消勾选“仅看活跃”可查看近期历史。":"暂无只读委派记录（wfd_*）。组长通过 <code>agentboard wf delegate</code> 发起探索与对抗评审后将在此展示。"}</div>`;return}let L=qa(wr(B));o.innerHTML=L.map(({run:h,indent:H,childCount:F})=>{let z=tn(h.status),G=p===h.runId,$=(h.totalInputTokens||0)+(h.totalOutputTokens||0),P=h.allocatedMaxTokens||0,w=P>0?`${an($)}/${an(P)}`:an($),j=Math.min(H,3)*14;return`
        <button type="button" class="wf-lib-item l4-wfd-tree-item ${G?"is-selected":""}" data-wfd-run="${a(h.runId)}" style="margin-left:${j}px;">
          <div class="wf-lib-item-top">
            <span style="display:flex;align-items:center;gap:4px;min-width:0;">
              ${H>0?'<span class="text-faint mono">└</span>':""}
              <span class="tag tag-wf mono">D${h.delegationDepth??0}</span>
              <strong class="wf-lib-item-name">${a(h.workflowName||yt(h.workflowId))}</strong>
            </span>
            <span class="tag ${z.cls}">${a(z.label)}</span>
          </div>
          <div class="wf-lib-item-ref mono">${a(h.runId)}${F>0?` · ${F} 子委派`:""}</div>
          <div class="wf-lib-item-badges">
            ${Oa(h.effectiveDispatchMode)}
            ${Na(h.isolationGuarantee)}
            <span class="tag ${h.budgetExceededTriggered?"tag-err":""}" title="Token 用量">Tok ${a(w)}</span>
          </div>
        </button>
      `}).join(""),o.querySelectorAll("[data-wfd-run]").forEach(h=>{h.onclick=()=>{let H=h.dataset.wfdRun;H&&x(H)}})},C=()=>{if(!c?.run){l.innerHTML='<div class="empty-col" style="padding:22px;">选择左侧一条只读委派（wfd_*）查看多级树血缘、隔离担保、预算用量与 Decision Brief 预览。</div>';return}let B=c,L=B.run,h=tn(L.status),H=(L.totalInputTokens||0)+(L.totalOutputTokens||0),F=L.totalCachedTokens||0,z=L.allocatedMaxTokens||0,G=z>0?Math.min(100,Math.round(H/z*100)):0,$=L.totalEstimatedCostUsd||0,P=L.allocatedMaxCostUsd||0,w=Array.isArray(B.executions)?B.executions:[],j=Array.isArray(B.descendants)?B.descendants:[],k=w.slice(-15).reverse().map(d=>{let u=bt(d.status),y=d.endedAtUtc?Ke(Math.max(0,(new Date(d.endedAtUtc).getTime()-new Date(d.startedAtUtc).getTime())/1e3)):"进行中",O=d.error||d.summary||"";return`
        <div class="wf-exec-row">
          <span class="wf-exec-badge ${u.cls}">${u.icon} ${a(d.stepId)}</span>
          <span class="tag">${a(d.stepKind)}</span>
          ${d.model?`<span class="tag mono">${a(d.model)}</span>`:""}
          ${d.verdict?`<span class="tag tag-plan">结论:${a(d.verdict)}</span>`:""}
          <span class="text-faint wf-exec-dur">${a(y)}</span>
          ${O?`<div class="wf-exec-note">${a(O)}</div>`:""}
        </div>
      `}).join(""),q=j.length>0?`
        <div class="section">
          <div class="section-head"><h3>下级对抗/探索子委派 (${j.length})</h3></div>
          <div class="l4-descendant-list">
            ${j.map(d=>{let u=tn(d.status),y=(d.totalInputTokens||0)+(d.totalOutputTokens||0);return`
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
            <span class="tag tag-wf mono">Depth ${B.delegationDepth??L.delegationDepth??0}</span>
            <strong>${a(L.workflowName||L.workflowId)}</strong>
            <span class="tag ${h.cls}">${a(h.label)}</span>
            <button type="button" class="btn btn-xs mono" id="wfdCopyIdBtn" title="复制 Run ID">${a(L.runId)}</button>
          </div>
          <div class="text-faint" style="font-size:11px;margin-top:4px;display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
            <span>模板: <code>${a(L.workflowId)}</code></span>
            ${B.rootRunId?`<span>Root: <button type="button" class="btn btn-ghost btn-xs mono" data-jump-wfd="${a(B.rootRunId)}">${a(B.rootRunId)}</button></span>`:""}
            ${B.parentRunId?`<span>Parent: <button type="button" class="btn btn-ghost btn-xs mono" data-jump-wfd="${a(B.parentRunId)}">${a(B.parentRunId)}</button></span>`:""}
            ${L.adapterName||L.model?`<span>执行器: <code>${a(L.adapterName||"")}${L.model?` / ${a(L.model)}`:""}</code></span>`:""}
          </div>
        </div>
        <div class="action-bar" style="flex-shrink:0;">
          ${t.onOpenWorkflowStudio?'<button type="button" class="btn btn-xs" id="wfdOpenTplBtn">查看模板</button>':""}
          ${L.isTerminal?"":`<button type="button" class="btn btn-danger btn-xs" id="wfdCancelRunBtn" ${W?"disabled":""}>✕ 取消委派</button>`}
        </div>
      </div>

      ${B.dirtyWorkspaceWarning?'<div class="banner banner-warn">⚠ 写忙诚实降级（dirtyWorkspaceWarning）：当前只读委派读取了含活跃写工单的 InPlaceBackup 工作区。</div>':""}
      ${L.budgetExceededTriggered?'<div class="banner banner-err">⚠ 已触发预算超支保护（budgetExceededTriggered），已广播级联取消。</div>':""}
      ${L.lastError?`<div class="banner banner-err">${a(L.lastError)}</div>`:""}
      ${L.outcomeSummary?`<div class="banner banner-info">${a(L.outcomeSummary)}</div>`:""}

      <div class="l4-kpi-grid">
        <div class="l4-kpi-card">
          <span class="l4-kpi-label">调度模式 (dispatchMode)</span>
          <div>${Oa(B.effectiveDispatchMode??L.effectiveDispatchMode)}</div>
        </div>
        <div class="l4-kpi-card">
          <span class="l4-kpi-label">隔离担保 (isolationGuarantee)</span>
          <div>${Na(B.isolationGuarantee??L.isolationGuarantee)}</div>
        </div>
        <div class="l4-kpi-card">
          <span class="l4-kpi-label">Token 预算用量</span>
          <strong class="l4-kpi-val mono">${an(H)}${z>0?` / ${an(z)} (${G}%)`:""}</strong>
          ${z>0?`<div class="l4-budget-bar"><div class="l4-budget-fill ${G>=90?"is-danger":""}" style="width:${G}%;"></div></div>`:""}
          ${F>0?`<span class="text-faint" style="font-size:10px;">含缓存 ${an(F)}</span>`:""}
        </div>
        <div class="l4-kpi-card">
          <span class="l4-kpi-label">估算费用 / 步数</span>
          <strong class="l4-kpi-val mono">$${$.toFixed(4)}${P>0?` / $${P.toFixed(2)}`:""} · ${L.totalStepsExecuted}/${B.maxTotalSteps} 步</strong>
          <span class="text-faint" style="font-size:10px;">更新于 ${a(De(L.updatedAtUtc))}</span>
        </div>
      </div>

      <div class="l4-path-meta">
        ${B.workspacePath?`<div><span class="text-faint">只读工作区:</span> <code class="mono">${a(B.workspacePath)}</code></div>`:""}
        ${B.artifactsDirectory?`<div><span class="text-faint">产物目录:</span> <code class="mono">${a(B.artifactsDirectory)}</code></div>`:""}
      </div>

      ${$r(B.decisionBrief,m)}
      ${q}

      <div class="section">
        <div class="section-head"><h3>执行历史 (${w.length})</h3></div>
        <div class="wf-exec-list">${k||'<div class="text-faint" style="font-size:11.5px;">暂无步骤执行记录</div>'}</div>
      </div>
    `,l.querySelector("#wfdCopyIdBtn")?.addEventListener("click",()=>{Oe(L.runId,"已复制 wfd_* Run ID")}),l.querySelector("#wfdOpenTplBtn")?.addEventListener("click",()=>{I(),t.onOpenWorkflowStudio?.(L.workflowId)}),l.querySelectorAll("[data-jump-wfd]").forEach(d=>{d.onclick=()=>{let u=d.dataset.jumpWfd;u&&u!==p&&x(u)}}),l.querySelector("#wfdBriefModeMdBtn")?.addEventListener("click",()=>{m="md",C()}),l.querySelector("#wfdBriefModeJsonBtn")?.addEventListener("click",()=>{m="json",C()}),l.querySelector("#wfdCopyBriefBtn")?.addEventListener("click",()=>{let d=m==="json"?B.decisionBrief?.jsonPreview||B.decisionBrief?.markdownPreview||"":B.decisionBrief?.markdownPreview||B.decisionBrief?.jsonPreview||"";d&&Oe(d,"已复制 Decision Brief 预览内容")}),l.querySelector("#wfdCancelRunBtn")?.addEventListener("click",()=>{(async()=>{if(await Fe(`确定取消只读委派 ${L.runId} 吗？取消将级联中止其全部活跃下级子委派。`,"取消只读委派","确认取消",!0)){W=!0,C();try{let u=await e.cancelDelegation(L.runId,"用户在只读委派观测抽屉取消");A(`已取消委派 ${L.runId}（共中止 ${u.cancelledCount||1} 条运行）`),await D(L.runId)}catch(u){A(`取消委派失败：${u.message}`,{isError:!0})}finally{W=!1,n.classList.contains("hidden")||C()}}})()})},x=async B=>{p=B;let L=g,h=++f;M();try{let H=await e.getDelegation(B);if(L!==g||h!==f||p!==B)return;c=H,C()}catch(H){L===g&&h===f&&p===B&&(l.innerHTML=`<div class="banner banner-err">加载只读委派详情失败：${a(H.message)}</div>`)}},D=async B=>{let L=++g;try{let h=await e.listDelegations({limit:100});if(L!==g)return;v=Array.isArray(h?.runs)?h.runs:[],T(v),M();let H=B||(p&&v.some(F=>F.runId===p)?p:null)||v.find(F=>!F.isTerminal)?.runId||v[0]?.runId||null;H?await x(H):(p=null,c=null,C())}catch(h){if(L!==g)return;o.innerHTML=`<div class="banner banner-err">${a(h.message)}</div>`}},I=()=>{Te("delegatedWorkflowModal")};return We({id:"delegatedWorkflowModal",onClose:I}),s.onclick=I,r.onclick=()=>{D()},i.onchange=M,{async open(B){Re("delegatedWorkflowModal"),await D(B)},async refreshBadge(){let B=++R;try{let L=await e.listDelegations({activeOnly:!0,limit:50});if(B!==R)return;T(Array.isArray(L?.runs)?L.runs:[])}catch{}},async refreshIfOpen(){if(n.classList.contains("hidden"))await this.refreshBadge();else{if(W)return;await D()}},resetCaches(){g++,f++,R++,v=[],p=null,c=null},close:I}}function Sr(e){if(!e||typeof e!="object")return!1;let t=e;if(t.code==="STALE_REVISION")return!0;let n=typeof t.message=="string"?t.message:"";return t.status===409&&/STALE_REVISION|修订号已过期|expectedRevision/i.test(n)}function xr(e){if(!e||typeof e!="object")return!1;let t=e;if(t.code==="WORKSPACE_DIVERGED")return!0;let n=typeof t.message=="string"?t.message:"";return t.status===409&&/WORKSPACE_DIVERGED|工作区.*分叉|diverged/i.test(n)}async function ft(e,t){if(!Sr(e))return!1;let n=[];typeof e.expectedRevision=="number"&&n.push(`页面版本 r${e.expectedRevision}`),typeof e.currentRevision=="number"&&n.push(`当前最新 r${e.currentRevision}`);let s=n.length>0?`（${n.join(" → ")}）`:"",r=e.lastReason?`
最近变更原因：${e.lastReason}`:"",i=`「${t.actionLabel}」已被拦截：工单修订号已过期${s}。${r}

为防止覆盖并发修改或他人审批，系统禁止静默重试。请先刷新查看最新状态后再决定是否继续操作。`;return await Fe(i,"修订号冲突（409 STALE_REVISION）","刷新最新状态",!1)&&(await t.onRefresh(),A("已刷新至最新工单修订状态")),!0}async function ja(e,t){if(!xr(e))return!1;let n=Array.isArray(e.divergedFiles)?e.divergedFiles:[],s=n.slice(0,12),r=s.length>0?`

检测到分叉文件（${n.length} 个）：
${s.map(v=>`• ${v}`).join(`
`)}${n.length>s.length?`
… 以及其余 ${n.length-s.length} 个文件`:""}`:"",i=e.expectedFingerprint&&e.currentFingerprint?`
预期指纹：${e.expectedFingerprint.slice(0,12)} · 当前指纹：${e.currentFingerprint.slice(0,12)}`:"",o=`工作区在检查点 ${t.checkpointId} 之后存在未归属改动或人工修改（409 WORKSPACE_DIVERGED），默认已拒绝自动回滚以防误删。${i}${r}

如确认放弃上述分叉修改并强制回滚至 ${t.checkpointId}，请点击「强制回滚」。`;return await Fe(o,"工作区分叉冲突（409 WORKSPACE_DIVERGED）","强制回滚",!0)&&await t.onForceRollback(),!0}function Va(e,t){return(t.priority??0)-(e.priority??0)||e.id-t.id}function _a(e,t){if(e.length<=1)return{nodes:e.map(L=>({task:L,waveIndex:0,inSiblingDeps:[],indirectSiblingDeps:[],externalDeps:(L.dependencyIds||[]).filter(h=>h!==L.id),inCycle:!1})),waveCount:e.length>0?1:0,hasInternalDeps:!1,hasCycle:!1};let n=new Set(e.map(L=>L.id)),s=new Map(e.map(L=>[L.id,L])),r=new Map,i=new Map,o=new Map,l=new Map,v=new Map;for(let L of e)r.set(L.id,[]),i.set(L.id,[]),o.set(L.id,[]),l.set(L.id,0),v.set(L.id,[]);let p=new Map,c=(L,h)=>{let H=p.get(L);if(H)return H;if(h.has(L))return new Set;h.add(L);let F=new Set,z=t?.get(L);if(z)for(let G of z.dependencyIds||[])if(n.has(G))F.add(G);else for(let $ of c(G,h))F.add($);return h.delete(L),p.set(L,F),F},m=!1;for(let L of e){let h=new Set,H=r.get(L.id),F=i.get(L.id),z=o.get(L.id);for(let G of L.dependencyIds||[])if(G!==L.id){if(n.has(G))H.includes(G)||H.push(G),h.add(G);else if(z.includes(G)||z.push(G),t){let $=c(G,new Set);for(let P of $)P!==L.id&&!H.includes(P)&&!F.includes(P)&&(F.push(P),h.add(P))}}for(let G of h)m=!0,v.get(G).push(L.id),l.set(L.id,(l.get(L.id)||0)+1)}let g=new Map,f=[];for(let L of e)g.set(L.id,0),(l.get(L.id)||0)===0&&f.push(L);let R=()=>{f.sort((L,h)=>(g.get(L.id)||0)-(g.get(h.id)||0)||Va(L,h))};R();let W=[];for(;f.length>0;){let L=f.shift();W.push(L.id);let h=g.get(L.id)||0,H=!1;for(let F of v.get(L.id)||[]){let z=Math.max(g.get(F)||0,h+1);g.set(F,z);let G=(l.get(F)||0)-1;l.set(F,G),G===0&&(f.push(s.get(F)),H=!0)}H&&R()}let T=new Set(W),M=W.reduce((L,h)=>Math.max(L,g.get(h)||0),0),C=e.filter(L=>!T.has(L.id)),x=C.length>0;x&&C.sort((L,h)=>(l.get(L.id)||0)-(l.get(h.id)||0)||Va(L,h));let D=[];for(let L of W)D.push({task:s.get(L),waveIndex:g.get(L)||0,inSiblingDeps:r.get(L)||[],indirectSiblingDeps:i.get(L)||[],externalDeps:o.get(L)||[],inCycle:!1});let I=W.length>0?M+1:0;for(let L of C)D.push({task:L,waveIndex:I,inSiblingDeps:r.get(L.id)||[],indirectSiblingDeps:i.get(L.id)||[],externalDeps:o.get(L.id)||[],inCycle:!0});let B=D.length>0?Math.max(...D.map(L=>L.waveIndex))+1:0;return{nodes:D,waveCount:B,hasInternalDeps:m,hasCycle:x}}var Tr=25*1024*1024;function Hn(e){return!Number.isFinite(e)||e<0?"0 B":e<1024?`${e} B`:e<1024*1024?`${(e/1024).toFixed(1)} KB`:`${(e/(1024*1024)).toFixed(2)} MB`}function Ga(e){if(e.isImage)return"🖼";let t=(e.fileName||"").toLowerCase();return t.endsWith(".pdf")?"📕":/\.(zip|7z|tar|gz|rar)$/.test(t)?"🗜":/\.(json|yaml|yml|xml|csv|md|txt)$/.test(t)?"📄":/\.(cs|ts|js|py|gd|gdshader|html|css)$/.test(t)?"🧾":/\.(mp3|wav|ogg|flac)$/.test(t)?"🎵":/\.(mp4|webm|mov)$/.test(t)?"🎬":"📎"}function za(e){let t=(e.name||"").trim();if(t&&t.toLowerCase()!=="image.png"&&t.toLowerCase()!=="blob")return e;let n=new Date,s=[n.getFullYear(),String(n.getMonth()+1).padStart(2,"0"),String(n.getDate()).padStart(2,"0"),"_",String(n.getHours()).padStart(2,"0"),String(n.getMinutes()).padStart(2,"0"),String(n.getSeconds()).padStart(2,"0")].join(""),r=Ir(e.type,t),i=e.type?.startsWith("image/")?"screenshot":"attachment";return new File([e],`${i}_${s}${r}`,{type:e.type||"application/octet-stream"})}function Ir(e,t){let n=t.lastIndexOf(".");return n>0&&n<t.length-1?t.slice(n):{"image/png":".png","image/jpeg":".jpg","image/gif":".gif","image/webp":".webp","image/bmp":".bmp","image/svg+xml":".svg","application/pdf":".pdf","text/plain":".txt","application/json":".json"}[(e||"").toLowerCase()]||""}function vn(e){if(!e)return[];let t=[];if(e.items&&e.items.length>0)for(let n=0;n<e.items.length;n++){let s=e.items[n];if(s.kind==="file"){let r=s.getAsFile();r&&r.size>0&&t.push(za(r))}}else if(e.files&&e.files.length>0)for(let n=0;n<e.files.length;n++){let s=e.files[n];s&&s.size>0&&t.push(za(s))}return t}function Mr(e){if(!e?.files||e.files.length===0)return[];let t=[];for(let n=0;n<e.files.length;n++){let s=e.files[n];s&&s.size>0&&t.push(s)}return t}async function Wn(e,t,n){let s=[],r=n?.maxCount??50,i=n?.currentCount??0;for(let o of e){if(i>=r){A(`最多可附带 ${r} 个附件，已忽略超出部分`,{isError:!0});break}if(o.size<=0){A(`已跳过空文件：${o.name}`,{isError:!0});continue}if(o.size>Tr){A(`文件 ${o.name} 超过 25 MB 上限`,{isError:!0});continue}let l=await t.uploadAttachment(o,{taskId:n?.taskId});s.push(l),i++}return s}function Rs(e,t,n){if(!e||e.length===0)return"";let s=e.filter(p=>p.isImage),r=e.filter(p=>!p.isImage),i=!!n?.canDelete,o=n?.compact?"att-gallery-compact":"",l=s.length>0?`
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
    `}).join("")}function Br(e,t,n){if(!t||t.length===0)return;let s=new Map(t.map(r=>[r.id,r]));e.querySelectorAll("img[data-att-img-id]").forEach(r=>{let i=r.dataset.attImgId;if(!i)return;let o=s.get(i);if(!o||!o.isImage)return;let l=n.getCachedAttachmentPreviewUrl(o);if(l){r.getAttribute("src")!==l&&(r.src=l),r.parentElement?.querySelector(".att-img-loading")?.remove();return}r.dataset.loading!=="1"&&(r.dataset.loading="1",n.getAttachmentPreviewUrl(o).then(v=>{r.src=v,r.parentElement?.querySelector(".att-img-loading")?.remove()}).catch(()=>{let v=r.parentElement?.querySelector(".att-img-loading");v&&(v.textContent="预览失败")}))})}function yn(e,t,n,s){let r=new Map(t.map(i=>[i.id,i]));Br(e,t,n),e.querySelectorAll("[data-att-preview]").forEach(i=>{i.onclick=o=>{o.stopPropagation();let l=r.get(i.dataset.attPreview||"");l&&(l.isImage?Jt(l,n):n.downloadAttachment(l).catch(v=>A(`下载失败：${v.message}`)))}}),e.querySelectorAll("[data-att-copy-path]").forEach(i=>{i.onclick=o=>{o.stopPropagation();let l=r.get(i.dataset.attCopyPath||"");l&&Oe(l.storagePath,"已复制附件本地路径")}}),e.querySelectorAll("[data-att-download]").forEach(i=>{i.onclick=o=>{o.stopPropagation();let l=r.get(i.dataset.attDownload||"");l&&n.downloadAttachment(l).catch(v=>A(`下载失败：${v.message}`))}}),s?.onDelete&&e.querySelectorAll("[data-att-delete]").forEach(i=>{i.onclick=o=>{o.stopPropagation();let l=r.get(i.dataset.attDelete||"");l&&Promise.resolve(s.onDelete(l)).catch(v=>A(`删除失败：${v.message}`))}}),s?.onRemovePending&&e.querySelectorAll("[data-att-remove-pending]").forEach(i=>{i.onclick=o=>{o.stopPropagation();let l=r.get(i.dataset.attRemovePending||"");l&&Promise.resolve(s.onRemovePending(l)).catch(v=>A(`移除失败：${v.message}`))}})}var Ka=!1;function Jt(e,t,n){let s=document.getElementById("imageLightbox"),r=document.getElementById("lightboxImage"),i=document.getElementById("lightboxTitle"),o=document.getElementById("lightboxPath"),l=document.getElementById("lightboxCopyPathBtn"),v=document.getElementById("lightboxDownloadBtn"),p=document.getElementById("closeLightboxBtn");if(!s||!r||!i||!o)return;i.textContent=`${e.fileName} (${Hn(e.sizeBytes)})`,o.textContent=e.storagePath,r.alt=e.fileName;let c=n||t.getCachedAttachmentPreviewUrl(e);c?r.src=c:(r.removeAttribute("src"),t.getAttachmentPreviewUrl(e).then(g=>{r.src=g}).catch(g=>{A(`加载图片预览失败：${g.message}`)}));let m=()=>{Te("imageLightbox")};Ka||(Ka=!0,We({id:"imageLightbox",onClose:m})),p&&(p.onclick=m),l&&(l.onclick=()=>Oe(e.storagePath,"已复制图片本地路径")),v&&(v.onclick=()=>{t.downloadAttachment(e).catch(g=>A(`下载失败：${g.message}`))}),Re("imageLightbox")}function Qt(e,t){let n=0;e.ondragenter=s=>{s.preventDefault(),n++,e.classList.add("is-dragover")},e.ondragover=s=>{s.preventDefault(),s.dataTransfer&&(s.dataTransfer.dropEffect="copy")},e.ondragleave=s=>{s.preventDefault(),n=Math.max(0,n-1),n===0&&e.classList.remove("is-dragover")},e.ondrop=s=>{s.preventDefault(),n=0,e.classList.remove("is-dragover");let r=Mr(s.dataTransfer);r.length>0&&t(r)}}var K={mountedTaskId:null,commitInspectCache:new Map,archivedSubtasksExpandedByParent:new Set,pendingMsgAttachmentsByTask:new Map,msgUploadingCount:0,workflowRunCache:new Map,workflowRunLastFetchAt:new Map,workflowAnalyticsCache:new Map,workflowAnalyticsError:new Map,workflowAnalyticsLastFetchAt:new Map,workflowPreviewCache:new Map,workflowApprovalCache:new Map,workflowApprovalError:new Map,workflowFetchInFlight:new Set,workflowApprovalDraftByRun:new Map,workflowRetryModeByTask:new Map,manualCompleteSummaryDraftByTask:new Map,manualCommitHashDraftByTask:new Map,manualAssistInstructionDraftByTask:new Map,manualAssistAdapterByTask:new Map,manualAssistExpandedByTask:new Set,governanceDetailCache:new Map,governanceFetchInFlight:new Set,checkpointsCache:new Map,checkpointsFetchInFlight:new Set,checkpointsOpenByTask:new Set,steeringCache:new Map,steeringFetchInFlight:new Set,steeringLastFetchAt:new Map,currentTaskRevisionById:new Map,lastRenderedHumanSlotKey:"",detailRuntimeCanvas:null,detailWfViewMode:"graph",foldOpenByKey:new Map,reopenFormOpenByTask:new Set,reopenReasonDraftByTask:new Map,reopenResumeByTask:new Map};function wt(e,t,n=!1){let s=`${e}:${t}`;return K.foldOpenByKey.has(s)?!!K.foldOpenByKey.get(s):n}function vt(e,t,n){K.foldOpenByKey.set(`${e}:${t}`,n)}function Ds(e){K.checkpointsOpenByTask.add(e),K.checkpointsCache.delete(e)}function bn(){K.detailRuntimeCanvas&&(K.detailRuntimeCanvas.destroy(),K.detailRuntimeCanvas=null)}function Yt(e,t){return`${e}:${t?.run?.currentExecutionId||t?.run?.currentStepId||""}`}function wn(e){let t=`${e}:`;for(let s of[...K.workflowApprovalCache.keys()])(s===e||s.startsWith(t))&&K.workflowApprovalCache.delete(s);for(let s of[...K.workflowApprovalError.keys()])(s===e||s.startsWith(t))&&K.workflowApprovalError.delete(s);let n=K.workflowRunCache.get(e);n&&n.pendingApproval&&K.workflowRunCache.set(e,{...n,pendingApproval:null})}function Hs(){K.mountedTaskId=null,K.msgUploadingCount=0,K.lastRenderedHumanSlotKey="",bn()}function Ws(){K.commitInspectCache.clear(),K.archivedSubtasksExpandedByParent.clear(),K.pendingMsgAttachmentsByTask.clear(),K.workflowRunCache.clear(),K.workflowRunLastFetchAt.clear(),K.steeringCache.clear(),K.steeringFetchInFlight.clear(),K.steeringLastFetchAt.clear(),K.workflowAnalyticsCache.clear(),K.workflowAnalyticsError.clear(),K.workflowAnalyticsLastFetchAt.clear(),K.workflowPreviewCache.clear(),K.workflowApprovalCache.clear(),K.workflowApprovalError.clear(),K.workflowApprovalDraftByRun.clear(),K.workflowRetryModeByTask.clear(),K.manualCompleteSummaryDraftByTask.clear(),K.manualCommitHashDraftByTask.clear(),K.manualAssistInstructionDraftByTask.clear(),K.manualAssistAdapterByTask.clear(),K.manualAssistExpandedByTask.clear(),K.governanceDetailCache.clear(),K.governanceFetchInFlight.clear(),K.checkpointsCache.clear(),K.checkpointsFetchInFlight.clear(),K.checkpointsOpenByTask.clear(),K.currentTaskRevisionById.clear(),K.lastRenderedHumanSlotKey="",K.foldOpenByKey.clear(),K.reopenFormOpenByTask.clear(),K.reopenReasonDraftByTask.clear(),K.reopenResumeByTask.clear()}function Fs(){if(K.mountedTaskId===null)return!1;if(K.msgUploadingCount>0)return!0;let e=K.pendingMsgAttachmentsByTask.get(K.mountedTaskId);if(e&&e.length>0)return!0;let t=document.getElementById("msgContent");return!!(t&&t.value.trim().length>0)}function Xt(e,t,n){let s=document.getElementById("detailSlotCheckpoints");if(!s)return;let r=e.detail.task,i=K.checkpointsOpenByTask.has(r.id),o=K.checkpointsCache.get(r.id);i&&!o&&!K.checkpointsFetchInFlight.has(r.id)&&(K.checkpointsFetchInFlight.add(r.id),t.listCheckpoints(r.id).then(p=>{K.checkpointsCache.set(r.id,Array.isArray(p?.checkpoints)?p.checkpoints:[]),K.mountedTaskId===r.id&&Xt(e,t,n)}).catch(()=>{K.checkpointsCache.set(r.id,[]),K.mountedTaskId===r.id&&Xt(e,t,n)}).finally(()=>{K.checkpointsFetchInFlight.delete(r.id)}));let l=o||[],v=r.executionMode==="PlanOnly";s.innerHTML=`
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
  `,s.querySelector("#actToggleCheckpoints")?.addEventListener("click",()=>{K.checkpointsOpenByTask.has(r.id)?K.checkpointsOpenByTask.delete(r.id):K.checkpointsOpenByTask.add(r.id),Xt(e,t,n)}),s.querySelector("#actRefreshCheckpoints")?.addEventListener("click",()=>{K.checkpointsCache.delete(r.id),Xt(e,t,n)}),s.querySelector("#actSaveCheckpoint")?.addEventListener("click",()=>{let c=document.getElementById("detailCheckpointLabelInput")?.value.trim()||void 0;(async()=>{try{await t.saveCheckpoint(r.id,c),K.checkpointsCache.delete(r.id),A(`工单 #${r.id} 已保存检查点`),Xt(e,t,n)}catch(m){A(`保存检查点失败：${m.message}`)}})()}),s.querySelectorAll("[data-rollback-cp]").forEach(p=>{p.addEventListener("click",()=>{let c=p.dataset.rollbackCp||"";c&&(p.disabled=!0,(async()=>{try{await t.rollbackCheckpoint(r.id,c,!1),K.checkpointsCache.delete(r.id),A(`工单 #${r.id} 已回滚至检查点 ${c}`),await n.onRefresh()}catch(m){await ja(m,{checkpointId:c,onForceRollback:async()=>{await t.rollbackCheckpoint(r.id,c,!0),K.checkpointsCache.delete(r.id),A(`工单 #${r.id} 已强制回滚至检查点 ${c}`),await n.onRefresh()}})||await ft(m,{actionLabel:`回滚工单 #${r.id} 检查点 ${c}`,onRefresh:()=>n.onRefresh()})||A(`回滚检查点失败：${m.message}`),p.disabled=!1}})())})})}function Ja(e){if(!e)return"";if(e==="default")return' <span class="tag" title="跟随当前仓库/用户默认模型配置，默认项修改时未开始工单会自动同步">跟随默认</span>';if(e.startsWith("tier:")){let t=e.slice(5).toUpperCase();return` <span class="tag tag-plan" title="跟随用户 ${a(t)} 模型档位配置，档位修改时未开始工单会自动同步">${a(t)} 档位</span>`}return""}function Os(e,t,n){let s=t.get(e);if(!s)return`<span class="dep-pill ${n?"dep-pill-ext":""}" data-dep-jump="${e}">${n?"↗ ":"← "}#${e}</span>`;let r=s.status==="Done",i=r?"dep-pill-done":n?"dep-pill-ext":"dep-pill-wait",o=r?"✓":n?"↗":"⏳";return`<span class="dep-pill ${i}" data-dep-jump="${s.id}" title="${a(`#${s.id} [${st[s.status]||s.status}] ${s.title}`)}">${o} #${s.id}</span>`}function Qa(e){if(!e||e.length===0)return"";let t=Date.now(),n=e.map(o=>{let l=new Date(o.startedAtUtc).getTime(),v=o.endedAtUtc?new Date(o.endedAtUtc).getTime():t;return{span:o,sec:Math.max(.5,(v-l)/1e3)}}),s=n.reduce((o,l)=>o+l.sec,0)||1,r=n.map(({span:o,sec:l})=>{let v=l/s*100,p=mn[o.status]||"#64748b",c=`${st[o.status]||o.status}（第${o.attempt}次）：${Ke(l)}`;return`<div style="width:${v.toFixed(2)}%;background:${p};height:100%;" title="${a(c)}"></div>`}).join(""),i=n.map(({span:o,sec:l})=>`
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
  `}function Fn(e,t,n){let s=document.getElementById("detailSlotPendingGov"),r=document.getElementById("detailSlotGovernance");if(!r)return;let i=e.detail.task,o=e.detail.governance,l=o?.pendingExpandCount??0;if(!!!(o&&(l>0||(o.scopeRevision??0)>0||(o.excludedScopeCount??0)>0||["Done","Cancelled","Failed"].includes(i.status)))){K.governanceDetailCache.delete(i.id),s&&(s.innerHTML=""),r.innerHTML="";return}let p=K.governanceDetailCache.get(i.id);!p&&!K.governanceFetchInFlight.has(i.id)&&(K.governanceFetchInFlight.add(i.id),t.getTaskGovernance(i.id).then(D=>{K.governanceDetailCache.set(i.id,D),K.mountedTaskId===i.id&&Fn(e,t,n)}).catch(()=>{}).finally(()=>{K.governanceFetchInFlight.delete(i.id)}));let c=p?.scopeRevisions||[],m=p?p.pendingScopeRevisions&&p.pendingScopeRevisions.length>0?p.pendingScopeRevisions:c.filter(D=>D.status==="Pending"):[],g=c.filter(D=>D.status!=="Pending");if(l<=0&&m.length===0&&g.length===0){s&&(s.innerHTML=""),r.innerHTML="";return}let f=D=>{let I=ka[D]||D;return`<span class="tag ${D==="Approved"?"tag-hash":D==="Pending"?"tag-warn":D==="Rejected"?"tag-err":""}">${a(I)}</span>`},R=l>0||m.length>0?`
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
    `:"";s?(s.innerHTML=R,r.innerHTML=T):r.innerHTML=R+T;let M=document.getElementById("detailGovHistoryFold");M&&M.addEventListener("toggle",()=>vt(i.id,"gov_history",M.open));let C=D=>{document.getElementById(D)?.addEventListener("click",()=>{K.governanceDetailCache.delete(i.id),Fn(e,t,n)})};C("actRefreshGovScope"),C("actRefreshGovHistory");let x=s||r;x.querySelectorAll("[data-approve-scope-id]").forEach(D=>{D.addEventListener("click",()=>{let I=Number(D.dataset.approveScopeId),B=x.querySelector(`[data-override-scope-id="${I}"]`),L=x.querySelector(`[data-approval-text-id="${I}"]`),h=!!B?.checked,F=L?.value.trim()||""||(h?"人工在看板 UI 批准黑名单精确豁免":void 0);D.disabled=!0,(async()=>{try{await t.approveExpandScope(i.id,{pendingRevisionId:I,allowExcludedOverride:h,...F?{approvalText:F}:{},expectedRevision:i.revision}),K.governanceDetailCache.delete(i.id),A(`工单 #${i.id} 扩范围申请 #${I} 已批准${h?"（含黑名单精确豁免）":""}`),await n.onRefresh()}catch(z){await ft(z,{actionLabel:`批准工单 #${i.id} 扩范围申请 #${I}`,onRefresh:async()=>{K.governanceDetailCache.delete(i.id),await n.onRefresh()}})||A(`批准扩范围失败：${z.message}`),D.disabled=!1}})()})})}function is(e,t,n,s,r){let i=document.getElementById("detailSlotHuman");if(!i)return;let o=e.detail.task;if(o.executionMode!=="Manual"){i.innerHTML="",K.lastRenderedHumanSlotKey="";return}let l=i.querySelector("#humanCompleteSummary");l&&K.manualCompleteSummaryDraftByTask.set(o.id,l.value);let v=i.querySelector("#humanCompleteCommit");v&&K.manualCommitHashDraftByTask.set(o.id,v.value);let p=i.querySelector("#humanAssistInstruction");p&&K.manualAssistInstructionDraftByTask.set(o.id,p.value);let c=i.querySelector("#humanAssistAdapter");c&&K.manualAssistAdapterByTask.set(o.id,c.value);let g=(Array.isArray(e.detail.prerequisites)?e.detail.prerequisites:[]).filter(y=>y.status!=="Done"&&y.status!=="Cancelled"),f=o.status==="Done"||o.status==="Cancelled",R=o.status==="Waiting"&&o.waitKind==="HumanAction",W=!f&&(R||o.status==="Failed"),T=K.manualAssistExpandedByTask.has(o.id),M=s.adapters||[],C=JSON.stringify({id:o.id,status:o.status,waitKind:o.waitKind,desc:o.description,sessionId:o.sessionId||"",sessionTitle:o.sessionTitle||"",openHint:r||"",unmetIds:g.map(y=>y.taskId),assistExpanded:T,adapters:M.map(y=>`${y.name}:${y.isAvailable?1:0}`)});if(C===K.lastRenderedHumanSlotKey&&i.children.length>0)return;K.lastRenderedHumanSlotKey=C;let x=o.description?.trim()?Gt(o.description):'<p class="text-muted">（未填写操作说明，可点击上方「编辑工单」补充面向人类的 Markdown 指引）</p>',D=K.manualCompleteSummaryDraftByTask.get(o.id)??"",I=K.manualCommitHashDraftByTask.get(o.id)??"",B=K.manualAssistInstructionDraftByTask.get(o.id)??"",L=K.manualAssistAdapterByTask.get(o.id)??"",h=[`<option value=""${L?"":" selected"}>跟随当前仓库/用户默认环境</option>`,...M.map(y=>{let O=y.displayName||y.name;return`<option value="${a(y.name)}"${L===y.name?" selected":""}>${a(O)}（${y.isAvailable?"就绪":"未连"}）</option>`})].join(""),H=R?"👤 已就绪 · 等待您人工处理并确认完成":o.status==="Blocked"?`⏳ 等待前置完成（${g.map(y=>`#${y.taskId}`).join("、")||"前置未就绪"}）`:o.status==="Draft"?"📝 草稿状态 · 发布后按前置依赖自动流转":o.status==="Failed"?"⚠️ 当前处于需介入状态 · 可处理后确认完成或重新激活":"",F=o.sessionId?`
      <div class="text-muted" style="font-size:11.5px;display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
        <span>最近协助会话：<strong>${a(o.sessionTitle||o.sessionId)}</strong></span>
        ${r?`<code style="font-size:11px;">${a(r)}</code><button type="button" class="btn btn-xs" id="humanCopyAssistSessionBtn">复制</button>`:""}
      </div>
    `:"",z=f?"":`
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
      <div class="md-body human-guide-body" id="humanGuideMarkdownBody">${x}</div>
    </div>
    ${z}
  `;let G=i.querySelector("#humanGuideMarkdownBody");G&&G.querySelectorAll("a.md-rel-link").forEach(y=>{y.onclick=O=>{O.preventDefault();let _=y.dataset.mdRelLink;_&&n.onOpenDocument({taskId:o.id,taskTitle:o.title,relativePath:_,readOnly:f||!!o.isArchived})}});let $=i.querySelector("#humanCompleteSummary");$&&($.oninput=()=>K.manualCompleteSummaryDraftByTask.set(o.id,$.value));let P=i.querySelector("#humanCompleteCommit");P&&(P.oninput=()=>K.manualCommitHashDraftByTask.set(o.id,P.value));let w=i.querySelector("#humanAssistInstruction");w&&(w.oninput=()=>K.manualAssistInstructionDraftByTask.set(o.id,w.value));let j=i.querySelector("#humanAssistAdapter");j&&(j.onchange=()=>K.manualAssistAdapterByTask.set(o.id,j.value));let k=i.querySelector("#humanCopyAssistSessionBtn");k&&r&&(k.onclick=()=>Oe(r,"已复制协助会话标识"));let q=i.querySelector("#humanAssistToggleBtn");q&&(q.onclick=()=>{K.manualAssistExpandedByTask.has(o.id)?K.manualAssistExpandedByTask.delete(o.id):K.manualAssistExpandedByTask.add(o.id),is(e,t,n,s,r)});let d=i.querySelector("#humanCompleteBtn");d&&(d.onclick=()=>{(async()=>{let y=($?.value||"").trim()||"人工确认完成",O=(P?.value||"").trim()||void 0;d.disabled=!0,d.textContent="提交中...";try{await t.completeTask(o.id,y,O),K.manualCompleteSummaryDraftByTask.delete(o.id),K.manualCommitHashDraftByTask.delete(o.id),K.manualAssistExpandedByTask.delete(o.id),K.lastRenderedHumanSlotKey="",A(`人工参与工单 #${o.id} 已确认完成，已解锁下游工单`),await n.onRefresh()}catch(_){A(`确认完成失败：${_.message}`),d.disabled=!1,d.textContent="✓ 确认完成并解锁下游"}})()});let u=i.querySelector("#humanAssistLaunchBtn");u&&(u.onclick=()=>{(async()=>{let y=(w?.value||"").trim()||void 0,O=(j?.value||"").trim()||void 0;u.disabled=!0,u.textContent="正在拉起会话...";try{let _=await t.launchAssistSession(o.id,{instruction:y,adapterName:O});K.manualAssistInstructionDraftByTask.delete(o.id),K.lastRenderedHumanSlotKey="",A(`已拉起 AI 协助会话：${_.sessionTitle||_.sessionId}（${_.adapterName}）`),await n.onRefresh()}catch(_){A(`拉起 AI 协助会话失败：${_.message}`),u.disabled=!1,u.textContent="🚀 立即拉起 AI 协助会话"}})()})}function Er(e){return e.consumedAtUtc?e.deliveryChannel==="live_delivered"?'<span class="tag tag-hash">已即时投递</span>':`<span class="tag tag-hash">已消费${e.consumedByStepExecutionId?` · ${a(e.consumedByStepExecutionId)}`:""}</span>`:e.deliveryChannel==="degraded_to_step_boundary"?'<span class="tag tag-warn">已降级排队（下一步生效）</span>':'<span class="tag tag-warn">已排队（下一步生效）</span>'}function Za(e,t,n){let s=document.getElementById("steerTaskForm");s&&(s.onsubmit=r=>{r.preventDefault(),(async()=>{let i=document.getElementById("steerContent"),o=document.getElementById("steerLiveCheck"),l=i?.value.trim()||"";if(!l){A("请输入补充指令内容");return}try{let v=!!o?.checked,p=K.currentTaskRevisionById.get(e),c=await t.steerTask(e,{content:l,live:v,deliveryMode:v?"LiveIfSupported":"NextStepBoundary",author:"human",expectedRevision:p});i&&(i.value=""),K.steeringCache.delete(e),K.steeringLastFetchAt.delete(e),c.liveDelivered?A(`补充指令 #${c.note.id} 已即时追发至活跃会话`):c.degradedToQueue?A(`即时追发已安全降级排队：${c.degradationReason||"将在下一步骤边界注入"}`):A(`补充指令 #${c.note.id} 已排队（r${c.revisionAfter}），将在下一步生效`),await n.onRefresh()}catch(v){if(await ft(v,{actionLabel:`向工单 #${e} 追加补充指令`,onRefresh:()=>n.onRefresh()}))return;A(`发送补充指令失败：${v.message}`)}})()})}function qs(e,t){let n=document.getElementById("detailSteeringSection"),s=document.getElementById("detailSteeringHeading"),r=document.getElementById("detailSteeringMeta"),i=document.getElementById("detailSteeringCapHint"),o=document.getElementById("detailSteeringList"),l=document.getElementById("steerTaskForm");if(!n||!s||!r||!i||!o)return;let v=e.status==="Done"||e.status==="Cancelled"||!!e.isArchived,p=K.steeringCache.get(e.id),c=Date.now(),m=K.steeringLastFetchAt.get(e.id)??0;!K.steeringFetchInFlight.has(e.id)&&(!p||c-m>=5e3)&&(K.steeringFetchInFlight.add(e.id),K.steeringLastFetchAt.set(e.id,c),t.listSteeringNotes(e.id).then(R=>{K.steeringCache.set(e.id,R),K.mountedTaskId===e.id&&qs(e,t)}).catch(()=>{}).finally(()=>{K.steeringFetchInFlight.delete(e.id)}));let g=p?.notes??[],f=p?.pendingCount??g.filter(R=>!R.consumedAtUtc).length;if(v&&g.length===0){n.classList.add("hidden");return}if(n.classList.remove("hidden"),n instanceof HTMLDetailsElement){let R=wt(e.id,"steering",f>0);n.open!==R&&(n.open=R),n.dataset.foldBound||(n.dataset.foldBound="1",n.addEventListener("toggle",()=>{K.mountedTaskId!==null&&vt(K.mountedTaskId,"steering",n.open)}))}s.textContent=f>0?`补充指令（下一步生效 · 待消费 ${f}）`:`补充指令（下一步生效 · 共 ${g.length}）`,r.textContent=p?.adapterName?`${p.adapterName}${p.supportsLiveSteering?" · 支持即时追发":" · 仅步骤边界安全排队"}`:"",p&&p.supportsLiveSteering===!1&&p.steeringDegradationReason?i.textContent=`ℹ ${p.steeringDegradationReason}`:p&&p.supportsLiveSteering?i.textContent="默认在下一步骤边界注入动态尾部（不破坏 Prefix Cache）；勾选即时追发可尝试原地投递活跃会话。":i.textContent="追加的纠偏指令默认在下一步骤边界自动注入动态尾部，无需取消或重启当前步骤。",l&&l.classList.toggle("hidden",v),o.innerHTML=g.length>0?g.map(R=>`
        <div class="msg-item ${R.consumedAtUtc?"":"msg-unread"}">
          <div class="msg-head">
            <span><strong>${a(R.author||"human")}</strong> · <span class="tag">#${R.id} · r${R.baseRevision}</span> ${Er(R)}</span>
            <span class="text-muted">${De(R.createdAtUtc)}</span>
          </div>
          <div class="msg-body">${a(R.content)}</div>
        </div>
      `).join(""):'<div class="text-muted">暂无运行中补充指令</div>'}function $t(e){let t=(e||"agent").trim().toLowerCase();return t==="approval"||t==="verify"||t==="decision"||t==="deliver"||t==="publish"||t==="subflow"||t==="parallel"?t:"agent"}function kn(e){return e==="$escalate"||e==="$fail"}function rs(e,t,n){if(n)return n;if(t)return t;switch(e){case"onApprove":case"OnApprove":return"批准";case"onReject":case"OnReject":return"驳回";case"onPass":case"OnPass":return"通过";case"onFail":case"OnFail":return"失败";case"onMergeFail":case"OnMergeFail":return"合入失败";case"onMaxIterations":case"OnMaxIterations":return"超限";case"onBudgetExceeded":case"OnBudgetExceeded":return"超预算";case"Skip":case"skip":return"跳过";default:return""}}function eo(e,t){let n=e.toLowerCase(),s=(t||"").toLowerCase();return n==="onreject"||n==="onfail"||n==="onmergefail"||s==="fail"?{isHappy:!1,isFail:!0}:n==="next"||n==="onapprove"||n==="onpass"||s==="pass"||n==="subflowexit"?{isHappy:!0,isFail:!1}:{isHappy:!1,isFail:!1}}function to(e){if(!e)return 0;let t=0;return e.exitConditions?.checks?.length&&(t+=e.exitConditions.checks.length),e.checks?.length&&(t+=e.checks.length),e.check?.checks?.length&&(t+=e.check.checks.length),t}function no(e,t=[],n={}){let s=Array.isArray(e.steps)?e.steps:[],r=new Set(s.map(C=>C.id)),i=new Set((e.exits||[]).map(C=>C.trim()).filter(Boolean)),o=new Map,l=new Map;for(let C of t){if(!C.stepId)continue;let x=C.stepId.split("/")[0];C.isWarning?l.set(x,(l.get(x)||0)+1):o.set(x,(o.get(x)||0)+1)}let v=[],p=[],c=0,m=(C,x,D,I,B,L,h,H=!1)=>{let F=(D||"").trim();if(!F)return;if(kn(F)){C.escapeBadges.push({label:I==="onMaxIterations"?`超限→${F}`:`${rs(I,B,h)||I}→${F}`,target:F,kind:F==="$escalate"?"escalate":"fail"});return}if(e.kind?.toLowerCase()==="subflow"&&i.has(F)&&!r.has(F)){C.escapeBadges.push({label:`出口:${F}`,target:F,kind:"max_iter"});return}if(I==="onMaxIterations"){C.escapeBadges.push({label:`超限→${F}`,target:F,kind:"max_iter"});return}if(!r.has(F))return;let{isHappy:z,isFail:G}=eo(I,L);p.push({id:`e_${c++}_${x}_${F}`,from:x,to:F,kind:I,label:rs(I,B,h),branchName:B||null,exitName:h||null,isHappy:z,isFail:G,isLoopEdge:!1,maxIterations:C.maxIterations,startsNewRound:H})};for(let C of s){let x=$t(C.kind),D=(C.mode||"").trim().toLowerCase(),I=x==="parallel"?(C.parallelBranches||[]).map(L=>({id:L.id,compiledId:`${C.id}/${L.id}`,title:L.title||null,model:L.model||e.defaults?.model||null,adapter:L.adapter||e.defaults?.adapter||null,when:L.when||null})):void 0,B={id:C.id,label:C.title?.trim()||C.id,kind:x,isEntry:C.id===e.entry,isTerminal:x==="deliver",model:C.model||e.defaults?.model||null,workspace:C.workspace||e.defaults?.workspace||null,session:C.session||e.defaults?.session||null,skills:(C.skills&&C.skills.length>0?C.skills:e.defaults?.skills)||[],exitCheckCount:to(C),verifyMode:x==="verify"?C.verifyMode||D||"test_queue":null,deliverMode:x==="deliver"?C.deliverMode||D||"auto":null,publishMode:x==="publish"?C.publishMode||D||"push_branch":null,targetBranch:C.targetBranch||null,when:C.when||null,uses:C.uses||null,joinMode:x==="parallel"?C.joinMode||"all":null,parallelBranches:I,parallelBranchIds:I?.map(L=>L.compiledId),checkpoint:C.checkpoint&&C.checkpoint.toLowerCase()!=="none"?C.checkpoint:null,includeDiff:C.includeDiff&&C.includeDiff.toLowerCase()!=="none"?C.includeDiff:null,resourceLock:C.resourceLock?.trim()||null,maxIterations:C.maxIterations??null,onMaxIterations:C.onMaxIterations||null,escapeBadges:[],danglingEdges:n[C.id]||[],errorCount:o.get(C.id)||0,warningCount:l.get(C.id)||0};if(C.onMaxIterations&&m(B,C.id,C.onMaxIterations,"onMaxIterations"),x==="agent"||x==="parallel")m(B,C.id,C.next,"next");else if(x==="approval")m(B,C.id,C.onApprove,"onApprove"),m(B,C.id,C.onReject,"onReject");else if(x==="verify"||x==="publish")m(B,C.id,C.onPass,"onPass"),m(B,C.id,C.onFail,"onFail");else if(x==="decision")for(let L of C.branches||[])m(B,C.id,L.target,"decisionBranch",L.name,L.role,null,!!L.startsNewRound);else if(x==="deliver")m(B,C.id,C.onMergeFail,"onMergeFail");else if(x==="subflow"){for(let[L,h]of Object.entries(C.exits||{}))m(B,C.id,h,"subflowExit",null,L==="fail"?"fail":"pass",L);C.next&&Object.keys(C.exits||{}).length===0&&m(B,C.id,C.next,"next")}v.push(B)}let g=new Map;for(let C of p){let x=g.get(C.from)||[];x.push(C),g.set(C.from,x)}for(let C of g.values())C.sort((x,D)=>x.isHappy===D.isHappy?0:x.isHappy?-1:1);let f=new Set,R=new Set,W=[],T=new Map,M=C=>{f.add(C),R.add(C),W.push(C);for(let x of g.get(C)||[])if(R.has(x.to)){x.isLoopEdge=!0,x.isBoundedLoopEdge=!!x.maxIterations;let D=W.indexOf(x.to);if(D>=0){let I=new Set(W.slice(D));for(let B of I){let L=T.get(B)||new Set;for(let h of I)L.add(h);T.set(B,L)}}}else f.has(x.to)||M(x.to);W.pop(),R.delete(C)};e.entry&&r.has(e.entry)&&M(e.entry);for(let C of v)f.has(C.id)||M(C.id);return{entryId:e.entry||v[0]?.id||"",nodes:v,edges:p,subflowDomains:[],loopCycleMap:T}}function on(e,t,n=[]){let s=new Map;for(let g of t?.steps||[])s.set(g.id,g);let r=new Map;for(let g of e.subflowDomains||[])r.set(g.domainId,g);let i=new Map,o=new Map;for(let g of n)g.stepId&&(g.isWarning?o.set(g.stepId,(o.get(g.stepId)||0)+1):i.set(g.stepId,(i.get(g.stepId)||0)+1));let l=new Map,v=[];for(let g of e.nodes||[]){let f=s.get(g.id)||(g.localStepId?s.get(g.localStepId):void 0),R=$t(g.kind),W=g.subflowDomainId?r.get(g.subflowDomainId):void 0,T=new Map((f?.parallelBranches||[]).map(D=>[D.id,D])),M=g.parallelBranchIds&&g.parallelBranchIds.length>0?g.parallelBranchIds:(f?.parallelBranches||[]).map(D=>`${g.id}/${D.id}`),C=R==="parallel"?M.map(D=>{let I=D.includes("/")?D.slice(D.lastIndexOf("/")+1):D,B=T.get(I);return{id:I,compiledId:D,title:B?.title||null,model:B?.model||t?.defaults?.model||null,adapter:B?.adapter||t?.defaults?.adapter||null,when:B?.when||null}}):void 0,x={id:g.id,label:g.title||g.label||g.localStepId||g.id,kind:R,isEntry:g.isEntry||g.id===e.entryStepId,isTerminal:g.isTerminal||R==="deliver",model:f?.model||t?.defaults?.model||null,workspace:g.workspace||f?.workspace||null,session:g.session||f?.session||null,skills:f?.skills||[],exitCheckCount:to(f),verifyMode:g.verifyMode||null,deliverMode:g.deliverMode||null,publishMode:g.publishMode||null,targetBranch:f?.targetBranch||null,when:g.when||f?.when||null,joinMode:R==="parallel"?g.joinMode||f?.joinMode||"all":null,parallelBranches:C,parallelBranchIds:R==="parallel"?M:void 0,checkpoint:g.checkpoint||(f?.checkpoint&&f.checkpoint.toLowerCase()!=="none"?f.checkpoint:null),includeDiff:g.includeDiff||(f?.includeDiff&&f.includeDiff.toLowerCase()!=="none"?f.includeDiff:null),resourceLock:g.resourceLock||f?.resourceLock||null,maxIterations:g.maxIterations??null,onMaxIterations:g.onMaxIterations||null,subflowDomainId:g.subflowDomainId||null,subflowRef:W?.subflowRef||null,escapeBadges:[],danglingEdges:[],errorCount:i.get(g.id)||0,warningCount:o.get(g.id)||0};v.push(x),l.set(x.id,x)}let p=[],c=0;for(let g of e.edges||[]){let f=l.get(g.fromStepId);if(!f)continue;let R=(g.kind||"").toLowerCase();if(R==="onmaxiterations"||R==="onbudgetexceeded"||kn(g.toStepId)){let M=g.toStepId,C=R==="onmaxiterations"?`超限→${M}`:R==="onbudgetexceeded"?`超预算→${M}`:`${rs(g.kind,g.branchName,g.sourceSubflowExit)||g.kind}→${M}`;f.escapeBadges.some(x=>x.label===C)||f.escapeBadges.push({label:C,target:M,kind:M==="$escalate"?"escalate":M==="$fail"?"fail":"max_iter"});continue}if(!l.has(g.toStepId))continue;let{isHappy:W,isFail:T}=eo(g.kind,g.decisionRole);p.push({id:`pe_${c++}_${g.fromStepId}_${g.toStepId}`,from:g.fromStepId,to:g.toStepId,kind:g.kind,label:rs(g.kind,g.branchName,g.sourceSubflowExit),branchName:g.branchName||null,exitName:g.sourceSubflowExit||null,isHappy:W,isFail:T,isLoopEdge:!!g.isLoopEdge,isBoundedLoopEdge:!!g.isBoundedLoopEdge,maxIterations:g.maxIterations??f.maxIterations,startsNewRound:!!g.startsNewRound})}let m=new Map;for(let g of e.loopBoundaries||[]){let f=new Set(g.cycleStepIds||[g.stepId]);for(let R of f){let W=m.get(R)||new Set;for(let T of f)W.add(T);m.set(R,W)}}return{entryId:e.entryStepId||v[0]?.id||"",nodes:v,edges:p,subflowDomains:e.subflowDomains||[],loopCycleMap:m}}function Pr(e){let t=76;if(!!(e.model||e.skills&&e.skills.length>0||e.exitCheckCount&&e.exitCheckCount>0||e.targetBranch||e.verifyMode||e.deliverMode||e.publishMode||e.joinMode||e.checkpoint||e.includeDiff||e.resourceLock||e.uses||e.when)&&(t+=22),e.kind==="parallel"){let s=Math.min(6,e.parallelBranches?.length||e.parallelBranchIds?.length||0);s>0&&(t+=s*20+10)}return(e.escapeBadges.length>0||e.danglingEdges.length>0)&&(t+=20),t}function so(e,t="TD"){let n=t==="TD"?224:210,s=t==="TD"?56:72,r=t==="TD"?42:34,i=36,o=36,l=e.nodes;if(l.length===0)return{direction:t,width:320,height:180,nodes:[],edges:[],subflowBoxes:[],nodeMap:new Map,loopCycleMap:e.loopCycleMap};let v=e.edges.filter(S=>!S.isLoopEdge&&S.from!==S.to),p=e.edges.filter(S=>S.isLoopEdge||S.from===S.to),c=new Map,m=new Map;for(let S of l)c.set(S.id,[]),m.set(S.id,[]);for(let S of v)c.get(S.from)?.push(S),m.get(S.to)?.push(S);let g=new Map;for(let S of l)g.set(S.id,(m.get(S.id)||[]).length);let f=new Map,R=[];e.entryId&&g.get(e.entryId)===0&&(R.push(e.entryId),f.set(e.entryId,0));for(let S of l)S.id!==e.entryId&&(g.get(S.id)||0)===0&&(R.push(S.id),f.set(S.id,0));if(R.length===0){let S=e.entryId||l[0].id;R.push(S),f.set(S,0)}let W=new Set,T=0;for(;T<R.length;){let S=R[T++];if(W.has(S))continue;W.add(S);let V=f.get(S)??0;for(let Q of c.get(S)||[]){let se=f.get(Q.to)??-1;V+1>se&&f.set(Q.to,V+1);let U=(g.get(Q.to)||1)-1;g.set(Q.to,U),U<=0&&!W.has(Q.to)&&R.push(Q.to)}}for(let S of l)if(!f.has(S.id)){let V=(m.get(S.id)||[]).map(Q=>f.get(Q.from)).filter(Q=>Q!==void 0);f.set(S.id,V.length>0?Math.max(...V)+1:0)}let M=new Set,C=e.entryId||l[0].id;for(;C&&!M.has(C);){M.add(C);let S=c.get(C)||[];C=(S.find(Q=>Q.isHappy)||S[0])?.to}let x=Math.max(0,...f.values()),D=Array.from({length:x+1},()=>[]);for(let S of l)D[f.get(S.id)??0].push(S);let I=new Map;for(let S=0;S<=x;S++){let V=D[S];V.sort((Q,se)=>{let U=M.has(Q.id)?0:1,te=M.has(se.id)?0:1;if(U!==te)return U-te;let Y=pe=>{let J=(m.get(pe)||[]).map(Z=>I.get(Z.from)).filter(Z=>Z!==void 0);return J.length?J.reduce((Z,de)=>Z+de,0)/J.length:99},ie=Y(Q.id)-Y(se.id);return Math.abs(ie)>.01?ie:Q.id.localeCompare(se.id)}),V.forEach((Q,se)=>I.set(Q.id,se))}let B=new Map;for(let S of l)B.set(S.id,Pr(S));let L=D.map(S=>S.reduce((V,Q)=>Math.max(V,t==="TD"?B.get(Q.id)||88:n),88)),h=[],H=t==="TD"?o:i;for(let S=0;S<=x;S++)h.push(H),H+=L[S]+s;let F=Math.max(1,...D.map(S=>S.length)),z=Array.from({length:F},()=>t==="TD"?n:96);if(t==="LR")for(let S of l){let V=I.get(S.id)||0;z[V]=Math.max(z[V],B.get(S.id)||92)}let G=[],$=t==="TD"?i:o;for(let S=0;S<F;S++)G.push($),$+=z[S]+r;let P=[],w=new Map;for(let S of l){let V=f.get(S.id)??0,Q=I.get(S.id)??0,se=B.get(S.id)||88,U=t==="TD"?G[Q]:h[V],te=t==="TD"?h[V]:G[Q],Y={...S,x:U,y:te,w:n,h:se,layer:V,lane:Q};P.push(Y),w.set(Y.id,Y)}let j=[];for(let S of e.subflowDomains){let V=S.stepIds.map(Y=>w.get(Y)).filter(Y=>!!Y);if(V.length===0)continue;let Q=Math.min(...V.map(Y=>Y.x))-14,se=Math.min(...V.map(Y=>Y.y))-26,U=Math.max(...V.map(Y=>Y.x+Y.w))+14,te=Math.max(...V.map(Y=>Y.y+Y.h))+14;j.push({domainId:S.domainId,subflowRef:S.subflowRef,x:Q,y:se,w:U-Q,h:te-se})}let k=[],q=new Map;for(let S of v){let V=q.get(S.from)||[];V.push(S),q.set(S.from,V)}for(let S of v){let V=w.get(S.from),Q=w.get(S.to);if(!V||!Q)continue;let se=q.get(S.from)||[S],U=se.indexOf(S),te=se.length>1?(U-(se.length-1)/2)*20:0;if(t==="TD"){let Y=V.x+V.w/2+te,ie=V.y+V.h,pe=Q.x+Q.w/2,J=Q.y,Z=Math.max(28,Math.abs(J-ie)*.48),de=`M ${Y} ${ie} C ${Y} ${ie+Z}, ${pe} ${J-Z}, ${pe} ${J}`;k.push({...S,path:de,labelX:(Y+pe)/2+(Math.abs(Y-pe)<12?0:pe>Y?8:-8),labelY:(ie+J)/2})}else{let Y=V.x+V.w,ie=V.y+V.h/2+te*.7,pe=Q.x,J=Q.y+Q.h/2,Z=Math.max(28,Math.abs(pe-Y)*.48),de=`M ${Y} ${ie} C ${Y+Z} ${ie}, ${pe-Z} ${J}, ${pe} ${J}`;k.push({...S,path:de,labelX:(Y+pe)/2,labelY:(ie+J)/2-8})}}let d=Math.max(...P.map(S=>S.x+S.w)),u=Math.max(...P.map(S=>S.y+S.h)),y=[],O=[...p].sort((S,V)=>{let Q=w.get(S.from),se=w.get(S.to),U=w.get(V.from),te=w.get(V.to),Y=Q&&se?Math.abs(Q.layer-se.layer):0,ie=U&&te?Math.abs(U.layer-te.layer):0;return Y-ie}),_=t==="TD"?d:u;for(let S of O){let V=w.get(S.from),Q=w.get(S.to);if(!V||!Q)continue;let se=Math.min(V.layer,Q.layer),U=Math.max(V.layer,Q.layer),te=0;for(;te<y.length&&y[te].some(([ie,pe])=>!(U<ie||se>pe));)te++;if(y[te]||(y[te]=[]),y[te].push([se,U]),t==="TD"){let Y=d+36+te*34;_=Math.max(_,Y+34);let ie=V.x+V.w,pe=V.y+V.h*.62,J=Q.x+Q.w,Z=Q.y+Q.h*.36,de=Z<pe?-1:1,X=Math.min(12,Math.abs(Z-pe)/2),le=pe===Z?`M ${ie} ${pe} C ${Y} ${pe-28}, ${Y} ${Z+28}, ${J} ${Z}`:`M ${ie} ${pe} L ${Y-X} ${pe} Q ${Y} ${pe} ${Y} ${pe+de*X} L ${Y} ${Z-de*X} Q ${Y} ${Z} ${Y-X} ${Z} L ${J} ${Z}`;k.push({...S,path:le,labelX:Y,labelY:(pe+Z)/2,loopTrack:te})}else{let Y=u+34+te*30;_=Math.max(_,Y+26);let ie=V.x+V.w*.62,pe=V.y+V.h,J=Q.x+Q.w*.36,Z=Q.y+Q.h,de=J<ie?-1:1,X=Math.min(12,Math.abs(J-ie)/2),le=ie===J?`M ${ie} ${pe} C ${ie-28} ${Y}, ${J+28} ${Y}, ${J} ${Z}`:`M ${ie} ${pe} L ${ie} ${Y-X} Q ${ie} ${Y} ${ie+de*X} ${Y} L ${J-de*X} ${Y} Q ${J} ${Y} ${J} ${Y-X} L ${J} ${Z}`;k.push({...S,path:le,labelX:(ie+J)/2,labelY:Y-4,loopTrack:te})}}let b=Math.max(360,(t==="TD"?_:d)+i+20),E=Math.max(240,(t==="TD"?u:_)+o+20);return{direction:t,width:b,height:E,nodes:P,edges:k,subflowBoxes:j,nodeMap:w,loopCycleMap:e.loopCycleMap}}var ls={agent:{icon:"🤖",label:"Agent",cls:"wf-kind-agent"},parallel:{icon:"⑂",label:"并行",cls:"wf-kind-parallel"},approval:{icon:"🛡",label:"审批",cls:"wf-kind-approval"},verify:{icon:"✓",label:"验证",cls:"wf-kind-verify"},decision:{icon:"❖",label:"决策",cls:"wf-kind-decision"},publish:{icon:"↗",label:"发布",cls:"wf-kind-publish"},deliver:{icon:"🚀",label:"交付",cls:"wf-kind-deliver"},subflow:{icon:"⧉",label:"子流程",cls:"wf-kind-subflow"}};function Cr(e){switch(e){case"approval":return[{portKind:"onApprove",label:"批准",cls:"is-happy"},{portKind:"onReject",label:"驳回",cls:"is-fail"}];case"verify":case"publish":return[{portKind:"onPass",label:"通过",cls:"is-happy"},{portKind:"onFail",label:"失败",cls:"is-fail"}];case"decision":return[{portKind:"decisionBranch",label:"+分支",cls:"is-happy"}];case"deliver":return[{portKind:"onMergeFail",label:"合入失败",cls:"is-fail"}];case"subflow":return[{portKind:"subflowExit",label:"出口",cls:"is-happy"}];case"parallel":default:return[{portKind:"next",label:"下一步",cls:"is-happy"}]}}function Lr(e){if(!e)return"";let t=nn(e);if(t==="pro")return'<span class="wf-chip wf-chip-pro">PRO</span>';if(t==="flash")return'<span class="wf-chip wf-chip-flash">FLASH</span>';if(t==="lite")return'<span class="wf-chip wf-chip-lite">LITE</span>';let n=e.length>16?`${e.slice(0,15)}…`:e;return`<span class="wf-chip wf-chip-model" title="${a(e)}">${a(n)}</span>`}function oo(e){return e>=1e6?`${(e/1e6).toFixed(1)}M`:e>=1e3?`${(e/1e3).toFixed(1)}k`:String(e)}function ao(e){let t=new Map,n=new Map;if(!Array.isArray(e))return{byStepId:t,byDomainId:n};for(let s of e)if(s&&(s.insertedDomainId&&n.set(s.insertedDomainId,s),s.insertedEntryStepId&&t.set(s.insertedEntryStepId,s),Array.isArray(s.insertedStepIds)))for(let r of s.insertedStepIds)r&&t.set(r,s);return{byStepId:t,byDomainId:n}}function Ar(e,t){let n=t.executions.filter(x=>x.stepId===e.id),s=e.kind==="parallel"?t.executions.filter(x=>x.stepId.startsWith(`${e.id}/`)):[],r=n[n.length-1],i=t.run,o=!!(i?.currentStepId&&i.currentStepId===e.id&&!i.isTerminal),l=r?.status||"Pending";o&&(t.isApprovalWait||i?.waitingApproval||i?.status==="WaitingApproval")?l="WaitingApproval":o&&i?.status==="WaitingVerify"?(!r||r.status==="Pending"||r.status==="Running"||r.status==="WaitingVerify")&&(l="WaitingVerify"):o&&i?.status==="WaitingMerge"?(!r||r.status==="Pending"||r.status==="Running"||r.status==="WaitingMerge")&&(l="WaitingMerge"):o&&i?.status==="Running"&&(!r||r.status==="Pending"||r.status==="Running")&&(l="Running");let v="rt-pending",p="○",c="待执行";l==="Completed"||l==="Done"?(v="rt-done",p="✓",c="已完成"):l==="Running"?(v="rt-running",p="●",c="执行中"):l==="WaitingVerify"?(v="rt-running",p="🧪",c="验证中"):l==="WaitingMerge"?(v="rt-running",p="🔀",c="合入中"):l==="WaitingApproval"?(v="rt-approval",p="⏳",c="待审批"):l==="Skipped"?(v="rt-skipped",p="↷",c="已跳过"):l==="Failed"||l==="Escalated"?(v="rt-failed",p="✕",c=l==="Escalated"?"已升级":"失败"):l==="Cancelled"&&(v="rt-cancelled",p="⊘",c="已中止");let m,g;if(e.kind==="parallel"){let x=new Map((i?.activeParallelBranches||[]).map(B=>[B.compiledBranchId,B])),D=new Map;for(let B of s)D.set(B.stepId,B);let I=e.parallelBranches&&e.parallelBranches.length>0?e.parallelBranches:[...new Set([...e.parallelBranchIds||[],...s.map(B=>B.stepId),...(i?.activeParallelBranches||[]).filter(B=>B.compiledBranchId.startsWith(`${e.id}/`)).map(B=>B.compiledBranchId)])].map(B=>({id:B.includes("/")?B.slice(B.lastIndexOf("/")+1):B,compiledId:B,title:null,model:null,adapter:null}));if(I.length>0){g=I.map(h=>{let H=x.get(h.compiledId),F=D.get(h.compiledId),z=H?.status||F?.status||"Pending",G=bt(z);return{branchId:h.id,compiledId:h.compiledId,title:h.title,status:z,icon:G.icon,cls:G.cls,model:H?.model||F?.model||h.model||null,adapter:H?.adapterName||F?.adapterName||h.adapter||null,sessionId:H?.sessionId||null,verdict:H?.verdict||F?.verdict||null}});let B=g.filter(h=>h.status==="Completed"||h.status==="Done"||h.status==="Skipped").length,L=g.filter(h=>h.status==="Running").length;m=L>0?`⑂ ${B}/${g.length} (运行:${L})`:`⑂ ${B}/${g.length}`}}let f=0;if(i?.loopDomainIterations)for(let[x,D]of Object.entries(i.loopDomainIterations))(x===e.id||x.endsWith(`::${e.id}`))&&(f=Math.max(f,D));let R=i?.stepGlobalAttempts?.[e.id]||n.length,W="";e.maxIterations&&(f>0||R>1)?W=`↺ ${Math.max(f,R)}/${e.maxIterations}`:R>1&&(W=`↺ ×${R}`);let T=[];if(r?.startedAtUtc){let x=new Date(r.startedAtUtc).getTime(),D=r.endedAtUtc?new Date(r.endedAtUtc).getTime():Date.now(),I=Math.max(0,(D-x)/1e3);Number.isFinite(I)&&T.push(Ke(I))}let C=[...n,...s].reduce((x,D)=>x+(D.inputTokens||0)+(D.outputTokens||0),0);return C>0&&T.push(`${oo(C)} tok`),{statusCls:v,statusIcon:p,statusLabel:c,loopText:W,telemetryText:T.join(" · "),isCurrent:o,parallelSummary:m,parallelBranches:g}}function $n(e,t){let n=`wfc_${Math.random().toString(36).slice(2,8)}`,s=t.direction||"TD",r=!!t.readOnly,i="pan",o=null,l=new Set,v=null,p=null,c=!!t.initialViewport,m=t.initialViewport?{...t.initialViewport}:{tx:20,ty:20,scale:1};e.innerHTML=`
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
  `;let g=e.querySelector(".wf-dag-stage"),f=e.querySelector(".wf-canvas-world"),R=e.querySelector(".wf-svg-layer"),W=e.querySelector(".wf-html-layer"),T=e.querySelector(".wf-marquee-box"),M=e.querySelector(".wf-edge-floating-bar"),C=e.querySelector(".wf-runtime-step-detail"),x=null,D={x:0,y:0},I={tx:0,ty:0},B=null,L=null,h=!1,H=()=>{f.style.transform=`translate3d(${m.tx.toFixed(1)}px, ${m.ty.toFixed(1)}px, 0) scale(${m.scale.toFixed(3)})`,t.onViewportChange?.({...m})},F=(b,E)=>{let S=g.getBoundingClientRect();return{x:(b-S.left-m.tx)/m.scale,y:(E-S.top-m.ty)/m.scale}},z=()=>{if(!o||o.nodes.length===0)return;let b=g.getBoundingClientRect(),E=Math.max(240,b.width||g.clientWidth||640),S=Math.max(180,b.height||g.clientHeight||360),V=24,Q=(E-V*2)/Math.max(1,o.width),se=(S-V*2)/Math.max(1,o.height),U=Math.max(.32,Math.min(t.mode==="runtime"?1.05:1.12,Math.min(Q,se)));m={scale:U,tx:Math.max(V,(E-o.width*U)/2),ty:Math.max(V,(S-o.height*U)/2)},c=!0,H()},G=(b,E)=>{let S=g.getBoundingClientRect(),V=E?E.x-S.left:S.width/2,Q=E?E.y-S.top:S.height/2,se=m.scale,U=Math.max(.25,Math.min(2.2,se*b)),te=U/se;m={scale:U,tx:V-(V-m.tx)*te,ty:Q-(Q-m.ty)*te},H()},$=b=>{if(!o||b.length===0)return;let E=b.map(ie=>o.nodeMap.get(ie)).filter(ie=>!!ie);if(E.length===0)return;let S=Math.min(...E.map(ie=>ie.x)),V=Math.min(...E.map(ie=>ie.y)),Q=Math.max(...E.map(ie=>ie.x+ie.w)),se=Math.max(...E.map(ie=>ie.y+ie.h)),U=(S+Q)/2,te=(V+se)/2,Y=g.getBoundingClientRect();m.tx=Y.width/2-U*m.scale,m.ty=Y.height/2-te*m.scale,H()},P=()=>{let b=v&&o&&o.edges.find(E=>E.id===v)||null;w(b),t.onSelectionChange?.([...l],b),t.mode==="runtime"&&q()},w=b=>{if(!b||t.mode!=="studio"||r||!t.onDeleteEdge){M.classList.add("hidden"),M.innerHTML="";return}M.classList.remove("hidden"),M.innerHTML=`
      <span class="mono" style="font-size:11px;">${a(b.from)} → ${a(b.to)} (${a(b.label||b.kind)})</span>
      <button type="button" class="btn btn-danger btn-xs" id="${n}_delEdge">删除连线</button>
    `,M.querySelector(`#${n}_delEdge`)?.addEventListener("click",E=>{E.stopPropagation(),t.onDeleteEdge?.(b)})},j=()=>{if(!o)return;let b=W.querySelectorAll(".wf-node-card"),E=R.querySelectorAll("g[data-edge-id]");if(!L){b.forEach(se=>{se.classList.remove("is-related","is-dimmed","is-loop-member")}),E.forEach(se=>{se.classList.remove("is-related","is-dimmed")});return}let S=new Set([L]),V=o.loopCycleMap.get(L)||new Set;for(let se of V)S.add(se);let Q=new Set;for(let se of o.edges)(se.from===L||se.to===L||V.has(se.from)&&V.has(se.to))&&(Q.add(se.id),S.add(se.from),S.add(se.to));b.forEach(se=>{let U=se.dataset.stepId||"";se.classList.toggle("is-related",S.has(U)),se.classList.toggle("is-loop-member",V.has(U)&&U!==L),se.classList.toggle("is-dimmed",!S.has(U))}),E.forEach(se=>{let U=se.dataset.edgeId||"";se.classList.toggle("is-related",Q.has(U)),se.classList.toggle("is-dimmed",!Q.has(U))})},k=()=>{W.querySelectorAll(".wf-node-card").forEach(b=>{b.classList.toggle("is-selected",l.has(b.dataset.stepId||""))}),R.querySelectorAll("g[data-edge-id]").forEach(b=>{b.classList.toggle("is-selected",b.dataset.edgeId===v)})},q=()=>{if(!C||t.mode!=="runtime")return;let b=[...l][0];if(!b||!o||!p){C.classList.add("hidden"),C.innerHTML="";return}let E=o.nodeMap.get(b);if(!E){C.classList.add("hidden");return}let S=p.executions.filter(J=>J.stepId===b||E.kind==="parallel"&&J.stepId.startsWith(`${b}/`)).slice().reverse(),V=new Map((p.run?.activeParallelBranches||[]).map(J=>[J.executionId,J])),Q=p.currentPrompt?.stepId===b&&!p.run?.isTerminal,se=ls[E.kind]||ls.agent,U=ao(p.run?.spliceHistory),te=U.byStepId.get(b)||(E.subflowDomainId?U.byDomainId.get(E.subflowDomainId):void 0),Y=te?`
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
      `:"",ie=S.length>0?S.map(J=>{let Z=J.startedAtUtc?Ke(Math.max(0,((J.endedAtUtc?new Date(J.endedAtUtc).getTime():Date.now())-new Date(J.startedAtUtc).getTime())/1e3)):"-",de=(J.inputTokens||0)+(J.outputTokens||0),le=J.stepId!==b&&J.stepId.startsWith(`${b}/`)?J.stepId.slice(b.length+1):J.parallelBranchId||"",ee=V.get(J.executionId),re=bt(J.status);return`
            <div class="wf-rt-attempt">
              <div class="wf-rt-attempt-head">
                ${le?`<span class="tag tag-wf mono">⑂ ${a(le)}</span>`:""}
                <span class="tag">#${J.globalAttempt}${J.loopIteration>0?` / 环#${J.loopIteration}`:""}</span>
                <span class="tag ${re.cls}">${re.icon} ${a(re.label)}</span>
                ${J.adapterName?`<span class="tag">${a(J.adapterName)}</span>`:""}
                ${J.model?`<span class="tag mono">${a(J.model)}</span>`:""}
                ${ee?.sessionId?`<span class="tag mono" title="会话 ID: ${a(ee.sessionId)}">sess:${a(ee.sessionId.slice(0,8))}</span>`:""}
                ${J.verdict?`<span class="tag tag-plan">结论: ${a(J.verdict)}</span>`:""}
                ${J.nextStepId?`<span class="tag">→ ${a(J.nextStepId)}</span>`:""}
                <span class="text-faint" style="margin-left:auto;">${a(Z)}${de>0?` · ${oo(de)} tok`:""} · ${a(De(J.startedAtUtc))}</span>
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
          `}).join(""):'<div class="text-faint" style="font-size:11.5px;">该步骤尚未产生执行记录。</div>',pe=Q&&(p.currentPrompt?.fullPrompt||p.currentPrompt?.prompt)?`
        <details class="wf-rt-prompt-box">
          <summary>查看当前步骤 Prompt</summary>
          <pre class="wf-local-prompt-pre">${a(p.currentPrompt.fullPrompt||p.currentPrompt.prompt||"")}</pre>
        </details>
      `:"";C.classList.remove("hidden"),C.innerHTML=`
      <div class="wf-rt-detail-head">
        <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
          <span>${se.icon}</span>
          <strong>${a(E.label)}</strong>
          <code class="text-muted">${a(E.id)}</code>
          <span class="tag">${a(se.label)}</span>
          ${te?`<span class="tag tag-splice">⚡ Splice v${te.graphVersionAfter}</span>`:""}
        </div>
        <button type="button" class="btn btn-ghost btn-xs" id="${n}_closeRtDetail">收起</button>
      </div>
      ${Y}
      <div class="wf-rt-attempts">${ie}</div>
      ${pe}
    `,C.querySelector(`#${n}_closeRtDetail`)?.addEventListener("click",()=>{l.clear(),k(),C.classList.add("hidden")}),C.querySelectorAll("[data-open-artifact]").forEach(J=>{J.onclick=()=>{let Z=J.dataset.openArtifact||"";Z&&(p?.onOpenArtifact?p.onOpenArtifact(Z):Oe(Z,"已复制产物路径"))}})},d=b=>{o=so(b,s),R.setAttribute("width",String(o.width)),R.setAttribute("height",String(o.height)),R.setAttribute("viewBox",`0 0 ${o.width} ${o.height}`),f.style.width=`${o.width}px`,f.style.height=`${o.height}px`;let E=p?.run&&!p.run.isTerminal?p.run.currentStepId:null,S=p?.executions[p.executions.length-1],V=ao(p?.run?.spliceHistory),Q=o.subflowBoxes.map(U=>{let te=V.byDomainId.get(U.domainId),Y=te?" is-spliced-subflow":"",ie=te?`⚡[v${te.graphVersionAfter} Splice] `:"";return`
      <g class="wf-subflow-group${Y}">
        <rect class="wf-subflow-box" x="${U.x}" y="${U.y}" width="${U.w}" height="${U.h}" rx="10" ry="10"></rect>
        <text class="wf-subflow-label" x="${U.x+10}" y="${U.y+16}">${ie}⧉ ${a(U.domainId)} (${a(U.subflowRef)})</text>
      </g>
    `}).join(""),se=o.edges.map(U=>{let te=U.id===v,Y=!!(E&&(U.to===E&&S?.stepId===U.from||U.from===E)),ie=U.isLoopEdge?`${n}_arr_loop`:U.isFail?`${n}_arr_fail`:U.isHappy?`${n}_arr_happy`:`${n}_arr_def`,pe=["wf-edge-group",U.isLoopEdge?"is-loop":"",U.isFail?"is-fail":"",U.isHappy?"is-happy":"",te?"is-selected":"",Y?"is-runtime-active":""].filter(Boolean).join(" "),J=U.isLoopEdge&&U.maxIterations?`${U.label||"回环"} ≤${U.maxIterations}`:U.label,Z=U.startsNewRound?`${J?`${J} · `:""}↻新轮`:J,de=Z?Math.max(32,Z.length*10+14):0,X=Z?`<g class="wf-edge-label-g" transform="translate(${U.labelX.toFixed(1)}, ${U.labelY.toFixed(1)})">
             <rect class="wf-edge-label-bg" x="${(-de/2).toFixed(1)}" y="-9" width="${de}" height="18" rx="9"></rect>
             <text class="wf-edge-label-txt" text-anchor="middle" dominant-baseline="central">${a(Z)}</text>
           </g>`:"";return`
        <g class="${pe}" data-edge-id="${a(U.id)}">
          <path class="wf-edge-path" d="${U.path}" marker-end="url(#${ie})"></path>
          <path class="wf-edge-hit" d="${U.path}"></path>
          ${X}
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
      ${Q}
      ${se}
      <path class="wf-edge-draft hidden" id="${n}_draftPath" d=""></path>
    `,W.innerHTML=o.nodes.map(U=>{let te=ls[U.kind]||ls.agent,Y=l.has(U.id),ie=p?Ar(U,p):null,pe=V.byStepId.get(U.id)||(U.subflowDomainId?V.byDomainId.get(U.subflowDomainId):void 0),J=[];if(pe){let ee=`运行期热插桩 v${pe.graphVersionBefore}→v${pe.graphVersionAfter} · ${pe.operation} @ ${pe.anchorStepId}${pe.reason?` · ${pe.reason}`:""}`;J.push(`<span class="wf-chip wf-chip-splice" title="${a(ee)}">⚡ Splice v${pe.graphVersionAfter}</span>`)}if(U.kind==="agent"&&U.model&&J.push(Lr(U.model)),U.skills&&U.skills.length>0){let ee=U.skills.slice(0,2).map(re=>re.replace(/^(repo|global|user|builtin):/i,""));for(let re of ee)J.push(`<span class="wf-chip wf-chip-skill" title="Skill: ${a(re)}">${a(re)}</span>`);U.skills.length>2&&J.push(`<span class="wf-chip wf-chip-skill">+${U.skills.length-2}</span>`)}U.exitCheckCount&&U.exitCheckCount>0&&J.push(`<span class="wf-chip wf-chip-check" title="确定性门禁检查数">✓${U.exitCheckCount}</span>`),U.verifyMode&&J.push(`<span class="wf-chip">${a(U.verifyMode)}</span>`),U.publishMode&&J.push(`<span class="wf-chip wf-chip-branch">${a(U.publishMode)}</span>`),U.deliverMode&&J.push(`<span class="wf-chip wf-chip-branch">${a(U.deliverMode)}</span>`),U.kind==="parallel"&&U.joinMode&&J.push(`<span class="wf-chip wf-chip-join" title="并行汇合策略">join:${a(U.joinMode)}</span>`),ie?.parallelSummary&&J.push(`<span class="wf-chip wf-chip-tel" title="并行分支进度">${a(ie.parallelSummary)}</span>`),U.checkpoint&&J.push(`<span class="wf-chip wf-chip-cp" title="检查点策略: ${a(U.checkpoint)}">📌 ${a(U.checkpoint)}</span>`),U.includeDiff&&J.push(`<span class="wf-chip wf-chip-diff" title="自动注入 Diff: ${a(U.includeDiff)}">Δ ${a(U.includeDiff)}</span>`),U.resourceLock&&J.push(`<span class="wf-chip wf-chip-lock" title="宿主资源锁: ${a(U.resourceLock)}">🔒 ${a(U.resourceLock)}</span>`),U.targetBranch&&J.push(`<span class="wf-chip wf-chip-branch" title="目标分支">⎇ ${a(U.targetBranch)}</span>`),U.uses&&J.push(`<span class="wf-chip wf-chip-subflow" title="${a(U.uses)}">uses:${a(U.uses.replace(/^(builtin|global|repo):/i,""))}</span>`),U.when&&J.push(`<span class="wf-chip" title="when: ${a(U.when)}">when</span>`),U.maxIterations&&!ie?.loopText&&J.push(`<span class="wf-chip wf-chip-loop" title="最大循环次数">↺≤${U.maxIterations}</span>`),ie?.loopText&&J.push(`<span class="wf-chip wf-chip-loop">${a(ie.loopText)}</span>`),ie?.telemetryText&&J.push(`<span class="wf-chip wf-chip-tel">${a(ie.telemetryText)}</span>`);let Z="";U.kind==="parallel"&&(ie?.parallelBranches&&ie.parallelBranches.length>0?Z=`<div class="wf-parallel-branches">${ie.parallelBranches.map(ee=>`
            <div class="wf-parallel-branch-row ${ee.cls}" title="${a(`${ee.compiledId}${ee.sessionId?` · 会话 ${ee.sessionId}`:""}${ee.verdict?` · 结论 ${ee.verdict}`:""}`)}">
              <span class="wf-parallel-branch-dot">${ee.icon}</span>
              <span class="wf-parallel-branch-name mono">${a(ee.branchId)}</span>
              ${ee.verdict?`<span class="wf-parallel-branch-meta">${a(ee.verdict)}</span>`:ee.model?`<span class="wf-parallel-branch-meta">${a(ee.model.length>10?`${ee.model.slice(0,9)}…`:ee.model)}</span>`:""}
            </div>
          `).join("")}</div>`:U.parallelBranches&&U.parallelBranches.length>0&&(Z=`<div class="wf-parallel-branches">${U.parallelBranches.map(ee=>`
            <div class="wf-parallel-branch-row" title="${a(`${ee.id}${ee.title?` (${ee.title})`:""}${ee.model?` · ${ee.model}`:""}`)}">
              <span class="wf-parallel-branch-dot">⑂</span>
              <span class="wf-parallel-branch-name mono">${a(ee.id)}</span>
              ${ee.model?`<span class="wf-parallel-branch-meta">${a(ee.model.length>10?`${ee.model.slice(0,9)}…`:ee.model)}</span>`:""}
            </div>
          `).join("")}</div>`));let de=[];for(let ee of U.escapeBadges)de.push(`<span class="wf-esc-badge is-${ee.kind}" title="${a(ee.label)}">⚡ ${a(ee.label)}</span>`);for(let ee of U.danglingEdges)de.push(`<span class="wf-esc-badge is-dangling" title="外部悬空边，请在右侧检查器重新连接">⚠ 待连线 (原→${a(ee.originalTarget)})</span>`);let X=t.mode==="studio"&&!r?`<div class="wf-node-ports">
             ${Cr(U.kind).map(ee=>`<button type="button" class="wf-port ${ee.cls}" data-port-from="${a(U.id)}" data-port-kind="${a(ee.portKind)}" title="拖拽连线：${a(ee.label)}">●</button>`).join("")}
           </div>`:"";return`
        <div class="${["wf-node-card",te.cls,Y?"is-selected":"",U.isEntry?"is-entry":"",U.errorCount>0?"has-error":"",pe?"is-spliced-node":"",ie?ie.statusCls:"",ie?.isCurrent?"is-current-step":""].filter(Boolean).join(" ")}" data-step-id="${a(U.id)}" style="left:${U.x}px;top:${U.y}px;width:${U.w}px;min-height:${U.h}px;">
          <div class="wf-node-head">
            <span class="wf-node-icon">${ie?ie.statusIcon:te.icon}</span>
            <span class="wf-node-title" title="${a(U.label)}">${a(U.label)}</span>
            ${U.isEntry?'<span class="wf-node-entry-dot" title="入口步骤">IN</span>':""}
            ${U.errorCount>0?`<span class="wf-node-err-dot" title="${U.errorCount} 个校验错误">!${U.errorCount}</span>`:""}
          </div>
          <div class="wf-node-id mono">${a(U.id)} <span class="wf-node-kind-lbl">· ${a(te.label)}</span></div>
          ${J.length>0?`<div class="wf-node-chips">${J.join("")}</div>`:""}
          ${Z}
          ${de.length>0?`<div class="wf-node-alerts">${de.join("")}</div>`:""}
          ${X}
        </div>
      `}).join(""),W.querySelectorAll(".wf-node-card").forEach(U=>{let te=U.dataset.stepId||"";U.addEventListener("mouseenter",()=>{L=te,j()}),U.addEventListener("mouseleave",()=>{L===te&&(L=null,j())}),U.addEventListener("click",Y=>{Y.stopPropagation(),v=null,t.mode==="studio"&&(Y.shiftKey||Y.ctrlKey||Y.metaKey)?l.has(te)?l.delete(te):l.add(te):l=new Set([te]),k(),P()}),U.addEventListener("dblclick",Y=>{Y.stopPropagation(),t.onNodeDoubleClick?.(te)})}),W.querySelectorAll(".wf-port").forEach(U=>{U.addEventListener("pointerdown",te=>{te.stopPropagation(),te.preventDefault();let Y=U.dataset.portFrom||"",ie=U.dataset.portKind||"next",pe=F(te.clientX,te.clientY);x="connect",B={stepId:Y,portKind:ie,x:pe.x,y:pe.y},g.classList.add("is-connecting")})}),R.querySelectorAll("g[data-edge-id]").forEach(U=>{U.addEventListener("click",te=>{te.stopPropagation();let Y=U.dataset.edgeId||null;l.clear(),v=v===Y?null:Y,k(),P()})}),H(),t.mode==="runtime"&&q()},u=b=>{b.preventDefault();let E=b.deltaY<0?1.12:1/1.12;G(E,{x:b.clientX,y:b.clientY})},y=b=>{if(b.button!==0&&b.button!==1)return;let E=b.target;if(!(E?.closest(".wf-node-card")||E?.closest(".wf-runtime-mini-controls")||E?.closest(".wf-edge-floating-bar")))if(D={x:b.clientX,y:b.clientY},t.mode==="studio"&&(b.shiftKey||i==="select")&&b.button===0){x="marquee",T.classList.remove("hidden");let S=g.getBoundingClientRect();T.style.left=`${b.clientX-S.left}px`,T.style.top=`${b.clientY-S.top}px`,T.style.width="0px",T.style.height="0px"}else x="pan",I={tx:m.tx,ty:m.ty},g.classList.add("is-panning")},O=b=>{if(!(!x||h)){if(x==="pan")m.tx=I.tx+(b.clientX-D.x),m.ty=I.ty+(b.clientY-D.y),H();else if(x==="marquee"){let E=g.getBoundingClientRect(),S=Math.min(D.x,b.clientX)-E.left,V=Math.min(D.y,b.clientY)-E.top,Q=Math.abs(b.clientX-D.x),se=Math.abs(b.clientY-D.y);T.style.left=`${S}px`,T.style.top=`${V}px`,T.style.width=`${Q}px`,T.style.height=`${se}px`}else if(x==="connect"&&B){let E=F(b.clientX,b.clientY),S=R.querySelector(`#${n}_draftPath`);if(S){S.classList.remove("hidden");let V=B.x,Q=B.y,se=(E.x-V)*.45,U=(E.y-Q)*.45,te=s==="TD"?`M ${V} ${Q} C ${V} ${Q+U}, ${E.x} ${E.y-U}, ${E.x} ${E.y}`:`M ${V} ${Q} C ${V+se} ${Q}, ${E.x-se} ${E.y}, ${E.x} ${E.y}`;S.setAttribute("d",te)}}}},_=b=>{if(!x||h)return;let E=x;if(x=null,g.classList.remove("is-panning","is-connecting"),E==="pan")Math.hypot(b.clientX-D.x,b.clientY-D.y)<5&&(l.size>0||v)&&(l.clear(),v=null,k(),P());else if(E==="marquee"){if(T.classList.add("hidden"),o){let S=F(Math.min(D.x,b.clientX),Math.min(D.y,b.clientY)),V=F(Math.max(D.x,b.clientX),Math.max(D.y,b.clientY)),Q=b.shiftKey?new Set(l):new Set;for(let se of o.nodes)se.x<V.x&&se.x+se.w>S.x&&se.y<V.y&&se.y+se.h>S.y&&Q.add(se.id);l=Q,v=null,k(),P()}}else if(E==="connect"&&B){let S=R.querySelector(`#${n}_draftPath`);S&&S.classList.add("hidden");let Q=document.elementFromPoint(b.clientX,b.clientY)?.closest(".wf-node-card")?.dataset.stepId;Q&&Q!==B.stepId&&t.onConnectPort?.(B.stepId,B.portKind,Q),B=null}};return g.addEventListener("wheel",u,{passive:!1}),g.addEventListener("pointerdown",y),window.addEventListener("pointermove",O),window.addEventListener("pointerup",_),e.querySelectorAll("[data-rt-act]").forEach(b=>{b.onclick=E=>{E.stopPropagation();let S=b.dataset.rtAct;S==="fit"?z():S==="zoomIn"?G(1.18):S==="zoomOut"&&G(1/1.18)}}),{render(b,E={}){E.direction&&(s=E.direction),E.readOnly!==void 0&&(r=E.readOnly),E.selectedStepIds!==void 0&&(l=new Set(E.selectedStepIds)),E.selectedEdgeId!==void 0&&(v=E.selectedEdgeId),E.runtimeOverlay!==void 0&&(p=E.runtimeOverlay),d(b),E.fitIfFirst&&!c&&window.requestAnimationFrame(()=>{h||z()})},setInteractionTool(b){i=b,g.classList.toggle("is-select-tool",b==="select")},fitToView:z,zoomBy(b){G(b)},centerOnNodes:$,getViewport(){return{...m}},setViewport(b){m={...b},c=!0,H()},getLayout(){return o},destroy(){h=!0,g.removeEventListener("wheel",u),g.removeEventListener("pointerdown",y),window.removeEventListener("pointermove",O),window.removeEventListener("pointerup",_)}}}var io=/\.(png|jpe?g|webp|gif|bmp|svg)$/i,Us=/\.(md|markdown|txt|json|ya?ml|log|csv|xml|html?|cs|ts|tsx|js|py|sh|ps1)$/i;function Rt(e){return e.trim().replace(/\\/g,"/").replace(/^\.\/+/,"")}function uo(e){let t=Rt(e),n=t.lastIndexOf("/");return n>=0?t.slice(n+1):t}function ro(e,t){let n=Rt(e).toLowerCase();if(!n)return;let s=t.find(o=>Rt(o.relativePath).toLowerCase()===n||Rt(o.storagePath).toLowerCase()===n);if(s)return s;let r=t.find(o=>n.endsWith(`/${Rt(o.relativePath).toLowerCase()}`)||Rt(o.storagePath).toLowerCase().endsWith(`/${n}`));if(r)return r;let i=uo(n);if(i)return t.find(o=>o.fileName.toLowerCase()===i)}function Rr(e){if(!e)return[];let t=[],n=new Set,s=/(?:[A-Za-z]:[\\/][^\s"'`<>()[\]]+|(?:[\w.-]+[\\/])*[\w.-]+\.(?:png|jpe?g|webp|gif|md|markdown|txt|json|ya?ml|log|pdf|html?))/gi,r;for(;(r=s.exec(e))!==null;){let i=r[0].replace(/[.,;:!?)\]]+$/,"");if(i.length<4)continue;let o=Rt(i).toLowerCase();n.has(o)||(n.add(o),t.push(i))}return t}function lo(e,t,n){let s=Array.isArray(e.detail.workspaceFiles)?e.detail.workspaceFiles:[],r=Array.isArray(e.detail.attachments)?e.detail.attachments:[],i=[],o=new Set,l=(m,g)=>{let f=`ws:${Rt(m.relativePath).toLowerCase()}`;o.has(f)||(o.add(f),i.push({key:f,label:m.relativePath,relativePath:m.relativePath,rawPath:m.storagePath,isImage:m.isImage||io.test(m.fileName),isText:m.isText||m.isMarkdown||Us.test(m.fileName),sizeBytes:m.sizeBytes,mimeType:m.mimeType,sourceTag:g,fileInfo:m}))},v=(m,g)=>{let f=m?.trim();if(!f)return;let R=ro(f,s);if(R){l(R,g);return}let W=Rt(f),T=`raw:${W.toLowerCase()}`;if(o.has(T))return;o.add(T);let M=uo(W)||f,C=/^[A-Za-z]:\//.test(W)||W.startsWith("/");i.push({key:T,label:C?M:W,relativePath:C?void 0:W,rawPath:f,isImage:io.test(M),isText:Us.test(M),sourceTag:g})};if(Array.isArray(t?.artifactPaths))for(let m of t.artifactPaths)v(m,"送审产物");for(let m=n.length-1;m>=0;m--){let g=n[m]?.artifactPath;g&&v(g,n[m].stepId||"步骤产物")}let p=`${t?.prompt||""}
${e.detail.task.waitReason||""}`;for(let m of Rr(p)){let g=ro(m,s);g?l(g,"审批提及"):(/^[A-Za-z]:[\\/]/.test(m)||m.startsWith("/"))&&v(m,"外部路径")}let c=[...s].sort((m,g)=>{let f=W=>{let T=W.relativePath.toLowerCase();return W.isImage&&(T.includes("compare")||T.includes("board"))?0:W.isImage?1:T.includes("report")||T.includes("brief")||W.role==="walkthrough"||W.role==="plan"?2:W.isMarkdown||W.isText?3:4},R=f(m)-f(g);return R!==0?R:g.updatedAtUtc.localeCompare(m.updatedAtUtc)});for(let m of c)l(m,m.role==="walkthrough"?"Walkthrough":m.role==="plan"?"方案":void 0);for(let m of r){if(m.relativePath&&o.has(`ws:${Rt(m.relativePath).toLowerCase()}`))continue;let g=`att:${m.id}`;o.has(g)||(o.add(g),i.push({key:g,label:m.fileName,relativePath:m.relativePath||void 0,rawPath:m.storagePath,isImage:m.isImage,isText:Us.test(m.fileName),sizeBytes:m.sizeBytes,mimeType:m.mimeType,sourceTag:"附件",attachment:m}))}return i}function co(e,t){let n=e.filter(o=>o.isImage&&(o.fileInfo||o.attachment)),s=e.filter(o=>!(o.isImage&&(o.fileInfo||o.attachment))),r=n.length>0?`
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
    `;let l=t?.run?.currentStepId||"",v=t?.run?.status||(e.status==="Queued"?"Pending":e.status);return`<div class="wf-progress-strip">${o.map((c,m)=>{let g=i.get(c.id),f=l===c.id,R=g?.status||"Pending";f&&e.status==="Waiting"&&e.waitKind==="WorkflowApproval"?R="WaitingApproval":f&&v==="WaitingVerify"?(!g||g.status==="Pending"||g.status==="Running"||g.status==="WaitingVerify")&&(R="WaitingVerify"):f&&v==="WaitingMerge"?(!g||g.status==="Pending"||g.status==="Running"||g.status==="WaitingMerge")&&(R="WaitingMerge"):f&&(v==="Running"||e.status==="Running")&&(!g||g.status==="Pending"||g.status==="Running")&&(R="Running");let W=bt(R),T=g&&(g.globalAttempt>1||g.loopIteration>0)?`<span class="wf-step-iter">#${g.globalAttempt}${g.loopIteration>0?`/L${g.loopIteration}`:""}</span>`:"",M="";if(c.kind.toLowerCase()==="parallel"){let D=c.parallelBranchIds?.length?c.parallelBranchIds:[...new Set(s.filter(I=>I.stepId.startsWith(`${c.id}/`)).map(I=>I.stepId))];D.length>0&&(M=`<span class="wf-step-iter">⑂${D.filter(B=>{let L=i.get(B);return L&&(L.status==="Completed"||L.status==="Done"||L.status==="Skipped")}).length}/${D.length}</span>`)}let C=r.get(c.id),x=C?`<span class="wf-step-iter wf-step-splice-badge" title="${a(`运行期热插桩 v${C.graphVersionAfter} · ${C.operation}`)}">⚡v${C.graphVersionAfter}</span>`:"";return`
      ${m>0?'<span class="wf-step-arrow" aria-hidden="true">→</span>':""}
      <div class="wf-step-pill ${W.cls}${f?" is-current":""}${C?" is-spliced-step":""}" title="${a(`${c.id} (${c.kind}) · ${W.label}${C?` · Splice v${C.graphVersionAfter}`:""}`)}">
        <span class="wf-step-icon">${W.icon}</span>
        <span class="wf-step-name">${a(c.label)}</span>
        <span class="wf-step-kind">${a(c.kind)}</span>
        ${x}
        ${M}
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
  `}function Ot(e,t,n,s,r){let i=document.getElementById("detailSlotWorkflowApproval"),o=document.getElementById("detailSlotWorkflow");if(!o)return;let l=e.detail.task;if(!(l.executionMode==="Workflow"||!!(l.workflowId||l.workflowRunId))){bn(),i&&(i.innerHTML=""),o.innerHTML="",delete o.dataset.wfSig;return}let p=l.workflowRunId||"",c=p?K.workflowRunCache.get(p):void 0,m=p?K.workflowAnalyticsCache.get(p):void 0,g=p?K.workflowAnalyticsError.get(p):void 0,f=Array.isArray(c?.executions)?c.executions:[],R=l.workflowId?K.workflowPreviewCache.get(l.workflowId):void 0,W=c?.graphPreview||R?.preview||null,T=l.status==="Waiting"&&l.waitKind==="WorkflowApproval",M=!T&&c?.run?.status==="Escalated"&&c.escalation||null,C=!!(p&&M&&(M.canApproveOverride||M.canRemediate)),x=p?Yt(p,c):"",I=(x?K.workflowApprovalCache.get(x):void 0)||c?.pendingApproval||null,B=x?K.workflowApprovalError.get(x):void 0,L=c?.maxTotalSteps||W?.maxTotalSteps||50,h=Math.max(1,c?.run?.graphVersion??1),H=c?.run?.spliceCount??c?.run?.spliceHistory?.length??0,F=Array.isArray(e.detail.workspaceFiles)?e.detail.workspaceFiles:[],z=Array.isArray(e.detail.attachments)?e.detail.attachments:[],G=wt(l.id,"workflow",!1),$=JSON.stringify({taskId:l.id,status:l.status,waitKind:l.waitKind,waitReason:l.waitReason,workflowId:l.workflowId,runId:p,runStatus:c?.run?.status,currentStepId:c?.run?.currentStepId,currentExecutionId:c?.run?.currentExecutionId,currentRound:c?.run?.currentRound,graphVersion:h,spliceCount:H,budgetExceeded:c?.run?.budgetExceededTriggered,activeBranches:c?.run?.activeParallelBranches?.map(V=>`${V.branchId}:${V.status}:${V.sessionId||""}`),totalSteps:c?.run?.totalStepsExecuted,maxSteps:L,execLen:f.length,lastExec:f[f.length-1]?.status,lastExecUpdated:f[f.length-1]?.endedAtUtc,previewNodeCount:W?.nodes?.length??0,hasLivePreview:!!c?.graphPreview?.nodes?.length,approvalStep:I?.stepId,approvalNonce:I?.approvalNonce||"",approvalArtifacts:I?.artifactPaths||[],requireNoteOnReject:!!I?.requireNoteOnReject,approvalErr:B,escalationStep:M?.escalatedStepId||"",escalationCanApprove:!!M?.canApproveOverride,escalationFinalTarget:M?.finalApproveTargetStepId||"",escalationRemediateTarget:M?.remediateTargetStepId||"",wsFileSig:F.map(V=>`${V.relativePath}:${V.updatedAtUtc}`).join("|"),attCount:z.length,analyticsRounds:m?.rounds?.length??-1,analyticsTokens:m?`${m.totalInputTokens}:${m.totalOutputTokens}:${m.totalCachedTokens}:${m.totalEstimatedCostUsd}`:"",analyticsErr:g||"",viewMode:K.detailWfViewMode,wfFoldOpen:G});if(o.dataset.wfSig===$)return;let P=document.getElementById("wfApprovalNote")||document.getElementById("wfEscalationNote");P&&p&&K.workflowApprovalDraftByRun.set(p,P.value),bn(),o.dataset.wfSig=$;let w="",j=[],k=I?.storageDirPath||M?.storageDirPath||e.detail.storageDirPath||null;if(T&&p){let V=I?.approvalNonce||"",Q=I?.prompt||l.waitReason||"工作流执行至人工审批关卡，请审阅当前产物的质量与范围后决定批准继续或驳回修改。",se=K.workflowApprovalDraftByRun.get(p)||"";j=lo(e,I,f);let U=co(j,k);w=`
      <div class="wf-approval-card">
        <div class="wf-approval-head">
          <span class="wf-approval-title">⚠ 工作流人工审批关卡</span>
          <span class="action-bar" style="gap:4px;">
            <span class="tag tag-warn">${a(I?.stepId||c?.run?.currentStepId||"approval")}</span>
            ${I?.requireNoteOnReject?'<span class="tag tag-warn">驳回必填说明</span>':""}
          </span>
        </div>
        <div class="wf-approval-prompt">${a(Q)}</div>
        ${U}
        <textarea id="wfApprovalNote" rows="2" placeholder="${I?.requireNoteOnReject?"填写审批意见（驳回时必须填写原因说明）...":"填写审批意见或驳回修改指导（驳回时建议填写原因）..."}">${a(se)}</textarea>
        <div class="action-bar" style="justify-content:space-between;align-items:center;">
          <span class="text-faint" style="font-size:11px;">
            ${V?"审批凭证已就绪，点击批准或驳回将立即驱动工作流推进。":B?`获取审批凭证失败：${a(B)}`:"正在通过安全通道获取审批凭证 (approvalNonce)…"}
          </span>
          <div class="action-bar">
            ${V?"":'<button type="button" class="btn btn-sm" id="actWfRefreshApproval">刷新审批凭证</button>'}
            <button type="button" class="btn btn-danger btn-sm" id="actWfReject" ${V?"":"disabled"}>✕ 驳回</button>
            <button type="button" class="btn btn-success btn-sm" id="actWfApprove" ${V?"":"disabled"}>✓ 批准并继续</button>
          </div>
        </div>
      </div>
    `}else if(C&&p&&M){let V=K.workflowApprovalDraftByRun.get(p)||"",Q={runId:p,waitingApproval:!1,stepId:M.escalatedStepId,prompt:M.reason,artifactPaths:M.artifactPaths||[],storageDirPath:M.storageDirPath||e.detail.storageDirPath||null};j=lo(e,Q,f);let se=co(j,k),U=M.finalApproveTargetStepId||M.overrideTargetStepId||"",te=M.autoApproveApprovalStepId?`✓ 人类批准放行（→ ${U}）`:`✓ 人类豁免放行（→ ${U}）`,Y=M.autoApproveApprovalStepId?`点击批准将由人类直接豁免 ${M.escalatedStepId} 并同步批准 ${M.autoApproveApprovalStepId}，直接进入 ${U}。`:M.canApproveOverride?`点击批准将由人类豁免 ${M.escalatedStepId} 并推进至 ${U}。`:"当前升级步骤没有可跳过放行的下游节点，请填写修订意见退回精修或中止工单。";w=`
      <div class="wf-approval-card">
        <div class="wf-approval-head">
          <span class="wf-approval-title">⚠ 工作流熔断升级 · 人类裁决</span>
          <span class="action-bar" style="gap:4px;">
            <span class="tag tag-err">${a(M.escalatedStepId)}</span>
            <span class="tag tag-warn">Escalated</span>
          </span>
        </div>
        <div class="wf-approval-prompt">${a(M.reason||"工作流达到循环上限或触发熔断，请审阅下方取证产物与报告后由人类拍板。")}</div>
        ${se}
        <textarea id="wfEscalationNote" rows="2" placeholder="可选填写人类放行说明，或填写具体修订指导意见后点击退回精修...">${a(V)}</textarea>
        <div class="action-bar" style="justify-content:space-between;align-items:center;">
          <span class="text-faint" style="font-size:11px;">${a(Y)}</span>
          <div class="action-bar">
            ${M.canRemediate?`<button type="button" class="btn btn-warn btn-sm" id="actWfEscRemediate">↩ 带意见退回精修（→ ${a(M.remediateTargetStepId||"")}）</button>`:""}
            ${M.canApproveOverride?`<button type="button" class="btn btn-success btn-sm" id="actWfEscApprove">${a(te)}</button>`:""}
          </div>
        </div>
      </div>
    `}let q=c?.run?.totalStepsExecuted??0,d=c?.run?.status||(l.workflowRunId?"加载中…":"待启动"),u=c?.run?.currentRound??(m?.rounds?.length||0),y=!!W?.nodes?.length,O=y&&K.detailWfViewMode==="graph",_=c?.run?H>0?`<span class="tag tag-splice mono" title="运行期已发生 ${H} 次热插桩">⚡ v${h} · ${H} Splice</span>`:`<span class="tag mono" title="编译图版本">v${h}</span>`:"",b=p?as(m,{loading:!m&&!g,error:g,refreshBtnId:"actWfRefreshAnalytics",budgetExceededTriggered:c?.run?.budgetExceededTriggered}):"";i&&(i.innerHTML=w),o.innerHTML=`
    ${i?"":w}
    <details class="section detail-fold wf-panel-section" id="detailWfFold" ${G?"open":""}>
      <summary class="detail-fold-summary">
        <span class="detail-fold-title">⚙️ 工作流执行进度与拓扑</span>
        <span class="detail-fold-meta">
          <code>${a(l.workflowId||"Workflow")}</code>
          ${_}
          · 状态 <strong>${a(d)}</strong>
          · 步数 ${q}/${L}
          ${u>0?` · R${u}`:""}
          ${c?.run?.currentStepId?` · 当前 <code>${a(c.run.currentStepId)}</code>`:""}
        </span>
      </summary>
      <div class="detail-fold-body">
        ${y?`<div class="action-bar" style="justify-content:flex-end;margin-bottom:6px;"><button type="button" class="btn btn-xs" id="actWfToggleViewMode" title="切换交互式运行态图与精简步骤条">${O?"切换精简条":"切换图视图"}</button></div>`:""}
        ${O?'<div id="detailWfGraphHost"></div>':Wr(l,c,W)}
        ${Fr(c)}
        ${Hr(c)}
        ${Or(c,W)}
        ${b}
      </div>
    </details>
  `;let E=()=>{if(!O||!W)return;let V=document.getElementById("detailWfFold");if(V&&!V.open)return;let Q=document.getElementById("detailWfGraphHost");!Q||K.detailRuntimeCanvas||(K.detailRuntimeCanvas=$n(Q,{mode:"runtime",direction:"LR",readOnly:!0}),K.detailRuntimeCanvas.render(on(W),{direction:"LR",readOnly:!0,fitIfFirst:!0,runtimeOverlay:{run:c?.run,executions:f,currentPrompt:c?.currentPrompt,isApprovalWait:T,onOpenArtifact:se=>{n.onOpenDocument({taskId:l.id,taskTitle:l.title,relativePath:se,mode:"preview"})}}}))},S=document.getElementById("detailWfFold");if(S&&S.addEventListener("toggle",()=>{vt(l.id,"workflow",S.open),S.open&&E()}),document.getElementById("actWfToggleViewMode")?.addEventListener("click",()=>{K.detailWfViewMode=K.detailWfViewMode==="graph"?"strip":"graph",delete o.dataset.wfSig,Ot(e,t,n,s,r)}),document.getElementById("actWfRefreshAnalytics")?.addEventListener("click",()=>{p&&(K.workflowAnalyticsLastFetchAt.delete(p),K.workflowAnalyticsError.delete(p),t.getWorkflowAnalytics({runId:p,includeRounds:!0}).then(V=>{K.workflowAnalyticsCache.set(p,V),K.workflowAnalyticsLastFetchAt.set(p,Date.now()),K.mountedTaskId===l.id&&(delete o.dataset.wfSig,Ot(e,t,n,s,r))}).catch(V=>{K.workflowAnalyticsError.set(p,V.message),K.mountedTaskId===l.id&&(delete o.dataset.wfSig,Ot(e,t,n,s,r))}))}),E(),o.querySelectorAll("[data-focus-splice-step]").forEach(V=>{V.onclick=()=>{let Q=V.dataset.focusSpliceStep;Q&&(S&&!S.open&&(S.open=!0,vt(l.id,"workflow",!0)),K.detailWfViewMode!=="graph"&&y&&(K.detailWfViewMode="graph",delete o.dataset.wfSig,Ot(e,t,n,s,r)),E(),K.detailRuntimeCanvas?.centerOnNodes([Q]))}}),(T||C)&&p){let V=i||o,Q=re=>{if(re.attachment){Jt(re.attachment,t);return}if(re.fileInfo){let ae=re.fileInfo;t.getTaskFileUrl(l.id,ae.relativePath,ae.mimeType).then(oe=>{let fe={id:ae.attachmentId||`file:${l.id}:${ae.relativePath}`,taskId:l.id,ownerKind:"Task",fileName:ae.fileName,mimeType:ae.mimeType,sizeBytes:ae.sizeBytes,isImage:!0,storagePath:ae.storagePath,relativePath:ae.relativePath,createdAtUtc:ae.updatedAtUtc,downloadUrl:oe};Jt(fe,t,oe)}).catch(oe=>A(`打开图片预览失败：${oe.message}`))}};V.querySelectorAll("img[data-approval-lazy-img]").forEach(re=>{let ae=Number(re.dataset.approvalLazyImg),oe=j[ae];if(oe)if(oe.attachment){let fe=t.getCachedAttachmentPreviewUrl(oe.attachment);fe?re.src=fe:t.getAttachmentPreviewUrl(oe.attachment).then(ke=>{re.src=ke}).catch(()=>{})}else oe.fileInfo&&t.getTaskFileUrl(l.id,oe.fileInfo.relativePath,oe.fileInfo.mimeType).then(fe=>{re.src=fe}).catch(()=>{})}),V.querySelectorAll("[data-approval-open-img]").forEach(re=>{re.onclick=ae=>{ae.preventDefault();let oe=Number(re.dataset.approvalOpenImg),fe=j[oe];fe&&Q(fe)}}),V.querySelectorAll("[data-approval-open-mat]").forEach(re=>{re.onclick=ae=>{ae.preventDefault();let oe=Number(re.dataset.approvalOpenMat),fe=j[oe];if(fe){if(fe.isImage&&(fe.fileInfo||fe.attachment)){Q(fe);return}if(fe.relativePath&&fe.isText){n.onOpenDocument({taskId:l.id,taskTitle:l.title,relativePath:fe.relativePath,mode:"preview",readOnly:!0});return}if(fe.fileInfo){t.downloadTaskFile(l.id,fe.fileInfo.relativePath,fe.fileInfo.fileName).catch(ke=>A(`下载失败：${ke.message}`));return}if(fe.attachment){t.downloadAttachment(fe.attachment).catch(ke=>A(`下载失败：${ke.message}`));return}fe.rawPath&&Oe(fe.rawPath,"已复制材料路径")}}}),V.querySelectorAll("[data-approval-dl-mat]").forEach(re=>{re.onclick=()=>{let ae=Number(re.dataset.approvalDlMat),oe=j[ae];oe&&(oe.fileInfo?t.downloadTaskFile(l.id,oe.fileInfo.relativePath,oe.fileInfo.fileName).catch(fe=>A(`下载失败：${fe.message}`)):oe.attachment&&t.downloadAttachment(oe.attachment).catch(fe=>A(`下载失败：${fe.message}`)))}}),V.querySelectorAll("[data-approval-copy-mat]").forEach(re=>{re.onclick=()=>{let ae=Number(re.dataset.approvalCopyMat),oe=j[ae];oe?.rawPath&&Oe(oe.rawPath,"已复制送审材料路径")}});let se=V.querySelector("#actWfApprovalOpenFolder");se&&(se.onclick=()=>{t.openTaskStorageFolder(l.id).then(re=>A(re.message||`已打开工单 #${l.id} 文件空间`)).catch(re=>A(`打开文件空间失败：${re.message}`))});let U=V.querySelector("#actWfApprovalCopyFolder");U&&k&&(U.onclick=()=>Oe(k,"已复制文件空间路径"));let te=document.getElementById("wfApprovalNote");te&&(te.oninput=()=>{K.workflowApprovalDraftByRun.set(p,te.value)});let Y=()=>{wn(p);let re=Yt(p,K.workflowRunCache.get(p));t.getWorkflowApproval(p).then(ae=>{K.workflowApprovalCache.set(re,ae),K.workflowApprovalError.delete(re);try{Ot(e,t,n,s,r)}catch(oe){A(`刷新工作流视图失败：${oe.message}`)}}).catch(ae=>{K.workflowApprovalError.set(re,ae.message);try{Ot(e,t,n,s,r)}catch{}})},ie=document.getElementById("actWfRefreshApproval");ie&&(ie.onclick=Y);let pe=async re=>{let ae=document.getElementById("actWfApprove"),oe=document.getElementById("actWfReject");try{let fe=K.workflowRunCache.get(p),ke=Yt(p,fe),ve=K.workflowApprovalCache.get(ke)||fe?.pendingApproval,Me=ve?.approvalNonce;if(!Me){A("尚未获取到审批凭证 (approvalNonce)，请稍候或点击刷新审批凭证");return}let xe=document.getElementById("wfApprovalNote"),Ce=xe?.value.trim()||void 0;if(!re&&ve?.requireNoteOnReject&&!Ce){A("该审批步骤要求驳回时必须填写原因说明"),xe?.focus();return}ae&&(ae.disabled=!0),oe&&(oe.disabled=!0),await t.resolveWorkflowApproval(p,{approved:re,approvalNonce:Me,note:Ce,expectedTaskRevision:l.revision}),K.workflowApprovalDraftByRun.delete(p),wn(p),K.workflowRunLastFetchAt.delete(p),A(re?"已批准工作流审批，工作流将继续推进":"已驳回当前工作流步骤"),await n.onRefresh()}catch(fe){await ft(fe,{actionLabel:`工作流审批（工单 #${l.id}）`,onRefresh:()=>n.onRefresh()})||A(`工作流审批操作失败：${fe.message}`),wn(p),K.workflowRunLastFetchAt.delete(p),Y(),ae&&(ae.disabled=!1),oe&&(oe.disabled=!1)}},J=document.getElementById("actWfApprove");J&&(J.onclick=()=>{pe(!0)});let Z=document.getElementById("actWfReject");Z&&(Z.onclick=()=>{pe(!1)});let de=document.getElementById("wfEscalationNote");de&&(de.oninput=()=>{K.workflowApprovalDraftByRun.set(p,de.value)});let X=async re=>{let ae=document.getElementById("actWfEscApprove"),oe=document.getElementById("actWfEscRemediate");try{let fe=document.getElementById("wfEscalationNote")?.value.trim()||void 0;ae&&(ae.disabled=!0),oe&&(oe.disabled=!0),await t.resolveWorkflowEscalation(p,{decision:re,note:fe,autoApprovePreDeliveryApproval:!0,expectedTaskRevision:l.revision}),K.workflowApprovalDraftByRun.delete(p),K.workflowRunLastFetchAt.delete(p),A(re==="approve"?"人类升级裁决已批准放行，工作流将继续推进交付":"已附带意见退回精修步骤继续执行"),await n.onRefresh()}catch(fe){await ft(fe,{actionLabel:`工作流升级裁决（工单 #${l.id}）`,onRefresh:()=>n.onRefresh()})||A(`工作流升级裁决失败：${fe.message}`),K.workflowRunLastFetchAt.delete(p),ae&&(ae.disabled=!1),oe&&(oe.disabled=!1)}},le=document.getElementById("actWfEscApprove");le&&(le.onclick=()=>{X("approve")});let ee=document.getElementById("actWfEscRemediate");ee&&(ee.onclick=()=>{X("remediate")})}}async function po(e,t,n){let s=e.detail.task;if(!(s.executionMode==="Workflow"||!!(s.workflowId||s.workflowRunId)))return;let i=[];if(s.workflowId&&!K.workflowPreviewCache.has(s.workflowId)){let l=`preview:${s.workflowId}`;K.workflowFetchInFlight.has(l)||(K.workflowFetchInFlight.add(l),i.push(t.validateWorkflow(s.workflowId).then(v=>(K.workflowPreviewCache.set(s.workflowId,v),!0)).catch(()=>!1).finally(()=>{K.workflowFetchInFlight.delete(l)})))}let o=!1;if(s.workflowRunId){let l=s.workflowRunId,v=K.workflowRunCache.get(l),p=K.workflowRunLastFetchAt.get(l)||0,c=["Done","Cancelled"].includes(s.status);if(!v||!c&&Date.now()-p>3e3){let T=`run:${l}`;K.workflowFetchInFlight.has(T)||(K.workflowFetchInFlight.add(T),K.workflowRunLastFetchAt.set(l,Date.now()),i.push(t.getWorkflowRun(l).then(M=>{if(!M?.run)return!1;if(K.workflowRunCache.set(l,M),M.run.status!=="WaitingApproval"&&!M.run.waitingApproval)wn(l);else if(M.pendingApproval?.approvalNonce){let C=Yt(l,M);K.workflowApprovalCache.set(C,M.pendingApproval),K.workflowApprovalError.delete(C)}return o=!0,!0}).catch(()=>!1).finally(()=>{K.workflowFetchInFlight.delete(T)})))}let g=K.workflowAnalyticsCache.get(l),f=K.workflowAnalyticsLastFetchAt.get(l)||0;if(!g||!c&&Date.now()-f>5e3){let T=`analytics:${l}`;K.workflowFetchInFlight.has(T)||(K.workflowFetchInFlight.add(T),K.workflowAnalyticsLastFetchAt.set(l,Date.now()),i.push(t.getWorkflowAnalytics({runId:l,includeRounds:!0}).then(M=>(K.workflowAnalyticsCache.set(l,M),K.workflowAnalyticsError.delete(l),!0)).catch(M=>(K.workflowAnalyticsError.set(l,M.message),!0)).finally(()=>{K.workflowFetchInFlight.delete(T)})))}if(s.status==="Waiting"&&s.waitKind==="WorkflowApproval"){let T=K.workflowRunCache.get(l),M=Yt(l,T),C=!!(T?.pendingApproval?.approvalNonce||K.workflowApprovalCache.get(M)?.approvalNonce),x=`approval:${M}`;!C&&!K.workflowFetchInFlight.has(x)&&(K.workflowFetchInFlight.add(x),i.push(t.getWorkflowApproval(l).then(D=>{let I=Yt(l,K.workflowRunCache.get(l));return K.workflowApprovalCache.set(I,D),K.workflowApprovalError.delete(I),!0}).catch(D=>{let I=Yt(l,K.workflowRunCache.get(l));return K.workflowApprovalError.set(I,D.message),!0}).finally(()=>{K.workflowFetchInFlight.delete(x)})))}else wn(l)}if(i.length!==0)try{let l=await Promise.all(i);if(K.mountedTaskId!==s.id)return;l.some(Boolean)&&n(o)}catch(l){A(`同步工作流详情失败：${l.message}`)}}function ds(e){if(!e||e.length===0)return null;let t=0,n=0,s=0,r=0;for(let l of e)l.status==="Done"?t++:l.status==="Cancelled"?n++:l.status==="Failed"?s++:r++;let i=e.length-n,o=i>0?Math.round(t*1e3/i)/10:0;return{totalCount:e.length,effectiveTotalCount:i,completedCount:t,cancelledCount:n,activeCount:r,failedCount:s,completionPercent:o}}function cs(e,t){if(!e||e.totalCount<=0)return"";let n=Math.max(0,Math.min(100,Math.round(e.completionPercent))),s=e.effectiveTotalCount>0&&e.completedCount>=e.effectiveTotalCount,r=e.failedCount>0,i=s?"subtask-progress-fill is-done":r?"subtask-progress-fill is-warn":"subtask-progress-fill",o=[`子单完成率 ${e.completedCount}/${e.effectiveTotalCount}（${n}%）`];e.activeCount>0&&o.push(`进行中/待执行 ${e.activeCount}`),e.failedCount>0&&o.push(`需介入 ${e.failedCount}`),e.cancelledCount>0&&o.push(`已撤销 ${e.cancelledCount}`);let l=o.join(" · "),v=r?`<span class="subtask-progress-fail">· ${e.failedCount}失败</span>`:"",p=e.effectiveTotalCount>0?`${e.completedCount}/${e.effectiveTotalCount}`:"0/0";if(t==="tree"||t==="row")return`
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
  `}function mo(e){let t=new Map;if(!e)return t;for(let n of e.recentCompleted||[])t.has(n.taskId)||t.set(n.taskId,n);for(let n of e.queued||[])t.set(n.taskId,n);for(let n of e.running||[])t.set(n.taskId,n);return t}function fo(e){let t=new Map;if(!e)return t;for(let n of e.queued||[])t.set(n.taskId,n);return t}function go(e){return e.kind==="MergeVerify"?"🔀 合并验证":e.kind==="Filtered"?"🧪 定向测试":"🧪 托管测试"}function ho(e){if(e.status==="Succeeded")return{pct:100,basePct:100,spanPct:0,currentStepEstMs:0};if(e.status==="Queued")return{pct:0,basePct:0,spanPct:0,currentStepEstMs:0};let t=e.plannedSteps||[],n=e.totalStepCount||t.length||0,s=e.completedStepCount||0;if(n<=0)return{pct:e.status==="Running"?28:0,basePct:15,spanPct:70,currentStepEstMs:0};let r=s/n*100,i=1/n*100,l=t.find(p=>p.status==="Running")?.estimatedDurationMs||0;if(e.status==="Running"&&l>0&&e.currentStepStartedAtUtc){let p=Math.max(0,Date.now()-new Date(e.currentStepStartedAtUtc).getTime()),c=Math.min(.95,Math.max(.08,p/l));return{pct:Math.min(97,Math.max(5,Math.round(r+i*c))),basePct:r,spanPct:i,currentStepEstMs:l}}let v=e.status==="Running"&&s<n?s+.35:s;return{pct:Math.max(6,Math.min(97,Math.round(v/n*100))),basePct:r,spanPct:i,currentStepEstMs:l}}function On(e,t){if(!e)return"";let n=new Date(e).getTime();if(!Number.isFinite(n))return"";let s=t?new Date(t).getTime():Date.now();return Ke(Math.max(0,(s-n)/1e3))}function Nr(e){return!e||e.length===0?"":`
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
    `}return""}function Nn(e,t,n=!1){if(!e||(t==="Done"||t==="Cancelled")&&e.status!=="Running"&&e.status!=="Queued")return"";let r=go(e);if(e.status==="Running"){let i=ho(e),o=e.totalStepCount||e.plannedSteps?.length||0,l=Math.min(e.currentStepIndex||(e.completedStepCount||0)+1,Math.max(1,o)),v=o>0?`${l}/${o}`:"执行中",c=e.plannedSteps?.find(T=>T.status==="Running")?.shortLabel||e.currentStepCommand||`预设 ${e.verifyPreset}`,m=e.startedAtUtc||"",g=e.estimatedTotalMs||0,f=On(m),R=e.estimatedRemainingMs&&e.estimatedRemainingMs>0?` · 约剩 ${Qe(e.estimatedRemainingMs)}`:"",W=e.kind==="MergeVerify"?"test-progress-fill is-merge":"test-progress-fill is-running";return`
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
    `:""}function vo(e,t){if(!e&&!t)return"";if(e){let n=Math.max(1,e.totalStages||8),s=Math.min(n,Math.max(1,e.stageIndex||1)),r=Array.from({length:n},(l,v)=>`<span class="merge-stage-seg ${v+1<s?"is-done":v+1===s?"is-active":""}"></span>`).join(""),i=On(e.startedAtUtc),o=e.estimatedRemainingMs&&e.estimatedRemainingMs>0?` · 约剩 ${Qe(e.estimatedRemainingMs)}`:"";return`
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
  `}function yo(e){if(!e)return"";let t=go(e),n=ho(e),s=e.totalStepCount||e.plannedSteps?.length||e.steps?.length||0,r=e.completedStepCount||0,i=On(e.startedAtUtc,e.completedAtUtc),o=e.status==="Running"?"执行中":e.status==="Queued"?`排队第 ${e.queuePosition||1} 位`:e.status==="Yielded"?"已让路重排":e.status==="Succeeded"?"已通过":e.status==="Failed"?"未通过":"已取消",l=e.status==="Succeeded"?"test-progress-fill is-done":e.status==="Failed"?"test-progress-fill is-fail":e.kind==="MergeVerify"?"test-progress-fill is-merge":"test-progress-fill is-running",v=e.plannedSteps&&e.plannedSteps.length>0?e.plannedSteps:null,p=v?`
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
  `}function bo(e,t,n,s){if(!e?.detail?.task)throw new Error("工单详情数据不完整");let{detail:r,sessionOpenHint:i}=e,o=r.task,l=document.getElementById("detailBody"),v=o.status==="Waiting"&&o.waitKind==="WorkflowApproval",p=o.status==="Waiting"&&o.waitKind==="HumanAction",c=o.status==="Waiting"&&o.waitKind==="UserPaused",m=document.getElementById("detailId");m.textContent=`#${o.id}`,m.className=`task-key task-key-lg ${o.status==="Failed"?"task-key-err":o.status==="PlanReady"||v||p?"task-key-warn":""}`,m.onclick=()=>Oe(`#${o.id}`,"已复制工单编号");let g=document.getElementById("detailRevision");if(g){let x=o.revision??1;g.textContent=`r${x}`,g.title=`工单乐观并发修订号 r${x}`}let f=document.getElementById("detailStatus");f.textContent=es(o.status,o.waitKind),f.className=`status-badge st-${c?"UserPaused":p?"HumanAction":o.status}`,document.getElementById("detailTitle").textContent=o.title;let R=K.mountedTaskId===o.id&&!!l.querySelector("#detailSlotTop");if(!R){bn(),K.lastRenderedHumanSlotKey="",K.mountedTaskId=o.id,l.innerHTML=`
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
    `;let x=K.commitInspectCache.get(o.id);if(x){let I=document.getElementById("commitInspectArea");if(I)try{I.innerHTML=Ns(x)}catch{K.commitInspectCache.delete(o.id)}}let D=document.getElementById("detailCommitsFold");D&&(D.open=wt(o.id,"commits",!!x),D.addEventListener("toggle",()=>{K.mountedTaskId!==null&&vt(K.mountedTaskId,"commits",D.open)}));try{qr(o.id,t,n)}catch(I){throw K.mountedTaskId=null,I}}let W=l.scrollTop,T=document.getElementById("detailMsgList"),M=T.scrollTop;try{qn(e,t,n,s,i)}catch(x){throw R||(K.mountedTaskId=null),x}l.scrollTop=W,T.scrollTop=M,document.getElementById("detailDrawer").classList.contains("hidden")&&Re("detailDrawer")}function qn(e,t,n,s,r){let{detail:i,liveSessionState:o,waiterConnected:l,collabWaiterConnected:v,mergeWaiterConnected:p,pendingMergeRetry:c,isStaleSession:m,sessionActivity:g}=e,f=i.task,R=Array.isArray(i.subtasks)?i.subtasks:[],W=Array.isArray(i.prerequisites)?i.prerequisites:[],T=Array.isArray(i.dependents)?i.dependents:[],M=Array.isArray(i.events)?i.events:[],C=Array.isArray(i.messages)?i.messages:[],x=Array.isArray(i.tags)?i.tags:[],D=Array.isArray(i.stageSpans)?i.stageSpans:[],I=Array.isArray(i.attachments)?i.attachments:[],B=Array.isArray(i.workspaceFiles)?i.workspaceFiles:[],L=Array.isArray(s.schedules)?s.schedules:[],h=f.executionMode==="Manual",H=f.status==="Waiting"&&f.waitKind==="HumanAction",F=f.executionMode==="Workflow"||!!(f.workflowId||f.workflowRunId),z=f.status==="Waiting"&&f.waitKind==="WorkflowApproval",G=f.status==="Waiting"&&f.waitKind==="UserPaused",$=f.workflowRunId?K.workflowRunCache.get(f.workflowRunId):void 0,P=Array.isArray($?.executions)?$.executions:[],j=(P.find(ce=>ce.stepId===$?.run?.currentStepId)||P[P.length-1])?.stepKind,k=F&&($?.run?.status==="WaitingVerify"||g?.kind==="WaitingTest"||j==="Verify"),q=F&&(z||k||$?.run?.status==="WaitingApproval"||j==="Deliver"||j==="Approval"||f.status==="Running"&&!f.sessionId),d=q||G?void 0:o,u=q||G||h?!1:m,y=(q||G||h)&&g&&(g.kind==="SuspectedStale"||g.kind==="SessionNotFound")?void 0:g,O=[];if(["Done","Cancelled"].includes(f.status)||O.push('<button type="button" class="btn btn-sm" id="actEdit">编辑工单</button>'),f.status==="Draft"&&O.push('<button type="button" class="btn btn-primary btn-sm" id="actPublish">发布工单</button>'),f.status==="Queued"&&!h){let ce=W.filter(Wt=>Wt.status!=="Done"&&Wt.status!=="Cancelled"),Xe=ce.length>0,Pt=!!s.hibernateActive,St=Pt?"当前仓库处于休眠冻结中，请先在顶栏点击「恢复全部」后再启动工单":Xe?`前置依赖 ${ce.map(Wt=>`#${Wt.taskId}`).join("、")} 尚未完成`:"忽略暂停派发开关，在槽位不满时立即开始执行此工单";O.push(`<button type="button" class="btn btn-primary btn-sm" id="actStartNow" ${Xe||Pt?"disabled":""} title="${a(St)}">▶ 立即开始执行</button>`)}f.status==="Waiting"&&!z&&!G&&!H&&O.push('<button type="button" class="btn btn-warn btn-sm" id="actForceWake">⚡ 强制唤醒会话</button>'),!F&&!h&&f.dispatchMode==="WakeBoundSession"&&["Draft","Blocked","Queued","Failed"].includes(f.status)&&O.push('<button type="button" class="btn btn-sm" id="actSwitchNew">改由新会话启动</button>'),!F&&!h&&f.status==="PlanReady"&&O.push('<button type="button" class="btn btn-success btn-sm" id="actApprove">✓ 批准方案并开干</button>'),!F&&!h&&f.executionMode!=="ExternalSession"&&["Running","Waiting","Failed"].includes(f.status)&&O.push(`<button type="button" class="btn btn-sm" id="actMerge">${f.autoMerge?"手动送入合并队列":"手动标记分支交付"}</button>`),!F&&!h&&["Running","Planning","PlanReady","Waiting","MergeQueued","Failed"].includes(f.status)&&O.push('<button type="button" class="btn btn-success btn-sm" id="actComplete">标记已完成</button>');let _=!q&&!h&&f.executionMode!=="ExternalSession"&&["Running","Planning"].includes(f.status)&&!f.sessionId,b=d==="NotFound";if(!q&&!h&&f.executionMode!=="ExternalSession"&&["Running","Planning","Waiting"].includes(f.status)&&(u||_||b)&&O.push('<button type="button" class="btn btn-warn btn-sm" id="actRequeue">↻ 重置回排队</button>'),f.status==="Failed"||f.status==="Cancelled")if(F&&f.workflowRunId){let ce=K.workflowRetryModeByTask.get(f.id)||"ResumeFailedStep";O.push(`
        <span class="wf-retry-group">
          <select id="wfRetryMode" class="inline-select" title="选择工作流重试模式">
            <option value="ResumeFailedStep" ${ce==="ResumeFailedStep"?"selected":""}>断点续跑失败步骤 (ResumeFailedStep)</option>
            <option value="RestartWorkflow" ${ce==="RestartWorkflow"?"selected":""}>从头重跑整条工作流 (RestartWorkflow)</option>
          </select>
          <button type="button" class="btn btn-primary btn-sm" id="actRetry">↻ 重试工作流</button>
        </span>
      `)}else O.push('<button type="button" class="btn btn-primary btn-sm" id="actRetry">↻ 重新激活</button>');f.status==="Done"&&!f.isArchived&&f.executionMode!=="ExternalSession"&&O.push('<button type="button" class="btn btn-warn btn-sm" id="actReopenToggle" title="基于最新主干原单重开返工，优先热续跑原执行会话">↺ 原单重开返工</button>'),F&&!["Done","Cancelled"].includes(f.status)&&O.push('<button type="button" class="btn btn-danger btn-sm" id="actWorkflowAbort" title="中止工作流运行并撤销该工单（保留现场与日志）">⛔ 强制中止工作流</button>'),O.push('<button type="button" class="btn btn-sm" id="actOpenStorageDir" title="在系统文件管理器中打开此工单的文件空间目录">📂 打开文件空间</button>'),O.push('<button type="button" class="btn btn-sm" id="actCreateSub">+ 派发子单</button>');let S=R.length>0;f.isArchived?(O.push('<button type="button" class="btn btn-sm" id="actUnarchive">📤 取消归档</button>'),S&&O.push(`<button type="button" class="btn btn-sm" id="actUnarchiveTree">📤 恢复含子单(${R.length})</button>`)):(O.push('<button type="button" class="btn btn-sm" id="actArchive">📦 归档</button>'),S&&O.push(`<button type="button" class="btn btn-sm" id="actArchiveTree">📦 归档含子单(${R.length})</button>`));let V=[];f.isArchived&&V.push(`<div class="banner banner-warn">📦 该工单已于 ${De(f.archivedAtUtc)} 归档（已收纳到归档箱，可随时点击上方“取消归档”恢复）。</div>`);let Q=f.status==="Failed"||f.lastError?Zn(f.lastError,M):null;f.status==="Failed"&&Q?.isTransientNetwork?V.push(`<div class="banner banner-warn">🌐 <strong>${a(Q.label)}（区别于代码冲突/验证失败）</strong>：${a(Q.hint)}</div>`):f.lastError&&V.push(`<div class="banner banner-err">⚠ <strong>${Q?a(Q.label):"最近异常"}</strong>：${a(f.lastError)}</div>`),c&&V.push('<div class="banner banner-warn">⏳ 合并/变基验证失败，修复指令已投递回原会话等待接取。</div>');let se=L.filter(ce=>ce.hasOverlapWarning&&ce.lastTaskId===f.id);for(let ce of se)V.push(`<div class="banner banner-err">⚠ ${a(ce.overlapWarningMessage||`该工单尚未完成，已阻塞定时任务「${ce.name}」创建新工单。`)}</div>`);_?V.push('<div class="banner banner-err">⚠ 该工单处于执行中但未绑定有效会话（可能因服务重启或派发中断导致），可点击上方“↻ 重置回排队”或等待自动巡检恢复。</div>'):b?V.push('<div class="banner banner-err">⚠ 检测到该工单关联会话在远端已不存在，可点击上方“↻ 重置回排队”重新拉起会话（原会话记录将保留供归档）。</div>'):u&&V.push('<div class="banner banner-err">⚠ 检测到该工单关联会话已持续空闲，疑似等待人工确认或忘记提交交付，请打开会话查看或点击“↻ 重置回排队”。</div>'),(f.reopenCount??0)>0&&f.reopenReason&&!["Done","Cancelled"].includes(f.status)&&V.push(`<div class="banner banner-warn">🔁 <strong>原单重开返工 #${f.reopenCount}</strong>：${a(f.reopenReason)}</div>`),i.unreadMessageCount>0&&!v&&V.push(`<div class="banner banner-warn">✉ 当前有 ${i.unreadMessageCount} 条未读信箱消息（将在目标会话调用看板工具或交卷前送达）。</div>`);let U=s.activeMerge&&s.activeMerge.taskId===f.id?s.activeMerge:null,te=f.status==="MergeQueued"||U?vo(U,s.mergeQueueEntry):"",Y=yo(e.latestTestRun),ie=f.status==="Done"&&!f.isArchived&&f.executionMode!=="ExternalSession"&&K.reopenFormOpenByTask.has(f.id),pe=K.reopenReasonDraftByTask.get(f.id)||"",J=K.reopenResumeByTask.get(f.id)??!0,Z=ie?`
      <div class="wf-approval-card" id="detailReopenCard">
        <div class="wf-approval-head">
          <span class="wf-approval-title">↺ 原单重开返工（#${f.id}）</span>
          <span class="text-faint" style="font-size:11px;">基于最新主干分配新隔离工作区，父单与未启动下游自动回退阻塞等待重审</span>
        </div>
        <textarea id="reopenReasonInput" rows="2" placeholder="填写打回精修/返工要求（必填）...">${a(pe)}</textarea>
        <div class="action-bar" style="justify-content:space-between;align-items:center;">
          <label style="display:inline-flex;align-items:center;gap:6px;font-size:12px;cursor:pointer;">
            <input id="reopenResumeCheck" type="checkbox" ${J?"checked":""} />
            <span>优先热续跑原执行会话（保留原设计与上下文缓存）</span>
          </label>
          <div class="action-bar">
            <button type="button" class="btn btn-sm" id="actReopenCancel">取消</button>
            <button type="button" class="btn btn-warn btn-sm" id="actReopenConfirm">↺ 确认重开返工</button>
          </div>
        </div>
      </div>
    `:"",de=document.getElementById("reopenReasonInput");de&&ie&&K.reopenReasonDraftByTask.set(f.id,de.value),document.getElementById("detailSlotTop").innerHTML=`
    <div class="action-bar">${O.join("")}</div>
    ${Z}
    ${V.join("")}
    ${te}
    ${Y}
  `,is(e,t,n,s,r),Ot(e,t,n,s,r),Fn(e,t,n),Xt(e,t,n);let X=x.length?x.map(ce=>`<span class="tag tag-custom" style="border-color:${a(ce.color)};color:${a(ce.color)};">${a(ce.name)}</span>`).join(" "):'<span class="text-muted">未打标签</span>',le=i.parentTask?`<button type="button" class="link-chip" data-jump-task="${i.parentTask.id}">↑ #${i.parentTask.id} [${a(st[i.parentTask.status]||i.parentTask.status)}] ${a(i.parentTask.title)}</button>`:'<span class="text-muted">顶层工单</span>',ee=f.status==="Waiting"?G?`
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
              目标：${f.waitingForTaskIds?.length?f.waitingForTaskIds.map(ce=>`#${ce}`).join(", "):"等待信箱消息"}（${a(f.waitMode||"All")}）<br/>
              倒计时：<strong>${a(ss(f.waitTimeoutAtUtc))}</strong>（监听：${v?"在线":"离线"}）
              ${f.waitReason?`<br/>原因：${a(f.waitReason)}`:""}
            </div>
          `:"",re=f.scheduledTaskId?L.find(ce=>ce.id===f.scheduledTaskId):null,ae=f.scheduledTaskId?`
      <div class="kv-k">来源定时</div>
      <div>
        <span class="tag tag-schedule">⏱ ${a(re?`${re.name} (#${re.id})`:`定时任务 #${f.scheduledTaskId}`)}</span>
        ${f.scheduledIssueKey?`<span class="tag tag-parent">问题类型：${a(f.scheduledIssueKey)}</span>`:""}
        ${Xa(re)}
      </div>
    `:"",oe=f.status==="MergeQueued"?`<div class="kv-k">合入回告</div><div>${p?'<span class="tag tag-hash">原会话在线等待合入结果</span>':'<span class="text-muted">合并完成后将自动同步原会话状态</span>'}</div>`:"",fe=Array.from(new Set([...f.sessionIds||[],...f.sessionId?[f.sessionId]:[]].filter(Boolean))),ke=fe.length>1?`<div class="text-muted" style="margin-top:4px;">共关联 ${fe.length} 个会话（归档时将一并归档）：${fe.map(ce=>`<code>${a(ce)}</code>`).join("、")}</div>`:"",ve=Qa(D),Me=i.storageDirPath||"",xe=["Done","Cancelled"].includes(f.status),Ce=!xe&&!f.isArchived,Ue=f.walkthroughDocPath?B.find(ce=>ce.relativePath.toLowerCase()===f.walkthroughDocPath.toLowerCase()):B.find(ce=>ce.role==="walkthrough"),Le=f.planDocPath?B.find(ce=>ce.relativePath.toLowerCase()===f.planDocPath.toLowerCase()):B.find(ce=>ce.role==="plan"),Ve=i.governance,Se=R.some(ce=>ce.status!=="Cancelled"),Ee=Ve?.parentAuditRoundCount??0,N=Ve?.latestParentAuditVerdict==="Passed"&&!Ve?.parentAuditStale,ne=Ve?.latestParentAuditReportPath||null,he=Se&&!!(Ve?.requireParentAuditRound||Ee>0)?`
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
            ${!xe&&!f.isArchived&&!N?'<button type="button" class="btn btn-primary btn-xs" id="detailApproveParentAuditBtn">👤 人工确认审计通过</button>':""}
          </div>
        </div>
      </div>
    `:"",Ae=f.requireWalkthrough||Ue?`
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
            ${Ce?`<button type="button" class="btn btn-xs" id="detailEditWalkthroughBtn">${Ue?"✏ 编辑":"✍ 编写 Walkthrough"}</button>`:""}
          </div>
        </div>
      </div>
    `:"",_e=B.filter(ce=>!ce.isImage),ot=_e.length>0?`
      <div class="ws-file-list">
        ${_e.map(ce=>{let Xe=ce.role==="walkthrough"?'<span class="tag tag-hash">Walkthrough</span>':ce.role==="plan"?'<span class="tag tag-warn">方案</span>':ce.isMarkdown?'<span class="tag">MD</span>':ce.isText?'<span class="tag">文本</span>':'<span class="tag">文件</span>',Pt=ce.sizeBytes<1024?`${ce.sizeBytes} B`:`${(ce.sizeBytes/1024).toFixed(1)} KB`;return`
            <div class="ws-file-row">
              <div class="ws-file-main" data-ws-open="${a(ce.relativePath)}" data-ws-istext="${ce.isText?"1":"0"}" title="${a(ce.storagePath)}">
                ${Xe}
                <span class="ws-file-path">${a(ce.relativePath)}</span>
                <span class="text-faint mono" style="font-size:11px;flex-shrink:0;">${Pt}</span>
              </div>
              <div class="action-bar" style="flex-shrink:0;">
                ${ce.isText?`<button type="button" class="btn btn-xs" data-ws-preview="${a(ce.relativePath)}">📖 阅读</button>`:""}
                ${ce.isText&&Ce?`<button type="button" class="btn btn-xs" data-ws-edit="${a(ce.relativePath)}">✏</button>`:""}
                <button type="button" class="btn btn-xs" data-ws-download="${a(ce.relativePath)}" title="下载">⬇</button>
                ${Ce?`<button type="button" class="btn btn-xs" data-ws-delete="${a(ce.relativePath)}" title="删除">🗑</button>`:""}
              </div>
            </div>
          `}).join("")}
      </div>
    `:"",jt=I.filter(ce=>ce.isImage),mt=B.filter(ce=>ce.isImage&&!jt.some(Xe=>Xe.id===ce.attachmentId)),Jn=I.filter(ce=>!ce.isImage&&!B.some(Xe=>Xe.attachmentId===ce.id)),be=[...jt,...Jn],me=be.length>0?Rs(be,t,{canDelete:Ce}):"",Ie=mt.length>0?`
      <div class="ws-file-list" style="margin-top:6px;">
        ${mt.map(ce=>`
          <div class="ws-file-row">
            <div class="ws-file-main" data-ws-open-img="${a(ce.relativePath)}" title="${a(ce.storagePath)}">
              <span class="tag">🖼 图片</span>
              <span class="ws-file-path">${a(ce.relativePath)}</span>
              <span class="text-faint mono" style="font-size:11px;flex-shrink:0;">${(ce.sizeBytes/1024).toFixed(1)} KB</span>
            </div>
            <div class="action-bar" style="flex-shrink:0;">
              <button type="button" class="btn btn-xs" data-ws-open-img="${a(ce.relativePath)}">🔍 预览</button>
              <button type="button" class="btn btn-xs" data-ws-download="${a(ce.relativePath)}">⬇</button>
              ${Ce?`<button type="button" class="btn btn-xs" data-ws-delete="${a(ce.relativePath)}">🗑</button>`:""}
            </div>
          </div>
        `).join("")}
      </div>
    `:"",He=Math.max(B.length,I.length),Be=He===0?`<div class="text-muted" style="font-size:12px;">${Ce?"暂无文档或附件，可点击右上角“新建文档”或拖拽图片/文件到此处（文档内可用相对路径引用图片，归档后依然可查看）":"该工单存储空间内暂无文档或附件"}</div>`:"",Je=f.contextRefs||[],Ne=f.excludedScopes||[],we=f.changedFiles||[],$e=i.parentContext,rt=!!$e?.sharedContextDocRelativePath||Je.length>0||Ne.length>0,ze=wt(f.id,"context_pack",!1),Ge=[];$e?.sharedContextDocRelativePath&&Ge.push(`父单 #${$e.parentTaskId} 底稿`),Je.length>0&&Ge.push(`锚点 ${Je.length}`),Ne.length>0&&Ge.push(`排除 ${Ne.length}`);let Ht=rt?`
      <details class="section detail-fold" id="detailContextFold" ${ze?"open":""}>
        <summary class="detail-fold-summary">
          <span class="detail-fold-title">🧩 上下文复用包</span>
          <span class="detail-fold-meta">${a(Ge.join(" · "))}</span>
        </summary>
        <div class="detail-fold-body">
          ${$e?.sharedContextDocRelativePath?`<div style="margin-bottom:6px;"><button type="button" class="btn btn-xs" id="detailReadParentContextBtn">📖 阅读父单底稿（#${$e.parentTaskId}/${a($e.sharedContextDocRelativePath)}）</button></div>`:""}
          <div class="kv">
            ${$e?.sharedContextDocRelativePath?`<div class="kv-k">继承父单底稿</div><div class="mono">#${$e.parentTaskId} / ${a($e.sharedContextDocRelativePath)}${$e.sharedContextTotalBytes?` <span class="text-muted">（${($e.sharedContextTotalBytes/1024).toFixed(1)} KB${$e.sharedContextTruncated?"，派发时截取前段":""}）</span>`:""}</div>`:""}
            ${Je.length>0?`<div class="kv-k">代码锚点（${Je.length}）</div><div class="mono" style="white-space:pre-wrap;font-size:12px;">${Je.map(ce=>a(ce)).join(`
`)}</div>`:""}
            ${Ne.length>0?`<div class="kv-k">已排除区域</div><div class="tag-row">${Ne.map(ce=>`<span class="tag">${a(ce)}</span>`).join("")}</div>`:""}
          </div>
        </div>
      </details>
    `:"",Mn=we.length>0?`<div class="kv-k">实际改动文件（${we.length}）</div><div class="mono" style="white-space:pre-wrap;font-size:12px;max-height:140px;overflow:auto;">${we.map(ce=>a(ce)).join(`
`)}</div>`:"",qi=Ve?.latestReviewVerdict&&Ve.latestReviewVerdict!=="None"?Ve.latestReviewVerdict==="Passed"?Ve.latestReviewIsIndependent?`<span class="tag tag-hash" title="独立审查人：${a(Ve.latestReviewReviewer||"-")} (${a(Ve.latestReviewReviewerRole||"-")})">🛡️ 独立审查通过</span>`:`<span class="tag tag-warn" title="提交方内联自检声明（reviewer=${a(Ve.latestReviewReviewer||"agent")}），非独立审查">⚠️ 仅内联自检</span>`:`<span class="tag tag-warn">🔍 审查：${a(Ve.latestReviewVerdict)}</span>`:"",Ui=[i.parentTask?`<button type="button" class="link-chip" data-jump-task="${i.parentTask.id}">↑ 父单 #${i.parentTask.id} ${a(i.parentTask.title)}</button>`:"",...x.map(ce=>`<span class="tag tag-custom" style="border-color:${a(ce.color)};color:${a(ce.color)};">${a(ce.name)}</span>`),qi,(f.reopenCount??0)>0?`<span class="tag tag-warn">🔁 返工 #${f.reopenCount}</span>`:"",f.mergedCommitHash?`<span class="tag tag-hash mono">已合入 ${a(dt(f.mergedCommitHash))}</span>`:f.deliveredBranchHash?`<span class="tag tag-branch mono">分支 ${a(dt(f.deliveredBranchHash))}</span>`:"",`<span class="tag">P${f.priority}</span>`,`<span class="tag">${a(f.adapterName)} / ${a(f.model)}</span>`].filter(Boolean).join(" "),ji=f.completionSummary||f.planSummary?`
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
    <div class="detail-quick-meta-bar">${Ui}</div>
    ${Ae}
    ${he}
    ${ji}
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
          ${Le?'<button type="button" class="btn btn-xs" id="detailReadPlanBtn">📖 方案文档</button>':""}
          ${Ce?`
            <button type="button" class="btn btn-xs" id="detailNewDocBtn">✍ 新建文档</button>
            <button type="button" class="btn btn-xs" id="detailAddImgBtn">🖼 添加图片</button>
            <button type="button" class="btn btn-xs" id="detailAddFileBtn">📎 添加文件</button>
            <input id="detailAttImgInput" type="file" accept="image/*" multiple class="hidden" />
            <input id="detailAttFileInput" type="file" multiple class="hidden" />
          `:'<span class="tag">归档/终态只读保留</span>'}
        </div>
      </div>
      ${Me?`
        <div class="ws-dir-bar">
          <span class="mono text-muted" style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;" title="${a(Me)}">📁 ${a(Me)}</span>
          <div class="action-bar" style="flex-shrink:0;">
            <button type="button" class="btn btn-primary btn-xs" id="detailOpenStorageDirBtn" title="在系统文件管理器中打开工单文件空间">📂 打开文件空间</button>
            <button type="button" class="btn btn-xs" id="detailCopyStorageDirBtn">📋 复制目录</button>
          </div>
        </div>
      `:""}
      ${ot}
      <div id="detailTaskAttGallery">${me}</div>
      ${Ie}
      ${Be}
    </div>
  `;let Vi=wt(f.id,"exec_meta",!1),_i=[`${f.adapterName}/${f.model}`,f.branchName?f.branchName:"",we.length>0?`${we.length} 文件改动`:"",D.length>0?`${D.length} 阶段`:""].filter(Boolean).join(" · "),da=document.getElementById("detailSlotTechMeta");if(da){da.innerHTML=`
      ${Ht}
      <details class="section detail-fold" id="detailExecMetaFold" ${Vi?"open":""}>
        <summary class="detail-fold-summary">
          <span class="detail-fold-title">🛠 执行、会话与 Git 元数据</span>
          <span class="detail-fold-meta mono">${a(_i)}</span>
        </summary>
        <div class="detail-fold-body">
          <div style="display:flex;justify-content:flex-end;margin-bottom:6px;">
            <button type="button" class="btn btn-xs" id="detailOpenTaskLogsBtn">📋 查运行日志</button>
          </div>
          <div class="kv">
            <div class="kv-k">类型标签</div><div>${X}</div>
            <div class="kv-k">所属父单</div><div>${le}</div>
            ${ae}
            <div class="kv-k">模式 / 交付</div><div>${f.executionMode==="Manual"?"👤 人工参与（不自动调度 AI · 需人工确认完成）":`${f.executionMode==="PlanOnly"?"仅制定方案":f.executionMode==="ExternalSession"?"绑定现有会话":f.executionMode==="Workflow"?`工作流编排（${a(yt(f.workflowId)||f.workflowId||"默认")}）`:"自动开发"} · ${f.autoMerge?"验证合入主干":"仅分支交付"}`} · P${f.priority}${h?"":` · ${f.requireWalkthrough?"要求 Walkthrough":"不要求 Walkthrough"}`}</div>
            <div class="kv-k">${h?"协助环境":"环境 / 模型"}</div><div>${h?f.sessionId?`${a(f.adapterName)} / <strong>${a(f.model)}</strong>`:'<span class="text-muted">按需手动拉起 AI 协助会话</span>':`${a(f.adapterName)} / <strong>${a(f.model)}</strong>${Ja(f.modelSource)} · 验证：${a(f.verifyPreset)}`}</div>
            <div class="kv-k">派发方式</div><div>${f.dispatchMode==="WakeBoundSession"?`唤醒原会话（${l?"在线":"离线"}）`:"新开会话"}</div>
            ${oe}
            ${ee}
            <div class="kv-k">关联会话</div>
            <div class="mono">
              ${a(f.sessionTitle||"-")}${d?` [${a(d)}]`:""}${Ya(y)}<br/>
              ${y?.lastUpdateTimeUtc?`<span class="text-muted">最近活跃：${a(De(y.lastUpdateTimeUtc))}</span><br/>`:""}
              ${r?`${a(r)} <button type="button" class="btn btn-xs" id="copySessionBtn">复制</button>`:"-"}
              ${ke}
            </div>
            <div class="kv-k">分支 / 目录</div><div class="mono">${a(f.branchName||"-")}<br/>${a(f.worktreePath||"-")}</div>
            <div class="kv-k">合入 / 交付</div>
            <div class="mono">
              ${f.mergedCommitHash?`主干：${a(f.mergedCommitHash)}`:f.deliveredBranchHash?`分支：${a(f.deliveredBranchHash)}`:"-"}
              ${f.previousMergedCommits&&f.previousMergedCommits.length>0?`<br/><span class="text-muted">历史合入：${f.previousMergedCommits.map(Pt=>a(dt(Pt))).join(" → ")}</span>`:""}
            </div>
            ${f.walkthroughDocPath?`<div class="kv-k">Walkthrough</div><div class="mono">${a(f.walkthroughDocPath)}</div>`:""}
            ${Mn}
            ${f.lastError?`<div class="kv-k">${Q?.isTransientNetwork?"网络故障说明":"最近异常"}</div><div style="color:${Q?.isTransientNetwork?"var(--warn)":"var(--err)"};white-space:pre-wrap;">${Q?`<span class="tag ${Q.isTransientNetwork?"tag-warn":"tag-err"}">${a(Q.label)}</span> `:""}${a(f.lastError)}</div>`:""}
          </div>
          ${ve?`<div style="margin-top:8px;">${ve}</div>`:""}
        </div>
      </details>
    `;let ce=document.getElementById("detailContextFold");ce&&ce.addEventListener("toggle",()=>vt(f.id,"context_pack",ce.open));let Xe=document.getElementById("detailExecMetaFold");Xe&&Xe.addEventListener("toggle",()=>vt(f.id,"exec_meta",Xe.open))}K.currentTaskRevisionById.set(f.id,f.revision??1),qs(f,t),document.getElementById("detailMsgHeading").textContent=`工单信箱 / 紧急协调消息（${C.length}）`,document.getElementById("detailMsgAckWrap").innerHTML=C.some(ce=>!ce.ackedAtUtc)?'<button type="button" class="btn btn-sm" id="actAckMsgs">全部标为已确认</button>':"";let ca=document.getElementById("detailMsgList"),ks=[];ca.innerHTML=C.length>0?C.map(ce=>{let Xe=ce.senderRole==="User"?"用户":ce.fromTaskId?`工单 #${ce.fromTaskId}`:ce.senderRole,Pt=ce.ackedAtUtc?'<span class="tag tag-hash">已确认</span>':ce.readAtUtc?'<span class="tag">已送达</span>':'<span class="tag tag-warn">未读</span>',St=ce.attachments||[];St.length>0&&ks.push(...St);let Wt=St.length>0?`<div class="msg-attachments">${Rs(St,t,{canDelete:!1,compact:!0})}</div>`:"",un=ce.content?`<div class="msg-body">${a(ce.content)}</div>`:St.length>0?"":'<div class="msg-body text-muted">（空消息）</div>';return`
          <div class="msg-item ${ce.readAtUtc?"":"msg-unread"}">
            <div class="msg-head">
              <span><strong>${a(Xe)}</strong> · <span class="tag">${a($a[ce.kind]||ce.kind)}</span> ${Pt}</span>
              <span class="text-muted">${De(ce.createdAtUtc)}</span>
            </div>
            ${un}
            ${Wt}
          </div>
        `}).join(""):'<div class="text-muted">暂无工单信箱消息</div>',ks.length>0&&yn(ca,ks,t);let Qn=new Map(s.allTasksById);for(let ce of R)Qn.set(ce.id,ce);let ua=R.filter(ce=>!ce.isArchived),Bn=R.filter(ce=>ce.isArchived),zi=i.subtaskProgress||ds(R),Ki=cs(zi,"detail"),pa=ce=>{if(ce.length===0)return'<span class="text-muted">暂无活跃子工单</span>';let Xe=_a(ce,Qn),Pt=Xe.hasInternalDeps&&Xe.waveCount>1,St=new Map;for(let xt of Xe.nodes)St.set(xt.waveIndex,(St.get(xt.waveIndex)||0)+1);let Wt=-1,un=[];Xe.hasCycle&&un.push('<div class="banner banner-err">⚠ 子单存在依赖环，已兜底排到末尾。</div>');for(let xt of Xe.nodes){if(Pt&&xt.waveIndex!==Wt){Wt=xt.waveIndex;let pn=St.get(xt.waveIndex)||1,nr=xt.inCycle?"依赖环兜底":`第 ${xt.waveIndex+1} 批${pn>1?` · 可并行 ×${pn}`:""}`;un.push(`<div class="wave-group-head"><span class="wave-pill">${a(nr)}</span></div>`)}let Tt=xt.task,tr=[...xt.inSiblingDeps.map(pn=>Os(pn,Qn,!1)),...xt.externalDeps.map(pn=>Os(pn,Qn,!0))].join("");un.push(`
        <div class="subtask-row" data-jump-task="${Tt.id}">
          <span class="task-key task-key-sm">#${Tt.id}</span>
          <span class="status-badge st-${a(Tt.status)}">${a(st[Tt.status]||Tt.status)}</span>
          <span style="flex:1;min-width:120px;">${a(Tt.title)}</span>
          ${tr}
          ${Tt.mergedCommitHash?`<span class="tag tag-hash">${a(dt(Tt.mergedCommitHash))}</span>`:""}
          ${!Tt.mergedCommitHash&&Tt.deliveredBranchHash?`<span class="tag tag-branch">分支@${a(dt(Tt.deliveredBranchHash))}</span>`:""}
        </div>
      `)}return un.join("")},ma=K.archivedSubtasksExpandedByParent.has(f.id),Gi=Bn.length>0?`
      <button type="button" class="col-subhead col-subhead-sep col-subhead-toggle" id="toggleArchivedSubsBtn">
        <span>📦 已归档子单 (${Bn.length})</span>
        <span>${ma?"▾":"▸"}</span>
      </button>
      ${ma?`<div class="stack-sm">${pa(Bn)}</div>`:""}
    `:"",Ji=W.length?W.map(ce=>`
        <div class="subtask-row" data-jump-task="${ce.taskId}">
          <span class="task-key task-key-sm">#${ce.taskId}</span>
          <span class="status-badge st-${a(ce.status)}">${a(st[ce.status]||ce.status)}</span>
          <span>${a(ce.title)}</span>
          ${ce.mergedCommitHash?`<span class="tag tag-hash">${a(dt(ce.mergedCommitHash))}</span>`:""}
        </div>
      `).join(""):'<span class="text-muted">无前置任务</span>',Qi=T.length?T.map(ce=>`<button type="button" class="link-chip" data-jump-task="${ce.id}">#${ce.id} ${a(ce.title)}</button>`).join(" "):'<span class="text-muted">无下游任务</span>',fa=document.getElementById("detailSlotSubtasks");fa&&(fa.innerHTML=R.length>0?`
        <div class="section">
          <div class="section-head">
            <h3>子工单（活跃 ${ua.length}${Bn.length>0?` · 已归档 ${Bn.length}`:""}）</h3>
            <span class="text-faint">按前置依赖拓扑排序</span>
          </div>
          ${Ki}
          <div class="stack-sm">${pa(ua)}</div>
          ${Gi}
        </div>
      `:"");let Yi=W.length>0||T.length>0,Xi=wt(f.id,"relations",!1);document.getElementById("detailSlotRelations").innerHTML=Yi?`
      <details class="section detail-fold" id="detailRelationsFold" ${Xi?"open":""}>
        <summary class="detail-fold-summary">
          <span class="detail-fold-title">🔗 前置与下游依赖</span>
          <span class="detail-fold-meta">前置 ${W.length} · 下游 ${T.length}</span>
        </summary>
        <div class="detail-fold-body">
          <h3>前置依赖</h3>
          <div class="stack-sm">${Ji}</div>
          <h3 style="margin-top:11px;">下游依赖</h3>
          <div class="action-bar">${Qi}</div>
        </div>
      </details>
    `:"";let $s=document.getElementById("detailRelationsFold");$s&&$s.addEventListener("toggle",()=>vt(f.id,"relations",$s.open));let Zi=wt(f.id,"events",!1),er=M.slice().reverse().map(ce=>`
    <div class="event-item">
      <div class="event-time">${De(ce.createdAtUtc)} · ${a(ce.kind)}</div>
      <div>${a(ce.message)}</div>
      ${ce.detail?`<pre class="event-detail">${a(ce.detail)}</pre>`:""}
    </div>
  `).join("");document.getElementById("detailSlotEvents").innerHTML=`
    <details class="section detail-fold" id="detailEventsFold" ${Zi?"open":""}>
      <summary class="detail-fold-summary">
        <span class="detail-fold-title">📜 事件记录</span>
        <span class="detail-fold-meta">共 ${M.length} 条</span>
      </summary>
      <div class="detail-fold-body">
        <div>${er||'<div class="text-muted">暂无事件记录</div>'}</div>
      </div>
    </details>
  `;let Ss=document.getElementById("detailEventsFold");Ss&&Ss.addEventListener("toggle",()=>vt(f.id,"events",Ss.open));let ga=f.status!=="Done"&&f.status!=="Cancelled",xs=document.getElementById("detailSlotCancel");if(ga&&!xs.querySelector("#actCancel")){let ce=wt(f.id,"cancel",!1);xs.innerHTML=`
      <details class="section detail-fold detail-fold-danger" id="detailCancelFold" ${ce?"open":""}>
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
    `;let Xe=document.getElementById("detailCancelFold");Xe&&Xe.addEventListener("toggle",()=>vt(f.id,"cancel",Xe.open))}else ga||(xs.innerHTML="");Ur(f,r,t,n,e,s),po(e,t,ce=>{ce?qn(e,t,n,s,r):(is(e,t,n,s,r),Ot(e,t,n,s,r),Fn(e,t,n),Xt(e,t,n))})}function qr(e,t,n){let s=document.getElementById("actInspectCommits");s&&(s.onclick=()=>{(async()=>{let W=document.getElementById("commitInspectArea");W.textContent="正在读取 Git 提交信息...";try{let T=await t.inspectCommits(e),M=Ns(T);K.commitInspectCache.set(e,T),W.innerHTML=M}catch(T){W.innerHTML=`<div class="banner banner-err">${a(T.message)}</div>`}})()});let r=document.getElementById("sendMsgForm"),i=document.getElementById("msgComposerWrap"),o=document.getElementById("msgPendingAtts"),l=document.getElementById("msgContent"),v=document.getElementById("msgAddImgBtn"),p=document.getElementById("msgAddFileBtn"),c=document.getElementById("msgAttImageInput"),m=document.getElementById("msgAttFileInput"),g=()=>K.pendingMsgAttachmentsByTask.get(e)||[],f=()=>{if(!o)return;let W=g();o.classList.toggle("hidden",W.length===0&&K.msgUploadingCount===0);let T=K.msgUploadingCount>0?`<span class="tag tag-wait">⏳ 正在上传 ${K.msgUploadingCount} 个附件...</span>`:"";o.innerHTML=os(W,t)+T,yn(o,W,t,{onRemovePending:async M=>{let C=g().filter(x=>x.id!==M.id);K.pendingMsgAttachmentsByTask.set(e,C),f(),await t.deleteAttachment(M.id).catch(()=>{})}})},R=async W=>{if(W.length!==0){K.msgUploadingCount+=W.length,f();try{let T=g(),M=await Wn(W,t,{maxCount:10,currentCount:T.length});M.length>0&&(K.pendingMsgAttachmentsByTask.set(e,[...T,...M]),A(`已附加 ${M.length} 个文件，点击发送即可发出`))}catch(T){A(`附件上传失败：${T.message}`)}finally{K.msgUploadingCount=Math.max(0,K.msgUploadingCount-W.length),f()}}};f(),v&&c&&(v.onclick=()=>{c.value="",c.click()},c.onchange=()=>{let W=c.files?Array.from(c.files):[];W.length>0&&R(W)}),p&&m&&(p.onclick=()=>{m.value="",m.click()},m.onchange=()=>{let W=m.files?Array.from(m.files):[];W.length>0&&R(W)}),i&&Qt(i,W=>{R(W)}),l&&l.addEventListener("paste",W=>{let T=vn(W.clipboardData);T.length>0&&(W.preventDefault(),R(T))}),Za(e,t,n),r&&(r.onsubmit=W=>{W.preventDefault(),(async()=>{try{if(K.msgUploadingCount>0){A("请等待附件上传完成后再发送");return}let T=document.getElementById("msgKind").value,M=document.getElementById("msgContent"),C=M.value.trim(),x=g();if(!C&&x.length===0){A("请输入消息内容或添加图片/文件附件");return}await t.sendMessage(e,C,T,x.map(D=>D.id)),M.value="",K.pendingMsgAttachmentsByTask.delete(e),f(),A(x.length>0?`已发送消息（含 ${x.length} 个附件）`:"已写入工单信箱"),await n.onRefresh()}catch(T){A(`发送失败：${T.message}`)}})()})}function Ur(e,t,n,s,r,i){let o=(u,y)=>{let O=document.getElementById(u);O&&(O.onclick=()=>{y().catch(_=>A(_.message))})},l=document.getElementById("actEdit");l&&(l.onclick=()=>s.onEditTask(e,r.detail.attachments||[]));let v=document.getElementById("detailTaskAttSection"),p=document.getElementById("detailTaskAttGallery"),c=r.detail.attachments||[];p&&c.length>0&&yn(p,c,n,{onDelete:async u=>{await n.deleteAttachment(u.id),A(`已移除附件：${u.fileName}`),await s.onRefresh()}});let g=!["Done","Cancelled"].includes(e.status)&&!e.isArchived,f=r.detail.workspaceFiles||[],R=e.walkthroughDocPath?f.find(u=>u.relativePath.toLowerCase()===e.walkthroughDocPath.toLowerCase()):f.find(u=>u.role==="walkthrough"),W=e.planDocPath?f.find(u=>u.relativePath.toLowerCase()===e.planDocPath.toLowerCase()):f.find(u=>u.role==="plan");document.querySelectorAll("#detailSlotTop [data-open-test-log]").forEach(u=>{u.onclick=()=>{let y=u.dataset.openTestLog;y&&s.onOpenTestLogFile(y)}});let T=document.getElementById("detailOpenTaskLogsBtn");T&&(T.onclick=()=>s.onOpenTaskLogs(e.id));let M=async()=>{let u=await n.openTaskStorageFolder(e.id);A(u.message||`已打开工单 #${e.id} 文件空间`)};o("actOpenStorageDir",M),o("detailOpenStorageDirBtn",M);let C=document.getElementById("detailCopyStorageDirBtn");C&&r.detail.storageDirPath&&(C.onclick=()=>Oe(r.detail.storageDirPath,"已复制工单存储空间目录"));let x=document.getElementById("detailReadWalkthroughBtn");x&&R&&(x.onclick=()=>s.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:R.relativePath,mode:"preview",readOnly:!g,onSaved:s.onRefresh}));let D=document.getElementById("detailEditWalkthroughBtn");D&&(D.onclick=()=>s.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:R?.relativePath||e.walkthroughDocPath||"walkthrough.md",mode:"edit",readOnly:!1,defaultMarkAsWalkthrough:!0,initialTemplate:"walkthrough",onSaved:s.onRefresh}));let I=r.detail.governance?.latestParentAuditReportPath||null,B=document.getElementById("detailReadParentAuditBtn");B&&I&&(B.onclick=()=>s.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:I,mode:"preview",readOnly:!0}));let L=document.getElementById("detailApproveParentAuditBtn");L&&(L.onclick=()=>{(async()=>{if(await Fe(`确认由人工签发父单 #${e.id} 的独立审计通过结论吗？（确认后将允许执行收尾关闭）`,"确认父单审计通过","确认通过")){L.disabled=!0;try{await n.recordParentAudit(e.id,{verdict:"Passed",auditorId:`user:ui-${Date.now()}`,summary:"人工在看板确认父单独立审计通过"}),A(`已记录父单 #${e.id} 审计通过`),await s.onRefresh()}catch(y){A(`记录父单审计失败：${y.message}`),L.disabled=!1}}})()});let h=document.getElementById("detailReadPlanBtn");h&&W&&(h.onclick=()=>s.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:W.relativePath,mode:"preview",readOnly:!g,onSaved:s.onRefresh}));let H=document.getElementById("detailReadParentContextBtn"),F=r.detail.parentContext;H&&F?.sharedContextDocRelativePath&&(H.onclick=()=>s.onOpenDocument({taskId:F.parentTaskId,taskTitle:F.parentTitle,relativePath:F.sharedContextDocRelativePath,mode:"preview",readOnly:!0}));let z=document.getElementById("detailNewDocBtn");if(z&&(z.onclick=()=>s.onOpenDocument({taskId:e.id,taskTitle:e.title,mode:"edit",readOnly:!1,initialTemplate:"plan",onSaved:s.onRefresh})),v&&(v.querySelectorAll("[data-ws-open]").forEach(u=>{u.onclick=()=>{let y=u.dataset.wsOpen||"",O=u.dataset.wsIstext==="1";y&&(O?s.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:y,mode:"preview",readOnly:!g,onSaved:s.onRefresh}):n.downloadTaskFile(e.id,y).catch(_=>A(`下载失败：${_.message}`)))}}),v.querySelectorAll("[data-ws-preview]").forEach(u=>{u.onclick=()=>{let y=u.dataset.wsPreview||"";y&&s.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:y,mode:"preview",readOnly:!g,onSaved:s.onRefresh})}}),v.querySelectorAll("[data-ws-edit]").forEach(u=>{u.onclick=()=>{let y=u.dataset.wsEdit||"";y&&s.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:y,mode:"edit",readOnly:!1,onSaved:s.onRefresh})}}),v.querySelectorAll("[data-ws-open-img]").forEach(u=>{u.onclick=()=>{let y=u.dataset.wsOpenImg||"",O=f.find(_=>_.relativePath===y);!y||!O||n.getTaskFileUrl(e.id,y,O.mimeType).then(_=>{let b={id:O.attachmentId||`file:${e.id}:${y}`,taskId:e.id,ownerKind:"Task",fileName:O.fileName,mimeType:O.mimeType,sizeBytes:O.sizeBytes,isImage:!0,storagePath:O.storagePath,relativePath:O.relativePath,createdAtUtc:O.updatedAtUtc,downloadUrl:_};Jt(b,n,_)}).catch(_=>A(`预览图片失败：${_.message}`))}}),v.querySelectorAll("[data-ws-download]").forEach(u=>{u.onclick=()=>{let y=u.dataset.wsDownload||"";y&&n.downloadTaskFile(e.id,y).catch(O=>A(`下载失败：${O.message}`))}}),v.querySelectorAll("[data-ws-delete]").forEach(u=>{u.onclick=()=>{let y=u.dataset.wsDelete||"";y&&n.deleteTaskFile(e.id,y).then(()=>(A(`已删除文件：${y}`),s.onRefresh())).catch(O=>A(`删除失败：${O.message}`))}})),g&&v){let u=async E=>{if(E.length!==0)try{let S=await Wn(E,n,{taskId:e.id,maxCount:50,currentCount:c.length});S.length>0&&(A(`已为工单 #${e.id} 添加 ${S.length} 个附件`),await s.onRefresh())}catch(S){A(`上传附件失败：${S.message}`)}};Qt(v,E=>{u(E)});let y=document.getElementById("detailAddImgBtn"),O=document.getElementById("detailAddFileBtn"),_=document.getElementById("detailAttImgInput"),b=document.getElementById("detailAttFileInput");y&&_&&(y.onclick=()=>{_.value="",_.click()},_.onchange=()=>{let E=_.files?Array.from(_.files):[];E.length>0&&u(E)}),O&&b&&(O.onclick=()=>{b.value="",b.click()},b.onchange=()=>{let E=b.files?Array.from(b.files):[];E.length>0&&u(E)})}let G=document.getElementById("actCreateSub");G&&(G.onclick=()=>s.onCreateSubtask(e.id));let $=document.getElementById("copySessionBtn");$&&($.onclick=()=>Oe(t,"已复制会话标识"));let P=document.getElementById("toggleArchivedSubsBtn");P&&(P.onclick=()=>{K.archivedSubtasksExpandedByParent.has(e.id)?K.archivedSubtasksExpandedByParent.delete(e.id):K.archivedSubtasksExpandedByParent.add(e.id),qn(r,n,s,i,t)}),document.getElementById("detailBody").querySelectorAll("[data-jump-task]").forEach(u=>{u.onclick=()=>s.onSelectTask(Number(u.dataset.jumpTask))}),document.getElementById("detailBody").querySelectorAll("[data-dep-jump]").forEach(u=>{u.onclick=y=>{y.stopPropagation(),s.onSelectTask(Number(u.dataset.depJump))}}),o("actPublish",async()=>{await n.publishTask(e.id),A(`工单 #${e.id} 已发布`),await s.onRefresh()}),o("actStartNow",async()=>{await n.startTaskNow(e.id),A(`工单 #${e.id} 已手动开始执行`),await s.onRefresh()}),o("actForceWake",async()=>{await n.forceWake(e.id,"用户从详情抽屉点击强制唤醒"),A(`工单 #${e.id} 已强制唤醒`),await s.onRefresh()}),o("actSwitchNew",async()=>{await n.switchToNewSession(e.id),A(`工单 #${e.id} 已改由新会话启动`),await s.onRefresh()}),o("actApprove",async()=>{try{await n.approvePlan(e.id,!0,{expectedRevision:e.revision,expectedPlanSha256:e.currentPlanSha256??void 0}),A(`工单 #${e.id} 已批准并开工`),await s.onRefresh()}catch(u){if(!await ft(u,{actionLabel:`批准工单 #${e.id} 方案`,onRefresh:()=>s.onRefresh()}))throw u}}),o("actMerge",async()=>{let u=await n.submitForMerge(e.id,"人工手动触发交付",!0);u?.blockedByMissingTestVerification||u?.blockedByUnreadMessages?A(String(u.message||"提交被门禁拦截，请先完成未读消息确认或托管测试验证"),{isError:!0}):A(e.autoMerge?`工单 #${e.id} 已进入合并队列`:`工单 #${e.id} 已标记分支交付完成`),await s.onRefresh()}),o("actComplete",async()=>{await n.completeTask(e.id,"人工确认完成"),A(`工单 #${e.id} 已标记完成`),await s.onRefresh()});let w=document.getElementById("wfRetryMode");w&&(w.onchange=()=>{K.workflowRetryModeByTask.set(e.id,w.value)});let j=document.getElementById("actReopenToggle");j&&(j.onclick=()=>{K.reopenFormOpenByTask.has(e.id)?K.reopenFormOpenByTask.delete(e.id):K.reopenFormOpenByTask.add(e.id),qn(r,n,s,i,t),document.getElementById("reopenReasonInput")?.focus()});let k=document.getElementById("reopenReasonInput");k&&(k.oninput=()=>{K.reopenReasonDraftByTask.set(e.id,k.value)});let q=document.getElementById("reopenResumeCheck");q&&(q.onchange=()=>{K.reopenResumeByTask.set(e.id,q.checked)});let d=document.getElementById("actReopenCancel");d&&(d.onclick=()=>{K.reopenFormOpenByTask.delete(e.id),qn(r,n,s,i,t)}),o("actReopenConfirm",async()=>{let u=document.getElementById("reopenReasonInput"),y=document.getElementById("reopenResumeCheck"),O=(u?.value||K.reopenReasonDraftByTask.get(e.id)||"").trim();if(!O){A("请填写原单重开返工原因",{isError:!0}),u?.focus();return}let _=y?y.checked:K.reopenResumeByTask.get(e.id)??!0;try{await n.reopenTask(e.id,{reason:O,resumePreviousSession:_,expectedRevision:e.revision}),K.reopenFormOpenByTask.delete(e.id),K.reopenReasonDraftByTask.delete(e.id),A(`工单 #${e.id} 已原单重开返工（${_?"将优先热续跑原会话":"将冷启新会话"}）`),await s.onRefresh()}catch(b){if(!await ft(b,{actionLabel:`原单重开工单 #${e.id}`,onRefresh:()=>s.onRefresh()}))throw b}}),o("actRetry",async()=>{let u=w?.value||K.workflowRetryModeByTask.get(e.id);await n.retryTask(e.id,u),A(`工单 #${e.id} 已重新激活${u?` (${u})`:""}`),await s.onRefresh()}),o("actWorkflowAbort",async()=>{await Fe(`确定强制中止工单 #${e.id} 的工作流运行并撤销当前工单吗？仅中止当前工单及其运行实例，下游依赖工单将保持阻塞（不会连带取消），并保留工作树与日志供排查。`,"强制中止工作流","确认中止",!0)&&(await n.cancelTask(e.id,"KeepDependentsBlocked",!1,"用户在详情抽屉强制中止工作流"),A(`工单 #${e.id} 工作流已中止并撤销（下游依赖保持阻塞）`),await s.onRefresh())}),o("actRequeue",async()=>{await n.requeueTask(e.id,"用户在详情抽屉点击重置回排队"),A(`工单 #${e.id} 已重置回排队，等待调度器重新派发`),await s.onRefresh()}),o("actArchive",async()=>{let u=await n.archiveTask(e.id,!0,!1);A(u.message||`工单 #${e.id} 已归档`),s.onCloseDrawer(),await s.onRefresh()}),o("actArchiveTree",async()=>{let u=await n.archiveTask(e.id,!0,!0);A(u.message||`工单 #${e.id} 及子单已归档`),s.onCloseDrawer(),await s.onRefresh()}),o("actUnarchive",async()=>{let u=await n.archiveTask(e.id,!1,!1);A(u.message||`工单 #${e.id} 已取消归档`),await s.onRefresh()}),o("actUnarchiveTree",async()=>{let u=await n.archiveTask(e.id,!1,!0);A(u.message||`工单 #${e.id} 及子单已取消归档`),await s.onRefresh()}),o("actCancel",async()=>{let u=document.getElementById("cancelPolicy").value,y=document.getElementById("cancelCleanWt").checked,O=await n.cancelTask(e.id,u,y),_=Array.isArray(O?.cancelled)?O.cancelled.length:Array.isArray(O?.cancelledIds)?O.cancelledIds.length:1;A(_>1?`工单 #${e.id} 及关联的 ${_-1} 条工单已撤销`:`工单 #${e.id} 已撤销`),await s.onRefresh()}),o("actAckMsgs",async()=>{await n.ackMessages(e.id),A("已全部标为已确认"),await s.onRefresh()})}var ps=`# 改动总结（Walkthrough）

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
`,wo=`# 实现方案（Plan）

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
`;function ko(e){let t=document.getElementById("docViewerModal"),n=document.getElementById("docViewerTitle"),s=document.getElementById("docViewerSub"),r=document.getElementById("docViewerPathInput"),i=document.getElementById("docViewerFileSelect"),o=document.getElementById("docModePreviewBtn"),l=document.getElementById("docModeEditBtn"),v=document.getElementById("docInsertWtTplBtn"),p=document.getElementById("docInsertImgBtn"),c=document.getElementById("docInsertImgInput"),m=document.getElementById("docMarkPlanCb"),g=document.getElementById("docMarkWtCb"),f=document.getElementById("docRoleFlagsWrap"),R=document.getElementById("docPreviewPane"),W=document.getElementById("docEditorPane"),T=document.getElementById("docEditorTextarea"),M=document.getElementById("docSaveBtn"),C=document.getElementById("docCopyPathBtn"),x=document.getElementById("docDownloadBtn"),D=document.getElementById("closeDocViewerBtn"),I=0,B="",L=null,h="preview",H=!1,F=!1,z="",G="",$,P=()=>t.classList.contains("hidden")||H||h!=="edit"?!1:T.value!==G||r.value.trim()!==z,w=async(b,E)=>{if(i)try{let V=((await e.listTaskFiles(b)).files||[]).filter(Q=>Q.isText||Q.isMarkdown);if(i.innerHTML=['<option value="">已有文档快选...</option>',...V.map(Q=>`<option value="${a(Q.relativePath)}">${a(Q.relativePath)}</option>`)].join(""),E&&V.some(Q=>Q.relativePath.toLowerCase()===E.toLowerCase())){let Q=V.find(se=>se.relativePath.toLowerCase()===E.toLowerCase());i.value=Q?.relativePath||""}else i.value=""}catch{i.innerHTML='<option value="">已有文档快选...</option>'}},j=(b,E)=>{b.querySelectorAll("img[data-md-rel-img]").forEach(S=>{let V=S.dataset.mdRelImg||"";V&&e.getTaskFileUrl(E,V).then(Q=>{S.src=Q,S.style.cursor="zoom-in",S.onclick=()=>{let se={id:`file:${E}:${V}`,ownerKind:"Task",fileName:V.split("/").pop()||V,mimeType:"image/png",sizeBytes:0,isImage:!0,storagePath:V,createdAtUtc:"",downloadUrl:Q};Jt(se,e,Q)}}).catch(()=>{S.alt=`[图片未找到: ${V}]`})}),b.querySelectorAll("a[data-md-rel-link]").forEach(S=>{S.onclick=V=>{V.preventDefault();let Q=S.dataset.mdRelLink||"";if(!Q)return;let se=Q.toLowerCase();/\.(md|markdown|txt|json|yaml|yml|xml|csv|cs|ts|js|css|log|sh|ps1)$/i.test(se)?O({taskId:E,taskTitle:B,relativePath:Q,mode:"preview",readOnly:H,onSaved:$}):e.downloadTaskFile(E,Q).catch(te=>A(`下载失败：${te.message}`))}})},k=()=>{let b=(r.value||L?.relativePath||"").trim(),E=T.value;!b||/\.(md|markdown)$/i.test(b)?(R.innerHTML=E.trim()?`<article class="md-body">${Gt(E,{currentRelativePath:b})}</article>`:'<div class="text-muted" style="padding:20px;text-align:center;">文档内容为空，可切换到“编辑”模式编写内容。</div>',j(R,I)):R.innerHTML=`<div class="md-code-block"><div class="md-code-head"><span>${a(b)}</span></div><pre><code>${a(E)}</code></pre></div>`},q=()=>{let b=!H;l.classList.toggle("hidden",!b),M.classList.toggle("hidden",!b||h!=="edit"),v.classList.toggle("hidden",!b||h!=="edit"),p.classList.toggle("hidden",!b||h!=="edit"),f.classList.toggle("hidden",!b||h!=="edit"),o.classList.toggle("active",h==="preview"),l.classList.toggle("active",h==="edit"),r.readOnly=!b||!F&&h==="preview",h==="preview"?(R.classList.remove("hidden"),W.classList.add("hidden"),k()):(R.classList.add("hidden"),W.classList.remove("hidden"),T.focus())},d=b=>{let E=T.selectionStart??T.value.length,S=T.selectionEnd??T.value.length,V=T.value.slice(0,E),Q=T.value.slice(S);T.value=`${V}${b}${Q}`;let se=E+b.length;T.selectionStart=se,T.selectionEnd=se,T.focus()},u=async b=>{if(!I||H||b.length===0)return;let E=(r.value||"").replace(/\\/g,"/").split("/").slice(0,-1).join("/");for(let S of b)try{let V=(S.name||`image_${Date.now()}.png`).replace(/[^\w.\-\u4e00-\u9fa5]/g,"_"),Q=E?`${E}/assets/${V}`:`assets/${V}`,se=await e.uploadAttachment(S,{taskId:I,relativePath:Q,overwrite:!0}),U=se.relativePath||Q,te=E&&U.startsWith(`${E}/`)?`./${U.slice(E.length+1)}`:`./${U}`,Y=se.isImage?`
![${se.fileName}](${te})
`:`
[${se.fileName}](${te})
`;d(Y),A(`已写入工单空间并插入相对路径：${U}`)}catch(V){A(`上传资源失败：${V.message}`)}},y=async()=>{let b=r.value.trim();if(!b){A("请输入工单相对路径（例如 plan.md 或 walkthrough.md）"),r.focus();return}M.disabled=!0;try{let E=await e.writeTaskTextFile(I,b,{content:T.value,markAsPlan:m.checked,markAsWalkthrough:g.checked});L=E.file,F=!1,r.value=E.file.relativePath,z=E.file.relativePath,G=T.value,s.textContent=E.file.storagePath,A(`已保存 ${E.file.relativePath}`),w(I,E.file.relativePath),$&&await $(),h="preview",q()}catch(E){A(`保存文档失败：${E.message}`)}finally{M.disabled=!1}},O=async b=>{try{if(I=b.taskId,B=b.taskTitle,H=!!b.readOnly,$=b.onSaved,L=null,n.textContent=`工单 #${b.taskId} 文档工作台 · ${b.taskTitle}`,m.checked=!!b.defaultMarkAsPlan,g.checked=!!b.defaultMarkAsWalkthrough,w(b.taskId,b.relativePath),b.relativePath){r.value=b.relativePath,s.textContent="加载中...",R.innerHTML='<div class="text-muted" style="padding:24px;text-align:center;">正在读取文档...</div>',Re("docViewerModal");try{let E=await e.readTaskTextFile(b.taskId,b.relativePath);if(!E?.file)throw new Error("文档元数据缺失");L=E.file,F=!1,r.value=E.file.relativePath,s.textContent=E.file.storagePath,T.value=E.content??"",z=E.file.relativePath,G=E.content??"",m.checked=b.defaultMarkAsPlan||E.file.role==="plan",g.checked=b.defaultMarkAsWalkthrough||E.file.role==="walkthrough",h=H?"preview":b.mode||"preview"}catch(E){!H&&b.mode==="edit"?(F=!0,T.value=b.initialTemplate==="walkthrough"?ps:b.initialTemplate==="plan"?wo:"",z=r.value.trim(),G=T.value,s.textContent="新建工单文档（保存后自动写入工单专属存储空间）",h="edit"):(R.innerHTML=`<div class="banner banner-err">读取文档失败：${a(E.message)}</div>`,h="preview")}}else F=!0,r.value=b.initialTemplate==="walkthrough"?"walkthrough.md":b.initialTemplate==="plan"?"plan.md":"docs/notes.md",T.value=b.initialTemplate==="walkthrough"?ps:b.initialTemplate==="plan"?wo:`# 文档标题

`,z=r.value.trim(),G=T.value,s.textContent="新建工单文档（支持相对路径子目录，如 docs/spec.md）",h=H?"preview":"edit",Re("docViewerModal");q()}catch(E){A(`打开文档失败：${E.message}`)}},_=()=>{Te("docViewerModal")};return We({id:"docViewerModal",onClose:_,hasUnsavedChanges:P,unsavedMessage:"文档存在未保存的编辑内容，已阻止误触关闭（Ctrl+S 可保存）"}),i&&(i.onchange=()=>{let b=i.value;if(!(!b||!I)){if(P()){A("当前文档有未保存修改，请先保存后再切换文件"),i.value=L?.relativePath||"";return}O({taskId:I,taskTitle:B,relativePath:b,mode:"preview",readOnly:H,onSaved:$})}}),o.onclick=()=>{h="preview",q()},l.onclick=()=>{H||(h="edit",q())},v.onclick=()=>{T.value.trim()&&!T.value.includes("## 一、核心结论")?d(`

${ps}`):T.value.trim()||(T.value=ps),g.checked=!0,r.value.trim()||(r.value="walkthrough.md")},p.onclick=()=>{c.value="",c.click()},c.onchange=()=>{let b=c.files?Array.from(c.files):[];b.length>0&&u(b)},Qt(T,b=>{u(b)}),T.addEventListener("paste",b=>{let E=vn(b.clipboardData);E.length>0&&(b.preventDefault(),u(E))}),T.addEventListener("keydown",b=>{(b.ctrlKey||b.metaKey)&&b.key.toLowerCase()==="s"&&(b.preventDefault(),!H&&h==="edit"&&y())}),M.onclick=()=>{y()},C.onclick=()=>{let b=L?.storagePath||r.value.trim();b&&Oe(b,"已复制文档路径")},x.onclick=()=>{let b=L?.relativePath||r.value.trim();!b||!I||e.downloadTaskFile(I,b).catch(E=>A(`下载失败：${E.message}`))},D.onclick=_,{openDocument:O,close:_}}function So(e){if(!e||e.type!=="object"||!e.properties)return{};let t={};for(let[n,s]of Object.entries(e.properties))s.default!==void 0?t[n]=structuredClone(s.default):s.type==="object"?t[n]=So(s):s.type==="boolean"?t[n]=!1:s.type==="array"&&(t[n]=[]);return t}function jr(e,t){let n=e;for(let s of t){if(!n||typeof n!="object")return;n=n[s]}return n}function Un(e,t,n){let s=e;for(let i=0;i<t.length-1;i++){let o=t[i];(!s[o]||typeof s[o]!="object"||Array.isArray(s[o]))&&(s[o]={}),s=s[o]}let r=t[t.length-1];n===void 0?delete s[r]:s[r]=n}function $o(e,t){let n=e.replace(/[^A-Za-z0-9._-]/g,"_").slice(0,24),s=t.replace(/[^A-Za-z0-9._-]/g,"_").slice(0,16),r=Date.now().toString(36);return`ui_${n}_${s}_${r}`}function xo(e,t,n=[]){let s=e.properties||{},r=new Set(e.required||[]),i=Object.entries(s);return i.length===0?'<div class="text-muted" style="font-size:12px;">该命令无需额外参数。</div>':i.map(([o,l])=>{let v=[...n,o],p=v.join("."),c=r.has(o),m=l.title||o,g=c?' <span style="color:var(--danger);">*</span>':"",f=jr(t,v),R=l.description?`<span class="text-faint" style="font-size:11px;">${a(l.description)}</span>`:"";if(l.type==="object"&&l.properties)return`
        <fieldset style="border:1px solid var(--border);border-radius:8px;padding:10px;margin:0;display:flex;flex-direction:column;gap:8px;">
          <legend style="font-size:12px;font-weight:600;padding:0 6px;">${a(m)}${g}</legend>
          ${R}
          ${xo(l,t,v)}
        </fieldset>`;if(l.type==="boolean"){let T=!!(f??l.default??!1);return`
        <label class="checkbox-inline" style="font-size:12.5px;align-items:flex-start;">
          <input type="checkbox" data-ext-field="${a(p)}" data-ext-type="boolean" ${T?"checked":""} />
          <span><strong>${a(m)}</strong>${g}${l.description?` — <span class="text-muted">${a(l.description)}</span>`:""}</span>
        </label>`}if(Array.isArray(l.enum)&&l.enum.length>0){let T=f!==void 0?String(f):l.default!==void 0?String(l.default):"",M=l.enum.map(C=>{let x=String(C);return`<option value="${a(x)}" ${x===T?"selected":""}>${a(x)}</option>`}).join("");return`
        <label class="field">
          <span>${a(m)}${g} <code class="text-faint" style="font-size:10.5px;">(${a(l.type)})</code></span>
          <select data-ext-field="${a(p)}" data-ext-type="${a(l.type)}">
            ${!c&&l.default===void 0?'<option value="">— 未指定 —</option>':""}
            ${M}
          </select>
          ${R}
        </label>`}if(l.type==="integer"||l.type==="number"){let T=f!=null?String(f):"",M=[];l.minimum!==void 0&&M.push(`min=${l.minimum}`),l.maximum!==void 0&&M.push(`max=${l.maximum}`);let C=M.length>0?` [${M.join(", ")}]`:"";return`
        <label class="field">
          <span>${a(m)}${g} <code class="text-faint" style="font-size:10.5px;">${a(l.type)}${a(C)}</code></span>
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
`):"",M=l.items?.type||"string";return`
        <label class="field">
          <span>${a(m)}${g} <code class="text-faint" style="font-size:10.5px;">array&lt;${a(M)}&gt; (每行一项)</code></span>
          <textarea rows="3" data-ext-field="${a(p)}" data-ext-type="array" data-ext-item-type="${a(M)}" placeholder="每行输入一项">${a(T)}</textarea>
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
      </label>`}).join("")}function To(e){let t=document.getElementById("extensionPanelBody"),n=document.getElementById("extTabRunBtn"),s=document.getElementById("extTabJobsBtn"),r=document.getElementById("extRefreshBtn"),i=document.getElementById("closeExtensionModalBtn"),o="run",l=null,v=null,p=[],c="",m="",g={},f="",R="",W="",T=null,M=null,C=null,x=null,D=null,I=()=>v?.extensions.find($=>$.ref===c)??v?.extensions[0]??null,B=$=>$?.commands.find(P=>P.name===m)??$?.commands[0]??null,L=$=>{let P=I();if(!P){c="",m="";return}c=P.ref;let w=B(P);if(!w){m="";return}m=w.name,$&&(g=So(w.inputSchema),T=null,M=null,C=null,W=$o(P.id,w.name))},h=async()=>{x="正在发现已启用扩展...",D=null,H();try{let[$,P]=await Promise.all([e.listExtensions(!1),l?.activeRepositoryId?e.listExtensionJobs({limit:30}).catch(()=>({protocol:"agentboard.extensions/1",count:0,jobs:[]})):Promise.resolve({protocol:"agentboard.extensions/1",count:0,jobs:[]})]);v=$,p=P.jobs||[];let w=!!(c&&v.extensions.some(j=>j.ref===c));L(!w)}catch($){D=$.message||"加载扩展清单失败"}finally{x=null,H()}},H=()=>{if(n.classList.toggle("active",o==="run"),s.classList.toggle("active",o==="jobs"),x&&!v){t.innerHTML=`<div class="empty-col" style="padding:28px;">${a(x)}</div>`;return}if(o==="jobs"){G();return}F()},F=()=>{let $=v?.extensions??[],P=I(),w=B(P),j=l?.snapshot?.tasks??[],k=v?.issues&&v.issues.length>0?`<div class="banner banner-warn" style="margin-bottom:10px;font-size:12px;">
          <strong>发现 ${v.issues.length} 个被拒绝/无效扩展清单：</strong>
          ${v.issues.map(y=>`<div><code>[${a(y.code)}]</code> ${a(y.message)}</div>`).join("")}
        </div>`:"",q=D?`<div class="banner banner-danger" style="margin-bottom:10px;font-size:12px;">${a(D)}</div>`:"",d=$.map(y=>`
      <button type="button" class="wf-lib-item ${y.ref===P?.ref?"active":""}" data-select-ext="${a(y.ref)}">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
          <strong style="font-size:12.5px;">${a(y.name)}</strong>
          <span class="tag-pill" style="font-size:10px;">${a(y.layer)}</span>
        </div>
        <div class="text-faint mono" style="font-size:10.5px;">${a(y.ref)} · v${a(y.version)}</div>
        <div class="text-muted" style="font-size:11px;margin-top:2px;">${a(y.kind)}</div>
      </button>
    `).join(""),u='<div class="empty-col" style="padding:24px;">未发现可用扩展。</div>';if(P&&w){let y=P.permissions.map(V=>`<span class="tag-pill" style="font-size:11px;">${a(V)}</span>`).join(" "),O=P.commands.map(V=>`<option value="${a(V.name)}" ${V.name===w.name?"selected":""}>${a(V.title||V.name)} (${a(V.name)})</option>`).join(""),_=j.slice(0,80).map(V=>`<option value="${V.id}" data-rev="${V.revision??1}" ${String(V.id)===f?"selected":""}>#${V.id} [r${V.revision??1}] ${a(V.title)}</option>`).join(""),b=T?`<div id="extPlanPreviewCard" style="border:1px solid var(--border);border-radius:8px;padding:10px;background:var(--surface-1);display:flex;flex-direction:column;gap:6px;">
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
              <button type="button" id="extExecuteRunBtn" class="btn btn-primary btn-sm" ${x?"disabled":""}>Step 2 执行计划 (Run)</button>
            </div>
          </div>`:"",E=M?`<div style="border:1px solid var(--border);border-radius:8px;padding:10px;background:var(--surface-1);display:flex;flex-direction:column;gap:6px;">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
              <strong style="font-size:12.5px;">执行结果：<code>${a(M.status)}</code> ${M.replayed?"(Replayed)":""}</strong>
              <button type="button" id="extVerifyJobBtn" class="btn btn-sm" ${x?"disabled":""}>Step 3 独立回读核验 (Verify)</button>
            </div>
            <div class="text-muted" style="font-size:12px;">${a(M.summary)}</div>
            <div class="text-faint mono" style="font-size:11px;">状态轨迹：${a((M.statusHistory||[]).join(" → "))}</div>
            ${M.artifacts.length>0?`
              <div style="font-size:11.5px;">
                <strong>产物清单（${M.artifacts.length}）：</strong>
                ${M.artifacts.map(V=>`
                  <div class="mono text-faint" style="font-size:10.5px;margin-top:2px;word-break:break-all;">
                    • ${a(V.relativePath||V.path)} (${V.size} B | sha256:${a(V.sha256.slice(0,16))}...)
                  </div>
                `).join("")}
              </div>`:""}
          </div>`:"",S=C?`<div class="banner ${C.verified?"banner-ok":"banner-danger"}" style="font-size:12px;display:flex;flex-direction:column;gap:4px;">
            <strong>核验结果：verified = ${C.verified?"true ✓":"false ✕"}（${a(C.status)}）</strong>
            <div>${a(C.summary)}</div>
            ${C.artifacts.map(V=>`
              <div class="mono" style="font-size:10.5px;">
                ${V.verified?"✓":"✕"} ${a(V.relativePath||V.path)} | size=${V.actualSize??"missing"}/${V.expectedSize} | sha256=${a((V.actualSha256||"missing").slice(0,12))}...${V.mismatchReason?` [${a(V.mismatchReason)}]`:""}
              </div>
            `).join("")}
          </div>`:"";u=`
        <div class="stack-sm">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;flex-wrap:wrap;">
            <div>
              <h3 style="margin:0;font-size:14px;">${a(P.name)} <span class="text-faint mono" style="font-size:11px;">v${a(P.version)}</span></h3>
              <div class="text-muted" style="font-size:12px;margin-top:2px;">${a(P.description||"")}</div>
            </div>
            <span class="tag-pill mono" style="font-size:10.5px;" title="Manifest SHA-256">sha256:${a(P.manifestSha256.slice(0,12))}</span>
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
                ${_}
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
              ${xo(w.inputSchema,g)}
            </div>
            <div class="action-bar" style="justify-content:flex-end;margin-top:4px;">
              <button type="button" id="extGeneratePlanBtn" class="btn btn-primary btn-sm" ${x?"disabled":""}>
                ${x?a(x):"Step 1 预检生成计划 (Plan)"}
              </button>
            </div>
          </div>

          ${b}
          ${E}
          ${S}
        </div>`}t.innerHTML=`
      ${k}
      ${q}
      <div class="wf-lib-split">
        <div class="wf-lib-sidebar">
          <div class="wf-lib-list">${d||'<div class="empty-col">暂无扩展</div>'}</div>
        </div>
        <div class="wf-lib-inspector">${u}</div>
      </div>`,z(P,w)},z=($,P)=>{t.querySelectorAll("[data-select-ext]").forEach(b=>{b.onclick=()=>{c=b.dataset.selectExt||"",m="",D=null,L(!0),H()}});let w=document.getElementById("extCommandSelect");w&&(w.onchange=()=>{m=w.value,D=null,L(!0),H()});let j=()=>{if(!T)return;T=null;let b=document.getElementById("extPlanPreviewCard");b&&b.remove();let E=document.getElementById("extExecuteRunBtn");E&&(E.disabled=!0)},k=document.getElementById("extTaskSelect"),q=document.getElementById("extIfRevisionInput");k&&(k.onchange=()=>{f=k.value;let b=k.selectedOptions[0];f&&b?.dataset.rev?(R=b.dataset.rev,q&&(q.value=R)):(R="",q&&(q.value="")),j()}),q&&(q.oninput=()=>{R=q.value.trim(),j()}),t.querySelectorAll("[data-ext-field]").forEach(b=>{let E=(b.dataset.extField||"").split(".").filter(Boolean),S=b.dataset.extType||"string",V=b.dataset.extItemType||"string",Q=()=>{if(S==="boolean")Un(g,E,b.checked);else if(S==="integer"){let se=b.value.trim();Un(g,E,se===""?void 0:parseInt(se,10))}else if(S==="number"){let se=b.value.trim();Un(g,E,se===""?void 0:Number(se))}else if(S==="array"){let U=b.value.split(/\r?\n/).map(te=>te.trim()).filter(Boolean).map(te=>V==="integer"?parseInt(te,10):V==="number"?Number(te):V==="boolean"?te==="true":te);Un(g,E,U)}else{let se=b.value;Un(g,E,se===""?void 0:se)}j()};b.onchange=Q,(b.tagName==="INPUT"||b.tagName==="TEXTAREA")&&(b.oninput=Q)});let d=document.getElementById("extGeneratePlanBtn");d&&$&&P&&(d.onclick=()=>{(async()=>{x="正在预检并签发计划...",D=null,H();try{let b=f?parseInt(f,10):void 0,E=R?parseInt(R,10):void 0;T=await e.planExtension({extensionRef:$.ref,command:P.name,input:g,taskId:Number.isFinite(b)?b:void 0,ifRevision:Number.isFinite(E)?E:void 0}),M=null,C=null,W=$o($.id,P.name),A("扩展执行计划预检通过")}catch(b){D=b.message||"预检计划失败"}finally{x=null,H()}})()});let u=document.getElementById("extCopyPlanIdBtn");u&&T&&(u.onclick=()=>{Oe(T.planId,"planId")});let y=document.getElementById("extRunKeyInput");y&&(y.oninput=()=>{W=y.value.trim()});let O=document.getElementById("extExecuteRunBtn");O&&T&&(O.onclick=()=>{let b=T;if(!b){D="输入参数已变更，请先重新执行 Step 1 预检生成计划。",H();return}(async()=>{let E=W.trim();if(!E){D="请提供合法的幂等执行键 (key)。",H();return}x="正在执行扩展计划...",D=null,H();try{M=await e.runExtension({planId:b.planId,key:E}),C=null;let S=await e.listExtensionJobs({limit:30}).catch(()=>null);S&&(p=S.jobs||[]),A(`扩展作业已完成（${M.status}）`)}catch(S){D=S.message||"执行扩展计划失败"}finally{x=null,H()}})()});let _=document.getElementById("extVerifyJobBtn");_&&M&&(_.onclick=()=>{(async()=>{x="正在独立回读核验产物...",D=null,H();try{C=await e.verifyExtension({jobId:M.jobId}),A(C.verified?"产物独立回读核验通过":"产物核验失败：发现内容篡改或缺失")}catch(b){D=b.message||"产物核验失败"}finally{x=null,H()}})()})},G=()=>{let $=D?`<div class="banner banner-danger" style="margin-bottom:10px;font-size:12px;">${a(D)}</div>`:"";if(p.length===0){t.innerHTML=`${$}<div class="empty-col" style="padding:24px;">暂无扩展作业历史记录。</div>`;return}t.innerHTML=`
      ${$}
      <div class="stack-sm">
        ${p.map(P=>`
          <div style="border:1px solid var(--border);border-radius:8px;padding:10px;display:flex;flex-direction:column;gap:4px;">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
              <div>
                <strong>${a(P.extensionRef)} / ${a(P.command)}</strong>
                <span class="tag-pill" style="margin-left:6px;font-size:10.5px;">${a(P.status)}</span>
                <span class="text-faint mono" style="margin-left:6px;font-size:10.5px;">verified=${String(P.verified)}</span>
              </div>
              <button type="button" class="btn btn-xs" data-verify-job="${a(P.jobId)}">重新核验</button>
            </div>
            <div class="text-muted" style="font-size:11.5px;">${a(P.summary)}</div>
            <div class="text-faint mono" style="font-size:10.5px;">jobId=${a(P.jobId)} | key=${a(P.idempotencyKey)} | artifacts=${P.artifacts.length}</div>
          </div>
        `).join("")}
      </div>`,t.querySelectorAll("[data-verify-job]").forEach(P=>{P.onclick=()=>{let w=P.dataset.verifyJob||"";(async()=>{try{let j=await e.verifyExtension({jobId:w});C=j,A(`${w}: ${j.verified?"核验通过 ✓":"核验失败 ✕"}`),await h()}catch(j){A(`核验失败：${j.message}`)}})()}})};return n.onclick=()=>{o="run",H()},s.onclick=()=>{o="jobs",H()},r.onclick=()=>{h()},i.onclick=()=>Te("extensionModal"),We({id:"extensionModal"}),{async open($){l=$,o="run",Re("extensionModal"),await h()},reset(){v=null,p=[],c="",m="",g={},T=null,M=null,C=null,D=null},close(){Te("extensionModal")}}}var Eo="agentboard.followAgent.enabled",Vr=2400,_r=9e3,zr=12,Kr=new Set(["agent","cli","workflow"]),Gr=new Set(["Shift","Control","Alt","Meta","CapsLock","NumLock","ScrollLock","AltGraph"]);function Jr(){try{return window.localStorage.getItem(Eo)==="1"}catch{return!1}}function Io(e){try{window.localStorage.setItem(Eo,e?"1":"0")}catch{}}function js(e){return e instanceof Element?!!(e.closest("[data-follow-control]")||e.closest("#followAgentBtn")||e.closest("#followAgentPopover")||e.closest("#followAgentBanner")):!1}function Mo(e){switch(e){case"agent":return"Agent";case"cli":return"CLI";case"workflow":return"Workflow";case"human":return"人工";default:return"系统"}}function Qr(e){switch(e){case"plan":return"方案";case"scope":return"范围";case"review":return"评审";case"test":return"测试";case"workflow_step":return"工作流";case"file":return"文件";case"checkpoint":return"检查点";default:return"工单"}}function Bo(e){switch(e){case"Following":return{label:"跟随中",dotClass:"is-following"};case"Waiting":return{label:"待命跟随",dotClass:"is-following"};case"Paused":return{label:"已暂停",dotClass:"is-paused"};case"Connected":return{label:"跟随关",dotClass:"is-connected"};case"Connecting":return{label:"连接中",dotClass:"is-connecting"};case"Reconnecting":return{label:"重连中",dotClass:"is-reconnecting"};case"Disconnected":default:return{label:"已断开",dotClass:"is-disconnected"}}}function Po(e){let t=document.getElementById("followAgentBtn"),n=document.getElementById("followAgentDot"),s=document.getElementById("followAgentText"),r=document.getElementById("followAgentPopover"),i=document.getElementById("followAgentBanner"),o=Jr(),l=!1,v="",p="Connecting",c="",m=0,g=0,f=null,R=[],W,T,M=null,C=()=>p==="Connecting"?"Connecting":p==="Reconnecting"?"Reconnecting":p==="Disconnected"?"Disconnected":o?l?"Paused":f?"Following":"Waiting":"Connected",x=()=>{if(!t||!n||!s)return;let w=C(),{label:j,dotClass:k}=Bo(w);t.dataset.followState=w,t.classList.toggle("is-follow-active",w==="Following"||w==="Waiting"),t.classList.toggle("is-follow-paused",w==="Paused"),n.className=`live-dot follow-dot ${k}`,s.textContent=j,t.title=`跟随智能体 (${w}) · 仓库修订 r${m} · SSE #${g}`},D=()=>{T!==void 0&&(window.clearTimeout(T),T=void 0)},I=()=>{D(),M=null,i&&(i.classList.add("hidden"),i.innerHTML="")},B=(w,j=!1)=>{if(!i)return;M=w,D();let k=w.taskId?`#${w.taskId}`:"看板",q=w.revision?` · r${w.revision}`:"",d=Mo(w.actorKind),u=Qr(w.targetType);i.innerHTML=`
      <div class="follow-banner-main">
        <div class="follow-banner-head">
          <span class="tag tag-branch">${a(d)} · ${a(u)}</span>
          <strong class="mono">${a(k)}${a(q)}</strong>
          <span class="text-faint">${a(ts(w.atUtc))}</span>
          ${j?'<span class="tag tag-warn">已暂停跟随（人工操作中）</span>':""}
        </div>
        <div class="follow-banner-summary">${a(w.summary||w.eventKind)}</div>
      </div>
      <div class="follow-banner-actions">
        ${j?'<button type="button" class="btn btn-primary btn-xs" id="followBannerResumeBtn" data-follow-control="1">继续跟随</button>':""}
        ${w.taskId?`<button type="button" class="btn btn-xs" id="followBannerLocateBtn" data-follow-control="1">${ge("eye",12)}<span>定位</span></button>`:""}
        ${w.taskId?'<button type="button" class="btn btn-xs" id="followBannerDetailBtn" data-follow-control="1">查看详情</button>':""}
        ${w.taskId?'<button type="button" class="btn btn-warn btn-xs" id="followBannerRollbackBtn" data-follow-control="1">回滚检查点</button>':""}
        <button type="button" class="btn btn-ghost btn-xs" id="followBannerCloseBtn" data-follow-control="1" title="关闭提示">✕</button>
      </div>
    `,i.classList.remove("hidden"),i.querySelector("#followBannerResumeBtn")?.addEventListener("click",y=>{y.stopPropagation(),F()}),i.querySelector("#followBannerLocateBtn")?.addEventListener("click",y=>{y.stopPropagation(),w.taskId&&(e.onLocateTask(w.taskId,w.targetType),L(w.taskId))}),i.querySelector("#followBannerDetailBtn")?.addEventListener("click",y=>{y.stopPropagation(),w.taskId&&e.onOpenTaskDetail(w.taskId)}),i.querySelector("#followBannerRollbackBtn")?.addEventListener("click",y=>{y.stopPropagation(),w.taskId&&e.onRollbackCheckpoint(w.taskId)}),i.querySelector("#followBannerCloseBtn")?.addEventListener("click",y=>{y.stopPropagation(),I()}),T=window.setTimeout(()=>{I()},_r)},L=w=>{W!==void 0&&(window.clearTimeout(W),W=void 0),document.querySelectorAll("[data-agent-flash]").forEach(k=>{delete k.dataset.agentFlash});let j=()=>{let k=document.querySelector(`.task-row-card[data-task-id="${w}"]`);k&&(k.dataset.agentFlash="true");let q=document.getElementById("detailId"),d=document.getElementById("detailDrawer");if(d&&!d.classList.contains("hidden")&&q?.textContent===`#${w}`){let u=d.querySelector(".modal-detail-card");u&&(u.dataset.agentFlash="true")}};window.requestAnimationFrame(()=>{j(),window.setTimeout(j,160)}),W=window.setTimeout(()=>{document.querySelectorAll("[data-agent-flash]").forEach(k=>{delete k.dataset.agentFlash}),W=void 0},Vr)},h=()=>{if(!r)return;let w=C(),{label:j,dotClass:k}=Bo(w),q=f?ts(f.atUtc):"暂无",d=f?`${f.taskId?`#${f.taskId} `:""}${f.summary||f.eventKind}`:"等待 Agent / CLI / Workflow 活动事件…",u=R.length>0?R.slice(0,6).map(y=>`
          <button type="button" class="follow-event-row" data-follow-jump="${y.taskId??""}" data-follow-control="1">
            <div class="follow-event-top">
              <span class="tag">${a(Mo(y.actorKind))}</span>
              <span class="mono">${y.taskId?`#${y.taskId}`:"全局"}${y.revision?` · r${y.revision}`:""}</span>
              <span class="text-faint" style="margin-left:auto;">${a(ts(y.atUtc))}</span>
            </div>
            <div class="follow-event-summary">${a(y.summary||y.eventKind)}</div>
          </button>
        `).join(""):'<div class="text-muted" style="font-size:11.5px;padding:6px 2px;">尚无结构化活动记录</div>';r.innerHTML=`
      <div class="follow-pop-head" data-follow-control="1">
        <div style="display:flex;align-items:center;gap:7px;">
          <i class="live-dot follow-dot ${k}"></i>
          <strong>Follow Agent · ${a(j)}</strong>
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
        <button type="button" class="btn btn-xs" id="followPopReconnectBtn" data-follow-control="1">${ge("refresh",11)}<span>重连</span></button>
      </div>
      <div class="follow-event-list" data-follow-control="1">
        ${u}
      </div>
    `,r.querySelector("#followPopToggleBtn")?.addEventListener("click",y=>{y.stopPropagation(),z(!o)}),r.querySelector("#followPopResumeBtn")?.addEventListener("click",y=>{y.stopPropagation(),F()}),r.querySelector("#followPopReconnectBtn")?.addEventListener("click",y=>{y.stopPropagation(),e.onReconnect(),A("正在重新连接实时事件流...")}),r.querySelectorAll("[data-follow-jump]").forEach(y=>{y.addEventListener("click",O=>{O.stopPropagation();let _=Number(y.dataset.followJump);Number.isFinite(_)&&_>0&&(e.onLocateTask(_),L(_),e.onOpenTaskDetail(_))})})},H=(w="")=>{!o||l||(l=!0,v=w,x(),r&&!r.classList.contains("hidden")&&h(),M&&i&&!i.classList.contains("hidden")&&B(M,!0))},F=()=>{o=!0,l=!1,v="",Io(!0),x(),r&&!r.classList.contains("hidden")&&h(),f?.taskId?(e.onLocateTask(f.taskId,f.targetType),L(f.taskId),B(f,!1)):A("已恢复 Follow Agent 实时跟随")},z=w=>{o=w,l=!1,v="",Io(o),o||I(),x(),r&&!r.classList.contains("hidden")&&h(),A(o?"已开启「跟随智能体」模式（人工操作自动暂停）":"已关闭「跟随智能体」模式")},G=w=>{!o||l||js(w.target)||H("指针交互")},$=w=>{!o||l||js(w.target)||H("滚轮浏览")},P=w=>{!o||l||Gr.has(w.key)||js(w.target)||H("键盘输入")};return window.addEventListener("pointerdown",G,{capture:!0,passive:!0}),window.addEventListener("wheel",$,{capture:!0,passive:!0}),window.addEventListener("keydown",P,{capture:!0,passive:!0}),x(),{getState:C,isEnabled:()=>o,setEnabled:z,resume:F,pause:H,setConnectionState(w){p=w,x(),r&&!r.classList.contains("hidden")&&h()},setRepoMeta(w){w.repoName!==void 0&&(c=w.repoName),typeof w.boardRevision=="number"&&(m=w.boardRevision),typeof w.latestSeq=="number"&&w.latestSeq>g&&(g=w.latestSeq),x(),r&&!r.classList.contains("hidden")&&h()},handleActivity(w){typeof w.seq=="number"&&w.seq>g&&(g=w.seq),R=[w,...R.filter(k=>k.seq!==w.seq)].slice(0,zr);let j=Kr.has((w.actorKind||"").toLowerCase());j&&(f=w),x(),r&&!r.classList.contains("hidden")&&h(),!(!o||!j)&&(l||(w.taskId&&(e.onLocateTask(w.taskId,w.targetType),L(w.taskId)),B(w,!1)))},handleResyncRequired(w){typeof w.latestSeq=="number"&&w.latestSeq>g&&(g=w.latestSeq),x(),r&&!r.classList.contains("hidden")&&h()},renderPopover:h,destroy(){window.removeEventListener("pointerdown",G,{capture:!0}),window.removeEventListener("wheel",$,{capture:!0}),window.removeEventListener("keydown",P,{capture:!0}),D(),W!==void 0&&window.clearTimeout(W)}}}var Ao="agentboard.theme",Vs=new Set,Zt=Yr(),Co=null,Lo=!1;function Yr(){try{let e=window.localStorage.getItem(Ao);if(e==="light"||e==="dark"||e==="system")return e}catch{}return"system"}function Xr(e){try{window.localStorage.setItem(Ao,e)}catch{}}function Ro(){return Zt}function zs(){return Zt==="light"||Zt==="dark"?Zt:Co||(typeof window<"u"&&typeof window.matchMedia=="function"?window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light":"dark")}function _s(){let e=zs(),t=document.documentElement;t.dataset.theme=e,t.dataset.themePref=Zt,t.style.colorScheme=e;for(let n of Vs)n(e,Zt);return e}function Do(){if(!Lo&&(Lo=!0,_s(),typeof window<"u"&&typeof window.matchMedia=="function")){let e=window.matchMedia("(prefers-color-scheme: dark)"),t=()=>{Zt==="system"&&_s()};typeof e.addEventListener=="function"?e.addEventListener("change",t):typeof e.addListener=="function"&&e.addListener(t)}}function Ho(e){return Zt=e,Xr(e),_s()}function Wo(e){return Vs.add(e),()=>Vs.delete(e)}function Ks(e,t){return e==="system"?`跟随系统（当前：${t==="light"?"米色茶韵":"工业深灰"}）`:e==="light"?"明亮 · 米色茶韵":"暗色 · 工业灰"}function Fo(e,t,n=!1){return!e||e.length===0?'<div class="text-muted" style="font-size:11px;">暂未检测到已注册运行环境。</div>':`<div style="margin-top:6px;display:flex;flex-direction:column;gap:5px;">${[...e].sort((i,o)=>{let l=i.name===t?1:0,v=o.name===t?1:0;if(l!==v)return v-l;let p=i.isAvailable?1:0,c=o.isAvailable?1:0;return p!==c?c-p:i.name.localeCompare(o.name)}).map(i=>{let o=i.displayName?.trim()||i.name,l=!!(t&&i.name===t),v=!!i.capabilities?.supportsLiveProbe,p=!!i.capabilities?.supportsDynamicModelSync,c=!!i.capabilities?.supportsConnectionConfig,m=i.transportKind?`<span class="tag" style="font-size:10px;" title="传输方式">${a(i.transportKind)}</span>`:"",g=l?'<span class="tag" style="font-size:10px;border-color:var(--accent);color:var(--accent);">默认</span>':"",f=v||p||c?`<div style="display:flex;gap:4px;flex-shrink:0;flex-wrap:wrap;justify-content:flex-end;">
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
    `}).join("")}</div>`}function Oo(e,t){e.querySelectorAll(".res-adapter-probe-btn").forEach(n=>{n.onclick=()=>{let s=n.dataset.adapterProbe||"";!s||!t.onProbeAdapter||(n.disabled=!0,n.textContent="探活中...",t.onProbeAdapter(s).finally(()=>{n.disabled=!1,n.textContent="探活"}))}}),e.querySelectorAll(".res-adapter-refresh-models-btn").forEach(n=>{n.onclick=()=>{let s=n.dataset.adapterRefreshModels||"";!s||!t.onRefreshAdapterModels||(n.disabled=!0,n.textContent="刷新中...",t.onRefreshAdapterModels(s).finally(()=>{n.disabled=!1,n.textContent="刷新模型"}))}})}function Zr(e){let t=e.config?.antigravitySyncScriptPath?.trim();if(t)return t;let n=e.snapshot?.repositoryRoot?.trim()??"";if(!n)return"SyncAntigravity.ps1";let s=n.includes("\\")?"\\":"/";return`${n.replace(/[\\/]+$/,"")}${s}Tools${s}AgentBoard${s}SyncAntigravity.ps1`}function el(e){return`pwsh -File "${e}"`}function tl(e){return`请帮我重新连接 AgentBoard：在当前 Antigravity 会话终端中执行同步脚本 "${e}"（例如 pwsh -File "${e}"，若本机未安装 pwsh 可改用 powershell -File "${e}"），完成后探活确认连接成功。`}function No(e,t,n="auto"){let s=t.getBoundingClientRect(),r=window.innerWidth,i=window.innerHeight,o=10;e.style.left="0px",e.style.right="auto";let l=e.offsetWidth||320,v=e.offsetHeight||0,c=n==="left"||n==="auto"&&s.left+s.width/2<r/2?s.left:s.right-l,m=Math.max(o,r-l-o),g=Math.max(o,Math.min(c,m));e.style.left=`${Math.round(g)}px`,e.style.right="auto";let f=s.bottom+6,R=f;if(v>0&&f+v>i-o&&s.top-v-6>=o)R=s.top-v-6;else{let W=v>0?Math.min(v,i-o*2):Math.min(200,i-o*2),T=Math.max(o,i-W-o);R=Math.max(o,Math.min(f,T))}e.style.top=`${Math.round(R)}px`}function Gs(e,t,n){let s=t.mergeQueue,r=t.testQueue,i=s?.active,o=s?.queued||[],l=r?.running||[],v=r?.queued||[],p=r?.maxConcurrentTestRuns??t.snapshot?.maxConcurrentTestRuns??1,c=!!(t.snapshot?.queuesPaused||s?.queuesPaused||r?.queuesPaused),m=!!t.snapshot?.hibernateActive,g=i?l.find(h=>h.taskId===i.taskId&&h.kind==="MergeVerify"):void 0,f=i?`<div class="queue-entry" data-pop-task="${i.taskId}">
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
      `).join(""):"",M=c&&!m?`<div class="banner banner-warn" style="margin-bottom:10px;display:flex;justify-content:space-between;align-items:center;gap:8px;">
         <span>⏸ 合并与测试队列已暂停，排队中的合并与托管测试暂不拉取执行</span>
         <button type="button" class="btn btn-sm btn-primary" id="popResumeQueuesBtn">▶ 恢复队列</button>
       </div>`:"",C=s?.mergeLockTaskId?`<div class="banner banner-warn" style="margin-bottom:10px;display:flex;justify-content:space-between;align-items:center;gap:8px;">
         <span>🔒 工单 <strong>#${s.mergeLockTaskId}</strong> 正在修复合并冲突，已暂停拉取其他工单合入</span>
         <button type="button" class="btn btn-sm" id="popUnlockMergeBtn">手动解锁</button>
       </div>`:"",x=(r?.diagnostics||[]).filter(h=>h.severity==="Warning"||h.severity==="Error"),D=x.length>0?`<div class="banner banner-warn" style="margin-bottom:10px;display:flex;justify-content:space-between;align-items:center;gap:8px;">
         <span>⚠ 检测到 ${x.length} 项测试效能告警：${a(x[0].title)}</span>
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
    ${M}
    ${C}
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
  `,e.querySelectorAll("[data-pop-task]").forEach(h=>{h.onclick=()=>{e.classList.add("hidden"),n.onSelectTask(Number(h.dataset.popTask))}});let I=e.querySelector("#popToggleQueuesPausedBtn");I&&!m&&(I.onclick=()=>{n.onUpdateRuntime(void 0,void 0,void 0,void 0,void 0,!c)});let B=e.querySelector("#popResumeQueuesBtn");B&&(B.onclick=()=>{n.onUpdateRuntime(void 0,void 0,void 0,void 0,void 0,!1)});let L=e.querySelector("#popUnlockMergeBtn");if(L&&s?.mergeLockTaskId){let h=s.mergeLockTaskId;L.onclick=()=>{(async()=>await Fe(`确定手动解除工单 #${h} 的合并独占锁吗？`,"解除合并独占锁","确认解除")&&n.onUpdateRuntime(void 0,void 0,void 0,void 0,!0))()}}for(let h of["popOpenProfilerBtn","popBannerProfilerBtn"]){let H=e.querySelector(`#${h}`);H&&n.onOpenTestProfilerModal&&(H.onclick=()=>{e.classList.add("hidden"),n.onOpenTestProfilerModal?.()})}}function ms(e,t,n){let s=document.activeElement;if(s&&e.contains(s)&&s.closest("#resAntigravityForm"))return;let{snapshot:r,adapters:i,testQueue:o}=t,l=t.hasActiveRepository!==!1&&!!r,v=r?.maxConcurrency??8,p=o?.maxConcurrentTestRuns??r?.maxConcurrentTestRuns??1,c=Math.max(1,r?.totalLogicalProcessors??16),m=r?.testMaxCpuCores??0,g=m>0&&m<c?`${m}/${c}`:`不限(${c})`,f=(i||[]).find(k=>k.name==="antigravity"),R=e.dataset.antigravityConnectOpen==="1",W=Zr(t),T=el(W),M=tl(W),C=t.userConfig?.effectiveDefaultAdapter||t.config?.defaultAdapter||"",x=Fo(i,C,R),D=l&&r?`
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
        ${C?`<span class="text-muted" style="font-size:11px;">默认：${a(C)}</span>`:""}
      </div>
      ${x}
      ${f?`
      <div id="resAntigravityForm" class="${R?"":"hidden"}" style="margin-top:8px;padding:8px;border:1px solid var(--border-subtle);border-radius:6px;background:var(--surface-2);">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:6px;flex-wrap:wrap;">
          <span style="font-size:11px;font-weight:600;">Antigravity 连接配置（可选）</span>
          <div style="display:flex;gap:4px;">
            <button type="button" class="btn btn-xs" id="resCopyChatPromptBtn" title="${a(M)}">复制对话指令</button>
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
  `;let I=e.querySelector("#resDecConc");I&&(I.onclick=()=>{n.onUpdateRuntime(void 0,Math.max(1,v-1))});let B=e.querySelector("#resIncConc");B&&(B.onclick=()=>{n.onUpdateRuntime(void 0,Math.min(32,v+1))});let L=e.querySelector("#resDecTest");L&&(L.onclick=()=>{n.onUpdateRuntime(void 0,void 0,Math.max(1,p-1))});let h=e.querySelector("#resIncTest");h&&(h.onclick=()=>{n.onUpdateRuntime(void 0,void 0,Math.min(16,p+1))});let H=e.querySelector("#resDecCores");H&&(H.onclick=()=>{if(c<=1)return;let k=m<=0||m>=c?c-1:Math.max(1,m-1);n.onUpdateRuntime(void 0,void 0,void 0,k)});let F=e.querySelector("#resIncCores");F&&(F.onclick=()=>{if(m<=0||m>=c)return;let k=m+1>=c?0:m+1;n.onUpdateRuntime(void 0,void 0,void 0,k)}),e.querySelector("#resOpenPerfPlanBtn")?.addEventListener("click",()=>{n.onOpenPerformancePlanModal?.()}),e.querySelectorAll(".res-quick-preset-btn").forEach(k=>{k.onclick=()=>{let q=k.dataset.presetId||"";!q||!n.onApplyPerformancePreset||(k.disabled=!0,n.onApplyPerformancePreset(q).finally(()=>{k.disabled=!1}))}});let z=e.querySelector("#resProbeAntigravityBtn");z&&(z.onclick=()=>{n.onProbeAntigravity&&(z.disabled=!0,z.textContent="检测中...",n.onProbeAntigravity().finally(()=>{z.disabled=!1,z.textContent="重连检测"}))});let G=e.querySelector("#resToggleConnectBtn"),$=e.querySelector("#resAntigravityForm");G&&$&&(G.onclick=()=>{let k=$.classList.contains("hidden");e.dataset.antigravityConnectOpen=k?"1":"0",$.classList.toggle("hidden",!k),G.textContent=k?"收起配置":"连接配置"});let P=e.querySelector("#resCopyChatPromptBtn");P&&(P.onclick=()=>{navigator.clipboard?.writeText(M).then(()=>{n.onShowToast?.("已复制对话指令（含绝对路径），请粘贴发送到任意 Antigravity 对话执行")}).catch(()=>{n.onShowToast?.(`请复制发送到 Antigravity 对话：${M}`)})});let w=e.querySelector("#resCopySyncCmdBtn");w&&(w.onclick=()=>{navigator.clipboard?.writeText(T).then(()=>{n.onShowToast?.("已复制脚本命令（含绝对路径），需在具备 Antigravity 环境变量的会话终端执行")}).catch(()=>{n.onShowToast?.(`请手动执行：${T}`)})});let j=e.querySelector("#resAgSubmitBtn");j&&(j.onclick=()=>{if(!n.onConnectAntigravity)return;let k=e.querySelector("#resAgAddress")?.value.trim()??"",q=e.querySelector("#resAgToken")?.value.trim()??"",d=e.querySelector("#resAgProjectId")?.value.trim()??"";if(!k||!q){n.onShowToast?.("请填写服务地址和 CSRF 令牌");return}j.disabled=!0,j.textContent="连接中...",n.onConnectAntigravity({lsAddress:k,csrfToken:q,projectId:d||void 0}).then(u=>{u?.connected&&(e.dataset.antigravityConnectOpen="0")}).finally(()=>{j.disabled=!1,j.textContent="连接"})}),Oo(e,n)}function nl(e){let t=e.performancePlan;if(!t)return"";let n=t.currentMaxCpuPerformancePercent!==null&&t.currentMaxCpuPerformancePercent!==void 0?`${t.currentMaxCpuPerformancePercent}%`:t.cpuControlSupported?"未知":"不支持",s=t.nextTrigger?`下次：${t.nextTrigger.displayText} → ${t.nextTrigger.presetName}`:t.enabled?"暂无待触发规则":"自动计划已停用",r=(t.presets||[]).slice(0,6).map(i=>`<button type="button" class="btn btn-xs ${t.activePresetId===i.id?"btn-primary":""} res-quick-preset-btn" data-preset-id="${a(i.id)}" title="${a(i.description||i.name)}">${a(i.name)}</button>`).join("");return`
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
  `}var qo=!1,Pe=null;function jn(){return{modal:document.getElementById("pathPickerModal"),titleEl:document.getElementById("pathPickerTitle"),quickBarEl:document.getElementById("pathPickerQuickBar"),breadcrumbsEl:document.getElementById("pathPickerBreadcrumbs"),addressInput:document.getElementById("pathPickerAddressInput"),goBtn:document.getElementById("pathPickerGoBtn"),upBtn:document.getElementById("pathPickerUpBtn"),rootsBtn:document.getElementById("pathPickerRootsBtn"),refreshBtn:document.getElementById("pathPickerRefreshBtn"),hiddenCb:document.getElementById("pathPickerHiddenCb"),filterInput:document.getElementById("pathPickerFilterInput"),newFolderToggleBtn:document.getElementById("pathPickerNewFolderToggleBtn"),newFolderWrap:document.getElementById("pathPickerNewFolderWrap"),newFolderInput:document.getElementById("pathPickerNewFolderInput"),newFolderCreateBtn:document.getElementById("pathPickerNewFolderCreateBtn"),newFolderCancelBtn:document.getElementById("pathPickerNewFolderCancelBtn"),listEl:document.getElementById("pathPickerList"),noticeEl:document.getElementById("pathPickerNotice"),selectedPreviewEl:document.getElementById("pathPickerSelectedPreview"),confirmBtn:document.getElementById("pathPickerConfirmBtn"),cancelBtn:document.getElementById("pathPickerCancelBtn"),closeBtn:document.getElementById("closePathPickerBtn")}}function fs(e){if(!Pe)return;let t=Pe.resolve;Pe=null,Te("pathPickerModal"),t(e)}async function Bt(e){if(!Pe)return;let t=jn();t.listEl.innerHTML='<div class="empty-col" style="padding:24px;">正在读取目录...</div>',t.noticeEl.classList.add("hidden");try{let n=await Pe.transport.browseFileSystem({path:e,mode:Pe.mode,includeHidden:Pe.includeHidden});if(!Pe)return;Pe.lastResult=n,Pe.currentPath=n.currentPath||"",Pe.mode==="directory"&&(Pe.selectedPath=n.currentPath||""),n.requestedPathMissing&&(t.noticeEl.textContent=n.currentPath?`原路径不存在，已自动定位到最近上级目录：${n.currentPath}`:"原路径不存在，已切换至磁盘根目录列表。",t.noticeEl.classList.remove("hidden")),Qs()}catch(n){t.listEl.innerHTML=`<div class="banner banner-err">读取目录失败：${a(n.message)}</div>`}}function Qs(){if(!Pe||!Pe.lastResult)return;let e=jn(),t=Pe.lastResult;e.addressInput.value=t.currentPath||"",e.upBtn.disabled=t.isRootList&&!t.parentPath,e.newFolderToggleBtn.classList.toggle("hidden",!Pe.allowCreateFolder||!t.currentPath),t.currentPath||e.newFolderWrap.classList.add("hidden"),e.quickBarEl.innerHTML=(t.quickAccess||[]).map(i=>{let o=i.kind==="home"?"home":i.kind==="drive"?"hard-drive":i.kind==="repo"?"git-branch":"folder";return`<button type="button" class="path-quick-chip ${t.currentPath&&t.currentPath.toLowerCase()===i.fullPath.toLowerCase()?"is-active":""}" data-pp-jump="${a(i.fullPath)}" title="${a(i.fullPath)}">${ge(o,12)}<span>${a(i.label)}</span></button>`}).join(""),e.quickBarEl.querySelectorAll("[data-pp-jump]").forEach(i=>{i.onclick=()=>{Bt(i.dataset.ppJump||"")}});let n=[`<button type="button" class="path-crumb-btn ${t.isRootList?"is-active":""}" data-pp-crumb="__roots__" title="磁盘与根目录">${ge("hard-drive",12)}<span>根目录</span></button>`,...(t.breadcrumbs||[]).map((i,o,l)=>`<span class="path-crumb-sep">/</span><button type="button" class="path-crumb-btn ${o===l.length-1?"is-active":""}" data-pp-crumb="${a(i.fullPath)}" title="${a(i.fullPath)}">${a(i.label)}</button>`)].join("");e.breadcrumbsEl.innerHTML=n,e.breadcrumbsEl.querySelectorAll("[data-pp-crumb]").forEach(i=>{i.onclick=()=>{let o=i.dataset.ppCrumb||"";Bt(o==="__roots__"?"__roots__":o)}});let s=Pe.filterText.trim().toLowerCase(),r=(t.entries||[]).filter(i=>!s||i.name.toLowerCase().includes(s));r.length===0?e.listEl.innerHTML=`<div class="empty-col" style="padding:20px;">${s?"当前筛选无匹配目录或文件":"该目录下没有子文件夹"}</div>`:(e.listEl.innerHTML=r.map(i=>{let o=!!(Pe?.selectedPath&&Pe.selectedPath.toLowerCase()===i.fullPath.toLowerCase()),l=i.isDirectory?i.isGitRepository?"git-branch":"folder":"file-text",v=i.isGitRepository?'<span class="tag tag-hash">Git 仓库</span>':"",p=!i.isDirectory&&typeof i.sizeBytes=="number"?`<span class="text-faint mono">${i.sizeBytes<1024?`${i.sizeBytes} B`:`${(i.sizeBytes/1024).toFixed(1)} KB`}</span>`:"",c=i.isDirectory||Pe?.mode==="all"?`<button type="button" class="btn btn-xs ${o?"btn-primary":""}" data-pp-select="${a(i.fullPath)}">选中</button>`:"",m=i.isDirectory?'<span class="text-faint" style="font-size:10.5px;">进入</span>':"";return`
          <div class="path-entry-row ${o?"is-selected":""}" data-pp-row="${a(i.fullPath)}" data-pp-dir="${i.isDirectory?"1":"0"}">
            <div class="path-entry-main">
              <span class="path-entry-icon ${i.isGitRepository?"is-git":""}">${ge(l,15)}</span>
              <span class="path-entry-name" title="${a(i.fullPath)}">${a(i.name)}</span>
              ${v}
            </div>
            <div class="path-entry-actions">
              ${p}
              ${m}
              ${c}
            </div>
          </div>
        `}).join(""),t.truncated&&e.listEl.insertAdjacentHTML("beforeend",'<div class="text-faint" style="padding:6px 10px;">目录内容超过 500 项，可使用上方过滤框快速定位。</div>'),e.listEl.querySelectorAll("[data-pp-row]").forEach(i=>{let o=i.dataset.ppRow||"",l=i.dataset.ppDir==="1";i.onclick=()=>{Pe&&(l?Bt(o):(Pe.selectedPath=o,Js(),Qs()))},i.ondblclick=()=>{Pe&&(!l||Pe.mode==="directory")&&fs(o)}}),e.listEl.querySelectorAll("[data-pp-select]").forEach(i=>{i.onclick=o=>{o.stopPropagation(),Pe&&(Pe.selectedPath=i.dataset.ppSelect||"",Js(),e.listEl.querySelectorAll("[data-pp-row]").forEach(l=>{let v=(l.dataset.ppRow||"").toLowerCase()===Pe?.selectedPath.toLowerCase();l.classList.toggle("is-selected",v)}))}})),Js()}function Js(){if(!Pe)return;let e=jn(),t=Pe.selectedPath||Pe.currentPath||"";e.selectedPreviewEl.textContent=t||"请进入或选择一个目录",e.confirmBtn.disabled=!t}function sl(){if(qo)return;qo=!0;let e=jn();We({id:"pathPickerModal",onClose:()=>{if(Pe){let n=Pe.resolve;Pe=null,n(null)}}}),e.closeBtn.onclick=()=>fs(null),e.cancelBtn.onclick=()=>fs(null),e.confirmBtn.onclick=()=>{let n=Pe?.selectedPath||Pe?.currentPath||"";n&&fs(n)},e.goBtn.onclick=()=>{Bt(e.addressInput.value.trim()||"__roots__")},e.addressInput.addEventListener("keydown",n=>{n.key==="Enter"&&(n.preventDefault(),Bt(e.addressInput.value.trim()||"__roots__"))}),e.upBtn.onclick=()=>{Pe?.lastResult&&Bt(Pe.lastResult.parentPath||"__roots__")},e.rootsBtn.onclick=()=>{Bt("__roots__")},e.refreshBtn.onclick=()=>{Pe&&Bt(Pe.currentPath||"__roots__")},e.hiddenCb.onchange=()=>{Pe&&(Pe.includeHidden=e.hiddenCb.checked,Bt(Pe.currentPath||"__roots__"))},e.filterInput.oninput=()=>{Pe&&(Pe.filterText=e.filterInput.value,Qs())},e.newFolderToggleBtn.onclick=()=>{let n=e.newFolderWrap.classList.contains("hidden");e.newFolderWrap.classList.toggle("hidden",!n),n&&(e.newFolderInput.value="",e.newFolderInput.focus())},e.newFolderCancelBtn.onclick=()=>{e.newFolderWrap.classList.add("hidden")};let t=async()=>{if(!Pe||!Pe.currentPath)return;let n=e.newFolderInput.value.trim();if(!n){A("请输入新文件夹名称"),e.newFolderInput.focus();return}e.newFolderCreateBtn.disabled=!0;try{let s=await Pe.transport.createDirectory(Pe.currentPath,n);e.newFolderWrap.classList.add("hidden"),A(`已创建目录：${s.name}`),await Bt(s.fullPath)}catch(s){A(`创建目录失败：${s.message}`)}finally{e.newFolderCreateBtn.disabled=!1}};e.newFolderCreateBtn.onclick=()=>{t()},e.newFolderInput.addEventListener("keydown",n=>{n.key==="Enter"&&(n.preventDefault(),t())})}function al(e,t={}){sl(),Pe&&(Pe.resolve(null),Pe=null);let n=jn();return n.titleEl.textContent=t.title||"选择本地目录路径",n.filterInput.value="",n.hiddenCb.checked=!1,n.newFolderWrap.classList.add("hidden"),new Promise(s=>{Pe={transport:e,mode:t.mode||"directory",allowCreateFolder:!!t.allowCreateFolder,currentPath:t.initialPath?.trim()||"",selectedPath:t.initialPath?.trim()||"",includeHidden:!1,filterText:"",lastResult:null,resolve:s},Re("pathPickerModal",{focusSelector:"#pathPickerAddressInput"}),Bt(t.initialPath?.trim()||void 0)})}function Vn(e,t,n={}){if(!e||e.dataset.pathPickerWired==="1")return;e.dataset.pathPickerWired="1";let s=document.createElement("div");s.className="path-input-group";let r=e.parentElement;r&&(r.insertBefore(s,e),s.appendChild(e));let i=document.createElement("button");i.type="button",i.className="btn btn-sm path-browse-btn",i.title=n.title||"浏览并选择路径",i.innerHTML=`${ge("folder",13)}<span>选择路径</span>`,i.onclick=()=>{al(t,{...n,initialPath:e.value.trim()||n.initialPath}).then(o=>{o&&(e.value=o,e.dispatchEvent(new Event("input",{bubbles:!0})),e.dispatchEvent(new Event("change",{bubbles:!0})))})},s.appendChild(i)}function ol(e){return e.split(/[\r\n,，]+/).map(t=>t.trim()).filter(Boolean)}function Uo(e){return e==="Svn"?'<span class="tag">SVN</span>':e==="Directory"?'<span class="tag">目录</span>':""}function jo(e){if(e.effectiveIsolationMode==="InPlaceBackup"){let t=e.isolationModeReason||"仓库体量较大，已切换为原地受影响文件备份模式（串行执行与测试）";return`<span class="tag tag-warn" title="${a(t)}">原地备份</span>`}return""}function gs(e,t,n){let s=t.repositories||[],r=t.activeRepositoryId||null,i=s.length===0?'<div class="text-muted" style="padding:10px 4px;font-size:12px;">尚未登记任何 Git 仓库。可点击下方按钮添加已有仓库或新建一个仓库。</div>':s.map(o=>{let l=!!(r&&o.id===r),v=o.exists?o.loadError?'<span class="tag tag-warn">加载异常</span>':o.runningTaskCount>0||o.mergeQueuedCount>0?`<span class="tag tag-hash">运行 ${o.runningTaskCount}${o.mergeQueuedCount>0?` · 合并 ${o.mergeQueuedCount}`:""}</span>`:`<span class="tag">活跃 ${o.activeTaskCount}</span>`:'<span class="tag tag-warn">目录缺失</span>';return`
        <button type="button" class="repo-switcher-item ${l?"is-active":""}" data-switch-repo="${a(o.id)}" title="${a(o.path)}">
          <div class="repo-switcher-item-top">
            <span class="repo-switcher-name">${l?"✓ ":""}${a(o.name)} <span class="text-muted" style="font-weight:400;">· ${a(o.baseBranch||"main")}</span></span>
            <div style="display:flex;gap:4px;align-items:center;flex-shrink:0;">
              ${Uo(o.vcsKind)}
              ${jo(o)}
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
      <h3 style="margin:0;font-size:13px;color:var(--text);display:flex;align-items:center;gap:6px;">${ge("folder",14)}<span>切换 Git 仓库</span></h3>
      <span class="text-muted">${s.length} 个已登记</span>
    </div>
    <div class="repo-switcher-list">${i}</div>
    <div class="repo-switcher-footer">
      <button type="button" class="btn btn-primary btn-sm" id="popAddRepoBtn">${ge("plus",13)}<span>添加 / 新建仓库</span></button>
      <button type="button" class="btn btn-sm" id="popOpenUserConfigBtn">${ge("sliders",13)}<span>用户配置</span></button>
    </div>
  `,e.querySelectorAll("[data-switch-repo]").forEach(o=>{o.onclick=()=>{let l=o.dataset.switchRepo||"";if(!l||l===r){e.classList.add("hidden");return}o.disabled=!0,n.onSwitchRepo(l).finally(()=>{e.classList.add("hidden")})}}),e.querySelector("#popAddRepoBtn").onclick=()=>{e.classList.add("hidden"),n.onOpenManager("repos")},e.querySelector("#popOpenUserConfigBtn").onclick=()=>{e.classList.add("hidden"),n.onOpenManager("user")}}function Vo(e,t,n,s){let r=t.adapters||[],i=t.userConfig,o=i?.defaultAdapter||"auto",l=i?.effectiveDefaultAdapter||t.config?.defaultAdapter||"",v=[`<option value="auto"${o==="auto"?" selected":""}>自动选择可用运行环境${l?`（当前：${a(l)}）`:""}</option>`,...r.map(T=>{let M=T.displayName||T.name,C=T.isAvailable?"就绪":"未连";return`<option value="${a(T.name)}"${o===T.name?" selected":""}>${a(M)} (${C})</option>`})].join(""),p=r.map(T=>`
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
          <h3>${ge("folder",15)}<span>添加已有本地 Git 仓库</span></h3>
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
          <h3>${ge("folder-plus",15)}<span>新建本地 Git 仓库</span></h3>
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
          <h3 style="margin:0;font-size:13px;">${ge("bot",15)}<span>逐用户默认执行环境与模型档位（Harness）</span></h3>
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
          <h3 style="margin:0;font-size:13px;">${ge("zap",15)}<span>无仓库工作流能力（Global / Builtin &amp; session_local）</span></h3>
          <div class="action-bar">
            <button type="button" id="emptyOpenSessionLocalBtn" class="btn btn-primary btn-sm">⚡ 轻量活跃流程 (session_local)</button>
            <button type="button" id="emptyOpenWorkflowLibBtn" class="btn btn-sm">打开流程库</button>
          </div>
        </div>
        <p class="text-muted" style="font-size:12px;margin:0;">无需关联 Git 仓库即可浏览与编辑全局/内置工作流模板，或启动并审批轻量级 session_local (wfl_*) 运行。</p>
      </div>
    </div>
  `,Vn(e.querySelector("#emptyAddRepoPath"),n,{title:"选择本地 Git 仓库目录",mode:"directory",allowCreateFolder:!1}),Vn(e.querySelector("#emptyCreateRepoPath"),n,{title:"选择或新建仓库目录",mode:"directory",allowCreateFolder:!0});let c=e.querySelector("#emptyAddRepoForm");c.onsubmit=T=>{T.preventDefault();let M=e.querySelector("#emptyAddRepoBtn"),C=e.querySelector("#emptyAddRepoPath").value.trim(),x=e.querySelector("#emptyAddRepoName").value.trim(),D=e.querySelector("#emptyAddRepoBranch").value.trim(),I=e.querySelector("#emptyAddInitGit").checked;C&&(M.disabled=!0,M.textContent="添加中...",n.addOrCreateRepository({path:C,name:x||void 0,baseBranch:D||void 0,createDirectory:!1,initializeGit:I,createInitialCommit:!0,activate:!0}).then(async B=>{A(`已添加仓库：${B.repository.name}`),await s.onRepositoryChanged()}).catch(B=>{A(`添加仓库失败：${B.message}`)}).finally(()=>{M.disabled=!1,M.textContent="添加并进入看板"}))};let m=e.querySelector("#emptyCreateRepoForm");m.onsubmit=T=>{T.preventDefault();let M=e.querySelector("#emptyCreateRepoBtn"),C=e.querySelector("#emptyCreateRepoPath").value.trim(),x=e.querySelector("#emptyCreateRepoName").value.trim(),D=e.querySelector("#emptyCreateRepoBranch").value.trim()||"main",I=e.querySelector("#emptyCreateInitCommit").checked;C&&(M.disabled=!0,M.textContent="创建中...",n.addOrCreateRepository({path:C,name:x||void 0,baseBranch:D,createDirectory:!0,initializeGit:!0,createInitialCommit:I,activate:!0}).then(async B=>{A(`已新建并切换到仓库：${B.repository.name}`),await s.onRepositoryChanged()}).catch(B=>{A(`新建仓库失败：${B.message}`)}).finally(()=>{M.disabled=!1,M.textContent="新建并进入看板"}))};let g=e.querySelector("#emptyUserPrefForm"),f=e.querySelector("#emptyPrefAdapter"),R=e.querySelector("#emptyPrefModelHost"),W=gt(R,{transport:n,boardState:t,adapterName:f.value,value:i?.defaultModel||"",allowEmpty:!0,emptyLabel:"（留空 / 按环境默认模型）",includeTierOptions:!0,allowCustom:!0});f.onchange=()=>{W.setState({adapterName:f.value})},g.onsubmit=T=>{T.preventDefault();let M=f.value,C=W.getValue();n.updateUserConfig({defaultAdapter:M,defaultModel:C}).then(async()=>{A("已保存逐用户默认执行环境配置"),await s.onUserConfigUpdated()}).catch(x=>{A(`保存失败：${x.message}`)})},e.querySelector("#emptyOpenSessionLocalBtn")?.addEventListener("click",()=>{s.onOpenSessionLocal?.()}),e.querySelector("#emptyOpenWorkflowLibBtn")?.addEventListener("click",()=>{s.onOpenWorkflowLibrary?.()})}function _o(e,t){let n=document.getElementById("repoManagerBody"),s=document.getElementById("repoMgrTabReposBtn"),r=document.getElementById("repoMgrTabUserBtn"),i="repos",o=null,l=[],v=null,p=null,c=[],m=()=>{for(let M of c)M.destroy();c=[]},g=()=>{m(),Te("repoManagerModal")};We({id:"repoManagerModal",onClose:g}),document.getElementById("closeRepoManagerBtn").onclick=g,s.onclick=()=>{i="repos";try{R()}catch(M){A(`渲染仓库配置面板失败：${M.message}`)}},r.onclick=()=>{i="user";try{R()}catch(M){A(`渲染仓库配置面板失败：${M.message}`)}};async function f(M){o=M;try{let C=await e.listRepositories();l=C.repositories||[],v=C.activeRepositoryId||null,p=C.userConfig||M?.userConfig||null}catch{l=M?.repositories||[],v=M?.activeRepositoryId||null,p=M?.userConfig||null}try{R()}catch(C){A(`渲染仓库配置面板失败：${C.message}`)}}function R(){s.classList.toggle("active",i==="repos"),r.classList.toggle("active",i==="user"),i==="repos"?W():T()}function W(){m();let M=o?.adapters||[],C=l.length===0?'<div class="text-muted" style="padding:12px 0;">当前尚未登记任何 Git 仓库，请在下方添加已有目录或新建仓库。</div>':l.map(I=>{let B=!!(v&&I.id===v),L=I.configuredDefaultAdapter||"",h=[`<option value=""${L?"":" selected"}>跟随用户默认${p?.effectiveDefaultAdapter?`（${a(p.effectiveDefaultAdapter)}）`:""}</option>`,...M.map(G=>{let $=G.displayName||G.name;return`<option value="${a(G.name)}"${L.toLowerCase()===G.name.toLowerCase()?" selected":""}>${a($)}（${G.isAvailable?"就绪":"未连"}）</option>`})].join(""),H=!!(I.configuredDefaultAdapter||I.configuredDefaultModel),F=I.effectiveDefaultAdapter||p?.effectiveDefaultAdapter||"-",z=I.effectiveDefaultModel||p?.effectiveDefaultModel||"-";return`
          <div class="repo-mgr-row ${B?"is-active":""}">
            <div style="min-width:0;flex:1;">
              <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                <strong>${a(I.name)}</strong>
                <span class="tag">${a(I.baseBranch||"main")}</span>
                ${Uo(I.vcsKind)}
                ${jo(I)}
                ${H?`<span class="tag tag-plan" title="仓库级模型覆写：${a(F)} / ${a(z)}">仓级模型</span>`:""}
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
              <div class="text-muted" style="font-size:10.5px;margin-top:2px;">当前生效默认：<code>${a(F)}</code> / <code>${a(z)}</code>（修改后将自动同步本仓使用默认项的未开始工单）</div>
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
        <div class="repo-mgr-list">${C}</div>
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
    `;for(let I of l){let B=n.querySelector(`[data-mgr-default-adapter="${CSS.escape(I.id)}"]`),L=n.querySelector(`[data-mgr-default-model-host="${CSS.escape(I.id)}"]`),h=n.querySelector(`[data-mgr-save-model="${CSS.escape(I.id)}"]`),H=n.querySelector(`[data-mgr-reset-model="${CSS.escape(I.id)}"]`);if(!B||!L||!h)continue;let F=gt(L,{transport:e,boardState:o,adapterName:B.value||"auto",value:I.configuredDefaultModel||"",allowEmpty:!0,emptyLabel:"（跟随用户默认）",includeTierOptions:!0,allowCustom:!0});c.push(F),B.onchange=()=>{F.setState({adapterName:B.value||"auto"})},h.onclick=()=>{h.disabled=!0,h.textContent="保存中...",e.updateRepositorySettings(I.id,{defaultAdapter:B.value,defaultModel:F.getValue()}).then(async z=>{l=z.repositories||l;let G=z.syncedTaskCount??0,$=G>0?`（已同步更新 ${G} 个未开始工单）`:"";A(`已保存「${z.repository.name}」默认模型配置${$}`),await t.onUserConfigUpdated(),W()}).catch(z=>{A(`保存仓库模型配置失败：${z.message}`)}).finally(()=>{h.disabled=!1,h.textContent="保存模型"})},H&&(H.onclick=()=>{H.disabled=!0,e.updateRepositorySettings(I.id,{defaultAdapter:"",defaultModel:""}).then(async z=>{l=z.repositories||l;let G=z.syncedTaskCount??0,$=G>0?`（已同步更新 ${G} 个未开始工单）`:"";A(`已恢复「${z.repository.name}」跟随用户默认模型${$}`),await t.onUserConfigUpdated(),W()}).catch(z=>{A(`恢复默认失败：${z.message}`)}).finally(()=>{H.disabled=!1})})}n.querySelectorAll("[data-mgr-wt-toggle]").forEach(I=>{I.onchange=()=>{let B=I.dataset.mgrWtToggle||"";if(!B)return;let L=I.checked;I.disabled=!0,e.updateRepositorySettings(B,{requireWalkthrough:L}).then(async h=>{l=h.repositories||l,A(`已为仓库「${h.repository.name}」${L?"开启":"关闭"}默认 Walkthrough 要求`),await t.onUserConfigUpdated()}).catch(h=>{I.checked=!L,A(`更新仓库 Walkthrough 开关失败：${h.message}`)}).finally(()=>{I.disabled=!1})}}),n.querySelectorAll("[data-mgr-audit-toggle]").forEach(I=>{I.onchange=()=>{let B=I.dataset.mgrAuditToggle||"";if(!B)return;let L=I.checked;I.disabled=!0,e.updateRepositorySettings(B,{requireParentAuditRound:L}).then(async h=>{l=h.repositories||l,A(`已为仓库「${h.repository.name}」${L?"开启":"关闭"}父单收尾前独立审计轮次`),await t.onUserConfigUpdated()}).catch(h=>{I.checked=!L,A(`更新父单独立审计开关失败：${h.message}`)}).finally(()=>{I.disabled=!1})}}),n.querySelectorAll("[data-mgr-review-policy]").forEach(I=>{let B=I.dataset.mgrReviewPolicy||"",L=I.value;I.dataset.prev=L,I.onchange=()=>{if(!B)return;let h=I.value,H=I.dataset.prev||"Agent";I.disabled=!0,e.updateRepositorySettings(B,{reviewPolicy:h}).then(async F=>{l=F.repositories||l,I.dataset.prev=h,A(`已将「${F.repository.name}」最低审阅策略设为 ${h}`),await t.onUserConfigUpdated()}).catch(F=>{I.value=H,A(`更新审阅策略失败：${F.message}`)}).finally(()=>{I.disabled=!1})}}),n.querySelectorAll("[data-mgr-scope-mode]").forEach(I=>{let B=I.dataset.mgrScopeMode||"",L=I.value;I.dataset.prev=L,I.onchange=()=>{if(!B)return;let h=I.value,H=I.dataset.prev||"EnforceWhenDeclared";I.disabled=!0,e.updateRepositorySettings(B,{scopeEnforcement:h}).then(async F=>{l=F.repositories||l,I.dataset.prev=h,A(`已将「${F.repository.name}」范围校验模式设为 ${h}`),await t.onUserConfigUpdated()}).catch(F=>{I.value=H,A(`更新范围校验模式失败：${F.message}`)}).finally(()=>{I.disabled=!1})}}),n.querySelectorAll("[data-mgr-isolation-mode]").forEach(I=>{let B=I.dataset.mgrIsolationMode||"",L=I.value;I.dataset.prev=L,I.onchange=()=>{if(!B)return;let h=I.value,H=I.dataset.prev||"Auto";I.disabled=!0,e.updateRepositorySettings(B,{workspaceIsolationMode:h}).then(async F=>{l=F.repositories||l,I.dataset.prev=h,A(`已将「${F.repository.name}」隔离策略设为 ${h}`),await t.onUserConfigUpdated(),await f(o)}).catch(F=>{I.value=H,A(`更新隔离策略失败：${F.message}`)}).finally(()=>{I.disabled=!1})}}),n.querySelectorAll("[data-mgr-draft-approval-policy]").forEach(I=>{let B=I.dataset.mgrDraftApprovalPolicy||"",L=I.value;I.dataset.prev=L,I.onchange=()=>{if(!B)return;let h=I.value,H=I.dataset.prev||"AutoPromote";I.disabled=!0,e.updateRepositorySettings(B,{workflowDraftApprovalPolicy:h}).then(async F=>{l=F.repositories||l,I.dataset.prev=h,A(`已将「${F.repository.name}」工作流草稿审批策略设为 ${h}`),await t.onUserConfigUpdated()}).catch(F=>{I.value=H,A(`更新工作流草稿审批策略失败：${F.message}`)}).finally(()=>{I.disabled=!1})}}),n.querySelectorAll("[data-mgr-self-expand]").forEach(I=>{I.onchange=()=>{let B=I.dataset.mgrSelfExpand||"";if(!B)return;let L=I.checked;I.disabled=!0,e.updateRepositorySettings(B,{allowAgentSelfExpandScope:L}).then(async h=>{l=h.repositories||l,A(`已为「${h.repository.name}」${L?"允许":"禁止"}代理自批扩范围`),await t.onUserConfigUpdated()}).catch(h=>{I.checked=!L,A(`更新自批扩范围开关失败：${h.message}`)}).finally(()=>{I.disabled=!1})}}),n.querySelectorAll("[data-mgr-save-scopes]").forEach(I=>{let B=I.dataset.mgrSaveScopes||"",L=n.querySelector(`[data-mgr-scopes-input="${CSS.escape(B)}"]`),h=()=>{if(!B||!L)return;let H=ol(L.value);I.disabled=!0,I.textContent="保存中...",e.updateRepositorySettings(B,{defaultAllowedScopes:H}).then(async F=>{l=F.repositories||l;let z=F.repository.defaultAllowedScopes||[];L.value=z.join(", "),A(z.length>0?`已保存「${F.repository.name}」默认允许范围（${z.length} 条）`:`已清空「${F.repository.name}」默认修改范围限制`),await t.onUserConfigUpdated()}).catch(F=>{A(`保存默认范围失败：${F.message}`)}).finally(()=>{I.disabled=!1,I.textContent="保存范围"})};I.onclick=h,L&&(L.onkeydown=H=>{H.key==="Enter"&&(H.preventDefault(),h())})}),n.querySelectorAll("[data-mgr-switch]").forEach(I=>{I.onclick=()=>{let B=I.dataset.mgrSwitch||"";B&&(I.disabled=!0,e.switchRepository(B).then(async L=>{A(`已切换仓库：${L.repository.name}`),g(),await t.onRepositoryChanged()}).catch(L=>{A(`切换失败：${L.message}`),I.disabled=!1}))}}),n.querySelectorAll("[data-mgr-remove]").forEach(I=>{I.onclick=()=>{let B=I.dataset.mgrRemove||"",L=I.dataset.mgrName||B;B&&(async()=>{if(await Fe(`确定将仓库「${L}」从 AgentBoard 看板列表中移除吗？（不会删除磁盘上的代码目录和历史数据库，后续可随时重新添加）`,"移除仓库登记","确认移除",!0))try{await e.removeRepository(B,!1),A(`已移除仓库登记：${L}`),await t.onRepositoryChanged(),await f(o)}catch(H){let F=H.message;if(F.includes("force=true"))try{if(!await Fe(`${F}

是否强制从看板列表移除？`,"强制移除仓库","强制移除",!0))return;await e.removeRepository(B,!0),A(`已强制移除仓库登记：${L}`),await t.onRepositoryChanged(),await f(o)}catch(z){A(`强制移除失败：${z.message}`)}else A(`移除失败：${F}`)}})()}});let x=n.querySelector("#mgrRepoPath");Vn(x,e,{title:"选择或新建仓库目录",mode:"directory",allowCreateFolder:!0});let D=n.querySelector("#mgrAddRepoForm");D.onsubmit=I=>{I.preventDefault();let B=n.querySelector("#mgrAddRepoSubmitBtn"),L=n.querySelector("#mgrRepoPath").value.trim(),h=n.querySelector("#mgrRepoName").value.trim(),H=n.querySelector("#mgrRepoBranch").value.trim(),F=n.querySelector("#mgrVcsKind")?.value||"Auto",z=n.querySelector("#mgrIsolationMode")?.value||"Auto",G=n.querySelector("#mgrCreateDir").checked,$=n.querySelector("#mgrInitGit").checked||G&&(F==="Auto"||F==="Git"),P=n.querySelector("#mgrInitCommit").checked;L&&(B.disabled=!0,B.textContent="处理中...",e.addOrCreateRepository({path:L,name:h||void 0,baseBranch:H||void 0,vcsKind:F,workspaceIsolationMode:z,createDirectory:G,initializeGit:$,createInitialCommit:P,activate:!0}).then(async w=>{A(`已登记并切换到仓库：${w.repository.name}`),g(),await t.onRepositoryChanged()}).catch(w=>{A(`登记仓库失败：${w.message}`)}).finally(()=>{B.disabled=!1,B.textContent="+ 登记并切换"}))}}function T(){m();let M=p,C=o?.adapters||[],x=M?.defaultAdapter||"auto",D=M?.effectiveDefaultAdapter||o?.config?.defaultAdapter||"",I=[`<option value="auto"${x==="auto"?" selected":""}>自动选择可用运行环境${D?`（当前生效：${a(D)}）`:""}</option>`,...C.map($=>{let P=$.displayName||$.name;return`<option value="${a($.name)}"${x===$.name?" selected":""}>${a(P)}（${$.isAvailable?"就绪":"未连"}）</option>`})].join(""),B=$=>[`<option value=""${!$||$==="auto"?" selected":""}>跟随默认执行环境${D?`（${a(D)}）`:""}</option>`,...C.map(P=>{let w=P.displayName||P.name;return`<option value="${a(P.name)}"${$.toLowerCase()===P.name.toLowerCase()?" selected":""}>${a(w)}（${P.isAvailable?"就绪":"未连"}）</option>`})].join(""),L=hn.map($=>{let w=M?.modelTiers?.[$.key]?.adapterName||"";return`
        <div class="tier-config-card">
          <div class="tier-config-head">
            <div class="tier-config-title">
              <span class="ms-tier-tag ${$.badgeClass}">${a($.label.toUpperCase())}</span>
              <strong>${a($.label)} 档位</strong>
              <span class="text-muted" style="font-size:11px;">${a($.shortDesc)}</span>
            </div>
            <button type="button" class="btn btn-xs" data-clear-tier="${$.key}" title="清空该档位自定义配置">重置</button>
          </div>
          <div class="field-row" style="margin-top:6px;">
            <label class="field" style="flex:1;">
              <span>实际运行环境（Harness）</span>
              <select id="ucTierAdapter_${$.key}">${B(w)}</select>
            </label>
            <div class="field" style="flex:1.45;">
              <span>实际模型</span>
              <div id="ucTierModelHost_${$.key}"></div>
            </div>
          </div>
        </div>
      `}).join("");n.innerHTML=`
      <form id="userConfigForm" class="stack-sm">
        <div class="info-callout" style="font-size:12px;">
          <div><strong>逐用户本地配置（不进入 Git 仓库）</strong></div>
          <div class="text-muted mono" style="font-size:11px;margin-top:4px;word-break:break-all;">配置目录：${a(M?.userHomeDirectory||"~/.agentboard")}</div>
          <div class="text-muted mono" style="font-size:11px;word-break:break-all;">配置文件：${a(M?.configFilePath||"~/.agentboard/user-config.json")}</div>
        </div>

        <div class="tier-config-section">
          <div class="section-head" style="margin-bottom:6px;">
            <h3 style="margin:0;font-size:13px;">${ge("bot",14)}<span>用户级模型档位映射（Pro / Flash / Lite）</span></h3>
          </div>
          <div class="text-muted" style="font-size:11.5px;margin-bottom:8px;">
            为 Pro / Flash / Lite 分别绑定实际的运行环境（Harness）与模型。工单、标签、定时任务或 Agent 拆单使用对应档位时会自动路由至此配置。
          </div>
          <div class="stack-sm">${L}</div>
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
          <input id="ucDefaultWorktreeRoot" type="text" value="${a(M?.defaultWorktreeRoot||"")}" placeholder="留空按项目默认 ../.agentboard-worktrees" />
        </label>
        <div class="field-row">
          <label class="field">
            <span>默认监听主机（重启服务生效）</span>
            <input id="ucServerHost" type="text" value="${a(M?.serverHost||"127.0.0.1")}" />
          </label>
          <label class="field">
            <span>默认监听端口（重启服务生效）</span>
            <input id="ucServerPort" type="number" min="1024" max="65535" value="${M?.serverPort||18490}" />
          </label>
        </div>
        <label class="field">
          <span>自定义更新源 URL（可选，预编译包模式生效）</span>
          <input id="ucUpdateFeedUrl" type="text" class="mono" value="${a(M?.updateFeedUrl||"")}" placeholder="留空默认使用 GitHub Releases，可填自定义 manifest.json 或镜像前缀" />
          <span class="text-muted mono" style="font-size:11px;word-break:break-all;">当前实际生效地址：${a(M?.effectiveUpdateFeedUrl||"默认 GitHub Releases")}</span>
        </label>
        <div class="field" style="margin-top:4px;">
          <span>桌面系统通知（本机偏好）</span>
          <label class="checkbox-inline" style="margin-top:4px;font-size:12px;color:var(--text);">
            <input id="ucNotifyHumanAction" type="checkbox" ${M?.notifyOnHumanActionReady!==!1?"checked":""} />
            <span>当【人工参与】工单前置完成、进入待人工处理状态时发送系统桌面通知（默认开启）</span>
          </label>
        </div>
        <div class="action-bar" style="justify-content:flex-end;margin-top:8px;">
          <button type="submit" id="ucSaveBtn" class="btn btn-primary btn-sm">保存用户配置</button>
        </div>
      </form>
    `;let h=n.querySelector("#ucDefaultAdapter"),H=gt(n.querySelector("#ucDefaultModelHost"),{transport:e,boardState:o,adapterName:h.value,value:M?.defaultModel||"",allowEmpty:!0,emptyLabel:"（留空 / 使用各环境默认模型）",includeTierOptions:!0,allowCustom:!0});c.push(H);let F={};for(let $ of hn){let P=n.querySelector(`#ucTierAdapter_${$.key}`),w=n.querySelector(`#ucTierModelHost_${$.key}`),j=M?.modelTiers?.[$.key],k=P.value||h.value||"auto",q=gt(w,{transport:e,boardState:o,adapterName:k,value:j?.model||"",allowEmpty:!0,emptyLabel:`（留空 / 跟随 ${$.label} 环境默认）`,includeTierOptions:!1,allowCustom:!0});c.push(q),F[$.key]={adapterSelect:P,modelSelector:q},P.onchange=()=>{let u=P.value||h.value||"auto",y=u==="auto"?M?.effectiveDefaultAdapter||o?.config?.defaultAdapter||"":u,O=o?.modelsByAdapter?.[y]||[],_=q.getValue(),b=!_||O.some(E=>E.modelId.toLowerCase()===_.toLowerCase());q.setState({adapterName:u,value:b?_:O[0]?.modelId||""})};let d=n.querySelector(`[data-clear-tier="${$.key}"]`);d&&(d.onclick=()=>{P.value="",q.setState({adapterName:h.value||"auto",value:""})})}h.onchange=()=>{H.setState({adapterName:h.value});for(let $ of hn){let P=F[$.key];P.adapterSelect.value||P.modelSelector.setState({adapterName:h.value||"auto"})}};let z=n.querySelector("#ucDefaultWorktreeRoot");Vn(z,e,{title:"选择默认 Worktree 根目录",mode:"directory",allowCreateFolder:!0});let G=n.querySelector("#userConfigForm");G.onsubmit=$=>{$.preventDefault();let P=n.querySelector("#ucSaveBtn"),w=h.value,j=H.getValue(),k=n.querySelector("#ucDefaultWorktreeRoot").value.trim(),q=n.querySelector("#ucServerHost").value.trim(),d=Number(n.querySelector("#ucServerPort").value)||18490,u=n.querySelector("#ucUpdateFeedUrl").value,y=n.querySelector("#ucNotifyHumanAction").checked,O={pro:{adapterName:F.pro.adapterSelect.value,model:F.pro.modelSelector.getValue()},flash:{adapterName:F.flash.adapterSelect.value,model:F.flash.modelSelector.getValue()},lite:{adapterName:F.lite.adapterSelect.value,model:F.lite.modelSelector.getValue()}};P.disabled=!0,e.updateUserConfig({defaultAdapter:w,defaultModel:j,modelTiers:O,defaultWorktreeRoot:k,serverHost:q,serverPort:d,updateFeedUrl:u.trim(),notifyOnHumanActionReady:y}).then(async _=>{p=_,o&&(o.userConfig=_);let b=_.syncedTaskCount??0,E=b>0?`（已同步更新 ${b} 个未开始工单）`:"";A(`逐用户配置与模型档位已保存${E}`),await t.onUserConfigUpdated(),T()}).catch(_=>{A(`保存失败：${_.message}`)}).finally(()=>{P.disabled=!1})}}return{open(M,C="repos"){i=C,Re("repoManagerModal"),f(M)},close:g}}function zo(e){let t=null,n=!1,s,r=document.getElementById("systemAlertBar"),i=document.getElementById("repoPopover"),o=document.getElementById("followAgentPopover"),l=document.getElementById("queuePopover"),v=document.getElementById("resourcePopover"),p=document.getElementById("toolsMenuPopover"),c=document.getElementById("filterPopover"),m=document.getElementById("repoBadge"),g=document.getElementById("followAgentBtn"),f=document.querySelector(".view-switch"),R=document.getElementById("queuePillBtn"),W=document.getElementById("resourcePillBtn"),T=document.getElementById("toolsMenuBtn"),M=document.getElementById("moreFilterBtn"),C=document.getElementById("refreshBtn"),x=document.getElementById("createBtn"),D=document.querySelector(".filterbar"),I=document.getElementById("filterTimePreset"),B=document.getElementById("customTimeWrap"),L=document.getElementById("filterCustomFrom"),h=document.getElementById("filterCustomTo"),H=document.getElementById("filterTerminalOnly"),F=document.getElementById("filterTagSelect"),z=document.getElementById("filterIncludeChildTags"),G=document.getElementById("filterSearch"),$=document.getElementById("filterCountBadge"),P=document.getElementById("clearFilterBtn"),w=document.getElementById("activeFilterCount"),j=document.getElementById("archiveBoxBtn"),k=()=>{C.innerHTML=`${ge("refresh",13)}<span>刷新</span>`,x.innerHTML=`${ge("plus",13)}<span>新建</span>`,p.querySelectorAll("[data-menu-icon]").forEach(E=>{let S=E.dataset.menuIcon;if(S){let V=E.textContent||"";E.innerHTML=`${ge(S,14)}<span>${a(V)}</span>`}});let b={system:"monitor",light:"sun",dark:"moon"};p.querySelectorAll("[data-theme-pref]").forEach(E=>{let S=E.dataset.themePref,V=E.textContent||"";E.innerHTML=`${ge(b[S],12)}<span>${a(V)}</span>`})},q=()=>{let b=Ro(),E=zs();p.querySelectorAll("[data-theme-pref]").forEach(S=>{S.classList.toggle("active",S.dataset.themePref===b)}),T.title=`外观主题（${Ks(b,E)}）、调度管理、仓库与维护`};k(),q(),Wo(()=>{q(),e.onTimelineThemeChanged()}),p.querySelectorAll("[data-theme-pref]").forEach(b=>{b.onclick=()=>{let E=b.dataset.themePref,S=Ho(E);A(`已切换主题：${Ks(E,S)}`)}});let d=b=>{for(let E of[i,o,l,v,p,c])E!==b&&E.classList.add("hidden")},u=(b,E,S,V="auto")=>{let Q=b.classList.contains("hidden");if(d(b),!Q){b.classList.add("hidden");return}S&&S(),b.classList.remove("hidden"),No(b,E,V)};m.onclick=b=>{b.stopPropagation(),u(i,m,()=>{let E=e.getBoardState();E&&gs(i,E,e.repoSwitcherCallbacks)},"left")},g.onclick=b=>{b.stopPropagation(),u(o,g,()=>{e.onRenderFollowAgentPopover()},"right")},R.onclick=b=>{b.stopPropagation();let E=e.getBoardState();if(!Ze(E)){e.onOpenRepoManager(E,"repos");return}u(l,R,()=>{let S=e.getBoardState();S&&Gs(l,S,e.popoverCallbacks)},"right")},W.onclick=b=>{b.stopPropagation(),u(v,W,()=>{let E=e.getBoardState();E&&ms(v,E,e.popoverCallbacks)},"right")},T.onclick=b=>{b.stopPropagation(),u(p,T,void 0,"right")},M.onclick=b=>{b.stopPropagation(),u(c,M,void 0,"left")},window.addEventListener("resize",()=>d()),document.addEventListener("click",b=>{let E=b.target;!i.contains(E)&&!o.contains(E)&&!l.contains(E)&&!v.contains(E)&&!p.contains(E)&&!c.contains(E)&&d()});let{filterState:y}=e;I.onchange=()=>{y.timePreset=I.value,B.classList.toggle("hidden",y.timePreset!=="custom"),e.onRefreshAll(!1,!0)},L.onchange=()=>{y.customFrom=L.value,e.onRefreshAll(!1,!0)},h.onchange=()=>{y.customTo=h.value,e.onRefreshAll(!1,!0)},H.onchange=()=>{y.filterTerminalOnly=H.checked,e.onRefreshAll(!1,!0)},F.onchange=()=>{y.selectedTagId=F.value?Number(F.value):null,e.onRefreshAll(!1,!0)},z.onchange=()=>{y.includeChildTags=z.checked,e.onRefreshAll(!1,!0)},G.oninput=()=>{y.search=G.value,window.clearTimeout(s),s=window.setTimeout(()=>{e.onRefreshAll(!0,!0)},250)},P.onclick=()=>{y.timePreset="all",y.customFrom="",y.customTo="",y.filterTerminalOnly=!0,y.search="",y.selectedTagId=null,y.includeChildTags=!0,I.value="all",B.classList.add("hidden"),L.value="",h.value="",H.checked=!0,F.value="",z.checked=!0,G.value="",e.onRefreshAll(!1,!0)};function O(b){if(e.isUpdateReconnecting()){r.classList.add("is-reconnecting"),r.classList.remove("hidden"),r.innerHTML=`
        <div class="alert-strip-items">
          <span class="alert-chip alert-chip-info" style="cursor:default;">
            ${ge("refresh",12)}<span>${a(e.getUpdateReconnectMessage()||"新版服务正在重启，预计 2~10 秒自动重连...")}</span>
          </span>
        </div>
        <button type="button" class="btn btn-xs" id="alertOpenUpdateModalBtn">查看更新进度</button>
      `;let ie=r.querySelector("#alertOpenUpdateModalBtn");ie&&(ie.onclick=()=>e.onOpenUpdateModal());return}let E=e.getSystemLifecycleMode();if(E==="restarting"){r.classList.add("is-reconnecting"),r.classList.remove("hidden"),r.innerHTML=`
        <div class="alert-strip-items">
          <span class="alert-chip alert-chip-info" style="cursor:default;">
            ${ge("refresh",12)}<span>${a(e.getSystemLifecycleMessage()||"AgentBoard 服务正在重启，预计 2~10 秒自动重连...")}</span>
          </span>
        </div>
        <button type="button" class="btn btn-xs" id="alertOpenSystemModalBtn">查看系统状态</button>
      `;let ie=r.querySelector("#alertOpenSystemModalBtn");ie&&(ie.onclick=()=>e.onOpenSystemModal());return}if(E==="stopped"){r.classList.remove("is-reconnecting"),r.classList.remove("hidden"),r.innerHTML=`
        <div class="alert-strip-items">
          <span class="alert-chip alert-chip-warn" style="cursor:default;">
            ${ge("power",12)}<span>${a(e.getSystemLifecycleMessage()||"AgentBoard 后台服务已关闭，自动同步已暂停。")}</span>
          </span>
        </div>
        <div class="action-bar">
          <button type="button" class="btn btn-xs" id="alertOpenSystemModalBtn">系统控制</button>
          <button type="button" class="btn btn-primary btn-xs" id="alertReconnectSystemBtn">重新连接</button>
        </div>
      `;let ie=r.querySelector("#alertOpenSystemModalBtn");ie&&(ie.onclick=()=>e.onOpenSystemModal());let pe=r.querySelector("#alertReconnectSystemBtn");pe&&(pe.onclick=()=>{e.onReconnectSystem()});return}r.classList.remove("is-reconnecting");let S=e.getBoardState();if(!S||!Ze(S)){r.classList.add("hidden"),r.innerHTML="";return}let{snapshot:V}=S,Q=[];!!(V.queuesPaused||S.mergeQueue?.queuesPaused||S.testQueue?.queuesPaused)&&!V.hibernateActive&&Q.push(`
        <button type="button" class="alert-chip alert-chip-warn" id="alertResumeQueuesBtn" title="点击立即恢复当前仓库的合并与测试队列">
          ${ge("pause",12)}<span>合并与测试队列已暂停（点击恢复）</span>
        </button>
      `),V.mergeLockTaskId&&Q.push(`
        <button type="button" class="alert-chip alert-chip-warn" data-alert-unlock-lock="${V.mergeLockTaskId}" title="点击查看或手动解除合并独占锁">
          ${ge("lock",12)}<span>合并独占中 #${V.mergeLockTaskId}（点击解锁）</span>
        </button>
      `);for(let ie of b)Q.push(`
        <button type="button" class="alert-chip" data-alert-schedule-task="${ie.lastTaskId||0}" title="${a(ie.overlapWarningMessage||"")}">
          ${ge("alert",12)}<span>定时「${a(ie.name)}」阻塞（跳 ${ie.skippedCount} 次）</span>
        </button>
      `);let U=V.staleSessionTaskIds||[];if(U.length>0&&Q.push(`
        <button type="button" class="alert-chip" data-alert-jump-task="${U[0]}" title="关联会话持续空闲，疑似等待人工确认">
          ${ge("alert",12)}<span>${U.length} 个会话空闲疑卡住（#${U.slice(0,3).join(", #")}${U.length>3?"…":""}）</span>
        </button>
      `),Q.length===0){r.classList.add("hidden"),r.innerHTML="";return}r.classList.remove("hidden"),r.innerHTML=`
      <div class="alert-strip-items">${Q.join("")}</div>
      ${b.length>0?'<button type="button" class="btn btn-xs" id="alertOpenScheduleBtn">管理定时任务</button>':""}
    `;let te=r.querySelector("#alertResumeQueuesBtn");te&&(te.onclick=()=>{e.popoverCallbacks.onUpdateRuntime(void 0,void 0,void 0,void 0,void 0,!1)}),r.querySelectorAll("[data-alert-unlock-lock]").forEach(ie=>{ie.onclick=()=>{let pe=Number(ie.dataset.alertUnlockLock);(async()=>await Fe(`确定手动解除工单 #${pe} 的合并独占锁，放行其他排队工单合入吗？`,"解除合并独占锁","确认解除")&&e.popoverCallbacks.onUpdateRuntime(void 0,void 0,void 0,void 0,!0))()}}),r.querySelectorAll("[data-alert-schedule-task]").forEach(ie=>{ie.onclick=()=>{let pe=Number(ie.dataset.alertScheduleTask);if(pe>0)e.onOpenDetail(pe);else{let J=e.getBoardState();J&&e.onOpenScheduleModal(J)}}}),r.querySelectorAll("[data-alert-jump-task]").forEach(ie=>{ie.onclick=()=>{e.onOpenDetail(Number(ie.dataset.alertJumpTask))}});let Y=r.querySelector("#alertOpenScheduleBtn");Y&&(Y.onclick=()=>{let ie=e.getBoardState();ie&&e.onOpenScheduleModal(ie)})}function _(){let b=e.getBoardState();if(!b)return;let E=e.getActiveView(),S=b.repositories||[],V=document.getElementById("menuRepoMgrMeta");V&&(V.textContent=S.length>0?`${S.length} 仓库`:"未添加");let Q=document.getElementById("menuPerfPlanMeta");if(Q){let he=b.performancePlan;he?he.enabled?he.nextTrigger?Q.textContent=`下次 ${he.nextTrigger.displayText}`:Q.textContent=(he.presets||[]).length>0?`${he.presets.length} 预设`:"":Q.textContent="已停用":Q.textContent=""}if(!Ze(b)){m.textContent=S.length>0?`选择仓库 (${S.length}) ▾`:"+ 添加 / 新建仓库 ▾",f.classList.remove("hidden"),D.classList.add("hidden"),document.getElementById("viewBoardBtn").classList.toggle("active",E==="board"),document.getElementById("viewTimelineBtn").classList.toggle("active",E==="timeline"),document.getElementById("viewWorkflowsBtn").classList.toggle("active",E==="workflows"),e.isUpdateReconnecting()||e.getSystemLifecycleMode()!=="normal"?O([]):r.classList.add("hidden"),document.getElementById("slotLiveDot").className="live-dot";let he=(b.adapters||[]).filter(Ae=>Ae.isAvailable).length;document.getElementById("resourcePillText").textContent=`运行环境 ${he}/${(b.adapters||[]).length}`,document.getElementById("queueLiveDot").className="live-dot",document.getElementById("queuePillText").textContent="无仓库",R.classList.remove("is-active","is-test-running","is-warn"),document.getElementById("pauseDispatchBtn").classList.add("hidden"),document.getElementById("createBtn").classList.add("hidden"),document.getElementById("menuScheduleMeta").textContent="",document.getElementById("toolsAlertBadge").classList.add("hidden"),j.textContent="已归档 (0)",j.classList.add("hidden"),e.onRenderHibernateControlsAndBanner(),v.classList.contains("hidden")||ms(v,b,e.popoverCallbacks),i.classList.contains("hidden")||gs(i,b,e.repoSwitcherCallbacks);return}f.classList.remove("hidden"),D.classList.toggle("hidden",E==="workflows"),document.getElementById("createBtn").classList.remove("hidden");let{snapshot:se,testQueue:U,mergeQueue:te}=b;m.textContent=`${se.repositoryName} · ${se.baseBranch} ▾`;let Y=Math.max(1,se.totalLogicalProcessors??16),ie=se.testMaxCpuCores??0,pe=ie>0&&ie<Y?`${ie}核`:"满核",J=document.getElementById("slotLiveDot");J.className=se.dispatchPaused?"live-dot is-warn":se.activeSlotCount>0?"live-dot is-run":"live-dot";let Z=b.performancePlan?.currentMaxCpuPerformancePercent,de=Z!=null&&Z<100?` · CPU ${Z}%`:"";document.getElementById("resourcePillText").textContent=`槽位 ${se.activeSlotCount}/${se.maxConcurrency} · ${pe}${de}`;let X=b.performancePlan?.recentEvents?.[0];n?X&&X.eventId!==t&&(t=X.eventId,X.triggerSource==="schedule"&&A(`性能计划已自动触发「${X.presetName}」：${X.summary}`)):(n=!0,t=X?.eventId||null);let le=te?.active,ee=te?.queued?.length??0,re=U?.running||[],ae=U?.queued?.length??0,oe=document.getElementById("queueLiveDot"),fe=document.getElementById("queuePillText");R.classList.remove("is-active","is-test-running","is-warn");let ke=!!(se.queuesPaused||te?.queuesPaused||U?.queuesPaused);if(le){R.classList.add("is-active"),oe.className="live-dot is-merge";let he=ee+ae;fe.textContent=`合入 #${le.taskId} ${le.stageLabel}${he>0?` (+${he})`:""}`}else if(re.length>0){R.classList.add("is-test-running"),oe.className="live-dot is-test";let he=re[0],Ae=(he.totalStepCount||0)>0?` ${Math.min(he.currentStepIndex||(he.completedStepCount||0)+1,he.totalStepCount)}/${he.totalStepCount}`:"",_e=he.estimatedRemainingMs?` ~${Qe(he.estimatedRemainingMs)}`:"",ot=Math.max(0,re.length-1)+ae+ee;fe.textContent=`测试 #${he.taskId}${Ae}${_e}${ot>0?` (+${ot})`:""}`}else if(ke&&!se.hibernateActive){R.classList.add("is-warn"),oe.className="live-dot is-warn";let he=ee+ae;fe.textContent=he>0?`队列已暂停 (${he})`:"队列已暂停"}else ee>0||ae>0?(R.classList.add("is-warn"),oe.className="live-dot is-warn",fe.textContent=`队列等待 ${ee+ae}`):(oe.className="live-dot",fe.textContent="验证空闲");e.onRenderHibernateControlsAndBanner();let ve=se.scheduledTasks||[],Me=ve.filter(he=>he.hasOverlapWarning),xe=ve.filter(he=>he.enabled).length;document.getElementById("menuScheduleMeta").textContent=Me.length>0?`⚠ ${Me.length} 告警`:xe>0?`${xe} 启用`:"";let Ce=document.getElementById("toolsAlertBadge");Me.length>0?(Ce.textContent=String(Me.length),Ce.classList.remove("hidden")):Ce.classList.add("hidden");let Ue=se.archivedTaskCount??0;j.textContent=`已归档 (${Ue})`,j.classList.toggle("hidden",E!=="board");let Le=Mt(se.tags||[]),Ve=y.selectedTagId!==null?String(y.selectedTagId):"";F.innerHTML=['<option value="">全部标签</option>',...Le.map(he=>`<option value="${he.tag.id}">${"　".repeat(he.depth)}${a(he.tag.name)}</option>`)].join(""),F.value=Ve;let Se=0;y.timePreset!=="all"&&Se++,y.filterTerminalOnly||Se++,y.includeChildTags||Se++,w.textContent=String(Se),w.classList.toggle("hidden",Se===0);let Ee=Se>0||!!y.search.trim()||y.selectedTagId!==null;P.classList.toggle("hidden",!Ee);let N=Array.isArray(se.tasks)?se.tasks:[],ne=se.activeTotalTaskCount??N.filter(he=>!he.isArchived).length,ye=N.filter(he=>!he.isArchived).length;$.textContent=ye===ne?`活跃 ${ne} 条`:`显示 ${ye} / ${ne} 条`,document.getElementById("viewBoardBtn").classList.toggle("active",E==="board"),document.getElementById("viewTimelineBtn").classList.toggle("active",E==="timeline"),document.getElementById("viewWorkflowsBtn").classList.toggle("active",E==="workflows"),O(Me),e.onRenderBatchActionBar(),l.classList.contains("hidden")||Gs(l,b,e.popoverCallbacks),v.classList.contains("hidden")||ms(v,b,e.popoverCallbacks),i.classList.contains("hidden")||gs(i,b,e.repoSwitcherCallbacks)}return{closeAllPopovers:d,renderHeaderAndPopovers:_,renderSystemAlertBar:O,resetFilterInputs(){F.value="",G.value=""},hideCustomTimeWrap(){I.value="all",B.classList.add("hidden")},focusSearch(){G.focus(),G.select()}}}function Ko(e,t){let n=null,s=null,r=null,i=!1,o=document.getElementById("hibernateBanner"),l=document.getElementById("hibernateBtn"),v=document.getElementById("pauseDispatchBtn"),p=document.getElementById("hibernateReportBody"),c=document.getElementById("closeHibernateReportBtn");function m(){return s||n?.lastSuspendReport||null}function g(){let x=t.getBoardState(),D=Ze(x)?x.snapshot:null,I=!!D?.hibernateActive,B=D?.userPausedTaskCount??0,L=!!n?.hibernateActive,h=n?.userPausedTaskCount??0,H=I||L,F=Math.max(B,h),z=H?m():null,G=H?n?.manualStopRequired!==void 0?n.manualStopRequired:z?.manualStopRequired||[]:[],$=H?n?.pendingMerges!==void 0?n.pendingMerges:z?.pendingMerges||[]:[],P=H&&z?z.errors||[]:[],w=n?n.activeMergeCount:D?.activeMergeTaskId?1:0,j=n?n.activeTestCount:x?.testQueue?.running?.length??0,k=n?n.runningTaskCount:(D?.tasks||[]).filter(u=>!u.isArchived&&u.executionMode!=="ExternalSession"&&(u.status==="Running"||u.status==="Planning")).length,q=[];G.length>0&&q.push(`${G.length} 个会话需人工停止`),($.length>0||w>0)&&q.push(`${Math.max($.length,w)} 个原子合并进行中`),j>0&&q.push(`${j} 个测试仍在运行`),H&&k>0&&q.push(`${k} 个运行中工单未挂起`);let d=H&&q.length===0&&(n?n.safeToShutdown:!0);return{activeRepo:D,isHibernated:H,userPausedCount:F,report:z,manualStops:G,pendingMerges:$,errors:P,activeMerges:w,activeTests:j,runningTasks:k,unsafeReasons:q,safeToShutdown:d,hibernatedRepoCount:n?.hibernatedRepoCount??(I?1:0),totalRepoCount:n?.totalRepoCount??(x?.repositories?.length||(D?1:0))}}function f(){let x=g(),I=x.totalRepoCount>0||!!x.activeRepo||x.isHibernated||x.userPausedCount>0;if(l.classList.toggle("hidden",!I),l.disabled=r!==null,r==="suspend"?(l.innerHTML=`${ge("moon",12)}<span>休眠中…</span>`,l.className="btn btn-hibernate-active btn-sm"):r==="resume"?(l.innerHTML=`${ge("play",12)}<span>恢复中…</span>`,l.className="btn btn-hibernate-active btn-sm"):x.isHibernated||x.userPausedCount>0?(l.innerHTML=`${ge("play",12)}<span>恢复全部</span>`,l.className="btn btn-hibernate-active btn-sm",l.title=`一键恢复全部已休眠仓库与 ${x.userPausedCount} 个已挂起会话`):(l.innerHTML=`${ge("moon",12)}<span>休眠</span>`,l.className="btn btn-sm",l.title="一键休眠全部仓库与运行中 AI 会话（保留工作区，支持关机续跑）"),!x.activeRepo||x.activeRepo.hibernateActive?v.classList.add("hidden"):(v.classList.remove("hidden"),v.disabled=r!==null,v.innerHTML=x.activeRepo.dispatchPaused?`${ge("play",12)}<span>恢复派发</span>`:`${ge("pause",12)}<span>仅停派发</span>`,v.className=x.activeRepo.dispatchPaused?"btn btn-warn btn-sm":"btn btn-ghost btn-sm",v.title=x.activeRepo.dispatchPaused?"恢复当前仓库自动派发新任务":"仅暂停当前仓库自动派发新任务（不中断正在运行的会话）"),!(x.isHibernated||x.userPausedCount>0||x.manualStops.length>0||x.pendingMerges.length>0)){o.classList.add("hidden"),o.innerHTML="";return}let L=x.manualStops.length+x.pendingMerges.length+x.errors.length;o.classList.remove("hidden"),o.classList.toggle("is-unsafe",x.isHibernated&&!x.safeToShutdown);let h=x.totalRepoCount>1?`（${x.hibernatedRepoCount}/${x.totalRepoCount} 仓库已冻结）`:"",H=x.isHibernated?x.safeToShutdown?'<span class="hibernate-safe-pill is-safe">✓ 可安全关机（工作区与进度已完整保留）</span>':`<span class="hibernate-safe-pill is-unsafe">⚠ 暂不可关机：${a(x.unsafeReasons.join("；")||"请刷新确认")}</span>`:'<span class="hibernate-safe-pill is-safe">将按并发槽上限自动续跑</span>',F=x.isHibernated?`💤 全局休眠中${h}`:"💤 存在待续跑的休眠会话";o.innerHTML=`
      <div class="hibernate-banner-info">
        <span class="hibernate-banner-title">${a(F)}</span>
        <span>已挂起 <strong>${x.userPausedCount}</strong> 个会话</span>
        ${H}
      </div>
      <div class="hibernate-banner-actions">
        ${L>0?`<button type="button" id="hibernateBannerDetailBtn" class="btn btn-warn btn-xs">查看待处理清单 (${L})</button>`:x.report||n?'<button type="button" id="hibernateBannerDetailBtn" class="btn btn-xs">休眠详情</button>':""}
        <button type="button" id="hibernateBannerRefreshBtn" class="btn btn-ghost btn-xs" title="重新检测休眠与关机安全状态">刷新状态</button>
        <button type="button" id="hibernateBannerResumeBtn" class="btn btn-primary btn-xs" ${r!==null?"disabled":""}>▶ 一键恢复全部</button>
      </div>
    `;let z=o.querySelector("#hibernateBannerDetailBtn");z&&(z.onclick=()=>W());let G=o.querySelector("#hibernateBannerRefreshBtn");G&&(G.onclick=()=>{T(!1)});let $=o.querySelector("#hibernateBannerResumeBtn");$&&($.onclick=()=>{C()})}function R(){let x=g(),D=x.report,I=n,B=document.getElementById("hibernateReportSub");B&&(B.textContent=x.isHibernated?x.safeToShutdown?"全部仓库与运行中会话已安全挂起，工作区/分支/备份已完整保留，可安全关机":"存在需人工确认或正在排空的事项，处理完毕后再关机":"休眠状态总览与最近一次休眠报告");let L=`
      <div class="hibernate-report-section" style="display:flex;gap:12px;flex-wrap:wrap;align-items:center;justify-content:space-between;">
        <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
          <span class="tag">冻结仓库：${I?`${I.hibernatedRepoCount}/${I.totalRepoCount}`:D?.pausedRepoCount??x.hibernatedRepoCount}</span>
          <span class="tag tag-paused">已挂起会话：${x.userPausedCount}</span>
          ${D?`<span class="tag">已中止测试：${D.cancelledTestRunCount}</span>`:""}
          ${D?`<span class="tag">已排空合并：${D.drainedMergeCount}</span>`:""}
        </div>
        <span class="hibernate-safe-pill ${x.safeToShutdown?"is-safe":"is-unsafe"}">
          ${x.safeToShutdown?"✓ 可安全关机":"⚠ 暂不可关机"}
        </span>
      </div>
    `,h=x.manualStops.length>0?`
        <div class="hibernate-report-section is-warn">
          <div style="font-weight:700;color:var(--warn);margin-bottom:6px;">⚠ 需人工手动停止的会话（${x.manualStops.length}）</div>
          <div class="text-muted" style="font-size:11.5px;margin-bottom:8px;">
            以下运行环境不支持远程无归档中断推理。为避免误归档，AgentBoard 已切入休眠并锁定队列，请在对应客户端中手动停止生成后再关机：
          </div>
          ${x.manualStops.map(k=>`
            <div class="hibernate-report-item">
              <div style="min-width:0;flex:1;">
                <div><strong>#${k.taskId} ${a(k.title)}</strong> <span class="tag">${a(k.adapterName)}</span> <span class="tag">${a(k.repoName)}</span></div>
                <div class="mono text-muted" style="font-size:11px;margin-top:3px;word-break:break-all;">会话 ID：${a(k.sessionId)}</div>
                <div class="text-muted" style="font-size:11.5px;margin-top:2px;">${a(k.reason)}</div>
              </div>
              <button type="button" class="btn btn-xs hib-copy-sid-btn" data-sid="${a(k.sessionId)}">复制会话 ID</button>
            </div>
          `).join("")}
        </div>
      `:"",H=x.pendingMerges.length>0?`
        <div class="hibernate-report-section is-err">
          <div style="font-weight:700;color:var(--err);margin-bottom:6px;">⛔ 仍在执行中的原子合并（${x.pendingMerges.length}）</div>
          <div class="text-muted" style="font-size:11.5px;margin-bottom:8px;">
            为防止破坏主分支或主目录完整性，未强行终止以下合并操作。请等待其完成后点击「重新检测状态」：
          </div>
          ${x.pendingMerges.map(k=>`
            <div class="hibernate-report-item">
              <div style="min-width:0;flex:1;">
                <div><strong>#${k.taskId} ${a(k.title||"合并中工单")}</strong> <span class="tag">${a(k.repoName)}</span></div>
                <div class="text-muted" style="font-size:11.5px;margin-top:2px;">${a(k.message)}</div>
              </div>
            </div>
          `).join("")}
        </div>
      `:"",F=x.errors.length>0?`
        <div class="hibernate-report-section is-err">
          <div style="font-weight:700;color:var(--err);margin-bottom:6px;">⚠ 休眠过程异常（${x.errors.length}）</div>
          ${x.errors.map(k=>`<div style="font-size:12px;margin-bottom:4px;">• ${a(k)}</div>`).join("")}
        </div>
      `:"",z=D?.suspendedTasks||[],G=z.length>0?`
        <div class="hibernate-report-section">
          <div style="font-weight:600;margin-bottom:6px;">已挂起工单明细（${z.length}）</div>
          ${z.map(k=>`
            <div class="hibernate-report-item">
              <div style="min-width:0;flex:1;">
                <div>
                  <strong>#${k.taskId} ${a(k.title)}</strong>
                  <span class="tag">${a(k.adapterName)}</span>
                  <span class="tag">${a(k.vcsKind)}</span>
                  ${k.manualStopRequired?'<span class="tag tag-warn">待人工停止</span>':k.sessionInterrupted?'<span class="tag tag-ok">已中断推理</span>':'<span class="tag tag-paused">已休眠</span>'}
                </div>
                ${k.note?`<div class="text-muted" style="font-size:11.5px;margin-top:2px;">${a(k.note)}</div>`:""}
              </div>
            </div>
          `).join("")}
        </div>
      `:"",$=!h&&!H&&!F&&!G?'<div class="hibernate-report-section"><div class="text-muted" style="font-size:12px;">当前无待处理的异常或人工停止项。工作区、分支与备份已完整保留。</div></div>':"";p.innerHTML=`
      ${L}
      ${h}
      ${H}
      ${F}
      ${G}
      ${$}
      <div class="action-bar" style="justify-content:flex-end;margin-top:12px;">
        <button type="button" id="hibModalRefreshBtn" class="btn btn-sm">刷新检测状态</button>
        ${x.isHibernated||x.userPausedCount>0?`<button type="button" id="hibModalResumeBtn" class="btn btn-primary btn-sm" ${r!==null?"disabled":""}>▶ 一键恢复全部</button>`:""}
        <button type="button" id="hibModalCloseBtn" class="btn btn-sm">关闭</button>
      </div>
    `,p.querySelectorAll(".hib-copy-sid-btn").forEach(k=>{k.onclick=()=>{let q=k.dataset.sid||"";q&&Oe(q,"已复制会话 ID")}});let P=p.querySelector("#hibModalRefreshBtn");P&&(P.onclick=()=>{T(!1).then(()=>R())});let w=p.querySelector("#hibModalResumeBtn");w&&(w.onclick=()=>{Te("hibernateReportModal"),C()});let j=p.querySelector("#hibModalCloseBtn");j&&(j.onclick=()=>Te("hibernateReportModal"))}function W(){R(),Re("hibernateReportModal")}We({id:"hibernateReportModal",onClose:()=>Te("hibernateReportModal")}),c.onclick=()=>Te("hibernateReportModal");async function T(x=!0){if(i)return n;i=!0;try{let D=await e.getHibernateStatus({scope:"all"});if(n=D,s=D.hibernateActive?D.lastSuspendReport??null:null,f(),!x){let I=g();A(D.hibernateActive?I.safeToShutdown?`休眠状态已刷新：已挂起 ${D.userPausedTaskCount} 个会话，当前可安全关机`:`休眠状态已刷新：暂不可关机（${I.unsafeReasons.join("；")||"仍有待处理事项"}）`:"休眠状态已刷新：当前处于正常运行状态")}return D}catch(D){return x||A(`查询休眠状态失败：${D.message}`,{isError:!0}),null}finally{i=!1}}async function M(){if(!(r||!await Fe("将冻结全部仓库派发与队列、等待在途原子合并安全落盘、中止运行中托管测试并挂起所有运行中的托管 AI 会话（工作区、分支与备份完整保留，支持电脑关机后恢复续跑）。确定立即一键休眠吗？","💤 全局一键休眠","确认休眠全部",!1))){r="suspend",f();try{let D=await e.hibernateAll({scope:"all",reason:"用户点击顶栏一键休眠"});if(s=D,await Promise.all([T(!0),t.onRefreshAll(!1,!0)]),(D.manualStopRequired?.length??0)>0||(D.pendingMerges?.length??0)>0||(D.errors?.length??0)>0||!D.safeToShutdown)A(`已休眠 ${D.suspendedTaskCount} 个会话，存在 ${(D.manualStopRequired?.length??0)+(D.pendingMerges?.length??0)} 项待处理提醒`,{isError:!1,durationMs:5e3}),W();else{let B=D.cancelledTestRunCount>0?`、中止 ${D.cancelledTestRunCount} 个测试`:"",L=D.drainedMergeCount>0?`、排空 ${D.drainedMergeCount} 个合并`:"";A(`💤 已全局休眠：挂起 ${D.suspendedTaskCount} 个会话${B}${L}，当前可安全关机`,{durationMs:5e3})}}catch(D){A(`全局休眠失败：${D.message}`,{isError:!0})}finally{r=null,f()}}}async function C(){if(!r){r="resume",f();try{let x=await e.resumeAll({scope:"all",reason:"用户点击顶栏一键恢复"});s=null,await Promise.all([T(!0),t.onRefreshAll(!1,!0)]);let D=[];x.resumedInPlaceCount>0&&D.push(`原地续跑 ${x.resumedInPlaceCount}`),x.resumedFreshSessionCount>0&&D.push(`新会话续跑 ${x.resumedFreshSessionCount}`),x.deferredByConcurrencyCount>0&&D.push(`并发延后 ${x.deferredByConcurrencyCount}`);let I=D.length>0?`（${D.join("、")}）`:"";x.errors?.length>0?A(`已恢复 ${x.resumedRepoCount} 个仓库${I}，但有 ${x.errors.length} 项错误：${x.errors[0]}`,{isError:!0,durationMs:6e3}):A(`▶ 已恢复 ${x.resumedRepoCount} 个仓库${I}`,{durationMs:4500})}catch(x){A(`恢复休眠失败：${x.message}`,{isError:!0})}finally{r=null,f()}}}return l.onclick=()=>{let x=g();x.isHibernated||x.userPausedCount>0?C():M()},v.onclick=()=>{let x=t.getBoardState();if(!Ze(x))return;let D=!x.snapshot.dispatchPaused;t.onToggleDispatchPaused(D).then(()=>{A(D?"已暂停自动派发新任务（不中断现有会话）":"已恢复自动派发")}).catch(I=>{A(`更新派发状态失败：${I.message}`)})},{renderControlsAndBanner:f,syncStatus:T,isTrackingActive:()=>!!n?.hibernateActive||(n?.userPausedTaskCount??0)>0}}var Go=null;function Jo(){Go===null&&(Go=window.setInterval(rn,1e3))}function rn(){let e=Date.now();document.querySelectorAll("[data-live-since]").forEach(t=>{let n=t.dataset.liveSince;if(!n)return;let s=new Date(n).getTime();if(!Number.isFinite(s))return;let r=Math.max(0,(e-s)/1e3),i=t.dataset.livePrefix||"",o=t.dataset.liveSuffix||"",l=Number(t.dataset.liveEstMs||0);if(l>0){let v=l/1e3,p=Math.max(0,v-r);r>v*1.5?(t.classList.add("is-overtime"),t.textContent=`${i}${Ke(r)} · 高于平时(~${Ke(v)})${o}`):p>=2?(t.classList.remove("is-overtime"),t.textContent=`${i}${Ke(r)} · 约剩 ${Ke(p)}${o}`):(t.classList.remove("is-overtime"),t.textContent=`${i}${Ke(r)} · 即将完成${o}`)}else t.textContent=`${i}${Ke(r)}${o}`}),document.querySelectorAll("[data-live-bar-since]").forEach(t=>{let n=t.dataset.liveBarSince,s=Number(t.dataset.liveBarEstMs||0),r=Number(t.dataset.liveBarBasePct||0),i=Number(t.dataset.liveBarSpanPct||0);if(!n||s<=0||i<=0)return;let o=new Date(n).getTime();if(!Number.isFinite(o))return;let l=Math.min(.95,Math.max(.08,(e-o)/s)),v=Math.min(97,Math.max(4,Math.round(r+i*l)));t.style.width=`${v}%`})}function Qo(e){let t=document.getElementById("logViewerModal"),n=document.getElementById("logTabLiveBtn"),s=document.getElementById("logTabFilesBtn"),r=document.getElementById("logLivePanel"),i=document.getElementById("logFilesPanel"),o=document.getElementById("logLevelSelect"),l=document.getElementById("logTaskIdInput"),v=document.getElementById("logSearchInput"),p=document.getElementById("logAutoRefreshCb"),c=document.getElementById("logRefreshLiveBtn"),m=document.getElementById("logLiveMeta"),g=document.getElementById("logLiveList"),f=document.getElementById("logFileKindSelect"),R=document.getElementById("logFileSelect"),W=document.getElementById("logTailLinesSelect"),T=document.getElementById("logRefreshFileBtn"),M=document.getElementById("logCopyPathBtn"),C=document.getElementById("logFileMeta"),x=document.getElementById("logFileContent"),D=document.getElementById("closeLogViewerBtn"),I="live",B=null,L=[],h="",H=()=>{B!==null&&(window.clearInterval(B),B=null)},F=()=>{H(),!t.classList.contains("hidden")&&I==="live"&&p.checked&&(B=window.setInterval(()=>{$()},3e3))},z=d=>{I=d,n.classList.toggle("active",d==="live"),s.classList.toggle("active",d==="files"),r.classList.toggle("hidden",d!=="live"),i.classList.toggle("hidden",d!=="files"),F()},G=d=>{if(d.length===0){g.innerHTML='<div class="text-muted" style="padding:18px;text-align:center;">当前筛选条件下暂无运行日志</div>';return}let u=[...d].reverse();g.innerHTML=u.map(y=>{let O=(y.level||"Information").toLowerCase(),_=O==="error"||O==="critical"?"log-lvl-err":O==="warning"?"log-lvl-warn":O==="debug"||O==="trace"?"log-lvl-dbg":"log-lvl-inf",b=(y.category||"").split(".").slice(-2).join(".");return`
        <div class="log-entry-row ${_}">
          <div class="log-entry-head">
            <span class="mono text-faint">${a(De(y.timestampUtc))}</span>
            <span class="log-lvl-pill">${a(y.level)}</span>
            <span class="mono text-muted" title="${a(y.category)}">${a(b)}</span>
            ${y.taskId?`<span class="tag tag-parent">#${y.taskId}</span>`:""}
          </div>
          <div class="log-entry-msg">${a(y.message)}</div>
          ${y.exception?`<details class="log-exc-details"><summary>异常堆栈</summary><pre class="log-exc-pre">${a(y.exception)}</pre></details>`:""}
        </div>
      `}).join("")},$=async()=>{try{let d=l.value.trim().replace(/^#/,""),u=d&&/^\d+$/.test(d)?Number(d):void 0,y=await e.queryLogs({level:o.value||void 0,search:v.value.trim()||void 0,taskId:u,limit:300});m.textContent=`共 ${y.count} 条 · 服务端日志目录：${y.logsDirectory}`,G(y.entries||[])}catch(d){m.textContent=`读取日志失败：${d.message}`}},P=async(d,u)=>{try{let y=f.value||"all",O=await e.listLogFiles(y);if(L=O.files||[],L.length===0){R.innerHTML='<option value="">（暂无日志文件）</option>',C.textContent=`服务端目录：${O.logsDirectory} · 测试日志目录：${O.testLogsDirectory}`,x.textContent="暂无可查看的日志文件。";return}if(R.innerHTML=L.map(_=>{let b=(_.sizeBytes/1024).toFixed(1),E=_.kind==="test"?"[测试]":"[服务]",S=`${_.kind}::${_.fileName}`;return`<option value="${a(S)}">${a(E)} ${a(_.fileName)} (${b} KB)</option>`}).join(""),d&&u){let _=`${d}::${u}`,b=L.find(E=>`${E.kind}::${E.fileName}`.toLowerCase()===_.toLowerCase());b&&(R.value=`${b.kind}::${b.fileName}`)}await w()}catch(y){C.textContent=`加载日志文件列表失败：${y.message}`}},w=async()=>{let d=R.value;if(!d||!d.includes("::"))return;let[u,y]=d.split("::"),O=Number(W.value)||400;x.textContent="正在读取日志...";try{let _=await e.readLogFileTail(u==="test"?"test":"server",y,O);h=_.file.fullPath,C.textContent=`${_.file.fullPath} · 共 ${_.totalLines} 行${_.truncated?`（仅展示最后 ${O} 行）`:""}`,x.textContent=_.content||"（日志文件为空）",x.scrollTop=x.scrollHeight}catch(_){x.textContent=`读取日志文件失败：${_.message}`}},j=async d=>{l.value=d?String(d):"",Re("logViewerModal"),z("live"),await $()},k=async(d,u)=>{f.value=d,Re("logViewerModal"),z("files"),await P(d,u)},q=()=>{H(),Te("logViewerModal")};return We({id:"logViewerModal",onClose:q}),n.onclick=()=>{z("live"),$()},s.onclick=()=>{z("files"),P()},o.onchange=()=>{$()},c.onclick=()=>{$()},p.onchange=F,v.addEventListener("keydown",d=>{d.key==="Enter"&&$()}),l.addEventListener("keydown",d=>{d.key==="Enter"&&$()}),f.onchange=()=>{P()},R.onchange=()=>{w()},W.onchange=()=>{w()},T.onclick=()=>{w()},M.onclick=()=>{h?Oe(h,"已复制日志路径"):A("当前没有选中的日志文件")},D.onclick=q,{openLiveLogs:j,openLogFile:k,close:q}}function Yo(e,t,n){let s=document.getElementById("maintModal"),r=document.getElementById("maintModelAdapter"),i=document.getElementById("maintRefreshModelsBtn"),o=document.getElementById("maintOpenTierConfigBtn"),l=document.getElementById("maintModelList"),v=document.getElementById("maintModelForm"),p=document.getElementById("maintModelId"),c=document.getElementById("maintModelName"),m=document.getElementById("maintModelDesc"),g=document.getElementById("maintWorktreeList"),f=document.getElementById("scanWorktreesBtn"),R=document.getElementById("cleanAllWorktreesBtn"),W=document.getElementById("cleanDeleteBranches"),T=null,M=[],C=()=>{if(!T)return;let I=r.value||nt(T),B=T.adapters?.find(h=>h.name===I);if(i){let h=!!B?.capabilities?.supportsDynamicModelSync;i.classList.toggle("hidden",!h)}let L=T.modelsByAdapter?.[I]||[];l.innerHTML=L.length>0?L.map(h=>`
          <div class="tag-tree-row">
            <div class="tag-tree-info">
              <strong>${a(h.displayName)}</strong>
              <span class="tag mono">${a(h.modelId)}</span>
              <span class="tag">${a(h.source)}</span>
              ${h.description?`<span class="task-id">${a(h.description)}</span>`:""}
            </div>
            ${h.isCustom?`<button type="button" class="btn btn-danger btn-sm" data-del-model="${a(h.modelId)}">删除</button>`:'<span class="task-id">内置/配置</span>'}
          </div>
        `).join(""):'<div class="task-id">暂无模型项</div>',l.querySelectorAll("[data-del-model]").forEach(h=>{h.onclick=()=>{let H=h.dataset.delModel;(async()=>{try{await e.deleteModel(I,H),A(`已移除自定义模型 ${H}`),await t()}catch(F){A(`删除失败：${F.message}`)}})()}})},x=()=>{if(M.length===0){g.innerHTML='<div class="task-id" style="padding:6px;">未发现残留的已终结或无主 Worktree。</div>';return}g.innerHTML=M.map((I,B)=>`
      <div class="tag-tree-row">
        <div>
          <div class="mono" style="font-size:11px;">${a(I.worktreePath)}</div>
          <div class="task-id">${a(I.branchName||"(无分支)")} · ${a(I.reason)}</div>
        </div>
        <button type="button" class="btn btn-danger btn-sm" data-clean-idx="${B}">清理</button>
      </div>
    `).join(""),g.querySelectorAll("[data-clean-idx]").forEach(I=>{I.onclick=()=>{let B=M[Number(I.dataset.cleanIdx)];B&&(async()=>{try{let L=await e.cleanupOrphanWorktrees([B.worktreePath],W.checked);A(`已清理 ${L.cleaned} 个工作树`),await D()}catch(L){A(`清理失败：${L.message}`)}})()}})},D=async()=>{g.innerHTML='<div class="task-id" style="padding:6px;">正在扫描工作树目录...</div>';try{let I=await e.listOrphanWorktrees();M=Array.isArray(I)?I:[],x()}catch(I){g.innerHTML=`<div style="color:var(--err);padding:6px;">扫描失败：${a(I.message)}</div>`}};return We({id:"maintModal",onClose:()=>Te("maintModal")}),document.getElementById("closeMaintModalBtn").onclick=()=>Te("maintModal"),r.onchange=C,i&&(i.onclick=()=>{let I=r.value||nt(T);I&&(i.disabled=!0,i.textContent="刷新中...",(async()=>{try{let B=await e.refreshAdapterModels(I);A(`已刷新 ${I} 模型列表（${(B.models||[]).length} 个）`),await t()}catch(B){A(`刷新模型失败：${B.message}`)}finally{i.disabled=!1,i.textContent="刷新模型"}})())}),o&&n&&(o.onclick=()=>{Te("maintModal"),n()}),f.onclick=()=>{D()},R.onclick=()=>{(async()=>{try{let I=await e.cleanupOrphanWorktrees([],W.checked);A(`共清理 ${I.cleaned} 个残留工作树`),await D()}catch(I){A(`批量清理失败：${I.message}`)}})()},v.addEventListener("submit",I=>{I.preventDefault(),(async()=>{try{let B=r.value||nt(T);await e.saveModel(B,p.value.trim(),c.value.trim(),m.value.trim()),v.reset(),A("模型选项已保存"),await t()}catch(B){A(`保存失败：${B.message}`)}})()}),{open(I){T=I;let B=nt(I);r.innerHTML=(I.adapters||[]).map(L=>`<option value="${a(L.name)}" ${L.name===B?"selected":""}>${a(L.displayName||L.name)}</option>`).join(""),C(),Re("maintModal"),D()},refresh(I){T=I,s.classList.contains("hidden")||C()}}}var il=[{value:1,label:"周一"},{value:2,label:"周二"},{value:3,label:"周三"},{value:4,label:"周四"},{value:5,label:"周五"},{value:6,label:"周六"},{value:0,label:"周日"}],Nt=null,Sn=!1,qt=null,xn=!1;function rl(e){let t=Array.isArray(e)?e:[],n=[...new Set(t)].sort((o,l)=>o-l),s=n.join(",");if(s==="0,1,2,3,4,5,6")return"每天";if(s==="1,2,3,4,5")return"工作日 (周一至周五)";if(s==="0,6")return"周末 (周六、周日)";let r=[1,2,3,4,5,6,0],i={0:"周日",1:"周一",2:"周二",3:"周三",4:"周四",5:"周五",6:"周六"};return r.filter(o=>n.includes(o)).map(o=>i[o]).join("、")}function ll(e){let t=[];return e.dispatchPaused===!0?t.push('<span class="tag tag-warn">⏸ 停止派发</span>'):e.dispatchPaused===!1&&t.push('<span class="tag tag-ok">▶ 恢复派发</span>'),e.suspendActiveSessions===!0?t.push('<span class="tag tag-paused">💤 连带休眠会话</span>'):e.suspendActiveSessions===!1&&t.push('<span class="tag tag-ok">▶ 恢复休眠会话</span>'),e.maxCpuPerformancePercent!==null&&e.maxCpuPerformancePercent!==void 0&&t.push(`<span class="tag">CPU ${e.maxCpuPerformancePercent}%</span>`),e.testMaxCpuCores!==null&&e.testMaxCpuCores!==void 0&&t.push(`<span class="tag">测试 ${e.testMaxCpuCores===0?"满核":`${e.testMaxCpuCores} 核`}</span>`),e.maxConcurrency!==null&&e.maxConcurrency!==void 0&&t.push(`<span class="tag">AI 槽位 ${e.maxConcurrency}</span>`),e.maxConcurrentTestRuns!==null&&e.maxConcurrentTestRuns!==void 0&&t.push(`<span class="tag">测试并发 ${e.maxConcurrentTestRuns}</span>`),t.join("")}function pt(e,t){let n=document.getElementById("perfPlanModalBody"),s=document.getElementById("perfPlanHeaderSub");if(!n)return;let r=e.currentMaxCpuPerformancePercent!==null&&e.currentMaxCpuPerformancePercent!==void 0?`${e.currentMaxCpuPerformancePercent}%`:e.cpuControlSupported?"未知":"当前系统不支持",i=e.nextTrigger?`下次自动触发：${e.nextTrigger.displayText} → ${e.nextTrigger.presetName}`:e.enabled?"暂无已启用的定时规则":"性能计划总开关已暂停";s&&(s.textContent=`当前最大 CPU 性能：${r} · ${i}`);let o=Array.isArray(e?.presets)?e.presets:[],l=Array.isArray(e?.rules)?e.rules:[],v=Array.isArray(e?.recentEvents)?e.recentEvents:[],p=Nt&&o.find($=>$.id===Nt)||null,c=qt&&l.find($=>$.id===qt)||null,m=o.length>0?o.map($=>{let P=e.activePresetId===$.id;return`
          <div class="maint-row" style="align-items:flex-start;padding:10px;border:1px solid ${P?"var(--accent)":"var(--border-subtle)"};border-radius:8px;margin-bottom:8px;background:var(--surface-2);">
            <div style="flex:1;min-width:0;">
              <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:4px;">
                <strong style="font-size:13px;">${a($.name)}</strong>
                ${P?'<span class="tag tag-ok">当前生效</span>':""}
              </div>
              ${$.description?`<div class="text-muted" style="font-size:12px;margin-bottom:6px;">${a($.description)}</div>`:""}
              <div class="card-meta">${ll($)}</div>
            </div>
            <div class="action-bar" style="flex-shrink:0;gap:4px;">
              <button type="button" class="btn btn-primary btn-xs perf-apply-preset-btn" data-preset-id="${a($.id)}">▶ 立即应用</button>
              <button type="button" class="btn btn-xs perf-edit-preset-btn" data-preset-id="${a($.id)}">编辑</button>
              <button type="button" class="btn btn-danger btn-xs perf-del-preset-btn" data-preset-id="${a($.id)}">删除</button>
            </div>
          </div>
        `}).join(""):'<div class="empty-col" style="padding:14px;">尚未创建性能预设。可点击右上角「载入推荐作息模板」快速体验，或点击「+ 新增预设」。</div>',g=new Map(o.map($=>[$.id,$])),f=l.length>0?l.map($=>{let P=g.get($.presetId),w=$.timeOfDay==="00:00"?"00:00 (午夜/24:00)":$.timeOfDay;return`
          <div class="maint-row" style="align-items:center;padding:8px 10px;border:1px solid var(--border-subtle);border-radius:8px;margin-bottom:6px;opacity:${$.enabled?"1":"0.6"};">
            <div style="flex:1;min-width:0;">
              <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                <span class="mono" style="font-weight:700;font-size:13px;color:var(--accent);">${a(w)}</span>
                <span class="tag">${a(rl($.daysOfWeek))}</span>
                <strong style="font-size:12px;">→ ${a(P?P.name:$.presetId)}</strong>
                ${$.notifyOnTrigger?'<span class="tag" title="自动触发时弹出系统通知">🔔 系统通知</span>':""}
              </div>
              <div class="text-muted" style="font-size:11px;margin-top:3px;">
                ${a($.name||"")}${$.lastTriggeredAtUtc?` · 上次触发：${De($.lastTriggeredAtUtc)}`:""}
              </div>
            </div>
            <div class="action-bar" style="flex-shrink:0;gap:4px;">
              <button type="button" class="btn btn-xs perf-toggle-rule-btn" data-rule-id="${a($.id)}" data-next-enabled="${$.enabled?"0":"1"}">${$.enabled?"停用":"启用"}</button>
              <button type="button" class="btn btn-xs perf-edit-rule-btn" data-rule-id="${a($.id)}">编辑</button>
              <button type="button" class="btn btn-danger btn-xs perf-del-rule-btn" data-rule-id="${a($.id)}">删除</button>
            </div>
          </div>
        `}).join(""):'<div class="empty-col" style="padding:14px;">尚未配置定时计划规则。</div>',R=v.length>0?v.slice(0,10).map($=>`
        <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;padding:6px 0;border-bottom:1px solid var(--border-subtle);font-size:12px;">
          <div style="min-width:0;">
            <span class="tag ${$.triggerSource==="schedule"?"tag-branch":""}">${$.triggerSource==="schedule"?"定时触发":"手动应用"}</span>
            <strong>${a($.presetName)}</strong>
            <span class="text-muted"> · ${a($.summary)}</span>
            ${$.errorMessage?`<div style="color:var(--err);font-size:11px;margin-top:2px;">⚠ ${a($.errorMessage)}</div>`:""}
          </div>
          <span class="text-muted mono" style="flex-shrink:0;font-size:11px;">${De($.triggeredAtUtc)}</span>
        </div>
      `).join(""):'<div class="text-muted" style="font-size:12px;padding:6px 0;">暂无执行记录。</div>',W=p?.dispatchPaused===!0?"pause":p?.dispatchPaused===!1?"resume":"keep",T=p?.suspendActiveSessions===!0?"suspend":p?.suspendActiveSessions===!1?"resume":"keep",M=Sn?`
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
  `:"",C=c?.daysOfWeek||[1,2,3,4,5],x=xn?`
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
            ${o.map($=>`<option value="${a($.id)}" ${c?.presetId===$.id?"selected":""}>${a($.name)}</option>`).join("")}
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
          ${il.map($=>`
            <label class="checkbox-inline">
              <input type="checkbox" class="perf-rule-day-cb" value="${$.value}" ${C.includes($.value)?"checked":""} />
              <span>${$.label}</span>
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
      ${M}
    </div>

    <div class="section">
      <div class="section-head">
        <h3>定时计划规则（按本地时间自动触发）</h3>
        <button type="button" id="perfAddRuleBtn" class="btn btn-primary btn-sm" ${o.length===0?'disabled title="请先创建至少一个性能预设"':""}>+ 新增定时规则</button>
      </div>
      ${f}
      ${x}
    </div>

    <div class="section">
      <div class="section-head">
        <h3>最近执行记录</h3>
      </div>
      ${R}
    </div>
  `;let D=n.querySelector("#perfPlanGlobalEnabled");D&&(D.onchange=()=>{t.onSetEnabled(D.checked).then($=>{t.onShowToast($.enabled?"已启用自动性能计划":"已暂停自动性能计划"),pt($,t)}).catch($=>t.onShowToast(`切换失败：${$.message}`))});let I=n.querySelector("#perfApplyTemplateBtn");I&&(I.onclick=async()=>{try{let $=o.length>0||l.length>0,P=!1;if($){if(!await t.onConfirm("载入推荐作息模板","将补充（不删除已有项）以下典型规则：工作日 20:00 暂停派发、每天 00:00 恢复派发并设 CPU 75% / 测试 8 核、工作日 09:00 满负荷 CPU 100% / 测试 12 核、周末 09:00 暂停派发。是否继续？","载入模板",!1))return;P=!1}let w=await t.onApplyTemplate(P);t.onShowToast("已载入推荐作息预设与定时规则，可按需微调"),pt(w,t)}catch($){t.onShowToast(`载入模板失败：${$.message}`)}});let B=n.querySelector("#perfAddPresetBtn");B&&(B.onclick=()=>{Nt=null,Sn=!0,pt(e,t)});let L=n.querySelector("#perfCancelPresetFormBtn");L&&(L.onclick=()=>{Nt=null,Sn=!1,pt(e,t)});let h=n.querySelector("#perfPresetForm");h&&(h.onsubmit=async $=>{$.preventDefault();let P=(n.querySelector("#perfPresetName")?.value||"").trim(),w=(n.querySelector("#perfPresetDesc")?.value||"").trim(),j=n.querySelector("#perfPresetDispatch")?.value||"keep",k=n.querySelector("#perfPresetSessions")?.value||"keep",q=(n.querySelector("#perfPresetCpu")?.value||"").trim(),d=(n.querySelector("#perfPresetCores")?.value||"").trim(),u=(n.querySelector("#perfPresetConc")?.value||"").trim(),y=(n.querySelector("#perfPresetTestConc")?.value||"").trim(),O={id:Nt||"",name:P,description:w,dispatchPaused:j==="pause"?!0:j==="resume"?!1:null,suspendActiveSessions:k==="suspend"?!0:k==="resume"?!1:null,maxCpuPerformancePercent:q!==""?Number(q):null,testMaxCpuCores:d!==""?Number(d):null,maxConcurrency:u!==""?Number(u):null,maxConcurrentTestRuns:y!==""?Number(y):null};try{let _=await t.onSavePreset(O);Nt=null,Sn=!1,t.onShowToast(`已保存性能预设「${P}」`),pt(_,t)}catch(_){t.onShowToast(`保存预设失败：${_.message}`)}}),n.querySelectorAll(".perf-apply-preset-btn").forEach($=>{$.onclick=async()=>{let P=$.dataset.presetId||"";$.disabled=!0;try{let w=await t.onApplyPreset(P,!1);t.onShowToast(w.record.succeeded?`已应用预设「${w.record.presetName}」：${w.record.summary}`:`预设「${w.record.presetName}」部分失败：${w.record.errorMessage||w.record.summary}`),pt(w.snapshot,t)}catch(w){t.onShowToast(`应用预设失败：${w.message}`)}finally{$.disabled=!1}}}),n.querySelectorAll(".perf-edit-preset-btn").forEach($=>{$.onclick=()=>{Nt=$.dataset.presetId||null,Sn=!0,pt(e,t)}}),n.querySelectorAll(".perf-del-preset-btn").forEach($=>{$.onclick=async()=>{try{let P=$.dataset.presetId||"",w=o.find(q=>q.id===P);if(!await t.onConfirm("删除性能预设",`确定要删除预设「${w?.name||P}」吗？`,"删除",!0))return;let k=await t.onDeletePreset(P);Nt===P&&(Nt=null,Sn=!1),t.onShowToast("已删除性能预设"),pt(k,t)}catch(P){t.onShowToast(`删除失败：${P.message}`)}}});let H=n.querySelector("#perfAddRuleBtn");H&&(H.onclick=()=>{qt=null,xn=!0,pt(e,t)});let F=n.querySelector("#perfCancelRuleFormBtn");F&&(F.onclick=()=>{qt=null,xn=!1,pt(e,t)});let z=$=>{n.querySelectorAll(".perf-rule-day-cb").forEach(P=>{P.checked=$.includes(Number(P.value))})};n.querySelector("#perfDaysDailyBtn")?.addEventListener("click",()=>z([0,1,2,3,4,5,6])),n.querySelector("#perfDaysWorkdayBtn")?.addEventListener("click",()=>z([1,2,3,4,5])),n.querySelector("#perfDaysWeekendBtn")?.addEventListener("click",()=>z([0,6]));let G=n.querySelector("#perfRuleForm");G&&(G.onsubmit=async $=>{$.preventDefault();let P=(n.querySelector("#perfRuleTime")?.value||"").trim(),w=n.querySelector("#perfRulePreset")?.value||"",j=(n.querySelector("#perfRuleName")?.value||"").trim(),k=n.querySelector("#perfRuleNotify")?.checked??!0,q=Array.from(n.querySelectorAll(".perf-rule-day-cb")).filter(d=>d.checked).map(d=>Number(d.value));try{let d=await t.onSaveRule({id:qt||"",name:j,enabled:c?.enabled??!0,presetId:w,daysOfWeek:q,timeOfDay:P,notifyOnTrigger:k});qt=null,xn=!1,t.onShowToast("已保存定时计划规则"),pt(d,t)}catch(d){t.onShowToast(`保存规则失败：${d.message}`)}}),n.querySelectorAll(".perf-toggle-rule-btn").forEach($=>{$.onclick=async()=>{let P=$.dataset.ruleId||"",w=$.dataset.nextEnabled==="1";try{let j=await t.onToggleRule(P,w);t.onShowToast(w?"已启用定时规则":"已停用定时规则"),pt(j,t)}catch(j){t.onShowToast(`操作失败：${j.message}`)}}}),n.querySelectorAll(".perf-edit-rule-btn").forEach($=>{$.onclick=()=>{qt=$.dataset.ruleId||null,xn=!0,pt(e,t)}}),n.querySelectorAll(".perf-del-rule-btn").forEach($=>{$.onclick=async()=>{let P=$.dataset.ruleId||"";if(await t.onConfirm("删除定时规则","确定要删除这条定时性能计划规则吗？","删除",!0))try{let j=await t.onDeleteRule(P);qt===P&&(qt=null,xn=!1),t.onShowToast("已删除定时规则"),pt(j,t)}catch(j){t.onShowToast(`删除失败：${j.message}`)}}})}function Xo(e,t,n,s){let r=document.getElementById("scheduleModal"),i=document.getElementById("scheduleList"),o=document.getElementById("scheduleForm"),l=document.getElementById("scheduleFormTitle"),v=document.getElementById("schName"),p=document.getElementById("schKind"),c=document.getElementById("schIntervalWrap"),m=document.getElementById("schCronWrap"),g=document.getElementById("schIntervalMinutes"),f=document.getElementById("schCronExpr"),R=document.getElementById("schCronPreset"),W=document.getElementById("schPrecheckCommand"),T=document.getElementById("schPrecheckTimeout"),M=document.getElementById("schTitleTemplate"),C=document.getElementById("schDesc"),x=document.getElementById("schPriority"),D=document.getElementById("schMode"),I=document.getElementById("schWorkflowWrap"),B=document.getElementById("schWorkflowId"),L=document.getElementById("schWorkflowMeta"),h=document.getElementById("schWorkflowInputsHost"),H=document.getElementById("schAutoMerge"),F=document.getElementById("schTierShortcutHost"),z=document.getElementById("schAdapter"),G=document.getElementById("schModelSelectorHost"),$=document.getElementById("schPreset"),P=document.getElementById("schTagPicker"),w=document.getElementById("schEnabled"),j=document.getElementById("schPublish"),k=null,q=null,d=new Set,u=null,y=[],O=[],_={},b=0,E=()=>{let Z=p.value==="Cron";c.classList.toggle("hidden",Z),m.classList.toggle("hidden",!Z)},S=async(Z,de=!0)=>{try{let X=D.value==="Workflow";if(I.classList.toggle("hidden",!X),!X){L.textContent="",h.classList.add("hidden"),h.innerHTML="";return}let le=++b;_=de?{..._,...ht(h)}:{};let ee=Z!==void 0?Z||"":B.value;ee&&!Array.from(B.options).some(ae=>ae.value===ee)&&(B.innerHTML=`<option value="">— 请选择工作流模板 —</option><option value="${a(ee)}">${a(ee)}</option>`,B.value=ee);try{y=await Lt(e,k?.activeRepositoryId)}catch{y=[]}if(le!==b)return;B.innerHTML=Ct(y,ee),B.value=ee;let re=y.find(ae=>ae.canonicalRef===ee);if(L.textContent=re?[re.description,re.hasCommandVerify?"含 command 验证":""].filter(Boolean).join(" · "):"",!ee){O=[],h.classList.add("hidden"),h.innerHTML="";return}h.classList.remove("hidden"),h.innerHTML='<div class="text-faint" style="font-size:11px;">正在加载工作流参数定义…</div>';try{O=await At(e,ee)}catch{O=[]}if(le!==b)return;h.innerHTML=_t(O,_,!1,"sch")}catch{}},V=()=>{Kt(F,k,{adapterName:z.value,model:u?.getValue()||""},{onSelectTier:(Z,de)=>{if(z.value==="auto")Q("auto",Z);else if(de.isConfigured){let X=(k?.adapters||[]).find(le=>le.name.toLowerCase()===de.adapterName.toLowerCase());X&&(z.value=X.name),Q(z.value,de.model)}else Q(z.value,Z),A(`${Z.toUpperCase()} 档位尚未自定义，可在「用户配置」中绑定实际 Harness 与模型`);V()},onOpenTierConfig:s})},Q=(Z,de)=>{if(!k)return;let X=Z==="auto",le=X?nt(k):Z,ee=k.modelsByAdapter?.[le]||[],re=de??(X?"flash":k.config.defaultModel||ee[0]?.modelId||"pro");u?u.setState({boardState:k,adapterName:Z,value:re,includeTierOptions:X}):u=gt(G,{transport:e,boardState:k,adapterName:Z,value:re,allowEmpty:!1,includeTierOptions:X,allowCustom:!0,onChange:()=>V()}),V()},se=(Z,de,X)=>{if(!k)return;let le=nt(k),ee=k.adapters||[],re=[`<option value="auto">自动（跟随用户档位 / 默认环境：${a(le)}）</option>`,...ee.map(ke=>`<option value="${a(ke.name)}">${a(ke.displayName||ke.name)} (${ke.isAvailable?"就绪":"未连"})</option>`)];Z&&Z!=="auto"&&!ee.some(ke=>ke.name===Z)&&re.push(`<option value="${a(Z)}">${a(Z)}</option>`),z.innerHTML=re.join("");let ae=Z||le;z.value=ae,Q(ae,de);let oe=[...new Set(["default",...k.config?.verifyPresets||[],"skip"])];$.innerHTML=oe.map(ke=>`<option value="${a(ke)}">${ke==="default"?"默认验证":ke==="skip"?"跳过验证":a(ke)}</option>`).join(""),$.value=X||"default";let fe=Mt(k.snapshot?.tags||[]);if(fe.length===0){P.innerHTML='<div class="empty-col">暂无标签</div>';return}P.innerHTML=fe.map(({tag:ke,depth:ve})=>`
      <label class="picker-row" style="padding-left:${ve*14+4}px;">
        <input type="checkbox" data-sch-tag="${ke.id}" ${d.has(ke.id)?"checked":""} />
        <span class="color-dot" style="background:${a(ke.color)};"></span>
        <span class="picker-text">${a(ke.name)}</span>
      </label>
    `).join(""),P.querySelectorAll("[data-sch-tag]").forEach(ke=>{ke.onchange=()=>{let ve=Number(ke.dataset.schTag);ke.checked?d.add(ve):d.delete(ve)}})},U=()=>{q=null,d=new Set,l.textContent="新建定时任务",o.reset(),p.value="Interval",g.value="60",f.value="0 9 * * *",R.value="",W.value="",T.value="0",x.value="50",D.value="AutoImplement",B.innerHTML='<option value="">— 请选择工作流模板 —</option>',B.value="",O=[],_={},H.value=k?.config.autoMergeByDefault===!1?"false":"true",w.checked=!0,j.checked=!0,E(),S("",!1),se()},te=Z=>{if(q=Z.id,d=new Set(Z.tagIds||[]),l.textContent=`编辑定时任务 #${Z.id}：${Z.name}`,v.value=Z.name,p.value=Z.scheduleKind,g.value=String(Z.intervalMinutes||60),f.value=Z.cronExpression||"0 9 * * *",R.value="",W.value=Z.precheckCommand||"",T.value=String(typeof Z.precheckTimeoutSeconds=="number"&&Z.precheckTimeoutSeconds>=0?Z.precheckTimeoutSeconds:0),M.value=Z.taskTitleTemplate,C.value=Z.taskDescription||"",x.value=String(Z.priority),!Array.from(D.options).some(X=>X.value===Z.executionMode)&&Z.executionMode){let X=document.createElement("option");X.value=Z.executionMode,X.textContent=Z.executionMode,X.hidden=!0,D.appendChild(X)}D.value=Z.executionMode||"AutoImplement";let de=Z.workflowId||"";B.innerHTML=de?`<option value="">— 请选择工作流模板 —</option><option value="${a(de)}">${a(de)}</option>`:'<option value="">— 请选择工作流模板 —</option>',B.value=de,H.value=Z.autoMerge?"true":"false",w.checked=Z.enabled,j.checked=Z.publishImmediately,_=Z.workflowInputs?{...Z.workflowInputs}:{},E(),S(de,!0),se(Z.adapterName,Z.model,Z.verifyPreset)},Y=Z=>{if(Z.scheduleKind==="Cron")return`Cron: ${Z.cronExpression||"-"}`;let de=Z.intervalMinutes;return de%1440===0?`每 ${de/1440} 天`:de%60===0?`每 ${de/60} 小时`:`每 ${de} 分钟`},ie=Z=>{let de=!!(Z.precheckCommand&&Z.precheckCommand.trim()),X=Z.lastPrecheckOutcome&&Z.lastPrecheckOutcome!=="None";if(!de&&!X&&(Z.healthySkipCount||0)<=0)return"";let le=An(Z.lastPrecheckOutcome),ee=Z.precheckTimeoutSeconds>0?`${Z.precheckTimeoutSeconds}s`:"不限时",re=Z.lastPrecheckAtUtc?`<span class="text-muted">最近检查：${a(De(Z.lastPrecheckAtUtc))}</span>`:"",ae=de?`<div class="schedule-precheck-cmd" title="${a(Z.precheckCommand)}">命令 (${ee})：${a(Z.precheckCommand)}</div>`:"",oe=Z.lastPrecheckSummary?`<div class="schedule-precheck-summary" title="${a(Z.lastPrecheckSummary)}">${a(Z.lastPrecheckSummary)}</div>`:"";return`
      <div class="schedule-precheck-box ${le.boxClass}">
        <div class="schedule-precheck-head">
          <span>
            <span class="tag ${le.tagClass}">${a(le.label)}</span>
            <span class="tag">健康跳过 ${Z.healthySkipCount||0} 次</span>
          </span>
          ${re}
        </div>
        ${ae}
        ${oe}
      </div>
    `},pe=()=>{if(!k)return;let Z=k.snapshot?.scheduledTasks||[];if(Z.length===0){i.innerHTML='<div class="empty-col" style="padding:14px;">暂无定时任务。可在右侧创建定时巡检、每日构建检查等自动建单规则。</div>';return}i.innerHTML=Z.map(X=>{let le=X.lastTaskStatus?st[X.lastTaskStatus]||X.lastTaskStatus:"已移除",ee=!!(X.lastTaskId&&X.lastTaskStatus&&!["Done","Cancelled"].includes(X.lastTaskStatus)),re=!!(X.precheckCommand&&X.precheckCommand.trim()),ae=An(X.lastPrecheckOutcome),oe=X.lastTaskId?`<button type="button" class="link-chip" data-jump-sch-task="${X.lastTaskId}">上次工单 #${X.lastTaskId} [${a(le)}]</button>`:'<span class="task-id">尚未触发建单</span>',fe=ie(X),ke=X.hasOverlapWarning?`
          <div class="banner banner-err" style="margin-top:6px;">
            <div><strong>⚠ 上次工单未完成，已拦截创建</strong></div>
            <div style="margin-top:3px;">${a(X.overlapWarningMessage||"检测到上次工单未完成，已跳过本次触发。")}</div>
            <div class="action-bar" style="margin-top:6px;">
              ${X.lastTaskId?`<button type="button" class="btn btn-sm" data-jump-sch-task="${X.lastTaskId}">查看阻塞工单 #${X.lastTaskId}</button>`:""}
              <button type="button" class="btn btn-sm" data-clear-sch-warn="${X.id}">消除警告</button>
            </div>
          </div>
        `:"",ve=re||X.lastPrecheckOutcome&&X.lastPrecheckOutcome!=="None"?`<span class="tag ${ae.tagClass}">${a(ae.label)}</span>`:"",Me=re||(X.healthySkipCount||0)>0?` · 健康跳过 ${X.healthySkipCount||0} 次`:"";return`
        <div class="schedule-card ${X.hasOverlapWarning||X.lastPrecheckOutcome==="Failed"?"schedule-card-warn":""}">
          <div class="card-top">
            <div>
              <strong>${a(X.name)}</strong>
              <span class="tag ${X.enabled?"tag-hash":""}">${X.enabled?"运行中":"已停用"}</span>
              <span class="tag tag-schedule">${a(Y(X))}</span>
              ${X.executionMode==="Workflow"||X.workflowId?`<span class="tag tag-wf">WF:${a(yt(X.workflowId)||"Workflow")}</span>`:""}
              ${ve}
              ${!re&&ee?'<span class="tag tag-warn">上个工单进行中</span>':""}
            </div>
            <span class="task-id">#${X.id} · 建单 ${X.triggerCount} 次${Me}</span>
          </div>
          <div class="task-id" style="margin-bottom:5px;">
            默认标题：${a(X.taskTitleTemplate)} · ${a(X.model)} · P${X.priority}
          </div>
          <div class="task-id" style="margin-bottom:6px;">
            下次触发：<strong>${X.enabled?a(De(X.nextRunAtUtc)):"已停用"}</strong>
            ${X.lastTriggeredAtUtc?` · 上次建单：${a(De(X.lastTriggeredAtUtc))}`:""}
          </div>
          ${fe}
          <div class="action-bar" style="justify-content:space-between;">
            <div>${oe}</div>
            <div class="action-bar">
              <button type="button" class="btn btn-sm" data-toggle-sch="${X.id}" data-next-enabled="${X.enabled?"false":"true"}">${X.enabled?"停用":"启用"}</button>
              <button type="button" class="btn btn-sm" data-trigger-sch="${X.id}">${re?"立即体检":"立即触发"}</button>
              <button type="button" class="btn btn-sm" data-edit-sch="${X.id}">编辑</button>
              <button type="button" class="btn btn-danger btn-sm" data-del-sch="${X.id}">删除</button>
            </div>
          </div>
          ${ke}
        </div>
      `}).join("");let de=new Map(Z.map(X=>[X.id,X]));i.querySelectorAll("[data-jump-sch-task]").forEach(X=>{X.onclick=()=>{Te("scheduleModal"),n(Number(X.dataset.jumpSchTask))}}),i.querySelectorAll("[data-toggle-sch]").forEach(X=>{X.onclick=()=>{let le=Number(X.dataset.toggleSch),ee=X.dataset.nextEnabled==="true";(async()=>{try{await e.toggleSchedule(le,ee),A(ee?"定时任务已启用":"定时任务已停用"),await t()}catch(re){A(`切换失败：${re.message}`)}})()}}),i.querySelectorAll("[data-trigger-sch]").forEach(X=>{X.onclick=()=>{let le=Number(X.dataset.triggerSch),ee=X.textContent||"立即触发";X.disabled=!0,X.textContent="执行中…",(async()=>{try{let re=await e.triggerScheduleNow(le);A(re.message||(re.created?"已触发创建工单":"检查完成")),await t()}catch(re){A(`触发失败：${re.message}`)}finally{X.disabled=!1,X.textContent=ee}})()}}),i.querySelectorAll("[data-clear-sch-warn]").forEach(X=>{X.onclick=()=>{let le=Number(X.dataset.clearSchWarn);(async()=>{try{await e.clearScheduleWarning(le),A("警告标识已消除"),await t()}catch(ee){A(`消除失败：${ee.message}`)}})()}}),i.querySelectorAll("[data-edit-sch]").forEach(X=>{X.onclick=()=>{let le=de.get(Number(X.dataset.editSch));le&&te(le)}}),i.querySelectorAll("[data-del-sch]").forEach(X=>{X.onclick=()=>{let le=Number(X.dataset.delSch);(async()=>{try{await e.deleteSchedule(le),A("定时任务已删除"),q===le&&U(),await t()}catch(ee){A(`删除失败：${ee.message}`)}})()}})};p.onchange=E,D.onchange=()=>{S(void 0,!0)},B.onchange=()=>{_={},S(B.value,!1)},z.onchange=()=>{let Z=z.value,de=u?.getValue()||"",X=Z==="auto"?nt(k):Z,le=k?.modelsByAdapter?.[X]||[],ee=Z==="auto"||le.some(re=>re.modelId.toLowerCase()===de.toLowerCase());Q(Z,ee?de:le[0]?.modelId||de)},R.onchange=()=>{R.value&&(f.value=R.value)};let J=()=>{u?.destroy(),u=null,Te("scheduleModal")};return We({id:"scheduleModal",onClose:J}),document.getElementById("closeScheduleModalBtn").onclick=J,document.getElementById("resetScheduleFormBtn").onclick=()=>U(),o.addEventListener("submit",Z=>{Z.preventDefault(),(async()=>{try{if(D.value==="Workflow"&&!B.value){A("选择工作流编排模式时请选择工作流模板");return}let de;if(D.value==="Workflow"&&B.value){let ae={..._,...ht(h)};for(let oe of O)if(oe.required&&!(ae[oe.name]??"").trim()){A(`请填写工作流必填参数：${oe.name}`);return}de=zt(ae)}let X=W.value.trim(),le=Number(T.value),ee=Number.isFinite(le)&&T.value.trim()!==""?Math.max(0,Math.round(le)):0,re={name:v.value.trim(),enabled:w.checked,scheduleKind:p.value,intervalMinutes:Number(g.value)||60,cronExpression:p.value==="Cron"?f.value.trim():null,taskTitleTemplate:M.value.trim(),taskDescription:C.value.trim(),priority:Number(x.value)||50,executionMode:D.value,workflowId:D.value==="Workflow"?B.value:null,clearWorkflowId:q!==null&&D.value!=="Workflow",...D.value==="Workflow"&&de?{workflowInputs:de}:{},clearWorkflowInputs:q!==null&&(D.value!=="Workflow"||!de),autoMerge:H.value==="true",adapterName:z.value,model:u?.getValue()||"pro",verifyPreset:$.value,tagIds:[...d],publishImmediately:j.checked,precheckCommand:X||null,clearPrecheckCommand:q!==null&&!X,precheckTimeoutSeconds:ee};q!==null?(await e.updateSchedule(q,re),A("定时任务已更新")):(await e.createSchedule(re),A("定时任务已创建")),U(),await t()}catch(de){A(`保存定时任务失败：${de.message}`)}})()}),{open(Z){k=Z,U(),pe(),Re("scheduleModal",{focusSelector:"#schName"})},refresh(Z){k=Z,r.classList.contains("hidden")||(u?.setState({boardState:Z}),V(),pe())}}}function dl(e){return e.length===0?'<div class="text-faint" style="font-size:11px;">该工作流未声明额外 inputs 参数，可直接启动。</div>':`<div class="wf-inputs-grid">${e.map(n=>{let s=n.defaultValue??"",r=n.required?' <span style="color:var(--err);">*</span>':"",i=n.description?`<span class="text-faint" style="font-size:11px;">${a(n.description)}</span>`:"";return`
      <label class="field">
        <span>${a(n.name)}${r} <code class="text-faint">(${a(n.type||"string")})</code></span>
        <input type="text" data-wf-input="${a(n.name)}" value="${a(s)}" placeholder="${a(n.defaultValue??`输入 ${n.name}`)}" />
        ${i}
      </label>
    `}).join("")}</div>`}function Zo(e,t={}){let n=document.getElementById("sessionLocalModal"),s=document.getElementById("closeSessionLocalModalBtn"),r=document.getElementById("wfLocalRefreshBtn"),i=document.getElementById("wfLocalActiveOnly"),o=document.getElementById("wfLocalToggleLaunchBtn"),l=document.getElementById("wfLocalLaunchWrap"),v=document.getElementById("wfLocalLaunchForm"),p=document.getElementById("wfLocalLaunchWfId"),c=document.getElementById("wfLocalLaunchMeta"),m=document.getElementById("wfLocalLaunchInputsHost"),g=document.getElementById("wfLocalLaunchSubmitBtn"),f=document.getElementById("wfLocalRunList"),R=document.getElementById("wfLocalDetailHost"),W=[],T=null,M=null,C=new Map,x=new Map,D=new Map,I=new Map,B=new Map,L=new Map,h=[],H=[],F=0,z=null,G="graph",$=()=>{z&&(z.destroy(),z=null)},P=(_,b)=>`${_}:${b?.run?.currentExecutionId||b?.run?.currentStepId||""}`,w=_=>{let b=`${_}:`;for(let E of[...C.keys()])(E===_||E.startsWith(b))&&C.delete(E);for(let E of[...x.keys()])(E===_||E.startsWith(b))&&x.delete(E)},j=_=>{let b=_.filter(S=>!S.isTerminal).length,E=_.filter(S=>S.waitingApproval||S.status==="WaitingApproval").length;t.onCountsChanged?.(b,E)},k=async _=>{let b=++F,E=_!==void 0?_:p.value;try{h=await Lt(e,null)}catch{h=[]}if(b!==F)return;let S=h.filter(Q=>(!Q.kind||Q.kind==="Workflow")&&!Q.hasCommandVerify);p.innerHTML=Ct(S,E,"— 选择可轻量运行的工作流 —"),p.value=E;let V=S.find(Q=>Q.canonicalRef===E);if(c.textContent=V?.description||"",!E){H=[],m.innerHTML="",m.classList.add("hidden");return}m.classList.remove("hidden"),m.innerHTML='<div class="text-faint" style="font-size:11px;">正在加载参数定义…</div>';try{H=await At(e,E)}catch{H=[]}b===F&&(m.innerHTML=dl(H))},q=()=>{let _=i.checked?W.filter(b=>!b.isTerminal):W;if(_.length===0){f.innerHTML=`<div class="empty-col" style="padding:14px;">${i.checked?"暂无进行中的轻量流程（可取消勾选“仅看活跃”查看历史记录，或点击“+ 启动轻量流程”）。":"暂无 session_local 轻量流程记录。无需关联 Git 仓库即可随时启动。"}</div>`;return}f.innerHTML=_.map(b=>{let E=tn(b.status),S=T===b.runId,V=b.waitingApproval||b.status==="WaitingApproval";return`
        <button type="button" class="wf-lib-item ${S?"is-selected":""}${V?" is-approval-item":""}" data-local-run="${a(b.runId)}">
          <div class="wf-lib-item-top">
            <strong class="wf-lib-item-name">${a(b.workflowName||yt(b.workflowId))}</strong>
            <span class="tag ${E.cls}">${a(E.label)}</span>
          </div>
          <div class="wf-lib-item-ref mono">${a(b.runId)}</div>
          <div class="wf-lib-item-badges">
            <span class="tag">步数 ${b.totalStepsExecuted}</span>
            ${b.currentStepId?`<span class="tag tag-plan">当前: ${a(b.currentStepId)}</span>`:""}
            <span class="text-faint" style="font-size:10.5px;">${a(De(b.updatedAtUtc))}</span>
          </div>
        </button>
      `}).join(""),f.querySelectorAll("[data-local-run]").forEach(b=>{b.onclick=()=>{let E=b.dataset.localRun;E&&u(E)}})},d=()=>{let _=document.getElementById("wfLocalApprovalNote");if(_&&T&&D.set(T,_.value),!M?.run){R.dataset.wfLocalSig!=="__empty__"&&($(),R.dataset.wfLocalSig="__empty__",R.innerHTML='<div class="empty-col" style="padding:20px;">选择左侧一条轻量工作流运行以查看步骤进度、提示词或执行人工审批。</div>');return}let{run:b,currentPrompt:E}=M,S=Array.isArray(M.executions)?M.executions:[],V=b.waitingApproval||b.status==="WaitingApproval",Q=P(b.runId,M),se=M.pendingApproval||C.get(Q)||null,U=x.get(Q),te=I.get(b.runId),Y=B.get(b.runId),ie=L.get(b.workflowId),pe=tn(b.status),J=M.maxTotalSteps||ie?.preview?.maxTotalSteps||50,Z=JSON.stringify({runId:b.runId,status:b.status,isTerminal:b.isTerminal,waitingApproval:V,currentStepId:b.currentStepId,currentExecutionId:b.currentExecutionId,totalStepsExecuted:b.totalStepsExecuted,maxSteps:J,lastError:b.lastError,outcomeSummary:b.outcomeSummary,execLen:S.length,lastExecStatus:S[S.length-1]?.status,lastExecEnded:S[S.length-1]?.endedAtUtc,loopDomains:b.loopDomainIterations,hasPreview:!!ie?.preview?.nodes?.length,approvalStep:se?.stepId,approvalNonce:se?.approvalNonce||"",requireNoteOnReject:!!se?.requireNoteOnReject,approvalErr:U,analyticsRounds:te?.rounds?.length??-1,analyticsTokens:te?`${te.totalInputTokens}:${te.totalOutputTokens}:${te.totalCachedTokens}:${te.totalEstimatedCostUsd}`:"",analyticsErr:Y||"",promptStep:E?.stepId,promptText:E?.fullPrompt||E?.prompt||"",viewMode:G});if(R.dataset.wfLocalSig===Z)return;$(),R.dataset.wfLocalSig=Z;let de="";if(V){let ve=se?.approvalNonce||"",Me=se?.prompt||E?.prompt||"工作流暂停在人工审批关卡，请审阅当前阶段输出后批准或驳回。",xe=D.get(b.runId)||"";de=`
        <div class="wf-approval-card">
          <div class="wf-approval-head">
            <span class="wf-approval-title">⚠ 人工审批关卡 (${a(se?.stepId||b.currentStepId||"approval")})</span>
            ${se?.requireNoteOnReject?'<span class="tag tag-warn">驳回必填说明</span>':""}
          </div>
          <div class="wf-approval-prompt">${a(Me)}</div>
          <textarea id="wfLocalApprovalNote" rows="2" placeholder="${se?.requireNoteOnReject?"填写审批备注（驳回时必须填写原因）...":"填写审批备注或驳回原因..."}">${a(xe)}</textarea>
          <div class="action-bar" style="justify-content:space-between;align-items:center;">
            <span class="text-faint" style="font-size:11px;">
              ${ve?"审批凭证 (approvalNonce) 已就绪":U?`获取审批凭证失败：${a(U)}`:"正在安全通道获取审批凭证…"}
            </span>
            <div class="action-bar">
              ${ve?"":'<button type="button" class="btn btn-sm" id="wfLocalRefreshNonceBtn">刷新审批凭证</button>'}
              <button type="button" class="btn btn-danger btn-sm" id="wfLocalRejectBtn" ${ve?"":"disabled"}>✕ 驳回</button>
              <button type="button" class="btn btn-success btn-sm" id="wfLocalApproveBtn" ${ve?"":"disabled"}>✓ 批准并继续</button>
            </div>
          </div>
        </div>
      `}let X=new Map(S.map(ve=>[ve.stepId,ve])),le=ie?.preview?.nodes?.length?ie.preview.nodes.map(ve=>({id:ve.id,label:ve.label||ve.id,kind:ve.kind,parallelBranchIds:ve.parallelBranchIds})):S.reduce((ve,Me)=>(Me.stepId.includes("/")&&ve.some(xe=>xe.id===Me.stepId.split("/")[0])||ve.some(xe=>xe.id===Me.stepId)||ve.push({id:Me.stepId,label:Me.stepId,kind:Me.stepKind}),ve),[]),ee=le.length>0?`<div class="wf-progress-strip">${le.map((ve,Me)=>{let xe=X.get(ve.id),Ce=b.currentStepId===ve.id,Ue=xe?.status||"Pending";Ce&&V?Ue="WaitingApproval":Ce&&b.status==="WaitingVerify"&&(!xe||xe.status==="Pending"||xe.status==="Running")?Ue="WaitingVerify":Ce&&b.status==="WaitingMerge"&&(!xe||xe.status==="Pending"||xe.status==="Running")?Ue="WaitingMerge":Ce&&b.status==="Running"&&(!xe||xe.status==="Pending")&&(Ue="Running");let Le=bt(Ue),Ve=xe&&(xe.globalAttempt>1||xe.loopIteration>0)?`<span class="wf-step-iter">#${xe.globalAttempt}${xe.loopIteration>0?`/L${xe.loopIteration}`:""}</span>`:"",Se="";if(ve.kind.toLowerCase()==="parallel"){let Ee=ve.parallelBranchIds?.length?ve.parallelBranchIds:[...new Set(S.filter(N=>N.stepId.startsWith(`${ve.id}/`)).map(N=>N.stepId))];Ee.length>0&&(Se=`<span class="wf-step-iter">⑂${Ee.filter(ne=>{let ye=X.get(ne);return ye&&(ye.status==="Completed"||ye.status==="Done"||ye.status==="Skipped")}).length}/${Ee.length}</span>`)}return`
            ${Me>0?'<span class="wf-step-arrow">→</span>':""}
            <div class="wf-step-pill ${Le.cls}${Ce?" is-current":""}">
              <span>${Le.icon}</span>
              <span class="wf-step-name">${a(ve.label)}</span>
              <span class="wf-step-kind">${a(ve.kind)}</span>
              ${Se}
              ${Ve}
            </div>
          `}).join("")}</div>`:'<div class="text-faint" style="font-size:11.5px;">暂无步骤节点数据</div>',ae=Object.entries(b.loopDomainIterations||{}).map(([ve,Me])=>`<span class="tag tag-wf">🔁 ${a(ve)}: ${Me}</span>`).join(" "),oe=S.slice(-15).reverse().map(ve=>{let Me=bt(ve.status),xe=ve.error||ve.summary||"";return`
        <div class="wf-exec-row">
          <span class="wf-exec-badge ${Me.cls}">${Me.icon} ${a(ve.stepId)}</span>
          <span class="tag">${a(ve.stepKind)}</span>
          <span class="tag">${ve.loopIteration>0?`循环#${ve.loopIteration}`:`第${ve.globalAttempt}次`}</span>
          ${ve.verdict?`<span class="tag">结论:${a(ve.verdict)}</span>`:""}
          ${ve.nextStepId?`<span class="tag">→ ${a(ve.nextStepId)}</span>`:""}
          ${xe?`<div class="wf-exec-note">${a(xe)}</div>`:""}
        </div>
      `}).join(""),fe=!!ie?.preview?.nodes?.length,ke=fe&&G==="graph";if(R.innerHTML=`
      <div class="wf-local-detail-head">
        <div>
          <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
            <strong>${a(b.workflowName||b.workflowId)}</strong>
            <span class="tag ${pe.cls}">${a(pe.label)}</span>
            <button type="button" class="btn btn-xs" id="wfLocalCopyIdBtn" title="复制 Run ID">${a(b.runId)}</button>
          </div>
          <div class="text-faint" style="font-size:11px;margin-top:3px;">
            模板: <code>${a(b.workflowId)}</code> · 步数 ${b.totalStepsExecuted}/${J}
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
      ${de}

      <div class="section">
        <div class="section-head">
          <h3>步骤进度</h3>
          <div class="action-bar" style="gap:6px;">
            <div class="wf-loop-domains">${ae||'<span class="text-faint">无循环迭代</span>'}</div>
            ${fe?`<button type="button" class="btn btn-xs" id="wfLocalToggleGraphBtn">${ke?"精简条":"图视图"}</button>`:""}
          </div>
        </div>
        ${ke?'<div id="wfLocalGraphHost"></div>':ee}
      </div>

      ${E&&!b.isTerminal?`
        <div class="section">
          <div class="section-head">
            <h3>当前步骤提示词 (${a(E.stepId||"")})</h3>
            ${E.effectiveSessionMode?`<span class="tag">${a(E.effectiveSessionMode)}</span>`:""}
          </div>
          <pre class="wf-local-prompt-pre">${a(E.fullPrompt||E.prompt||"（当前步骤为服务端自动执行或等待中）")}</pre>
        </div>
      `:""}

      <div class="section">
        <div class="section-head">
          <h3>执行历史 (${S.length})</h3>
        </div>
        <div class="wf-exec-list">${oe||'<div class="text-faint" style="font-size:11.5px;">暂无执行记录</div>'}</div>
      </div>

      ${as(te,{loading:!te&&!Y,error:Y,refreshBtnId:"wfLocalRefreshAnalyticsBtn",budgetExceededTriggered:b.budgetExceededTriggered})}
    `,document.getElementById("wfLocalToggleGraphBtn")?.addEventListener("click",()=>{G=G==="graph"?"strip":"graph",delete R.dataset.wfLocalSig,d()}),document.getElementById("wfLocalRefreshAnalyticsBtn")?.addEventListener("click",()=>{e.getWorkflowAnalytics({runId:b.runId,includeRounds:!0}).then(ve=>{I.set(b.runId,ve),B.delete(b.runId),T===b.runId&&(delete R.dataset.wfLocalSig,d())}).catch(ve=>{B.set(b.runId,ve.message),T===b.runId&&(delete R.dataset.wfLocalSig,d())})}),ke&&ie?.preview){let ve=document.getElementById("wfLocalGraphHost");ve&&(z=$n(ve,{mode:"runtime",direction:"LR",readOnly:!0}),z.render(on(ie.preview),{direction:"LR",readOnly:!0,fitIfFirst:!0,runtimeOverlay:{run:b,executions:S,currentPrompt:E,isApprovalWait:V}}))}if(document.getElementById("wfLocalCopyIdBtn")?.addEventListener("click",()=>{Oe(b.runId,"已复制 session_local Run ID")}),document.getElementById("wfLocalViewTplBtn")?.addEventListener("click",()=>{O(),t.onOpenLibrary?.(b.workflowId)}),document.getElementById("wfLocalCancelRunBtn")?.addEventListener("click",()=>{(async()=>{if(await Fe(`确定取消轻量流程 ${b.runId} 吗？`,"取消轻量流程","确认取消",!0))try{await e.cancelSessionLocalWorkflow(b.runId,"用户在轻量流程面板取消运行"),A(`已取消 ${b.runId}`),await y(b.runId)}catch(Me){A(`取消失败：${Me.message}`)}})()}),V){let ve=document.getElementById("wfLocalApprovalNote");ve&&(ve.oninput=()=>D.set(b.runId,ve.value)),document.getElementById("wfLocalRefreshNonceBtn")?.addEventListener("click",()=>{w(b.runId),delete R.dataset.wfLocalSig,u(b.runId)});let Me=async xe=>{try{let Ce=M?.pendingApproval||C.get(P(b.runId,M)),Ue=Ce?.approvalNonce;if(!Ue){A("尚未获取到审批凭证 (approvalNonce)");return}let Le=document.getElementById("wfLocalApprovalNote"),Ve=Le?.value.trim()||void 0;if(!xe&&Ce?.requireNoteOnReject&&!Ve){A("该审批步骤要求驳回时必须填写原因说明"),Le?.focus();return}await e.resolveWorkflowApproval(b.runId,{approved:xe,approvalNonce:Ue,note:Ve}),D.delete(b.runId),w(b.runId),delete R.dataset.wfLocalSig,A(xe?"已批准轻量流程继续执行":"已驳回轻量流程当前步骤"),await y(b.runId)}catch(Ce){A(`审批失败：${Ce.message}`),w(b.runId),delete R.dataset.wfLocalSig,await u(b.runId)}};document.getElementById("wfLocalApproveBtn")?.addEventListener("click",()=>{Me(!0)}),document.getElementById("wfLocalRejectBtn")?.addEventListener("click",()=>{Me(!1)})}},u=async _=>{try{T=_,q();let b=await e.getWorkflowRun(_);if(T!==_)return;if(!b?.run)throw new Error("工作流运行详情数据不完整");M=b;let E=b.run.waitingApproval||b.run.status==="WaitingApproval",S=P(_,b);if(!E)w(_);else if(b.pendingApproval?.approvalNonce)C.set(S,b.pendingApproval),x.delete(S);else if(!C.get(S)?.approvalNonce)try{let V=await e.getWorkflowApproval(_);T===_&&(C.set(S,V),x.delete(S))}catch(V){x.set(S,V.message)}if(b.run.workflowId&&!L.has(b.run.workflowId))try{let V=await e.validateWorkflow(b.run.workflowId);L.set(b.run.workflowId,V)}catch{}try{let V=await e.getWorkflowAnalytics({runId:_,includeRounds:!0});T===_&&(I.set(_,V),B.delete(_))}catch(V){T===_&&B.set(_,V.message)}T===_&&d()}catch(b){$(),delete R.dataset.wfLocalSig,R.innerHTML=`<div class="banner banner-err">读取运行详情失败：${a(b.message)}</div>`}},y=async _=>{try{W=(await e.listWorkflowRuns({carrier:"session_local",limit:50})).runs||[],j(W),q();let E=_||(T&&W.some(S=>S.runId===T)?T:null)||W.find(S=>!S.isTerminal)?.runId||W[0]?.runId||null;E?await u(E):(T=null,M=null,d())}catch(b){f.innerHTML=`<div class="banner banner-err">${a(b.message)}</div>`}},O=()=>{$(),Te("sessionLocalModal")};return We({id:"sessionLocalModal",onClose:O}),s.onclick=O,r.onclick=()=>{y()},i.onchange=q,o.onclick=()=>{let _=l.classList.contains("hidden");l.classList.toggle("hidden",!_),_&&k()},p.onchange=()=>{k(p.value)},v.addEventListener("submit",_=>{_.preventDefault(),(async()=>{let b=p.value;if(!b){A("请选择要启动的工作流模板");return}let E=ht(m);for(let S of H)if(S.required&&!(E[S.name]??"").trim()){A(`请填写必填参数：${S.name}`);return}g.disabled=!0,g.textContent="启动中…";try{let V=(await e.startSessionLocalWorkflow({workflowId:b,inputs:Object.keys(E).length>0?E:void 0})).run?.runId;l.classList.add("hidden"),A(V?`已启动轻量流程 ${V}`:"已启动轻量流程"),await y(V)}catch(S){A(`启动失败：${S.message}`)}finally{g.disabled=!1,g.textContent="启动 wfl_* 运行"}})()}),{async open(_){Re("sessionLocalModal");try{_?(l.classList.remove("hidden"),await k(_)):l.classList.add("hidden"),await y()}catch(b){A(`打开轻量流程面板失败：${b.message}`)}},async refreshBadge(){try{let _=await e.listWorkflowRuns({carrier:"session_local",activeOnly:!0,limit:30});j(Array.isArray(_?.runs)?_.runs:[])}catch{}},async refreshIfOpen(){try{n.classList.contains("hidden")?await this.refreshBadge():await y()}catch{}},resetCaches(){$(),L.clear(),C.clear(),x.clear(),D.clear(),I.clear(),B.clear(),T=null,M=null,W=[],delete R.dataset.wfLocalSig},close:O}}var cl=600,ul=18e4,ln=new Set(["Checking","Downloading","Verifying","Extracting","Pulling","Draining","Switching"]),pl=new Set(["Downloading","Verifying","Extracting","Pulling","Draining"]);function at(e){let t=(e||"").trim();return t?/^v\d/i.test(t)?t:/^\d/.test(t)?`v${t}`:t:"dev"}function hs(e){if(e==null||!Number.isFinite(e)||e<0)return"-";if(e<1024)return`${Math.round(e)} B`;let t=e/1024;if(t<1024)return`${t.toFixed(1)} KB`;let n=t/1024;return n<1024?`${n.toFixed(1)} MB`:`${(n/1024).toFixed(2)} GB`}function ml(e){return e==null||!Number.isFinite(e)||e<=0?"":`${hs(e)}/s`}function fl(e,t){if(t||e.state==="Switching")return{title:e.stageMessage||"正在切换新版服务并自动重连...",meta:"切换中",percent:null,indeterminate:!0};switch(e.state){case"Checking":return{title:e.stageMessage||"正在检查更新...",meta:"检查中",percent:null,indeterminate:!0};case"Downloading":{let n=e.progressPercent!==null&&Number.isFinite(e.progressPercent)?Math.max(0,Math.min(100,e.progressPercent)):null,s=hs(e.downloadedBytes),r=e.totalBytes?` / ${hs(e.totalBytes)}`:"",i=ml(e.bytesPerSecond);return{title:[n!==null?`下载中 ${Math.round(n)}%`:"下载中",`${s}${r}${i?` (${i})`:""}`].join(" · "),meta:n!==null?`${Math.round(n)}%`:s,percent:n,indeterminate:n===null}}case"Verifying":return{title:e.stageMessage||"校验 SHA256...",meta:"校验中",percent:null,indeterminate:!0};case"Extracting":return{title:e.stageMessage||"解压发行包...",meta:"解压中",percent:null,indeterminate:!0};case"Pulling":return{title:e.stageMessage||"拉取最新源码...",meta:"拉取中",percent:null,indeterminate:!0};case"Draining":return{title:e.stageMessage||"等待在途队列排空...",meta:"排空中",percent:null,indeterminate:!0};default:return{title:e.stageMessage||"处理中...",meta:"",percent:e.progressPercent,indeterminate:e.progressPercent===null}}}function ei(e,t){let n=document.getElementById("updateModalBody"),s=document.getElementById("closeUpdateModalBtn"),r=null,i=!1,o=!1,l=!1,v=!1,p=!1,c=null,m=!1,g=null,f=null,R=!1,W=null,T=null,M,C=!1,x=!1,D=(d,u)=>{if(!d)return!1;if(u!==null&&d.finishedAtUtc){let y=Date.parse(d.finishedAtUtc);if(Number.isFinite(y)&&y<u-5e3)return!1}return!0},I=()=>{Te("updateModal")};We({id:"updateModal",onClose:I}),s.onclick=I;let B=(d,u)=>{R===d&&!u||(R=d,d&&W===null?W=Date.now():d||(W=null),t.onReconnectingChange(d,u))},L=()=>{M!==void 0&&(window.clearTimeout(M),M=void 0)},h=()=>{L(),M=window.setTimeout(()=>{z()},cl)},H=d=>{r=d,c=null,t.onStatusLoaded?.(d)},F=d=>{let u=f,y=D(d.lastResult,u)?d.lastResult:null,O=y?d:{...d,lastResult:null};if(L(),m=!1,g=null,f=null,T=null,B(!1),H(O),q(),y&&(y.rolledBack||!y.succeeded)){let b=y.message||(y.rolledBack?`更新失败并已自动回滚至 ${at(y.fromVersion)}`:`更新未成功（${at(y.fromVersion)} → ${at(y.toVersion)}）`);A(b,{isError:!0,durationMs:12e3});return}let _=at(y?.toVersion||O.currentVersion);e.mode==="web"?(e.dismissUpdateResult().catch(()=>{}),A(`已热更新至 ${_}，正在加载最新界面...`),window.setTimeout(()=>{window.location.reload()},800)):(t.onUpdateCompleted?.(O),A(`已更新至 ${_}，重新打开看板面板可加载最新界面`,{durationMs:8e3}))};async function z(){if(!C){C=!0;try{let d=await e.getUpdateStatus();if(m&&g&&d.bootId&&d.bootId!==g){F(d);return}if(H(d),d.state==="Switching"){m=!0,g||(g=d.bootId),f===null&&(f=Date.now()),B(!0,"新版服务正在重启，预计 2~10 秒自动重连..."),q(),h();return}if(ln.has(d.state)){q(),h();return}L();let u=m;m=!1,g=null,f=null,B(!1),q(),u&&d.state==="Failed"&&d.errorMessage&&A(`更新失败：${d.errorMessage}`,{isError:!0})}catch{if(m||R||r?.state==="Switching"){if(R||B(!0,"新版服务正在重启，预计 2~10 秒自动重连..."),(W?Date.now()-W:0)>=ul){L(),m=!1,B(!1),T="等待新版服务重连超时（180 秒）。请检查本地 AgentBoard 服务进程状态或查看运行日志。",q(),A(T,{isError:!0});return}q(),h()}else L()}finally{C=!1}}}function G(){L(),h()}async function $(){i=!0,c=null,It("updateModal")&&q();try{let d=await e.getUpdateStatus();return H(d),ln.has(d.state)&&(d.state!=="Checking"&&(m=!0,g||(g=d.bootId),f===null&&(f=Date.now())),d.state==="Switching"&&B(!0,"新版服务正在重启，预计 2~10 秒自动重连..."),G()),d}catch(d){return c=d.message||"读取更新状态失败",null}finally{i=!1,It("updateModal")&&q()}}async function P(){if(!(o||m||R)){o=!0,T=null,c=null,q();try{let d=await e.checkForUpdates();H(d),d.state==="Failed"&&d.errorMessage?A(`检查更新失败：${d.errorMessage}`,{isError:!0}):d.lastCheck&&(d.lastCheck.hasUpdate?A(`发现新版本 ${at(d.lastCheck.latestVersion)}`):A("当前已是最新版本"))}catch(d){let u=d.message||"检查更新失败";c=u,A(`检查更新失败：${u}`,{isError:!0})}finally{o=!1,q()}}}async function w(){if(!r||!r.lastCheck?.canApply||m||R)return;let d=r.activeMergeCount>0||r.activeTestCount>0;if(!(p&&d&&!await Fe(`当前仍有 ${r.activeMergeCount} 个在途合并与 ${r.activeTestCount} 个在途测试。强制立即切换将中断正在运行的队列任务，确认继续吗？`,"确认强制立即切换","强制切换并更新",!0))){g=r.bootId,m=!0,f=Date.now(),T=null,c=null,q();try{let u=await e.applyUpdate(p);if(H(u),u.bootId&&g&&u.bootId!==g){F(u);return}u.state==="Switching"&&B(!0,"新版服务正在重启，预计 2~10 秒自动重连..."),ln.has(u.state)?(q(),G()):(m=!1,g=null,f=null,q(),u.state==="Failed"&&u.errorMessage&&A(`启动热更新失败：${u.errorMessage}`,{isError:!0}))}catch(u){let y=u.message||"触发更新失败";m=!1,g=null,f=null,c=y,q(),A(`触发更新失败：${y}`,{isError:!0})}}}async function j(){if(!l){l=!0,q();try{let d=await e.cancelUpdate();H(d),ln.has(d.state)||(L(),m=!1,g=null,f=null,B(!1)),A("已请求取消更新")}catch(d){A(`取消更新失败：${d.message}`,{isError:!0})}finally{l=!1,q()}}}async function k(){if(!v){v=!0,q();try{let d=await e.dismissUpdateResult();H(d)}catch(d){A(`关闭更新结果提示失败：${d.message}`,{isError:!0})}finally{v=!1,q()}}}function q(){if(!It("updateModal"))return;if(i&&!r){n.innerHTML='<div class="text-muted" style="padding:18px 4px;text-align:center;font-size:12px;">正在读取当前版本与更新状态...</div>';return}if(!r){n.innerHTML=`
        <div class="banner banner-err">${a(c||"暂时无法获取更新状态")}</div>
        <div class="action-bar" style="justify-content:flex-end;">
          <button type="button" id="updateRetryLoadBtn" class="btn btn-primary btn-sm">重新读取</button>
        </div>
      `;let ae=n.querySelector("#updateRetryLoadBtn");ae&&(ae.onclick=()=>{$()});return}let d=r,u=d.installMode==="ReleaseBundle",y=u?'<span class="tag tag-hash">预编译自包含包</span>':'<span class="tag">Git 源码模式</span>',O=dt(d.currentCommit),_=o||R||ln.has(d.state),b=R||ln.has(d.state),E=!R&&pl.has(d.state),S=u?`
        <div class="update-feed-row">
          <div style="min-width:0;flex:1;">
            <span class="text-muted" style="font-size:11px;">当前更新源：</span>
            <span class="mono" style="font-size:11px;word-break:break-all;">${a(d.effectiveFeedUrl||d.defaultFeedUrl||"默认 GitHub Releases")}</span>
          </div>
          <button type="button" id="updateEditFeedBtn" class="btn btn-xs" ${_?"disabled":""}>修改更新源</button>
        </div>
      `:`
        <div class="update-feed-row">
          <div style="min-width:0;flex:1;font-size:11.5px;">
            <span class="text-muted">当前分支与上游：</span>
            <span class="mono">${a(d.gitBranch||"未知分支")}${d.gitUpstream?` → ${a(d.gitUpstream)}`:"（未配置追踪上游）"}</span>
          </div>
        </div>
      `,V="";if(d.lastResult){let ae=d.lastResult,fe=ae.rolledBack||!ae.succeeded?"banner-err":"banner-ok",ke=ae.rolledBack?`上次更新失败，已自动回滚至 ${at(ae.fromVersion)}`:ae.succeeded?`已成功更新：${at(ae.fromVersion)} → ${at(ae.toVersion)}`:`上次更新未成功（${at(ae.fromVersion)} → ${at(ae.toVersion)}）`;V=`
        <div class="banner ${fe} update-result-banner">
          <div style="min-width:0;flex:1;">
            <div><strong>${a(ke)}</strong></div>
            ${ae.message?`<div style="margin-top:3px;line-height:1.45;word-break:break-word;">${a(ae.message)}</div>`:""}
            <div style="margin-top:3px;font-size:11px;opacity:0.85;">时间：${a(De(ae.finishedAtUtc))}</div>
          </div>
          <button type="button" id="updateDismissResultBtn" class="btn btn-xs" ${v?"disabled":""}>知道了</button>
        </div>
      `}let Q=T||c||(d.state==="Failed"?d.errorMessage:null),se=Q?`<div class="banner banner-err">${a(Q)}</div>`:"",U="";if(b){let ae=fl(d,R),oe=ae.percent!==null?`${Math.max(2,Math.min(100,ae.percent))}%`:"100%",fe=R||d.state==="Switching"?"test-progress-fill is-merge":"test-progress-fill is-running",ke=R||d.state==="Switching"?"test-progress-box test-progress-detail is-merge-active":"test-progress-box test-progress-detail is-running",ve=R||d.state==="Switching"?`<div class="text-muted" style="font-size:11.5px;">新版服务正在重启，预计 2~10 秒自动重连${d.installMode==="GitSource"?"（源码模式需重新编译，耗时较长请耐心等待）":""}...</div>`:"";U=`
        <div class="${ke}">
          <div class="test-progress-head">
            <span><strong>${a(ae.title)}</strong></span>
            <span class="test-progress-meta">${a(ae.meta)}</span>
          </div>
          <div class="subtask-progress-track subtask-progress-track-lg">
            <span class="${fe}" style="width:${oe};"></span>
          </div>
          ${ve}
          ${E?`
            <div class="action-bar" style="justify-content:flex-end;margin-top:4px;">
              <button type="button" id="updateCancelBtn" class="btn btn-xs" ${l?"disabled":""}>${l?"取消中...":"取消更新"}</button>
            </div>
          `:""}
        </div>
      `}let te="",Y=d.lastCheck;if(Y&&!R&&d.state!=="Switching")if(!Y.hasUpdate)te=`
          <div class="banner banner-ok">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
              <span>✓ 当前已是最新版本（<span class="mono">${a(at(Y.currentVersion))}</span>）</span>
              <span style="font-size:11px;opacity:0.85;">检查于 ${a(De(Y.checkedAtUtc))}</span>
            </div>
          </div>
        `;else{let ae=[];Y.assetSizeBytes&&ae.push(`<span class="tag">包体积 ${a(hs(Y.assetSizeBytes))}</span>`),Y.latestCommit&&ae.push(`<span class="tag mono">${a(dt(Y.latestCommit))}</span>`),!u&&Y.behindCount>0&&ae.push(`<span class="tag tag-hash">落后 ${Y.behindCount} 提交</span>`),!u&&Y.aheadCount>0&&ae.push(`<span class="tag tag-warn">领先 ${Y.aheadCount} 提交</span>`),!u&&Y.dirtyFileCount>0&&ae.push(`<span class="tag tag-warn">未提交改动 ${Y.dirtyFileCount} 项</span>`),Y.publishedAtUtc&&ae.push(`<span class="text-muted" style="font-size:11px;">发布于 ${a(De(Y.publishedAtUtc))}</span>`);let oe=d.activeMergeCount>0||d.activeTestCount>0?`
            <div class="info-callout" style="font-size:11.5px;margin-top:8px;">
              当前有 <strong>${d.activeMergeCount}</strong> 个在途合并、<strong>${d.activeTestCount}</strong> 个在途测试，默认将等待当前在途任务排空后切换。
            </div>
          `:"",fe=Y.canApply?"":`
            <div class="banner banner-warn" style="margin-top:8px;">
              ⚠ 暂不可自动热更新：${a(Y.blockedReason||"当前环境状态不满足自动更新条件")}
            </div>
          `,ke=Y.canApply&&!b?`
            <label class="checkbox-inline" style="margin-top:10px;font-size:12px;color:var(--text);">
              <input type="checkbox" id="updateForceDuringMergeCb" ${p?"checked":""} />
              <span>强制立即切换（不等待在途合并/测试排空）</span>
            </label>
          `:"";te=`
          <div class="section">
            <div class="section-head">
              <h3>发现新版本</h3>
              <span class="text-muted" style="font-size:11px;">检查于 ${a(De(Y.checkedAtUtc))}</span>
            </div>
            <div class="update-compare-bar">
              <span class="mono">${a(at(Y.currentVersion))}</span>
              <span class="text-muted">→</span>
              <strong class="mono" style="color:var(--accent);">${a(at(Y.latestVersion))}</strong>
              ${ae.join("")}
            </div>
            ${Y.releaseNotes?`<pre class="update-notes-pre">${a(Y.releaseNotes)}</pre>`:""}
            ${oe}
            ${fe}
            ${ke}
          </div>
        `}else!Y&&!b&&(te=`
        <div class="text-muted" style="font-size:12px;padding:4px 2px;">
          AgentBoard 不会在后台静默访问外网检查更新；请点击下方「检查更新」手动查询最新版本。
        </div>
      `);let ie=!!(Y?.hasUpdate&&Y?.canApply&&!_),pe=!!Y?.hasUpdate;n.innerHTML=`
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

      ${V}
      ${se}
      ${U}
      ${te}

      <div class="update-footer-bar">
        <button type="button" id="updateCheckBtn" class="btn btn-sm" ${_?"disabled":""}>
          ${ge("refresh",13)}<span>${o?"检查中...":"检查更新"}</span>
        </button>
        <div class="action-bar">
          ${pe?`
            <button type="button" id="updateApplyBtn" class="btn btn-primary btn-sm" ${ie?"":"disabled"}>
              ${ge("download",13)}<span>一键下载并热更新</span>
            </button>
          `:""}
          <button type="button" id="updateCloseFootBtn" class="btn btn-sm">关闭</button>
        </div>
      </div>
    `;let J=n.querySelector("#updateEditFeedBtn");J&&(J.onclick=()=>{I(),t.onOpenUpdateFeedSettings()});let Z=n.querySelector("#updateDismissResultBtn");Z&&(Z.onclick=()=>{k()});let de=n.querySelector("#updateCancelBtn");de&&(de.onclick=()=>{j()});let X=n.querySelector("#updateForceDuringMergeCb");X&&(X.onchange=()=>{p=X.checked});let le=n.querySelector("#updateCheckBtn");le&&(le.onclick=()=>{P()});let ee=n.querySelector("#updateApplyBtn");ee&&(ee.onclick=()=>{w()});let re=n.querySelector("#updateCloseFootBtn");re&&(re.onclick=I)}return{open(){Re("updateModal"),q(),$()},close:I,async loadInitialStatus(){try{let d=await e.getUpdateStatus();if(H(d),ln.has(d.state)&&(d.state!=="Checking"&&(m=!0,g=d.bootId,f===null&&(f=Date.now())),d.state==="Switching"&&B(!0,"新版服务正在重启，预计 2~10 秒自动重连..."),G()),!x&&d.lastResult){x=!0;let u=d.lastResult;u.rolledBack?A(`上次更新失败，已自动回滚至 ${at(u.fromVersion)}${u.message?`：${u.message}`:""}`,{isError:!0,durationMs:12e3}):u.succeeded?A(`已成功热更新至 ${at(u.toVersion)}`,{durationMs:6e3}):A(`上次更新未完成：${u.message||"请打开软件更新查看详情"}`,{isError:!0,durationMs:1e4})}return d}catch{return null}}}}var gl=600,ti=6e4;function hl(e){if(!e)return"-";let t=Date.parse(e);if(!Number.isFinite(t))return"-";let n=Math.max(0,Math.floor((Date.now()-t)/1e3));if(n<60)return`${n} 秒`;let s=Math.floor(n/60);if(s<60)return`${s} 分钟`;let r=Math.floor(s/60),i=s%60;if(r<24)return i>0?`${r} 小时 ${i} 分钟`:`${r} 小时`;let o=Math.floor(r/24),l=r%24;return l>0?`${o} 天 ${l} 小时`:`${o} 天`}function ni(e,t){let n=document.getElementById("systemModalBody"),s=document.getElementById("closeSystemModalBtn"),r=null,i=!1,o=null,l=null,v="normal",p=null,c=null,m=null,g,f=!1,R=()=>{Te("systemModal")};We({id:"systemModal",onClose:R}),s.onclick=R;let W=()=>{g!==void 0&&(window.clearTimeout(g),g=void 0)},T=(H,F)=>{v=H,t.onLifecycleModeChange(H,F)},M=()=>{W(),g=window.setTimeout(()=>{C()},gl)};async function C(){if(!(f||v!=="restarting")){f=!0;try{let H=await e.getSystemStatus();if(p&&H.bootId&&H.bootId!==p){W(),r=H,o=null,m=null,p=null,c=null,l=null,T("normal"),e.resumeAutoSync(),It("systemModal")&&h(),A(`AgentBoard 已重启完成（PID ${H.pid}）`),await t.onRestartCompleted();return}if((c?Date.now()-c:0)>=ti){W(),m="等待 AgentBoard 重启超时（60 秒），请检查本地服务进程或运行日志。",T("normal"),It("systemModal")&&h(),A(m,{isError:!0});return}M()}catch{if((c?Date.now()-c:0)>=ti){W(),m="等待 AgentBoard 重新上线超时（60 秒），请检查本地服务进程状态。",T("normal"),It("systemModal")&&h(),A(m,{isError:!0});return}M()}finally{f=!1}}}async function x(){if(v!=="restarting"){i=!0,o=null,It("systemModal")&&h();try{r=await e.getSystemStatus(),o=null,m=null,v==="stopped"&&(T("normal"),e.resumeAutoSync(),await t.onRestartCompleted())}catch(H){o=H.message||"无法连接到 AgentBoard 服务"}finally{i=!1,It("systemModal")&&h()}}}function D(H){if(!H)return"";let F=[];return H.runningTaskCount>0&&F.push(`${H.runningTaskCount} 个进行中工单`),H.activeMergeCount>0&&F.push(`${H.activeMergeCount} 个在途合并`),H.activeTestCount>0&&F.push(`${H.activeTestCount} 个在途测试`),F.join("、")}async function I(){if(l||v==="restarting")return;let H=D(r),F=H?`当前仍有 ${H}。重启会优雅停止服务并重新拉起（外部 AI 会话不会被强制中止，但本机在途合并/测试将被中断）。确定立即重启 AgentBoard 吗？`:"确定要重启 AgentBoard 后台服务吗？服务将在数秒内重新上线并自动恢复连接。";if(await Fe(F,"重启 AgentBoard","确认重启",!1)){l="restart",o=null,m=null,p=r?.bootId||null,h();try{let G=await e.restartSystem();!p&&G.bootId&&(p=G.bootId),l=null,c=Date.now(),T("restarting","AgentBoard 服务正在重启，预计 2~10 秒自动重连..."),h(),M()}catch(G){l=null;let $=G.message||"发起重启失败";o=$,h(),A(`重启失败：${$}`,{isError:!0})}}}async function B(){if(l||v==="restarting")return;let H=D(r),F=H?`当前仍有 ${H}。关闭后 AgentBoard 服务将完全停止，看板将变为离线状态，本机在途合并/测试队列将被中断。确定要关闭 AgentBoard 吗？`:"确定要关闭 AgentBoard 后台服务吗？关闭后看板将离线，直到您再次手动启动或通过客户端拉起服务。";if(await Fe(F,"关闭 AgentBoard","确认关闭",!0)){l="shutdown",o=null,m=null,h();try{await e.shutdownSystem(),l=null,W(),e.stopAutoSync(),T("stopped","AgentBoard 服务已关闭，已暂停自动同步。"),h(),A("已发送关闭指令，AgentBoard 服务正在停止")}catch(G){l=null;let $=G.message||"发起关闭失败";o=$,h(),A(`关闭失败：${$}`,{isError:!0})}}}async function L(){if(!i){i=!0,o=null,h();try{let H=await e.getSystemStatus();r=H,T("normal"),e.resumeAutoSync(),A(`已重新连接到 AgentBoard（PID ${H.pid}）`),await t.onRestartCompleted()}catch(H){o=H.message||"服务尚未启动，暂时无法连接",A("AgentBoard 服务尚未运行",{isError:!0})}finally{i=!1,It("systemModal")&&h()}}}function h(){let H=r,F=v==="restarting",z=v==="stopped",G=!!H?.isUpdating,$=F||z||G||l!==null,P=H?`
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
      `;else if(z)w=`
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
      `;else if(G)w=`
        <div class="banner banner-warn">
          当前正在执行软件更新，为避免中断更新流程，已暂时锁定重启与关闭操作。
        </div>
      `;else{let O=D(H);O&&(w=`
          <div class="banner banner-warn">
            当前检测到活跃负载：<strong>${a(O)}</strong>。重启或关闭不会中止外部 AI 会话，但会中断本机在途合并/测试队列。
          </div>
        `)}let j=m||o,k=j?`<div class="banner banner-err">${a(j)}</div>`:"";n.innerHTML=`
      <div class="stack-sm">
        ${P}
        ${w}
        ${k}

        <div class="system-action-grid">
          <div class="system-action-card">
            <div class="system-action-title">${ge("refresh",14)}<span>重启 AgentBoard</span></div>
            <p class="system-action-desc">
              优雅停止当前服务进程并以相同监听地址重新启动后台守护进程，界面将自动重连。
            </p>
            <button type="button" id="systemRestartBtn" class="btn btn-primary btn-sm" ${$?"disabled":""}>
              ${ge("refresh",13)}<span>${l==="restart"?"正在重启...":"重启服务"}</span>
            </button>
          </div>

          <div class="system-action-card system-action-card-danger">
            <div class="system-action-title">${ge("power",14)}<span>关闭 AgentBoard</span></div>
            <p class="system-action-desc">
              优雅停止本地 AgentBoard 后台服务进程并暂停看板自动轮询，彻底释放端口与资源。
            </p>
            <button type="button" id="systemShutdownBtn" class="btn btn-danger btn-sm" ${$?"disabled":""}>
              ${ge("power",13)}<span>${l==="shutdown"?"正在关闭...":"关闭服务"}</span>
            </button>
          </div>
        </div>

        <div class="update-footer-bar">
          <span class="text-muted" style="font-size:11px;">
            ${z?"服务当前处于已关闭状态":"仅本机回环地址允许执行系统控制操作"}
          </span>
          <div class="action-bar">
            <button type="button" id="systemRefreshBtn" class="btn btn-sm" ${i||F?"disabled":""}>
              ${ge("refresh",12)}<span>${i?"刷新中...":"刷新状态"}</span>
            </button>
          </div>
        </div>
      </div>
    `;let q=n.querySelector("#systemRestartBtn");q&&(q.onclick=()=>{I()});let d=n.querySelector("#systemShutdownBtn");d&&(d.onclick=()=>{B()});let u=n.querySelector("#systemRefreshBtn");u&&(u.onclick=()=>{x()});let y=n.querySelector("#systemReconnectBtn");y&&(y.onclick=()=>{L()})}return{open(){Re("systemModal"),h(),v!=="restarting"&&v!=="stopped"&&x()},reconnect(){return L()},getMode(){return v}}}var dn=["#b83232","#d14b3e","#c86428","#b47b2b","#7c5a3c","#2e8555","#1b7a78","#2b6cb0","#6a4ca8","#a63a6e","#5d6670","#8c7b68"];function si(e,t="#b83232"){let n=e.trim();if(/^#[0-9a-fA-F]{6}$/.test(n))return n.toLowerCase();if(/^#[0-9a-fA-F]{3}$/.test(n)){let s=n[1],r=n[2],i=n[3];return`#${s}${s}${r}${r}${i}${i}`.toLowerCase()}return t}function ai(e,t={}){let n=si(t.initialColor||dn[0]);e.innerHTML=`
    <div class="color-picker-widget">
      <div class="color-picker-top">
        <label class="color-swatch-trigger" title="打开系统取色盘">
          <span class="color-swatch-preview" style="background:${a(n)};"></span>
          <input type="color" class="color-native-input" value="${a(n)}" aria-label="系统取色器" />
          <span class="color-trigger-icon">${ge("palette",13)}</span>
        </label>
        <input type="text" class="color-hex-input mono" value="${a(n)}" maxlength="7" spellcheck="false" aria-label="十六进制颜色值" placeholder="#b83232" />
      </div>
      <div class="color-preset-grid" role="group" aria-label="预设色板">
        ${dn.map(v=>`
          <button type="button" class="color-preset-dot ${v.toLowerCase()===n?"is-active":""}" data-preset-color="${v}" style="background:${v};" title="${v}" aria-label="选择颜色 ${v}"></button>
        `).join("")}
      </div>
    </div>
  `;let s=e.querySelector(".color-native-input"),r=e.querySelector(".color-swatch-preview"),i=e.querySelector(".color-hex-input"),o=Array.from(e.querySelectorAll("[data-preset-color]")),l=(v,p)=>{n=si(v,n),s.value=n,i.value=n,r.style.background=n;for(let c of o)c.classList.toggle("is-active",(c.dataset.presetColor||"").toLowerCase()===n);p&&t.onChange?.(n)};s.addEventListener("input",()=>{l(s.value,!0)}),i.addEventListener("input",()=>{let v=i.value.trim();/^#[0-9a-fA-F]{6}$/.test(v)&&l(v,!0)}),i.addEventListener("blur",()=>{l(i.value,!0)});for(let v of o)v.onclick=()=>{l(v.dataset.presetColor||n,!0)};return{getValue:()=>n,setValue:v=>l(v,!1)}}function oi(e,t){let n=document.getElementById("tagModal"),s=document.getElementById("tagTreeList"),r=document.getElementById("tagForm"),i=document.getElementById("tagFormTitle"),o=document.getElementById("tagName"),l=document.getElementById("tagParent"),v=document.getElementById("tagColorPickerHost"),p=document.getElementById("tagDesc"),c=document.getElementById("tagDefaultModelHost"),m=document.getElementById("tagDefaultPreset"),g=document.getElementById("tagDefaultWalkthrough"),f=document.getElementById("tagDefaultWorkflowId"),R=document.getElementById("tagWorkflowMeta"),W=document.getElementById("tagWorkflowInputsHost"),T=document.getElementById("tagPromptHint"),M=document.getElementById("tagSortOrder"),C=document.getElementById("tagDeletePolicy"),x=ai(v,{initialColor:dn[0]}),D=null,I=null,B=null,L=[],h=[],H={},F=0,z=async(k=!0,q)=>{try{let d=++F;H=k?{...H,...ht(W)}:{};let u=q!==void 0?q||"":f.value;u&&!Array.from(f.options).some(O=>O.value===u)&&(f.innerHTML=`<option value="">（不指定 / 继承父级或默认）</option><option value="${a(u)}">${a(u)}</option>`,f.value=u);try{L=await Lt(e,D?.activeRepositoryId)}catch{L=[]}if(d!==F)return;f.innerHTML=Ct(L,u,"（不指定 / 继承父级或默认）"),f.value=u;let y=L.find(O=>O.canonicalRef===u);if(R.textContent=y?[y.description,y.hasCommandVerify?"含 command 验证":""].filter(Boolean).join(" · "):"",!u){h=[],W.classList.add("hidden"),W.innerHTML="";return}W.classList.remove("hidden"),W.innerHTML='<div class="text-faint" style="font-size:11px;">正在加载工作流参数定义…</div>';try{h=await At(e,u)}catch{h=[]}if(d!==F)return;W.innerHTML=_t(h,H,!1,"tag")}catch{}},G=(k,q="")=>{if(!D)return;let d=Mt(D.snapshot?.tags||[]);l.innerHTML=['<option value="">（根级标签）</option>',...d.filter(O=>O.tag.id!==k).map(O=>`<option value="${O.tag.id}">${"　".repeat(O.depth)}${a(O.tag.name)}</option>`)].join("");let u=nt(D);B?B.setState({boardState:D,adapterName:u,value:q,includeTierOptions:!0}):B=gt(c,{transport:e,boardState:D,adapterName:u,value:q,allowEmpty:!0,emptyLabel:"（不指定 / 继承父级或全局默认）",includeTierOptions:!0,allowCustom:!0});let y=[...new Set(["default",...D.config?.verifyPresets||[],"skip"])];m.innerHTML=['<option value="">（不指定 / 继承父级或默认）</option>',...y.map(O=>`<option value="${a(O)}">${O==="default"?"默认验证":O==="skip"?"跳过验证":a(O)}</option>`)].join("")},$=(k=null)=>{I=null,i.textContent=k?`新建子标签（父标签 #${k}）`:"新建标签",r.reset(),x.setValue(dn[0]),M.value="0",g.value="",H={},f.innerHTML='<option value="">（不指定 / 继承父级或默认）</option>',f.value="",G(null,""),l.value=k?String(k):"",z(!1,"")},P=k=>{I=k.id,i.textContent=`编辑标签 #${k.id}：${k.name}`,G(k.id,k.defaultModel||""),o.value=k.name,l.value=k.parentId?String(k.parentId):"",x.setValue(k.color||dn[0]),p.value=k.description||"",m.value=k.defaultVerifyPreset||"",g.value=k.defaultRequireWalkthrough===!0?"true":k.defaultRequireWalkthrough===!1?"false":"",H=k.defaultWorkflowInputs?{...k.defaultWorkflowInputs}:{},T.value=k.promptHint||"",M.value=String(k.sortOrder||0),z(!0,k.defaultWorkflowId||"")},w=()=>{if(!D)return;let k=D.snapshot?.tags||[],q=Mt(k);if(q.length===0){s.innerHTML='<div class="empty-col" style="padding:14px;">暂无标签。可在右侧创建如“总单 / 架构 / 策划 / 编码 / 资产”等树形分类。</div>';return}s.innerHTML=q.map(({tag:u,depth:y})=>`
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
    `).join("");let d=new Map((D.snapshot?.tags||[]).map(u=>[u.id,u]));s.querySelectorAll("[data-add-child]").forEach(u=>{u.onclick=()=>$(Number(u.dataset.addChild))}),s.querySelectorAll("[data-edit-tag]").forEach(u=>{u.onclick=()=>{let y=d.get(Number(u.dataset.editTag));y&&P(y)}}),s.querySelectorAll("[data-del-tag]").forEach(u=>{u.onclick=()=>{let y=Number(u.dataset.delTag);(async()=>{try{await e.deleteTag(y,C.value),A("标签已移除"),I===y&&$(),await t()}catch(O){A(`删除失败：${O.message}`)}})()}})},j=()=>{B?.destroy(),B=null,Te("tagModal")};return We({id:"tagModal",onClose:j}),document.getElementById("closeTagModalBtn").onclick=j,document.getElementById("resetTagFormBtn").onclick=()=>$(),f.onchange=()=>{H={},z(!1,f.value)},document.getElementById("seedDefaultTagsBtn").onclick=()=>{(async()=>{try{let k=await e.seedDefaultTags();A(k.createdCount>0?`已补充导入 ${k.createdCount} 个默认标签`:"默认标签已全部存在，无需重复导入"),await t()}catch(k){A(`导入默认标签失败：${k.message}`)}})()},r.addEventListener("submit",k=>{k.preventDefault(),(async()=>{try{let q=l.value?Number(l.value):null,d={name:o.value.trim(),color:x.getValue()||dn[0],description:p.value.trim(),sortOrder:Number(M.value)||0},u=B?.getValue()||"",y=f.value?zt({...H,...ht(W)}):void 0;I!==null?(q!==null?d.parentId=q:d.clearParentId=!0,u?d.defaultModel=u:d.clearDefaultModel=!0,m.value?d.defaultVerifyPreset=m.value:d.clearDefaultVerifyPreset=!0,g.value==="true"?d.defaultRequireWalkthrough=!0:g.value==="false"?d.defaultRequireWalkthrough=!1:d.clearDefaultRequireWalkthrough=!0,f.value?(d.defaultWorkflowId=f.value,y?d.defaultWorkflowInputs=y:d.clearDefaultWorkflowInputs=!0):(d.clearDefaultWorkflowId=!0,d.clearDefaultWorkflowInputs=!0),T.value.trim()?d.promptHint=T.value.trim():d.clearPromptHint=!0,await e.updateTag(I,d),A("标签已更新")):(q!==null&&(d.parentId=q),u&&(d.defaultModel=u),m.value&&(d.defaultVerifyPreset=m.value),g.value==="true"?d.defaultRequireWalkthrough=!0:g.value==="false"&&(d.defaultRequireWalkthrough=!1),f.value&&(d.defaultWorkflowId=f.value,y&&(d.defaultWorkflowInputs=y)),T.value.trim()&&(d.promptHint=T.value.trim()),await e.createTag(d),A("标签已创建")),$(),await t()}catch(q){A(`保存标签失败：${q.message}`)}})()}),{open(k){D=k,$(),w(),Re("tagModal",{focusSelector:"#tagName"})},refresh(k){D=k,n.classList.contains("hidden")||(B?.setState({boardState:k}),w())}}}function ii(e,t,n){let s=document.getElementById("taskModal"),r=document.getElementById("taskModalTitle"),i=document.getElementById("taskForm"),o=document.getElementById("inTitle"),l=document.getElementById("inDesc"),v=document.getElementById("inPriority"),p=document.getElementById("inMode"),c=document.getElementById("taskAutoMergeWrap"),m=document.getElementById("taskManualNotice"),g=document.getElementById("taskAiConfigWrap"),f=document.getElementById("taskWalkthroughWrap"),R=document.getElementById("taskWorkflowLockNotice"),W=document.getElementById("taskWorkflowWrap"),T=document.getElementById("inWorkflowId"),M=document.getElementById("inWorkflowMeta"),C=document.getElementById("inWorkflowInputsHost"),x=document.getElementById("inAutoMerge"),D=document.getElementById("inParentTask"),I=document.getElementById("taskTierShortcutHost"),B=document.getElementById("inAdapter"),L=document.getElementById("inModelSelectorHost"),h=document.getElementById("inPreset"),H=document.getElementById("inRequireWalkthrough"),F=document.getElementById("publishFieldWrap"),z=document.getElementById("inPublish"),G=document.getElementById("tagPicker"),$=document.getElementById("depSearchInput"),P=document.getElementById("depShowDone"),w=document.getElementById("depSelectedChips"),j=document.getElementById("depPicker"),k=document.getElementById("submitTaskBtn"),q=document.getElementById("taskAddImgBtn"),d=document.getElementById("taskAddFileBtn"),u=document.getElementById("taskAttImageInput"),y=document.getElementById("taskAttFileInput"),O=document.getElementById("taskAttDropZone"),_=document.getElementById("taskAttEmptyHint"),b=document.getElementById("taskAttList"),E=null,S=null,V=new Set,Q=new Set,se=[],U=new Set,te=0,Y=!1,ie=!1,pe=!1,J=!1,Z=!1,de=null,X=!0,le="",ee=null,re=[],ae=[],oe={},fe=0;H.onchange=()=>{pe=!0};let ke=()=>!!S?.workflowRunId,ve=()=>!!(S&&(S.workflowRunId||!["Draft","Blocked","Queued"].includes(S.status))),Me=l.placeholder||"",xe=()=>{let be=p.value==="Manual";m.classList.toggle("hidden",!be),c.classList.toggle("hidden",be),g.classList.toggle("hidden",be),f.classList.toggle("hidden",be),l.placeholder=be?`面向人类的操作指引（支持 Markdown 标题、列表、代码块、勾选框等），例如：
## 操作步骤
1. 审核上游改动与数据库迁移脚本
2. 在控制台完成配置或推送受保护分支
3. 完成后点击「确认完成」并备注结果`:Me},Ce=async(be=!0,me)=>{try{let Ie=p.value==="Workflow",He=ke();if(R.classList.toggle("hidden",!He),p.disabled=ve(),T.disabled=He,xe(),W.classList.toggle("hidden",!Ie),!Ie){M.textContent="",C.classList.add("hidden"),C.innerHTML="";return}let Be=++fe;oe=be?{...oe,...ht(C)}:{};let Ne=me!==void 0?me||"":T.value||S?.workflowId||"";Ne&&!Array.from(T.options).some($e=>$e.value===Ne)&&(T.innerHTML=`<option value="">— 请选择工作流模板 —</option><option value="${a(Ne)}">${a(Ne)}</option>`,T.value=Ne);try{re=await Lt(e,E?.activeRepositoryId)}catch{re=[]}if(Be!==fe)return;T.innerHTML=Ct(re,Ne),T.value=Ne;let we=re.find($e=>$e.canonicalRef===Ne);if(M.textContent=we?[we.description,we.hasCommandVerify?"含 command 验证":""].filter(Boolean).join(" · "):Ne?"":"请选择要执行的工作流模板",!Ne){ae=[],C.classList.add("hidden"),C.innerHTML="";return}C.classList.remove("hidden"),C.innerHTML='<div class="text-faint" style="font-size:11px;">正在加载工作流参数定义…</div>';try{ae=await At(e,Ne)}catch{ae=[]}if(Be!==fe)return;C.innerHTML=_t(ae,oe,He,"task")}catch{}},Ue=()=>{Kt(I,E,{adapterName:B.value,model:de||ee?.getValue()||""},{onSelectTier:(me,Ie)=>{if(Y=!0,X=!1,de=me,Ie.isConfigured){if(E?.adapters?.some(He=>He.name.toLowerCase()===Ie.adapterName.toLowerCase())){let He=E.adapters.find(Be=>Be.name.toLowerCase()===Ie.adapterName.toLowerCase()).name;B.value=He}N(B.value,Ie.model)}else N(B.value,me),A(`${me.toUpperCase()} 档位尚未自定义，可在「用户配置」中绑定专属 Harness 与模型`);Ue()},onOpenTierConfig:n?()=>{n()}:void 0});let be=I.querySelector(".tier-shortcut-bar");if(be&&E){let me=nt(E),Ie=E.config?.defaultModel||"pro",He=document.createElement("button");He.type="button",He.className=`btn btn-xs${X?" btn-primary":""}`,He.title=`跟随当前默认配置（${me} / ${Ie}），默认配置变更时未开始工单会自动同步`,He.textContent=X?"✓ 跟随默认":"跟随默认",He.onclick=()=>{Y=!0,X=!0,de=null,B.value=me,N(me,Ie)},be.appendChild(He)}},Le=()=>JSON.stringify({title:o.value,desc:l.value,priority:v.value,mode:p.value,workflowId:T.value,workflowInputs:p.value==="Workflow"?{...oe,...ht(C)}:{},autoMerge:x.value,parent:D.value,adapter:B.value,model:ee?.getValue()||"",preset:h.value,walkthrough:H.checked,publish:z.checked,deps:[...V].sort((be,me)=>be-me),tags:[...Q].sort((be,me)=>be-me),attIds:se.map(be=>be.id)}),Ve=()=>s.classList.contains("hidden")?!1:te>0||U.size>0?!0:Le()!==le,Se=()=>{_.classList.toggle("hidden",se.length>0||te>0);let be=te>0?`<span class="tag tag-wait">⏳ 正在上传 ${te} 个附件...</span>`:"";b.innerHTML=os(se,e)+be,yn(b,se,e,{onRemovePending:async me=>{se=se.filter(Ie=>Ie.id!==me.id),Se(),U.has(me.id)&&(U.delete(me.id),await e.deleteAttachment(me.id).catch(()=>{}))}})},Ee=async be=>{if(be.length!==0){te+=be.length,Se();try{let me=await Wn(be,e,{maxCount:50,currentCount:se.length});for(let Ie of me)se.push(Ie),U.add(Ie.id);me.length>0&&A(`已添加 ${me.length} 个附件`)}catch(me){A(`上传附件失败：${me.message}`)}finally{te=Math.max(0,te-be.length),Se()}}};q.onclick=()=>{u.value="",u.click()},d.onclick=()=>{y.value="",y.click()},u.onchange=()=>{let be=u.files?Array.from(u.files):[];be.length>0&&Ee(be)},y.onchange=()=>{let be=y.files?Array.from(y.files):[];be.length>0&&Ee(be)},Qt(O,be=>{Ee(be)}),Qt(l,be=>{Ee(be)}),l.addEventListener("paste",be=>{let me=vn(be.clipboardData);me.length>0&&(be.preventDefault(),Ee(me))});let N=(be,me)=>{if(!E)return;let Ie=E.modelsByAdapter?.[be]||[],He=me||Ie[0]?.modelId||"";ee?ee.setState({boardState:E,adapterName:be,value:He}):ee=gt(L,{transport:e,boardState:E,adapterName:be,value:He,allowEmpty:!1,includeTierOptions:!1,allowCustom:!0,allowSaveCustom:!0,onChange:()=>{Y=!0,X=!1,de=null,Ue()}}),Ue()},ne=()=>{if(!E)return;let be=Mt(E.snapshot.tags||[]);if(be.length===0){G.innerHTML='<span class="task-id">暂无标签（可在顶部“标签管理”创建类型标签）</span>';return}G.innerHTML=be.map(({tag:me,depth:Ie})=>{let He=Q.has(me.id)?"checked":"",Be=[me.defaultModel?`模型:${me.defaultModel}`:"",me.defaultVerifyPreset?`验证:${me.defaultVerifyPreset}`:"",me.defaultWorkflowId?`工作流:${me.defaultWorkflowId}`:"",me.defaultRequireWalkthrough===!0?"需WT":me.defaultRequireWalkthrough===!1?"免WT":""].filter(Boolean).join(" · ");return`
        <label class="picker-row" style="padding-left:${Ie*14+4}px;">
          <input type="checkbox" value="${me.id}" ${He} />
          <span class="color-dot" style="background:${a(me.color)};"></span>
          <span>${a(me.name)}</span>
          ${Be?`<span class="task-id">(${a(Be)})</span>`:""}
        </label>
      `}).join(""),G.querySelectorAll('input[type="checkbox"]').forEach(me=>{me.onchange=()=>{let Ie=Number(me.value);me.checked?Q.add(Ie):Q.delete(Ie),!S&&E&&ye(E.snapshot?.tags||[])}})},ye=be=>{let me=new Map(be.map(we=>[we.id,we])),Ie=null,He=null,Be=null,Je=null,Ne=null;for(let we of Q){let $e=we,rt=new Set;for(;$e&&!rt.has($e);){rt.add($e);let ze=me.get($e);if(!ze)break;!Ie&&ze.defaultModel&&(Ie=ze.defaultModel),!He&&ze.defaultVerifyPreset&&(He=ze.defaultVerifyPreset),!Je&&ze.defaultWorkflowId?(Je=ze.defaultWorkflowId,ze.defaultWorkflowInputs&&Object.keys(ze.defaultWorkflowInputs).length>0&&(Ne={...ze.defaultWorkflowInputs})):!Ne&&ze.defaultWorkflowInputs&&Object.keys(ze.defaultWorkflowInputs).length>0&&(Ne={...ze.defaultWorkflowInputs}),Be===null&&typeof ze.defaultRequireWalkthrough=="boolean"&&(Be=ze.defaultRequireWalkthrough),$e=ze.parentId}}if(!Y&&Ie){let we=nn(Ie);if(we&&E){X=!1,de=we;let $e=Dn(E,we);if($e.isConfigured){let rt=(E.adapters||[]).find(ze=>ze.name.toLowerCase()===$e.adapterName.toLowerCase());rt&&(B.value=rt.name),N(B.value,$e.model)}else N(B.value,Ie)}else X=!1,de=null,N(B.value,Ie)}else if(!Y&&!Ie&&E){X=!0,de=null;let we=nt(E);B.value=we,N(we,E.config?.defaultModel||"pro")}if(!ie&&He&&(h.value=He),!pe){let we=!!D.value;H.checked=we?!1:Be!==null?Be:!!E?.config?.requireWalkthroughByDefault}!J&&!Z&&(Je?(p.value="Workflow",oe=Ne?{...Ne}:{},Ce(!0,Je)):p.value==="Workflow"&&(p.value="AutoImplement",T.value="",oe={},Ce(!1,"")))},he=()=>{if(!E)return;let be=E.snapshot?.tasks||[],me=new Map((E.snapshot?.tags||[]).map(we=>[we.id,we])),Ie=new Map(be.map(we=>[we.id,we])),He=$.value.trim().toLowerCase(),Be=P.checked,Je=S?.id??-1;V.size===0?w.innerHTML='<span class="task-id">未选择前置工单</span>':(w.innerHTML=[...V].map(we=>{let $e=Ie.get(we),rt=$e?`#${$e.id} ${$e.title}`:`#${we}`;return`<span class="chip">#${we} ${a($e?$e.title.slice(0,22):"")}<button type="button" class="chip-x" data-remove-dep="${we}" title="${a(rt)}">×</button></span>`}).join(""),w.querySelectorAll("[data-remove-dep]").forEach(we=>{we.onclick=()=>{V.delete(Number(we.dataset.removeDep)),he()}}));let Ne=be.filter(we=>!we.isArchived&&we.id!==Je&&we.status!=="Cancelled").filter(we=>Be||we.status!=="Done"||V.has(we.id)).filter(we=>{if(!He)return!0;let $e=He.startsWith("#")?He.slice(1):He,rt=(we.tagIds||[]).map(ze=>me.get(ze)?.name||"").join(" ").toLowerCase();return String(we.id).includes($e)||we.title.toLowerCase().includes(He)||(st[we.status]||we.status).toLowerCase().includes(He)||rt.includes(He)}).sort((we,$e)=>{let rt=we.status==="Done"?1:0,ze=$e.status==="Done"?1:0;return rt!==ze?rt-ze:$e.id-we.id});j.innerHTML=Ne.length>0?Ne.slice(0,80).map(we=>{let $e=V.has(we.id)?"checked":"";return`
            <label class="picker-row">
              <input type="checkbox" value="${we.id}" ${$e} />
              <span class="status-badge st-${a(we.status)}">${a(st[we.status]||we.status)}</span>
              <span class="task-key task-key-sm">#${we.id}</span>
              <span class="picker-text">${a(we.title)}</span>
            </label>
          `}).join(""):'<span class="task-id" style="padding:4px;">无匹配的前置工单</span>',j.querySelectorAll('input[type="checkbox"]').forEach(we=>{we.onchange=()=>{let $e=Number(we.value);we.checked?V.add($e):V.delete($e),he()}})};B.onchange=()=>{Y=!0,X=!1,de=null;let be=B.value,me=ee?.getValue()||"",Ie=E?.modelsByAdapter?.[be]||[],He=Ie.some(Be=>Be.modelId.toLowerCase()===me.toLowerCase());N(be,He?me:Ie[0]?.modelId||me)},h.onchange=()=>{ie=!0},p.onchange=()=>{J=!0,Ce(!0)},T.onchange=()=>{Z=!0,oe={},Ce(!1,T.value)},D.onchange=()=>{!S&&E&&ye(E.snapshot?.tags||[])},$.oninput=he,P.onchange=he;let Ae=(be,me,Ie,He,Be,Je)=>{E=be,B.innerHTML=(be.adapters||[]).map($e=>`<option value="${a($e.name)}">${a($e.displayName||$e.name)} (${$e.isAvailable?"就绪":"未连"})</option>`).join(""),B.value=He;let Ne=[...new Set(["default",...be.config?.verifyPresets||[],"skip"])];h.innerHTML=Ne.map($e=>`<option value="${a($e)}">${$e==="default"?"默认验证":$e==="skip"?"跳过验证":a($e)}</option>`).join(""),h.value=Ne.includes(Je)?Je:"default";let we=(be.snapshot?.tasks||[]).filter($e=>!$e.isArchived&&$e.id!==me&&$e.status!=="Cancelled");D.innerHTML=['<option value="">（无父工单 / 顶层工单）</option>',...we.map($e=>`<option value="${$e.id}">#${$e.id} [${a(st[$e.status]||$e.status)}] ${a($e.title)}</option>`)].join(""),D.value=Ie?String(Ie):"",N(He,Be),$.value="",P.checked=!1,ne(),he()},_e=(be,me=null,Ie)=>{S=null,Y=!1,ie=!1,pe=!1,J=!1,Z=!1,X=!0,de=null,V=new Set,Q=new Set,se=[],U=new Set,te=0,ae=[],oe={},r.textContent=me?`派发子工单（父工单 #${me}）`:"新建工单",k.textContent="创建工单",F.classList.remove("hidden"),i.reset(),v.value="50",p.value="AutoImplement",p.disabled=!1,T.disabled=!1,T.innerHTML='<option value="">— 请选择工作流模板 —</option>',T.value="",x.value=be.config.autoMergeByDefault?"true":"false",H.checked=me?!1:!!be.config.requireWalkthroughByDefault,z.checked=!0,Ae(be,null,me,nt(be),be.config.defaultModel||"pro","default"),Ce(!1,""),Se(),Ie?.title&&(o.value=Ie.title),Ie?.description&&(l.value=Ie.description),le=Le(),Re("taskModal",{focusSelector:"#inTitle"})},ot=(be,me,Ie)=>{if(S=me,Y=!1,ie=!0,pe=!0,J=!0,Z=!!me.workflowId,ae=[],oe=me.workflowInputs?{...me.workflowInputs}:{},X=me.modelSource==="default",de=me.modelSource?.startsWith("tier:")?nn(me.modelSource.slice(5)):null,V=new Set(me.dependencyIds||[]),Q=new Set(me.tagIds||[]),se=Ie?[...Ie]:[],U=new Set,te=0,r.textContent=`编辑工单 #${me.id} · r${me.revision??1}`,k.textContent="保存修改",F.classList.add("hidden"),o.value=me.title,l.value=me.description,v.value=String(me.priority),!Array.from(p.options).some(Je=>Je.value===me.executionMode)&&me.executionMode){let Je=document.createElement("option");Je.value=me.executionMode,Je.textContent=me.executionMode,Je.hidden=!0,p.appendChild(Je)}p.value=me.executionMode||"AutoImplement";let Be=me.workflowId||"";if(T.innerHTML=Be?`<option value="">— 请选择工作流模板 —</option><option value="${a(Be)}">${a(Be)}</option>`:'<option value="">— 请选择工作流模板 —</option>',T.value=Be,x.value=me.autoMerge?"true":"false",H.checked=!!me.requireWalkthrough,Ae(be,me.id,me.parentTaskId??null,me.adapterName,me.model,me.verifyPreset),Ce(!0,Be),Se(),le=Le(),Re("taskModal",{focusSelector:"#inTitle"}),!Ie){let Je=me.id;e.getTask(Je).then(Ne=>{if(S?.id===Je&&Ne?.detail?.attachments){let we=se.filter($e=>U.has($e.id));se=[...Ne.detail.attachments,...we],Se(),le=Le()}}).catch(()=>{})}},jt=()=>{let be=[...U];U.clear();for(let me of be)e.deleteAttachment(me).catch(()=>{})},mt=()=>{jt(),ee?.destroy(),ee=null,Te("taskModal"),S=null,se=[]};return We({id:"taskModal",onClose:mt,hasUnsavedChanges:Ve,unsavedMessage:"工单表单存在未保存的修改或附件，已阻止误触关闭（可点“取消”放弃）"}),document.getElementById("closeTaskModalBtn").onclick=mt,document.getElementById("cancelTaskModalBtn").onclick=mt,i.addEventListener("submit",be=>{be.preventDefault(),(async()=>{try{let me=B.value,Ie=ee?.getValue()||"",He=p.value==="Manual",Be=!!ee?.isCustomValue(),Je=!!ee?.shouldSaveCustom();if(!He&&!Ie){A("请选择或输入有效的模型 ID");return}if(!He&&Be&&Je&&await e.saveModel(me,Ie,Ie,"开单时保存的自定义模型"),te>0){A("请等待附件上传完成后再提交");return}let Ne=D.value,we=Ne?Number(Ne):void 0,$e=se.map(Ht=>Ht.id),rt=ke();if(p.value==="Workflow"&&!T.value&&!rt){A("选择工作流编排模式时必须指定工作流模板");return}let ze;if(!rt&&p.value==="Workflow"&&T.value){let Ht={...oe,...ht(C)};for(let Mn of ae)if(Mn.required&&!(Ht[Mn.name]??"").trim()){A(`请填写工作流必填参数：${Mn.name}`);return}ze=zt(Ht)}let Ge={title:o.value.trim(),description:l.value.trim(),priority:Number(v.value),executionMode:p.value,autoMerge:x.value==="true",requireWalkthrough:H.checked,verifyPreset:h.value,dependencyIds:[...V],tagIds:[...Q],attachmentIds:$e};if(S)rt||ve()?delete Ge.executionMode:p.value==="Workflow"&&T.value?(Ge.workflowId=T.value,ze?Ge.workflowInputs=ze:S.workflowInputs&&Object.keys(S.workflowInputs).length>0&&(Ge.clearWorkflowInputs=!0)):(S.workflowId&&(Ge.clearWorkflowId=!0),S.workflowInputs&&Object.keys(S.workflowInputs).length>0&&(Ge.clearWorkflowInputs=!0)),Y&&(X?Ge.useDefaultModel=!0:de?(Ge.adapterName="auto",Ge.model=de):(Ge.adapterName=me,Ge.model=Ie)),we?Ge.parentTaskId=we:Ge.clearParentTaskId=!0,["Draft","Blocked","Queued","Failed"].includes(S.status)||S.executionMode==="Manual"&&S.status==="Waiting"&&S.waitKind==="HumanAction"||delete Ge.dependencyIds,typeof S.revision=="number"&&S.revision>0&&(Ge.expectedRevision=S.revision),await e.updateTask(S.id,Ge),U.clear(),A(`工单 #${S.id} 已保存修改`);else{X||(de?(Ge.adapterName="auto",Ge.model=de):Y&&(Ge.adapterName=me,Ge.model=Ie)),we&&(Ge.parentTaskId=we),p.value==="Workflow"&&T.value&&(Ge.workflowId=T.value,ze&&(Ge.workflowInputs=ze)),Ge.publishImmediately=z.checked;let Ht=await e.createTask(Ge);U.clear(),A(`已创建工单 #${Ht.id}`)}mt(),await t()}catch(me){await ft(me,{actionLabel:S?`保存工单 #${S.id}`:"保存工单",onRefresh:async()=>{mt(),await t()}})||A(`操作失败：${me.message}`)}})()}),{openCreate:_e,openEdit:ot,refresh:be=>{E=be,s.classList.contains("hidden")||(ee?.setState({boardState:be}),Ue())},close:mt}}function ri(e,t){let n=document.getElementById("testProfilerBody"),s=document.getElementById("profTabRadarBtn"),r=document.getElementById("profTabSlowBtn"),i=document.getElementById("profTabSmartBtn"),o=document.getElementById("profRefreshBtn"),l=document.getElementById("closeTestProfilerBtn"),v="radar",p=null,c=null,m=null,g="",f="",R=!1,W="Tools/Testing/SmartTest.json",T=!1,M=()=>{s.classList.toggle("active",v==="radar"),r.classList.toggle("active",v==="slow"),i.classList.toggle("active",v==="smart")},C=()=>{if(M(),T&&!p&&v!=="smart"){n.innerHTML='<div class="empty-col" style="padding:28px;">正在加载测试性能画像与瓶颈诊断...</div>';return}v==="radar"?x():v==="slow"?D():I()},x=()=>{if(!p){n.innerHTML='<div class="empty-col" style="padding:24px;">暂无历史性能画像，运行一次托管测试后将自动采集 .trx / JUnit / go-json 数据。</div>';return}let F=p.latestProfile,z=p.activeDiagnostics||[],G=p.recentRuns||[],$=(p.flakyTests||[]).filter(_=>_.flakyTransitions>0).length,P=F?`${Number(F.effectiveParallelism??0).toFixed(2)}x (${Math.round(Number(F.parallelismEfficiencyRatio??0)*100)}%)`:"-",w=F?Qe(F.wallDurationMs):"-",j=F?`${F.totalCases} 项（${F.failedCases} 失败）`:"暂无明细",k=z.length>0?z.map(_=>`
            <div class="prof-diag-card ${_.severity==="Error"?"prof-diag-err":_.severity==="Warning"?"prof-diag-warn":"prof-diag-info"}">
              <div class="prof-diag-head">
                <span class="tag">${a(_.code)}</span>
                <strong>${a(_.title)}</strong>
              </div>
              <div class="prof-diag-msg">${a(_.message)}</div>
              ${_.suggestion?`<div class="prof-diag-sug">💡 ${a(_.suggestion)}</div>`:""}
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
              ${q.map(_=>`
                <tr class="${_.isSerialBottleneck?"is-bottleneck-row":""}">
                  <td title="${a(_.stepCommand)}">${_.isSerialBottleneck?"⚠ ":""}${a(_.shortLabel)}</td>
                  <td>${a(Qe(_.wallDurationMs))}</td>
                  <td>${_.cumulativeCaseDurationMs>0?a(Qe(_.cumulativeCaseDurationMs)):"-"}</td>
                  <td>${_.allocatedCores} 核</td>
                  <td>${(_.effectiveParallelism??0)>0?`${Number(_.effectiveParallelism??0).toFixed(2)}x`:"-"}</td>
                  <td>${_.totalCases>0?`${_.totalCases}${_.failedCases>0?` (${_.failedCases}失)`:""}`:"-"}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      `:"",u=Math.max(1,...G.map(_=>_.wallDurationMs)),y=G.length>0?`
        <div class="prof-section-head" style="margin-top:12px;"><span>近期运行耗时趋势（近 ${G.length} 次）</span></div>
        <div class="prof-trend-list">
          ${G.slice().reverse().map(_=>{let b=Math.max(4,Math.round(_.wallDurationMs/u*100));return`
              <div class="prof-trend-row">
                <span class="mono" style="min-width:92px;">#${_.taskId} · ${a(_.verifyPreset)}</span>
                <div class="prof-bar-track"><div class="prof-bar-fill ${_.failedCases>0?"is-fail":""}" style="width:${b}%;"></div></div>
                <span class="mono" style="min-width:110px;text-align:right;">${a(Qe(_.wallDurationMs))} · ${Number(_.effectiveParallelism??0).toFixed(1)}x</span>
              </div>
            `}).join("")}
        </div>
      `:"";n.innerHTML=`
      <div class="prof-kpi-grid">
        <div class="prof-kpi-card">
          <div class="prof-kpi-label">最近挂钟耗时</div>
          <div class="prof-kpi-val">${a(w)}</div>
          <div class="prof-kpi-sub">${a(j)}</div>
        </div>
        <div class="prof-kpi-card">
          <div class="prof-kpi-label">有效并行度</div>
          <div class="prof-kpi-val">${a(P)}</div>
          <div class="prof-kpi-sub">${F?`配额 ${F.allocatedCores} 核`:"等待首次报告"}</div>
        </div>
        <div class="prof-kpi-card">
          <div class="prof-kpi-label">活跃瓶颈告警</div>
          <div class="prof-kpi-val">${z.length}</div>
          <div class="prof-kpi-sub">${p.configHealth?.hotReloaded?"已热重载配置":"配置同步中"}</div>
        </div>
        <div class="prof-kpi-card">
          <div class="prof-kpi-label">波动不稳定用例</div>
          <div class="prof-kpi-val">${$}</div>
          <div class="prof-kpi-sub">跨次通败翻转计数</div>
        </div>
      </div>

      <div class="prof-section-head">
        <span>诊断告警与优化建议</span>
        <button type="button" class="btn btn-primary btn-xs" id="profCreateOptTaskBtn">+ 基于瓶颈新建优化工单</button>
      </div>
      <div class="stack-sm">${k}</div>
      ${d}
      ${y}
    `;let O=document.getElementById("profCreateOptTaskBtn");O&&(O.onclick=()=>{let _=[];if(z.length>0){_.push("## 检测到的测试瓶颈告警");for(let b of z)_.push(`- [${b.code}] ${b.title}: ${b.message}${b.suggestion?`（建议：${b.suggestion}）`:""}`);_.push("")}if((p?.slowestSuites||[]).length>0){_.push("## Top 慢测试套件/类");for(let b of(p?.slowestSuites||[]).slice(0,8))_.push(`- ${b.suiteKey}: 中位 ${(b.medianDurationMs/1e3).toFixed(1)}s（占比 ${b.sharePercent}% / ${b.caseCount} 用例）`)}H(),t("优化高耗时测试套件与并行分片效率",_.join(`
`)||"基于 AgentBoard 测试画像分析并优化慢测与串行瓶颈。")})},D=()=>{let F=p?.slowestSuites||[],z=p?.latestProfile?.topSlowCases||[],G=p?.flakyTests||[],$=p?.configHealth||c?.configHealth,P=$?.advisorySlowClassMs??3e4,w=$?.advisorySlowCaseMs??5e3,j=F.length>0?`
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
              ${F.map(d=>{let u=d.deltaVsBaselineMs?`${d.deltaVsBaselineMs>0?"+":""}${Qe(d.deltaVsBaselineMs)}`:"-",y=(d.deltaVsBaselineMs??0)>2e3?'style="color:var(--warn);font-weight:600;"':"",O=d.latestDurationMs>0?d.latestDurationMs:d.medianDurationMs,_=P>0&&O>=P,b=_?`<span class="prof-slow-badge" title="超过慢类告警阈值 ${a(Qe(P))}">慢类短板</span>`:"";return`
                  <tr class="${_?"is-bottleneck-row":""}">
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
      `:'<div class="empty-col">尚未采集到套件级耗时记录。</div>',k=z.length>0?`
        <div class="prof-section-head" style="margin-top:12px;"><span>最近一次运行最慢单用例 (Top ${z.length})</span></div>
        <div class="prof-table-wrap">
          <table class="prof-table">
            <thead>
              <tr><th>测试类 / 套件</th><th>用例名</th><th>耗时</th><th>结果</th></tr>
            </thead>
            <tbody>
              ${z.map(d=>{let u=w>0&&d.durationMs>=w,y=u?`<span class="prof-slow-badge" title="超过超慢单用例阈值 ${a(Qe(w))}">超慢用例</span>`:"";return`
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
      `:"",q=G.length>0?`
        <div class="prof-section-head" style="margin-top:12px;"><span>并发不稳定与频繁失败用例追踪</span></div>
        <div class="prof-table-wrap">
          <table class="prof-table">
            <thead>
              <tr><th>用例</th><th>翻脸次</th><th>通 / 败</th><th>最新摘要</th></tr>
            </thead>
            <tbody>
              ${G.map(d=>`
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
      ${j}
      ${k}
      ${q}
    `},I=()=>{let F=c?.configHealth||p?.configHealth,z=F?`${F.status}${F.hotReloaded?" · 已热重载":""}`:"未检测",G=c?.previewSteps||[],$=(m?.projectGraph?.length?m.projectGraph:c?.projectGraph)||[],P=m?JSON.stringify(m.recommendedSmartTest,null,2):"";n.innerHTML=`
      <div class="prof-diag-card prof-diag-info" style="margin-bottom:10px;">
        <div class="prof-diag-head">
          <strong>当前仓库智能测试健康状态：${a(z)}</strong>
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
              ${G.map(y=>`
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

      ${$.length>0?`
        <div class="prof-section-head" style="margin-top:10px;"><span>自动解析的项目依赖图（${$.length} 个模块）</span></div>
        <div class="prof-table-wrap" style="max-height:160px;">
          <table class="prof-table">
            <thead><tr><th>模块</th><th>类型</th><th>目录前缀</th><th>受影响测试</th></tr></thead>
            <tbody>
              ${$.slice(0,20).map(y=>{let O=Array.isArray(y.coveredTestIds)?y.coveredTestIds:[];return`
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
        <pre class="log-file-pre mono" style="max-height:220px;">${a(P)}</pre>
      `:""}
    `;let w=document.getElementById("profPresetSelect");w.value=g,w.onchange=()=>{g=w.value};let j=document.getElementById("profChangedPathsInput");j.onchange=()=>{f=j.value};let k=document.getElementById("profForceFullCb");k.onchange=()=>{R=k.checked},document.getElementById("profRunPreviewBtn").onclick=()=>{L()},document.getElementById("profGenerateDraftBtn").onclick=()=>{h(!1)};let q=document.getElementById("profWritePathInput");q&&(q.onchange=()=>{W=q.value.trim()||"Tools/Testing/SmartTest.json"});let d=document.getElementById("profCopyDraftBtn");d&&P&&(d.onclick=()=>{Oe(P,"已复制推荐 SmartTest JSON")});let u=document.getElementById("profWriteDraftBtn");u&&(u.onclick=()=>{(async()=>{let y=(q?.value||W).trim()||"Tools/Testing/SmartTest.json";await Fe(`确定将自动生成的推荐分片配置写入仓库文件 ${y} 吗？`,"写入 SmartTest 配置文件","确认写入")&&await h(!0,y)})()})},B=async()=>{T=!0;try{C(),p=await e.getTestProfiler(15,15)}catch(F){A(`加载测试性能画像失败：${F.message}`)}finally{T=!1;try{C()}catch(F){A(`渲染测试性能画像失败：${F.message}`)}}},L=async()=>{try{let F=f.split(/[,;\n]/).map(z=>z.trim()).filter(Boolean);c=await e.previewSmartTest({preset:g||void 0,changedPaths:F.length>0?F:void 0,forceFull:R}),C()}catch(F){A(`预览智能分片失败：${F.message}`)}},h=async(F,z)=>{try{m=await e.generateSmartTest({preset:g||void 0,writeFile:F,outputPath:z||W}),F?(A(m.writtenFilePath?`已写入 ${m.writtenFilePath}`:"已写入推荐配置文件"),await L()):C()}catch(G){A(`生成推荐分片配置失败：${G.message}`)}},H=()=>{Te("testProfilerModal")};return We({id:"testProfilerModal",onClose:H}),l.onclick=H,o.onclick=()=>{v==="smart"?L():B()},s.onclick=()=>{v="radar",C()},r.onclick=()=>{v="slow",C()},i.onclick=()=>{v="smart",C(),c||L()},{open:async()=>{v="radar",Re("testProfilerModal"),await B()},reset:()=>{p=null,c=null,m=null},close:H}}var vl=new Set(["Draft","Blocked","Queued"]),yl=new Set(["Planning","Running","Waiting","MergeQueued"]),bl=new Set(["Done","Cancelled"]),li=8,ct=null;function Tn(e){ct&&ct.container===e&&(e.removeEventListener("scroll",ct.onScroll),e.removeEventListener("click",ct.onClick),e.removeEventListener("keydown",ct.onKeyDown),ct.resizeObserver&&ct.resizeObserver.disconnect(),ct.scrollRafId!==null&&window.cancelAnimationFrame(ct.scrollRafId),ct.measureRafId!==null&&window.cancelAnimationFrame(ct.measureRafId),ct=null),delete e.dataset.vboardMounted}function mi(e,t){let n=ct;if(!n||n.container!==e)return;let s=n.items.findIndex(i=>i.kind==="section-head"&&i.section===t);if(s<0)return;let r=Math.max(0,(n.offsets[s]??0)-8);e.scrollTo({top:r,behavior:"smooth"})}function Xs(e,t){let n=ct;if(!n||n.container!==e)return!1;let s=n.items.findIndex(l=>l.kind==="task-row"&&l.task.id===t);if(s<0)return!1;let r=n.offsets[s]??0,i=e.clientHeight||window.innerHeight||640,o=Math.max(0,r-Math.round(i*.25));return e.scrollTo({top:o,behavior:"smooth"}),_n(n,!1),!0}function fi(e,t,n,s){let{snapshot:r,mergeQueue:i}=t,o=Array.isArray(r?.tasks)?r.tasks:[],l=Array.isArray(r?.tags)?r.tags:[],v=new Map(l.map(u=>[u.id,u])),p=new Map;for(let u of r?.scheduledTasks||[])if(u.hasOverlapWarning&&u.lastTaskId){let y=p.get(u.lastTaskId)||[];y.push(u),p.set(u.lastTaskId,y)}let c=new Set(r?.staleSessionTaskIds||[]),m=r?.sessionActivities||{},g=r?.unreadMessageCounts||{},f=Bl(o,r?.subtaskProgressByTaskId),R=mo(t.testQueue),W=fo(i),T=i?.active??null,M=new Map(o.map(u=>[u.id,u])),C=r?.statusEnteredAtUtcByTaskId||{},x={boardState:t,taskById:M,tagById:v,blockingSchedulesByTaskId:p,staleSet:c,sessionActivities:m,unreadCounts:g,subtaskProgressMap:f,testRunByTaskMap:R,mergeEntryByTaskMap:W,activeMerge:T,statusEnteredAtByTask:C,collapsedTaskIds:n.collapsedTaskIds,selectedTaskIds:n.selectedTaskIds},D=u=>!u.isArchived&&(u.status==="Failed"||u.status==="PlanReady"||u.status==="Waiting"&&(u.waitKind==="WorkflowApproval"||u.waitKind==="HumanAction")),I=o.filter(D).sort((u,y)=>{let O=ci(u,C),_=ci(y,C);return O-_||u.id-y.id}),B=o.filter(u=>!u.isArchived&&!D(u)),L=ui(B),h=pi(L),H=B.filter(u=>vl.has(u.status)).length,F=B.filter(u=>yl.has(u.status)).length,z=B.filter(u=>bl.has(u.status)).length,G=B.filter(u=>u.status==="Done").map(u=>u.id),$=o.filter(u=>!!u.isArchived),P=n.archivedSectionExpanded?$.length:r.archivedTaskCount??$.length,w=n.archivedSectionExpanded?ui($,"desc"):[],j=pi(w),k=wl(e,x,s),q=e.clientWidth||window.innerWidth||1024;k.lastContainerWidth>0&&Math.abs(q-k.lastContainerWidth)>12&&k.measuredHeights.clear(),k.lastContainerWidth=q,k.ctx=x,k.callbacks=s,k.mainParentIds=h,k.archivedParentIds=j,k.doneIds=G,k.sectionTaskIds={attention:I.map(u=>u.id),main:B.map(u=>u.id),archived:n.archivedSectionExpanded?$.map(u=>u.id):[]};let d=kl({attentionTasks:I,mainTasksCount:B.length,mainForest:L,mainParentIds:h,notStartedCount:H,inProgressCount:F,completedCount:z,doneIds:G,archivedCountDisplay:P,archivedForest:w,archivedParentIds:j,archivedExpanded:n.archivedSectionExpanded,collapsedTaskIds:n.collapsedTaskIds,selectedTaskIds:n.selectedTaskIds,sectionTaskIds:k.sectionTaskIds,containerWidth:q});k.orderedVisibleTaskIds=d.filter(u=>u.kind==="task-row").map(u=>u.task.id),k.items=d,Zs(k),_n(k,!0)}function wl(e,t,n){if(ct&&ct.container===e&&e.dataset.vboardMounted==="1")return ct;Tn(e),e.className="board-vertical",e.dataset.vboardMounted="1",e.innerHTML=`
    <div class="vboard-spacer">
      <div class="vboard-window"></div>
    </div>
  `;let s=e.querySelector(".vboard-spacer"),r=e.querySelector(".vboard-window"),i={container:e,spacerEl:s,windowEl:r,items:[],offsets:[0],totalHeight:0,measuredHeights:new Map,lastContainerWidth:e.clientWidth||window.innerWidth||1024,lastRenderStart:-1,lastRenderEnd:-1,ctx:t,callbacks:n,mainParentIds:[],archivedParentIds:[],doneIds:[],sectionTaskIds:{attention:[],main:[],archived:[]},orderedVisibleTaskIds:[],scrollRafId:null,measureRafId:null,resizeObserver:null,onScroll:()=>{i.scrollRafId===null&&(i.scrollRafId=window.requestAnimationFrame(()=>{i.scrollRafId=null,_n(i,!1)}))},onClick:o=>Tl(o,i),onKeyDown:o=>Il(o,i)};return e.addEventListener("scroll",i.onScroll,{passive:!0}),e.addEventListener("click",i.onClick),e.addEventListener("keydown",i.onKeyDown),typeof ResizeObserver<"u"&&(i.resizeObserver=new ResizeObserver(()=>{let o=e.clientWidth||0;o>0&&Math.abs(o-i.lastContainerWidth)>12?(i.lastContainerWidth=o,i.measuredHeights.clear(),Zs(i),_n(i,!0)):_n(i,!1)}),i.resizeObserver.observe(e)),ct=i,i}function kl(e){let t=[],{attentionTasks:n,mainTasksCount:s,mainForest:r,mainParentIds:i,notStartedCount:o,inProgressCount:l,completedCount:v,doneIds:p,archivedCountDisplay:c,archivedForest:m,archivedParentIds:g,archivedExpanded:f,collapsedTaskIds:R,selectedTaskIds:W,sectionTaskIds:T,containerWidth:M}=e,C=B=>{let L=T[B]||[];if(L.length===0)return"";let h=L.filter(z=>W.has(z)).length,H=h>0&&h===L.length,F=h>0&&h<L.length;return`
      <label class="section-select-wrap" data-section-select-wrap="${B}" title="${H?"取消全选本分区工单":`全选本分区全部 ${L.length} 条工单`}">
        <input type="checkbox" class="section-select-check${F?" is-partial":""}" data-section-select="${B}" ${H?"checked":""} />
      </label>
    `},x=n.filter(B=>B.status==="Failed").length,D=n.filter(B=>B.status==="PlanReady").length;t.push({kind:"section-head",key:"head:attention",section:"attention",estimatedHeight:46,isSolo:!1,hasItems:n.length>0,isCollapsed:!1,html:`
      <div class="board-section-head">
        <div class="board-section-title-group">
          ${C("attention")}
          <span class="section-accent-pip is-attention"></span>
          <h2 class="board-section-title">需介入 · 待审核</h2>
          <span class="section-count ${n.length>0?"is-alert":""}">${n.length}</span>
          ${x>0?`<span class="tag tag-err">需介入 ${x}</span>`:""}
          ${D>0?`<span class="tag tag-warn">待审核 ${D}</span>`:""}
        </div>
        <div class="board-section-actions">
          <span class="text-faint">按进入该状态先后排序</span>
        </div>
      </div>
    `}),n.length===0?t.push({kind:"section-empty",key:"empty:attention",section:"attention",estimatedHeight:42,isLastInSection:!0,html:`<div class="section-empty-inline">${ge("check",14)}<span>当前没有需要介入或待审核的工单</span></div>`}):n.forEach((B,L)=>{t.push({kind:"task-row",key:`task:att:${B.id}`,section:"attention",task:B,depth:0,hasChildren:!1,isExpanded:!1,isTreeSection:!1,showEnteredWait:!0,parentInSameSection:!1,isLastInSection:L===n.length-1,estimatedHeight:Ys(B,M)})}),t.push({kind:"section-gap",key:"gap:after-attention",estimatedHeight:14}),t.push({kind:"section-head",key:"head:main",section:"main",estimatedHeight:48,isSolo:!1,hasItems:r.length>0,isCollapsed:!1,html:`
      <div class="board-section-head">
        <div class="board-section-title-group">
          ${C("main")}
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
            <button type="button" class="btn btn-ghost btn-xs" id="expandAllMainTreeBtn" title="全部展开父单">${ge("chevron-down",12)}<span>展开</span></button>
            <button type="button" class="btn btn-ghost btn-xs" id="collapseAllMainTreeBtn" title="全部收起父单">${ge("chevron-right",12)}<span>收起</span></button>
          `:""}
          ${p.length>0?`
            <button type="button" class="btn btn-sm" id="bulkArchiveDoneBtn" title="将当前全部已完成工单（含子单）归档">
              ${ge("archive",13)}<span>归档已完成 (${p.length})</span>
            </button>
          `:""}
        </div>
      </div>
    `});let I=di(r,R);if(I.length===0?t.push({kind:"section-empty",key:"empty:main",section:"main",estimatedHeight:42,isLastInSection:!0,html:'<div class="section-empty-inline"><span>暂无未开始、进行中或已完成工单</span></div>'}):I.forEach((B,L)=>{t.push({kind:"task-row",key:`task:main:${B.node.task.id}`,section:"main",task:B.node.task,depth:B.depth,hasChildren:B.hasChildren,isExpanded:B.isExpanded,isTreeSection:!0,showEnteredWait:!1,parentInSameSection:B.node.parentInSameSection,isLastInSection:L===I.length-1,estimatedHeight:Ys(B.node.task,M)})}),t.push({kind:"section-gap",key:"gap:after-main",estimatedHeight:14}),t.push({kind:"section-head",key:"head:archived",section:"archived",estimatedHeight:f?48:44,isSolo:!f,hasItems:f&&m.length>0,isCollapsed:!f,html:`
      <div id="archivedSection" class="board-section-head board-section-head-clickable" data-action="toggle-archived-section" role="button" tabindex="0" aria-expanded="${f?"true":"false"}">
        <div class="board-section-title-group">
          ${f?C("archived"):""}
          <span class="section-collapse-caret">${ge(f?"chevron-down":"chevron-right",15)}</span>
          <span class="section-accent-pip is-archived"></span>
          <h2 class="board-section-title">已归档</h2>
          <span class="section-count">${c}</span>
          <span class="text-faint">${f?"按父子关系 · 顶层按单号倒序":"默认收起 · 点击展开历史工单"}</span>
        </div>
        <div class="board-section-actions">
          ${f&&g.length>0?`
            <button type="button" class="btn btn-ghost btn-xs" id="expandAllArchivedTreeBtn">${ge("chevron-down",12)}<span>展开</span></button>
            <button type="button" class="btn btn-ghost btn-xs" id="collapseAllArchivedTreeBtn">${ge("chevron-right",12)}<span>收起</span></button>
          `:""}
        </div>
      </div>
    `}),f){let B=di(m,R);B.length===0?t.push({kind:"section-empty",key:"empty:archived",section:"archived",estimatedHeight:42,isLastInSection:!0,html:'<div class="section-empty-inline"><span>暂无匹配的已归档工单</span></div>'}):B.forEach((L,h)=>{t.push({kind:"task-row",key:`task:arch:${L.node.task.id}`,section:"archived",task:L.node.task,depth:L.depth,hasChildren:L.hasChildren,isExpanded:L.isExpanded,isTreeSection:!0,showEnteredWait:!1,parentInSameSection:L.node.parentInSameSection,isLastInSection:h===B.length-1,estimatedHeight:Ys(L.node.task,M)})})}return t}function Ys(e,t){let n=e.status==="Failed"&&!!e.lastError||e.status==="PlanReady"&&!!e.planSummary;return t<=720?n?122:106:t<=1080?n?96:80:n?68:52}function Zs(e){let t=new Array(e.items.length+1);t[0]=0;for(let n=0;n<e.items.length;n++){let s=e.items[n],r=e.measuredHeights.get(s.key)??s.estimatedHeight;t[n+1]=t[n]+r}e.offsets=t,e.totalHeight=t[e.items.length]??0,e.spacerEl.style.height=`${Math.max(0,Math.round(e.totalHeight))}px`}function $l(e,t,n){if(n<=0)return 0;let s=0,r=n-1;for(;s<r;){let i=s+r+1>>1;e[i]<=t?s=i:r=i-1}return s}function _n(e,t){let n=e.items.length;if(n===0){e.windowEl.innerHTML="",e.lastRenderStart=-1,e.lastRenderEnd=-1;return}let s=Math.max(0,e.container.scrollTop),r=Math.max(200,e.container.clientHeight||window.innerHeight||640),i=s+r,o=$l(e.offsets,s,n),l=o;for(;l<n-1&&e.offsets[l+1]<i;)l++;let v=Math.max(0,o-li),p=Math.min(n-1,l+li);if(!t&&v===e.lastRenderStart&&p===e.lastRenderEnd)return;e.lastRenderStart=v,e.lastRenderEnd=p;let c=[];for(let g=v;g<=p;g++)c.push(xl(e.items[g],e.ctx));let m=e.offsets[v]??0;e.windowEl.style.transform=`translate3d(0, ${Math.round(m)}px, 0)`,e.windowEl.innerHTML=c.join(""),rn(),Sl(e,v)}function Sl(e,t){e.measureRafId!==null&&window.cancelAnimationFrame(e.measureRafId),e.measureRafId=window.requestAnimationFrame(()=>{e.measureRafId=null;let n=e.windowEl.children;if(!n.length)return;let s=e.offsets[t]??0,r=!1;for(let l=0;l<n.length;l++){let v=n[l],p=v.dataset.vkey;if(!p)continue;let c=v.offsetHeight;if(c>0){let m=e.measuredHeights.get(p);(m===void 0||Math.abs(m-c)>=1)&&(e.measuredHeights.set(p,c),r=!0)}}if(!r)return;Zs(e);let i=e.offsets[t]??0;e.windowEl.style.transform=`translate3d(0, ${Math.round(i)}px, 0)`;let o=i-s;e.container.scrollTop>0&&Math.abs(o)>=1&&Math.abs(o)<160&&(e.container.scrollTop=Math.max(0,e.container.scrollTop+o))})}function xl(e,t){if(e.kind==="section-gap")return`<div class="vrow-section-gap" data-vkey="${a(e.key)}"></div>`;if(e.kind==="section-head"){let l=`vsec-${e.section}`,v=e.isSolo?"is-last-in-section":"",p=e.hasItems?"is-has-items":"is-empty",c=e.isCollapsed?"is-collapsed":"";return`<div class="vrow-item vrow-section-head ${l} ${p} ${c} ${v}" data-vkey="${a(e.key)}">${e.html}</div>`}if(e.kind==="section-empty"){let l=`vsec-${e.section}`,v=e.isLastInSection?"is-last-in-section":"";return`<div class="vrow-item vrow-section-empty ${l} ${v}" data-vkey="${a(e.key)}">${e.html}</div>`}let n=Math.min(e.depth,6),s="";for(let l=0;l<n;l++)s+='<span class="vtree-guide" aria-hidden="true"></span>';let r=Ml(e.task,t,{depth:e.depth,hasChildren:e.hasChildren,isExpanded:e.isExpanded,isTreeSection:e.isTreeSection,showEnteredWait:e.showEnteredWait,parentInSameSection:e.parentInSameSection}),i=`vsec-${e.section}`,o=e.isLastInSection?"is-last-in-section":"";return`
    <div class="vrow-item vrow-task-wrap ${i} ${o}" data-vkey="${a(e.key)}">
      <div class="vtree-indent-row">
        ${s}
        <div class="vtree-card-slot">${r}</div>
      </div>
    </div>
  `}function Tl(e,t){let n=e.target;if(!n)return;let s=n.closest("[data-section-select]");if(s){e.stopPropagation();let T=s.dataset.sectionSelect,M=t.sectionTaskIds[T]||[];t.callbacks.onToggleSectionSelection(M,s.checked);return}if(n.closest("[data-section-select-wrap]")){e.stopPropagation();return}let i=n.closest(".card-select-check");if(i){e.stopPropagation(),t.callbacks.onToggleTaskSelection(Number(i.dataset.taskId),i.checked,e.shiftKey,t.orderedVisibleTaskIds);return}if(n.closest(".card-select-wrap")){e.stopPropagation();return}let l=n.closest(".card-open-folder-btn");if(l){e.stopPropagation(),t.callbacks.onOpenTaskFolder(Number(l.dataset.taskId));return}let v=n.closest("[data-toggle-tree]");if(v){e.stopPropagation(),t.callbacks.onToggleTreeNode(Number(v.dataset.toggleTree));return}let p=n.closest(".card-force-wake");if(p){e.stopPropagation(),t.callbacks.onForceWake(Number(p.dataset.taskId));return}let c=n.closest(".card-archive-btn");if(c){e.stopPropagation(),t.callbacks.onArchiveTask(Number(c.dataset.taskId),c.dataset.nextArchived==="true");return}let m=n.closest(".card-approve-btn");if(m){e.stopPropagation(),t.callbacks.onApprovePlan(Number(m.dataset.taskId));return}let g=n.closest(".card-complete-manual-btn");if(g){e.stopPropagation(),t.callbacks.onCompleteManualTask(Number(g.dataset.taskId));return}let f=n.closest(".card-retry-btn");if(f){e.stopPropagation(),t.callbacks.onRetryTask(Number(f.dataset.taskId));return}let R=n.closest(".card-start-now-btn");if(R){e.stopPropagation(),t.callbacks.onStartTaskNow(Number(R.dataset.taskId));return}if(n.closest("#expandAllMainTreeBtn")){e.stopPropagation(),t.callbacks.onSetTreeCollapsedAll(t.mainParentIds,!1);return}if(n.closest("#collapseAllMainTreeBtn")){e.stopPropagation(),t.callbacks.onSetTreeCollapsedAll(t.mainParentIds,!0);return}if(n.closest("#expandAllArchivedTreeBtn")){e.stopPropagation(),t.callbacks.onSetTreeCollapsedAll(t.archivedParentIds,!1);return}if(n.closest("#collapseAllArchivedTreeBtn")){e.stopPropagation(),t.callbacks.onSetTreeCollapsedAll(t.archivedParentIds,!0);return}if(n.closest("#bulkArchiveDoneBtn")){e.stopPropagation();let T=[...t.doneIds];if(T.length===0)return;(async()=>await Fe(`确定将当前看板中全部 ${T.length} 条已完成工单（含其关联子单）归档吗？`,"批量归档已完成工单","确认归档")&&t.callbacks.onBulkArchiveDone(T))();return}if(n.closest('[data-action="toggle-archived-section"]')){t.callbacks.onToggleArchivedSection();return}let W=n.closest(".task-row-card");if(W&&W.dataset.taskId){let T=Number(W.dataset.taskId);if(e.ctrlKey||e.metaKey){e.preventDefault(),t.callbacks.onToggleTaskSelection(T,!t.ctx.selectedTaskIds.has(T),!1,t.orderedVisibleTaskIds);return}t.callbacks.onSelectTask(T)}}function Il(e,t){let n=e.target;if(n&&!(e.key!=="Enter"&&e.key!==" ")){if(n.dataset.action==="toggle-archived-section"){e.preventDefault(),t.callbacks.onToggleArchivedSection();return}n.classList.contains("task-row-card")&&n.dataset.taskId&&(e.preventDefault(),t.callbacks.onSelectTask(Number(n.dataset.taskId)))}}function di(e,t){let n=[],s=(r,i)=>{for(let o of r){let l=o.children.length>0,v=!t.has(o.task.id);n.push({node:o,depth:i,hasChildren:l,isExpanded:v}),l&&v&&s(o.children,i+1)}};return s(e,0),n}function ci(e,t){let n=t[String(e.id)]||e.updatedAtUtc||e.createdAtUtc,s=new Date(n).getTime();return Number.isFinite(s)?s:0}function ui(e,t="asc"){let n=new Map(e.map(c=>[c.id,c])),s=new Map,r=[];for(let c of e)if(c.parentTaskId&&n.has(c.parentTaskId)&&c.parentTaskId!==c.id){let m=s.get(c.parentTaskId)||[];m.push(c),s.set(c.parentTaskId,m)}else r.push(c);let i=t==="desc"?(c,m)=>m.id-c.id:(c,m)=>c.id-m.id;r.sort(i);for(let c of s.values())c.sort((m,g)=>m.id-g.id);let o=new Set,l=(c,m)=>{o.add(c.id);let g=s.get(c.id)||[],f=[];for(let R of g)o.has(R.id)||f.push(l(R,!0));return{task:c,children:f,parentInSameSection:m}},v=r.map(c=>l(c,!1)),p=e.filter(c=>!o.has(c.id)).sort(i);for(let c of p)o.has(c.id)||v.push(l(c,!1));return v}function pi(e){let t=[],n=s=>{for(let r of s)r.children.length>0&&(t.push(r.task.id),n(r.children))};return n(e),t}function Ml(e,t,n){let s=t.blockingSchedulesByTaskId.get(e.id)||[],r=e.executionMode==="Manual",i=e.status==="Waiting"&&e.waitKind==="HumanAction",o=e.executionMode==="Workflow"||!!(e.workflowId||e.workflowRunId),l=e.status==="Waiting"&&e.waitKind==="WorkflowApproval",v=e.status==="Waiting"&&e.waitKind==="UserPaused",p=t.boardState.workflowRunStatusByTaskId?.[String(e.id)],c=t.sessionActivities[String(e.id)],m=o&&(p==="WaitingVerify"||c?.kind==="WaitingTest"),g=o&&(p==="WaitingMerge"||c?.kind==="WaitingMerge"),f=o&&(l||m||g||p==="WaitingApproval"||p==="WaitingVerify"||p==="WaitingMerge"||c?.kind==="WaitingTest"||c?.kind==="WaitingMerge"||c?.kind==="WaitingDispatch"||e.status==="Running"&&!e.sessionId),R=f||v||r?!1:t.staleSet.has(e.id),W=(f||v||r)&&c&&(c.kind==="SuspectedStale"||c.kind==="SessionNotFound")?void 0:c,T=t.unreadCounts[String(e.id)]||0,M=t.boardState.snapshot.attachmentCounts?.[String(e.id)]||0,C=t.boardState.snapshot.mergeLockTaskId===e.id,x=t.testRunByTaskMap.get(e.id),D=v?"card-st-UserPaused":i?"card-st-HumanAction":`card-st-${e.status}`,I=e.status==="Failed"?"task-key-err":e.status==="PlanReady"||l||i?"task-key-warn":"",B=s.length>0?"card-schedule-warn":"",L=e.isArchived?"card-is-archived":"",h=t.selectedTaskIds.has(e.id),H=h?"card-is-selected":"",F="";n.isTreeSection&&(n.hasChildren?F=`
        <button type="button" class="tree-toggle-btn" data-toggle-tree="${e.id}" aria-expanded="${n.isExpanded?"true":"false"}" title="${n.isExpanded?"收起子单":"展开子单"}">
          ${ge(n.isExpanded?"chevron-down":"chevron-right",14)}
        </button>
      `:F='<span class="tree-toggle-spacer" aria-hidden="true"></span>');let z="";if(e.status==="Failed"&&e.lastError){let q=Zn(e.lastError);q?.isTransientNetwork?z=`<div class="row-excerpt row-excerpt-warn" title="${a(q.hint)}">🌐 ${a(q.label)}（代码无异常）：${a(e.lastError)}</div>`:z=`<div class="row-excerpt row-excerpt-err" title="${a(e.lastError)}">${q?`[${a(q.label)}] `:""}${a(e.lastError)}</div>`}else if(e.status==="PlanReady"&&e.planSummary)z=`<div class="row-excerpt row-excerpt-warn" title="${a(e.planSummary)}">${a(e.planSummary)}</div>`;else if(i&&e.description){let q=e.description.split(/\r?\n/).map(d=>d.replace(/^[#>*\-\s]+/,"").trim()).find(Boolean);q&&(z=`<div class="row-excerpt row-excerpt-warn" title="${a(q)}">${a(q)}</div>`)}let G=[];if(n.showEnteredWait){let q=t.statusEnteredAtByTask[String(e.id)]||e.updatedAtUtc||e.createdAtUtc,d=Math.max(0,(Date.now()-new Date(q).getTime())/1e3);G.push(`
      <span class="telemetry-pill ${e.status==="Failed"?"is-err":"is-warn"}" title="进入当前状态时间">
        ${ge("clock",12)}
        <span data-live-since="${a(q)}" data-live-prefix="已等待 ">已等待 ${a(Ke(d))}</span>
      </span>
    `)}if(e.status==="Waiting")if(v){let q=e.waitReason?e.waitReason.length>22?`${e.waitReason.slice(0,22)}…`:e.waitReason:"待恢复续跑";G.push(`
        <span class="telemetry-pill is-paused" title="${a(e.waitReason||"工单已休眠，恢复全部后自动续跑")}">
          ${ge("moon",12)}
          <span>💤 已休眠 · ${a(q)}</span>
        </span>
      `)}else if(l)G.push(`
        <span class="telemetry-pill is-warn" title="${a(e.waitReason||"工作流挂起等待人工审批")}">
          ${ge("check",12)}
          <span>待人工审批</span>
        </span>
      `);else if(i)G.push(`
        <span class="telemetry-pill is-warn" title="人工参与工单已就绪，请打开详情查看操作指引并确认完成">
          ${ge("check",12)}
          <span>👤 待人工处理</span>
        </span>
      `);else{let q=e.waitingForTaskIds?.length?e.waitingForTaskIds.map(d=>`#${d}`).join(","):"信箱";G.push(`
        <span class="telemetry-pill is-wait" title="${a(e.waitReason||"协作挂起等待")}">
          ${ge("clock",12)}
          <span>等 ${a(q)} · ${a(ss(e.waitTimeoutAtUtc))}</span>
        </span>
      `)}let $=cs(t.subtaskProgressMap.get(e.id),"row");if($&&G.push($),e.status==="MergeQueued"){let q=t.activeMerge&&t.activeMerge.taskId===e.id?t.activeMerge:null,d=t.mergeEntryByTaskMap.get(e.id),u=us(q,d,x);u&&G.push(`<div class="row-progress-slot">${u}</div>`)}else{let q=Nn(x,e.status,!0);q&&G.push(`<div class="row-progress-slot">${q}</div>`)}let P=Pl(W,R);P&&G.push(P);let w=[];e.parentTaskId&&!n.parentInSameSection&&w.push(`<span class="tag tag-parent" title="所属父工单 #${e.parentTaskId}">${ge("arrow-up",10)}#${e.parentTaskId}</span>`),T>0&&w.push(`<span class="tag tag-msg">${ge("mail",11)}<span>${T}</span></span>`),M>0&&w.push(`<span class="tag" title="含 ${M} 个附件">${ge("paperclip",11)}<span>${M}</span></span>`),e.requireWalkthrough?w.push(e.walkthroughDocPath?`<span class="tag tag-hash" title="已提交 Walkthrough：${a(e.walkthroughDocPath)}">${ge("check",11)}<span>WT</span></span>`:`<span class="tag tag-warn" title="完成前必须填写 Walkthrough 文档">${ge("file-text",11)}<span>需WT</span></span>`):e.walkthroughDocPath&&w.push(`<span class="tag" title="Walkthrough：${a(e.walkthroughDocPath)}">${ge("file-text",11)}<span>WT</span></span>`),C&&w.push(`<span class="tag tag-warn">${ge("lock",11)}<span>合并锁</span></span>`);for(let q of s)w.push(`<span class="tag tag-err" title="${a(q.overlapWarningMessage||"")}">${ge("alert",11)}<span>阻塞:${a(q.name)}</span></span>`);if(r&&w.push('<span class="tag tag-manual" title="人工参与工单：不自动调度 AI，需人工处理并确认完成">👤 人工参与</span>'),e.executionMode==="PlanOnly"&&e.status!=="PlanReady"&&w.push('<span class="tag tag-plan">仅Plan</span>'),o){let q=yt(e.workflowId)||"Workflow";w.push(`<span class="tag tag-wf" title="工作流：${a(e.workflowId||"Workflow")}${e.workflowRunId?` (${a(e.workflowRunId)})`:""}">WF:${a(q)}</span>`),m?w.push('<span class="tag tag-plan">Verify步骤</span>'):g?w.push('<span class="tag tag-plan">Merge步骤</span>'):!l&&e.workflowRunId&&e.status==="Running"&&!e.sessionId&&w.push('<span class="tag">流程调度中</span>')}e.dependencyIds?.length&&["Draft","Blocked","Queued"].includes(e.status)&&w.push(`<span class="tag">前置 ${e.dependencyIds.slice(0,2).map(q=>`#${q}`).join(",")}${e.dependencyIds.length>2?"…":""}</span>`),e.mergedCommitHash&&(e.status==="Done"||e.isArchived)?w.push(`<span class="tag tag-hash">${a(dt(e.mergedCommitHash))}</span>`):e.deliveredBranchHash&&(e.status==="Done"||e.isArchived)&&w.push(`<span class="tag tag-branch">分支@${a(dt(e.deliveredBranchHash))}</span>`);let j=(e.tagIds||[]).map(q=>t.tagById.get(q)).filter(q=>!!q);for(let q of j.slice(0,2))w.push(`<span class="tag tag-custom" style="border-color:${a(q.color)};color:${a(q.color)};">${a(q.name)}</span>`);j.length>2&&w.push(`<span class="tag">+${j.length-2}</span>`);let k=[];return k.push(`<button type="button" class="btn btn-ghost btn-xs card-open-folder-btn" data-task-id="${e.id}" title="打开工单 #${e.id} 文件空间">${ge("folder",12)}</button>`),!e.isArchived&&El(e,t)&&k.push(`<button type="button" class="btn btn-primary btn-xs card-start-now-btn" data-task-id="${e.id}" title="立即开始执行">${ge("play",11)}<span>立即执行</span></button>`),!e.isArchived&&(e.status==="Failed"||e.status==="Cancelled")&&k.push(`<button type="button" class="btn btn-primary btn-xs card-retry-btn" data-task-id="${e.id}">${ge("rotate-ccw",11)}<span>重新激活</span></button>`),!e.isArchived&&e.status==="PlanReady"&&k.push(`<button type="button" class="btn btn-success btn-xs card-approve-btn" data-task-id="${e.id}">${ge("check",11)}<span>批准开工</span></button>`),!e.isArchived&&i&&k.push(`<button type="button" class="btn btn-success btn-xs card-complete-manual-btn" data-task-id="${e.id}" title="快速确认该人工参与工单已完成（点击卡片可查看完整操作说明、填写备注或拉起 AI 协助会话）">${ge("check",11)}<span>确认完成</span></button>`),!e.isArchived&&e.status==="Waiting"&&e.waitKind!=="WorkflowApproval"&&e.waitKind!=="UserPaused"&&e.waitKind!=="HumanAction"&&k.push(`<button type="button" class="btn btn-warn btn-xs card-force-wake" data-task-id="${e.id}">${ge("zap",11)}<span>唤醒</span></button>`),!e.isArchived&&(e.status==="Done"||e.status==="Cancelled")&&k.push(`<button type="button" class="btn btn-ghost btn-xs card-archive-btn" data-task-id="${e.id}" data-next-archived="true" title="归档此工单">${ge("archive",12)}<span>归档</span></button>`),e.isArchived&&k.push(`<button type="button" class="btn btn-xs card-archive-btn" data-task-id="${e.id}" data-next-archived="false" title="取消归档并恢复回看板">${ge("archive-restore",12)}<span>恢复</span></button>`),`
    <article class="task-row-card ${D} ${B} ${L} ${H}" data-task-id="${e.id}" tabindex="0">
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
          ${z}
        </div>
      </div>
      <div class="row-center">
        ${G.join("")}
      </div>
      <div class="row-right">
        <div class="row-meta">${w.join("")}</div>
        <span class="row-model-hint" title="${r?`优先级 P${e.priority} · 人工参与（不自动调度 AI）`:`优先级 P${e.priority} · 模型 ${a(e.model)}`}">P${e.priority} · ${r?"人工参与":a(e.model)}</span>
        ${k.length>0?`<div class="row-actions">${k.join("")}</div>`:""}
      </div>
    </article>
  `}function Bl(e,t){let n=new Map;if(t){for(let[r,i]of Object.entries(t)){let o=Number(r);Number.isFinite(o)&&i&&i.totalCount>0&&n.set(o,i)}return n}let s=new Map;for(let r of e){if(!r.parentTaskId)continue;let i=s.get(r.parentTaskId)||[];i.push(r),s.set(r.parentTaskId,i)}for(let[r,i]of s.entries()){let o=ds(i);o&&n.set(r,o)}return n}function El(e,t){if(e.status!=="Queued"||e.executionMode==="Manual"||t.boardState.snapshot.activeSlotCount>=t.boardState.snapshot.maxConcurrency)return!1;let n=e.dependencyIds||[];for(let s of n){let r=t.taskById.get(s);if(r&&r.status!=="Done"&&r.status!=="Cancelled")return!1}return!0}function Pl(e,t){let n=e?.detail?` title="${a(e.detail)}"`:"";switch(e?.kind){case"WaitingTest":return`<span class="tag tag-wait"${n}>${ge("flask",11)}<span>等待测试</span></span>`;case"WaitingMerge":return`<span class="tag tag-wait"${n}>${ge("git-merge",11)}<span>等待合入</span></span>`;case"WaitingCollab":return`<span class="tag tag-wait"${n}>${ge("clock",11)}<span>等待协作</span></span>`;case"WaitingDispatch":return`<span class="tag tag-wait"${n}>${ge("clock",11)}<span>等待派发</span></span>`;case"SubagentActive":{let s=e.runningSubagentCount>0?`(${e.runningSubagentCount})`:e.subagentCount>0?`(${e.subagentCount})`:"";return`<span class="tag tag-branch"${n}>${ge("bot",11)}<span>子代理${s}</span></span>`}case"SessionNotFound":return`<span class="tag tag-err"${n}>${ge("alert",11)}<span>会话失联</span></span>`;case"SuspectedStale":return`<span class="tag tag-err"${n}>${ge("alert",11)}<span>疑卡住</span></span>`;default:return t?`<span class="tag tag-err">${ge("alert",11)}<span>疑卡住</span></span>`:""}}var ea=[{key:"active",label:"活跃执行槽",color:"var(--info)",strokeWidth:2.1,swatchClass:"legend-swatch",pick:e=>e.activeExecutionCount},{key:"test",label:"测试并发槽",color:"var(--purple)",strokeWidth:2.1,swatchClass:"legend-swatch",pick:e=>e.activeTestCount??0},{key:"testQueued",label:"测试排队长度",color:"var(--accent)",strokeWidth:2,dashArray:"4 3",swatchClass:"legend-swatch legend-swatch-dashed",pick:e=>e.queuedTestCount??0},{key:"waiting",label:"协作等待",color:"var(--orange)",strokeWidth:1.9,dashArray:"6 3",swatchClass:"legend-swatch legend-swatch-dashed",pick:e=>e.waitingCount},{key:"merge",label:"合并队列",color:"var(--cyan)",strokeWidth:1.9,dashArray:"3 2.5",swatchClass:"legend-swatch legend-swatch-dotted",pick:e=>e.mergeQueuedCount},{key:"planReady",label:"待审核",color:"var(--warn)",strokeWidth:1.8,dashArray:"9 3 2 3",swatchClass:"legend-swatch legend-swatch-dashed",pick:e=>e.planReadyCount}],ta=[6e4,2*6e4,5*6e4,10*6e4,15*6e4,30*6e4,60*6e4,2*36e5,6*36e5,12*36e5,24*36e5],na=80,cn=new Set,kt="full",gi="",hi=0,vi=0,et=0,ut=0,sa=0,zn=null;function Kn(e){return e>=1e6?`${(e/1e6).toFixed(2)}M`:e>=1e3?`${(e/1e3).toFixed(1)}k`:String(e)}function Cl(e){if(!e||e.totalEntries<=0)return"";let t=(e.byModel||[]).slice(0,3).map(r=>`<span class="badge badge-muted" title="输入 ${(r.inputTokens??0).toLocaleString()} / 输出 ${(r.outputTokens??0).toLocaleString()} / 缓存 ${(r.cachedTokens??0).toLocaleString()}">${a(r.key)}: ${Kn(r.totalTokens??0)}</span>`).join(" "),n=(e.byPhase||[]).slice(0,3).map(r=>`<span class="badge badge-info">${a(r.key)} (${r.entryCount})</span>`).join(" "),s=e.totalEstimatedCostUsd>0?`<span class="tl-kpi-item">估算费用 <strong style="color:var(--ok);">$${e.totalEstimatedCostUsd.toFixed(4)}</strong></span>`:"";return`
    <section class="tl-kpi-strip" id="tlLedgerStrip" aria-label="Token 与费用台账">
      <div class="tl-kpi-items" style="flex-wrap:wrap;">
        <span class="tl-kpi-item">台账记录 <strong>${e.totalEntries}</strong> <span class="text-faint">(${e.distinctTaskCount} 单)</span></span>
        <span class="tl-kpi-item">累计 Token <strong style="color:var(--accent);">${Kn(e.totalTokens)}</strong> <span class="text-faint">(入 ${Kn(e.totalInputTokens)} / 出 ${Kn(e.totalOutputTokens)}${e.totalCachedTokens>0?` / 缓存 ${Kn(e.totalCachedTokens)}`:""})</span></span>
        ${s}
        ${t?`<span class="tl-kpi-item" style="gap:4px;"><span class="text-faint">模型:</span> ${t}</span>`:""}
        ${n?`<span class="tl-kpi-item" style="gap:4px;"><span class="text-faint">阶段:</span> ${n}</span>`:""}
      </div>
    </section>
  `}var Ll=[{key:"24h",label:"24小时"},{key:"today",label:"今天"},{key:"7d",label:"7天"},{key:"30d",label:"30天"},{key:"all",label:"全部"}];function Al(e,t,n){let s=Math.max(6e4,t-e),r=Math.max(3,Math.min(10,Math.floor(n/108))),i=s/r,o=ta[ta.length-1];for(let c of ta)if(c>=i){o=c;break}let l=s>=16*36e5||new Date(e).getDate()!==new Date(t).getDate(),v=Math.ceil(e/o)*o,p=[];for(let c=v;c<=t;c+=o){let m=(c-e)/s*100;m>=0&&m<=100&&p.push({ms:c,pct:m,label:ns(c,l)})}return(p.length===0||p[0].pct>14)&&p.unshift({ms:e,pct:0,label:ns(e,l)}),p[p.length-1].pct<86&&p.push({ms:t,pct:100,label:ns(t,l)}),p}function yi(e,t,n,s){zn&&(zn.disconnect(),zn=null),e.className="timeline-page";let r=Array.isArray(n)?n:[],i=Array.isArray(t?.tasks)?t.tasks:[],o=new Map(r.map(U=>[U.id,U])),l=new Date(t.windowStartUtc).getTime(),v=Math.max(l+6e4,new Date(t.windowEndUtc).getTime()),p=`${s.rangePreset}|${s.includeArchived}`;gi!==p||ut<=et||et<l-12e4||ut>v+3e5?(gi=p,et=l,ut=v):Math.abs(ut-vi)<9e4&&Math.abs(et-hi)<9e4?(et=l,ut=v):(et=Math.max(l,Math.min(et,v-6e4)),ut=Math.min(v,Math.max(et+6e4,ut))),hi=l,vi=v;let c=t.excludedArchivedTaskCount??0,m=Ll.map(U=>`
    <button type="button" class="view-btn ${s.rangePreset===U.key?"active":""}" data-tl-range="${U.key}">${U.label}</button>
  `).join(""),g=s.includeArchived?'<button type="button" class="btn btn-xs tl-archive-toggle is-active" id="tlToggleArchivedBtn" title="当前已纳入已归档工单，点击排除">含已归档</button>':`<button type="button" class="btn btn-xs tl-archive-toggle" id="tlToggleArchivedBtn" title="点击将历史已归档工单纳入统计">不含归档${c>0?` (${c})`:""}</button>`,f=ea.map(U=>`
      <button type="button" class="legend-item legend-toggle ${cn.has(U.key)?"is-hidden":""}" data-series-toggle="${U.key}" title="点击开关该曲线">
        <i class="${U.swatchClass}" style="border-top-color:${U.color};"></i>
        <span>${a(U.label)}</span>
      </button>
    `).join(""),R=["Queued","Planning","PlanReady","Running","Waiting","MergeQueued","Failed"].map(U=>`
    <span class="legend-item">
      <i class="legend-dot" style="background:${mn[U]};"></i>
      ${a(st[U])}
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
  `;let W=e.querySelector("#tlWorkspace"),T=e.querySelector("#tlChartBand"),M=e.querySelector("#tlYAxisCol"),C=e.querySelector("#tlChartWrap"),x=e.querySelector("#tlTopAxisTrack"),D=e.querySelector("#tlTopTicks"),I=e.querySelector("#tlBottomTicks"),B=e.querySelector("#tlScroll"),L=e.querySelector("#tlRowsHost"),h=e.querySelector("#tlCrosshairLine"),H=e.querySelector("#tlCrosshairPill"),F=e.querySelector("#tlChartTooltip"),z=Date.now(),G=t.concurrencySeries||[],$=G.map(U=>new Date(U.atUtc).getTime()),P=[],w=()=>x.getBoundingClientRect(),j=()=>window.innerWidth<=640?60:44,k=()=>{let U=Math.max(240,x.clientWidth||640);P=Al(et,ut,U);let te=P.map((Y,ie)=>`<span class="tl-tick-label ${ie===0&&Y.pct<4?"is-first":ie===P.length-1&&Y.pct>96?"is-last":""}" style="left:${Y.pct.toFixed(3)}%;">${a(Y.label)}</span>`).join("");D.innerHTML=te,I.innerHTML=te},q=()=>{if(kt==="collapsed")return;let U=Math.max(240,Math.floor(C.clientWidth||x.clientWidth||640)),te=kt==="mini"?64:154,Y=10,pe=Math.max(24,te-Y-8),J=Math.max(1,ut-et),Z=ea.filter(Se=>!cn.has(Se.key)),de=G.reduce((Se,Ee)=>Math.max(Se,Ee.activeExecutionCount,Ee.activeTestCount??0,Ee.queuedTestCount??0,Ee.waitingCount,Ee.mergeQueuedCount,Ee.planReadyCount),0),X=Math.max(t.maxConcurrency+1,(t.maxConcurrentTestRuns??0)+1,de+1,2),le=Se=>(Se-et)/J*U,ee=Se=>Y+pe-Se/X*pe;M.innerHTML=`<span>${X}</span>${kt==="full"?`<span>${Math.round(X/2)}</span>`:""}<span>0</span>`;let re=pe/X,ae=Math.min(3.2,Math.max(1.8,re*.22)),oe=Y+2,fe=Y+pe-1.5,ke=new Map;for(let Se of Z)ke.set(Se.key,new Array(G.length));for(let Se=0;Se<G.length;Se++){let Ee=G[Se],N=new Map;for(let ne of Z){let ye=ne.pick(Ee),he=N.get(ye)||[];he.push(ne),N.set(ye,he)}for(let[ne,ye]of N.entries()){let he=ee(ne),Ae=ye.length;for(let _e=0;_e<Ae;_e++){let ot=he;Ae>1?ot=ne===0?fe-(Ae-1-_e)*ae:he+(_e-(Ae-1)/2)*ae:ne===0&&(ot=fe),ke.get(ye[_e].key)[Se]=Math.max(oe,Math.min(fe,ot))}}}let ve=Se=>{if(G.length===0)return"";let Ee=ke.get(Se.key);if(!Ee||Ee.length===0)return"";let N=`M ${le($[0]).toFixed(1)} ${Ee[0].toFixed(1)}`;for(let ne=1;ne<G.length;ne++){let ye=Ee[ne-1].toFixed(1),he=le($[ne]).toFixed(1),Ae=Ee[ne].toFixed(1);N+=` L ${he} ${ye} L ${he} ${Ae}`}return N},Me=()=>{if(G.length===0||cn.has("active"))return"";let Se=`M ${le($[0]).toFixed(1)} ${ee(G[0].activeExecutionCount).toFixed(1)}`;for(let ye=1;ye<G.length;ye++){let he=ee(G[ye-1].activeExecutionCount).toFixed(1),Ae=le($[ye]).toFixed(1),_e=ee(G[ye].activeExecutionCount).toFixed(1);Se+=` L ${Ae} ${he} L ${Ae} ${_e}`}let Ee=le($[G.length-1]).toFixed(1),N=le($[0]).toFixed(1),ne=(Y+pe).toFixed(1);return`${Se} L ${Ee} ${ne} L ${N} ${ne} Z`},xe=P.map(Se=>{let Ee=Se.pct/100*U;return`<line x1="${Ee.toFixed(1)}" y1="${Y}" x2="${Ee.toFixed(1)}" y2="${(Y+pe).toFixed(1)}" stroke="currentColor" stroke-opacity="0.07" stroke-width="1" />`}).join(""),Ce=[0,Math.round(X/2),X].filter((Se,Ee,N)=>N.indexOf(Se)===Ee).map(Se=>{let Ee=ee(Se);return`<line x1="0" y1="${Ee.toFixed(1)}" x2="${U}" y2="${Ee.toFixed(1)}" stroke="currentColor" stroke-opacity="0.1" stroke-width="1" />`}).join(""),Ue=ee(t.maxConcurrency),Le=Me(),Ve=Z.map(Se=>{let Ee=ve(Se);if(!Ee)return"";let N=Se.dashArray?` stroke-dasharray="${Se.dashArray}"`:"";return`<path d="${Ee}" fill="none" stroke="${Se.color}" stroke-width="${Se.strokeWidth}"${N} stroke-linejoin="round" stroke-linecap="round" />`}).join("");C.innerHTML=`
      <svg width="${U}" height="${te}" viewBox="0 0 ${U} ${te}" class="concurrency-svg" preserveAspectRatio="none">
        ${Ce}
        ${xe}
        <line x1="0" y1="${Ue.toFixed(1)}" x2="${U}" y2="${Ue.toFixed(1)}" stroke="#f26874" stroke-dasharray="5 4" stroke-width="1.2" />
        ${Le?`<path d="${Le}" fill="rgba(94,139,255,0.14)" />`:""}
        ${Ve}
      </svg>
    `},d=()=>{let U=i.length;if(U===0){L.style.paddingTop="0px",L.style.paddingBottom="0px",L.innerHTML='<div class="empty-col" style="padding:36px;">当前筛选时间窗口内暂无工单阶段记录。</div>';return}let te=j(),Y=Math.max(1,ut-et),ie=U>na,pe=0,J=U;if(ie){let X=B.clientHeight||480,le=Math.ceil(X/te);pe=Math.max(0,Math.floor(B.scrollTop/te)-8),J=Math.min(U,pe+le+16),L.style.paddingTop=`${pe*te}px`,L.style.paddingBottom=`${Math.max(0,U-J)*te}px`}else L.style.paddingTop="0px",L.style.paddingBottom="0px";let Z=P.map(X=>`<span class="gantt-gridline" style="left:${X.pct.toFixed(3)}%;"></span>`).join(""),de=i.slice(pe,J);L.innerHTML=de.map(X=>{let le=(X.tagIds||[]).slice(0,1).map(ae=>{let oe=o.get(ae);return oe?`<span class="tag tag-custom" style="border-color:${a(oe.color)};color:${a(oe.color)};">${a(oe.name)}</span>`:""}).join(""),ee=(X.spans||[]).map(ae=>{let oe=new Date(ae.startedAtUtc).getTime(),fe=ae.endedAtUtc?new Date(ae.endedAtUtc).getTime():z;if(fe<=et||oe>=ut)return"";let ke=Math.max(et,oe),ve=Math.min(ut,fe);if(ve<=ke)return"";let Me=(ke-et)/Y*100,xe=Math.max(.45,(ve-ke)/Y*100),Ce=mn[ae.status]||"#64748b",Ue=Math.max(0,(fe-oe)/1e3),Le=`${st[ae.status]||ae.status}（第 ${ae.attempt} 次）
${De(ae.startedAtUtc)} ~ ${ae.endedAtUtc?De(ae.endedAtUtc):"进行中"}
耗时：${Ke(Ue)}${ae.note?`
说明：${ae.note}`:""}`;return`<div class="gantt-seg" style="left:${Me.toFixed(3)}%;width:${xe.toFixed(3)}%;background:${Ce};" title="${a(Le)}"></div>`}).join(""),re=X.currentStatus==="Failed"?"task-key-err":X.currentStatus==="PlanReady"?"task-key-warn":"";return`
        <div class="gantt-row" data-task-id="${X.taskId}">
          <div class="gantt-label">
            <div class="gantt-title-line">
              <span class="task-key task-key-sm ${re}">#${X.taskId}</span>
              <span class="gantt-title" title="${a(X.title)}">${a(X.title)}</span>
            </div>
            <div class="gantt-sub">
              <span class="status-badge st-${a(X.currentStatus)}" style="padding:1px 6px;font-size:10px;">${a(st[X.currentStatus]||X.currentStatus)}</span>
              ${le}
            </div>
          </div>
          <div class="gantt-track">
            ${Z}
            <div class="gantt-bar-wrap">${ee}</div>
          </div>
        </div>
      `}).join("")},u=()=>{k(),q(),d()},y=(U,te)=>{let Y=w(),ie=W.getBoundingClientRect();if(Y.width<=0)return;let pe=U-Y.left;if(pe<0||pe>Y.width){O();return}let J=Y.left-ie.left+pe,Z=(kt==="collapsed"?x:T).getBoundingClientRect().top-ie.top,de=B.getBoundingClientRect().bottom-ie.top;h.style.top=`${Math.max(0,Math.round(Z))}px`,h.style.height=`${Math.max(0,Math.round(de-Z))}px`,h.style.transform=`translateX(${J.toFixed(1)}px)`,h.classList.remove("hidden");let X=pe/Y.width,le=et+X*(ut-et);H.textContent=Is(le);let ee=Math.max(58,Math.min(Y.width-58,pe));if(H.style.left=`${ee.toFixed(0)}px`,H.classList.remove("hidden"),te&&G.length>0&&kt!=="collapsed"){let re=0;for(let xe=0;xe<$.length&&$[xe]<=le;xe++)re=xe;let ae=G[re],oe=ea.map(xe=>`
        <div class="chart-tooltip-row" ${cn.has(xe.key)?'style="opacity:0.4;"':""}>
          <span class="chart-tooltip-name"><i class="legend-dot" style="background:${xe.color};"></i>${a(xe.label)}</span>
          <span class="chart-tooltip-val">${xe.pick(ae)}</span>
        </div>
      `).join("");F.innerHTML=`
        <div class="chart-tooltip-time">${a(Is(le))}</div>
        ${oe}
      `,F.classList.remove("hidden");let fe=F.offsetWidth||180,ke=T.getBoundingClientRect().top-ie.top+8,ve=J+12,Me=ve+fe>ie.width-8?Math.max(8,J-fe-12):ve;F.style.top=`${Math.round(ke)}px`,F.style.left=`${Math.round(Me)}px`}else F.classList.add("hidden")},O=()=>{h.classList.add("hidden"),H.classList.add("hidden"),F.classList.add("hidden")},_=(U,te=.5)=>{let Y=Math.max(6e4,v-l),ie=ut-et,pe=Math.min(Y,6e4),J=Math.max(pe,Math.min(Y,ie*U)),de=et+ie*te-J*te,X=de+J;de<l&&(de=l,X=Math.min(v,de+J)),X>v&&(X=v,de=Math.max(l,X-J)),et=de,ut=X,u()},b=()=>{et=l,ut=v,u()},E=e.querySelector("#tlToggleArchivedBtn");E&&(E.onclick=()=>s.onToggleIncludeArchived()),e.querySelectorAll("[data-tl-range]").forEach(U=>{U.onclick=()=>{let te=U.dataset.tlRange;te&&te!==s.rangePreset&&s.onChangeRangePreset(te)}}),e.querySelectorAll("[data-series-toggle]").forEach(U=>{U.onclick=()=>{let te=U.dataset.seriesToggle;cn.has(te)?(cn.delete(te),U.classList.remove("is-hidden")):(cn.add(te),U.classList.add("is-hidden")),q()}}),e.querySelectorAll("[data-chart-mode]").forEach(U=>{U.onclick=()=>{kt=U.dataset.chartMode||"full",e.querySelectorAll("[data-chart-mode]").forEach(te=>te.classList.toggle("active",te===U)),T.classList.toggle("is-mini",kt==="mini"),T.classList.toggle("is-collapsed",kt==="collapsed"),u()}}),e.querySelector("#tlZoomInBtn").onclick=()=>_(.6),e.querySelector("#tlZoomOutBtn").onclick=()=>_(1.65),e.querySelector("#tlZoomResetBtn").onclick=()=>b(),x.ondblclick=()=>b();let S=null,V=0,Q=0;x.onmousedown=U=>{S=U.clientX,V=et,Q=ut;let te=ie=>{if(S===null)return;let pe=Math.max(1,x.clientWidth),J=ie.clientX-S,Z=Q-V,de=-(J/pe)*Z,X=V+de,le=Q+de;X<l&&(X=l,le=l+Z),le>v&&(le=v,X=Math.max(l,v-Z)),et=X,ut=le,u()},Y=()=>{S=null,window.removeEventListener("mousemove",te),window.removeEventListener("mouseup",Y)};window.addEventListener("mousemove",te),window.addEventListener("mouseup",Y)};let se=(U,te)=>{if(te&&!U.ctrlKey&&!U.metaKey)return;U.preventDefault();let Y=w(),ie=Y.width>0?Math.max(0,Math.min(1,(U.clientX-Y.left)/Y.width)):.5;_(U.deltaY>0?1.35:.74,ie)};if(x.addEventListener("wheel",U=>se(U,!1),{passive:!1}),W.addEventListener("wheel",U=>se(U,!0),{passive:!1}),C.onmousemove=U=>y(U.clientX,!0),B.onmousemove=U=>y(U.clientX,!1),W.onmouseleave=()=>O(),L.onclick=U=>{let te=U.target.closest(".gantt-row");te&&te.dataset.taskId&&s.onSelectTask(Number(te.dataset.taskId))},B.onscroll=()=>{sa=B.scrollTop,i.length>na&&d()},u(),B.scrollTop=sa,i.length>na&&sa>0&&d(),typeof ResizeObserver<"u"){let U=Math.floor(x.clientWidth);zn=new ResizeObserver(()=>{let te=Math.floor(x.clientWidth);te>0&&Math.abs(te-U)>=6&&(U=te,u())}),zn.observe(x)}}var $i="agentboard.workflow.nodes.v1",vs="agentboard.workflow.clipboard.v1",Ut=null,aa=new Set,bi=!1;function en(e){return JSON.parse(JSON.stringify(e))}function Rl(e){if(!e||typeof e!="object")return!1;let t=e;return t.type===$i&&t.version===1&&Array.isArray(t.steps)&&t.steps.length>0}function oa(){for(let e of aa)try{e()}catch{}}function Si(e){if(aa.add(e),!bi&&typeof window<"u"){bi=!0;try{window.addEventListener("storage",t=>{t.key===vs&&(Ut=xi(),oa())})}catch{}}return()=>{aa.delete(e)}}function xi(){try{let e=window.localStorage.getItem(vs);if(!e)return null;let t=JSON.parse(e);return Rl(t)?t:null}catch{return null}}function Gn(){if(Ut)return Ut;let e=xi();return e&&(Ut=e),Ut}function Ti(){Ut=null;try{window.localStorage.removeItem(vs)}catch{}oa()}function Ii(e){Ut=en(e);try{window.localStorage.setItem(vs,JSON.stringify(Ut))}catch{}try{typeof navigator<"u"&&navigator.clipboard&&typeof navigator.clipboard.writeText=="function"&&navigator.clipboard.writeText(JSON.stringify(Ut,null,2)).catch(()=>{})}catch{}oa()}function Dl(e){let t=[],n=(s,r,i,o)=>{let l=(r||"").trim();l&&t.push({edgeKind:s,target:l,branchName:i,exitName:o})};n("next",e.next),n("onApprove",e.onApprove),n("onReject",e.onReject),n("onPass",e.onPass),n("onFail",e.onFail),n("onMergeFail",e.onMergeFail),n("onMaxIterations",e.onMaxIterations);for(let s of e.branches||[])n("decisionBranch",s.target,s.name);for(let[s,r]of Object.entries(e.exits||{}))n("subflowExit",r,void 0,s);return t}function Hl(e){let t=new Set,n=JSON.stringify(e),s=/\{\{\s*inputs\.([a-zA-Z0-9_-]+)/g,r;for(;(r=s.exec(n))!==null;)t.add(r[1]);let i=o=>{if(!o)return;let l=/\binputs\.([a-zA-Z0-9_-]+)/g,v;for(;(v=l.exec(o))!==null;)t.add(v[1])};for(let o of e){i(o.when);for(let l of o.parallelBranches||[])i(l.when)}return t}function ia(e,t,n){let s=new Set(t),r=(e.steps||[]).filter(M=>s.has(M.id));if(r.length===0)return null;let i=new Map,o=new Map;for(let M of r)i.set(M.id,0),o.set(M.id,[]);let l=[];for(let M of r)for(let C of Dl(M))s.has(C.target)?C.target!==M.id&&(o.get(M.id).push(C.target),i.set(C.target,(i.get(C.target)||0)+1)):kn(C.target)||l.push({fromStepId:M.id,edgeKind:C.edgeKind,branchName:C.branchName,exitName:C.exitName,originalTarget:C.target});let v=r.filter(M=>(i.get(M.id)||0)===0).map(M=>M.id),p=[],c=[...v],m=new Set(c),g=new Map(i);for(;c.length>0;){let M=c.shift();p.push(M);for(let C of o.get(M)||[]){let x=(g.get(C)||1)-1;g.set(C,x),x<=0&&!m.has(C)&&(m.add(C),c.push(C))}}for(let M of r)m.has(M.id)||p.push(M.id);let f=new Map(r.map(M=>[M.id,M])),R=p.map(M=>en(f.get(M))),W=Hl(R),T={};for(let M of W)e.inputs&&e.inputs[M]&&(T[M]=en(e.inputs[M]));return{type:$i,version:1,copiedAtUtc:new Date().toISOString(),sourceWorkflowRef:n||e.id||"draft",steps:R,referencedInputs:T,entryStepIds:v.length>0?v:[R[0].id],danglingEdges:l}}function wi(e){return e.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}function ki(e,t){if(t[e])return t[e];let n=e.indexOf("/");if(n>0){let s=e.slice(0,n);if(t[s])return`${t[s]}${e.slice(n)}`}return e}function Mi(e,t){let n=Object.keys(t).filter(o=>t[o]!==o);if(n.length===0)return e;n.sort((o,l)=>l.length-o.length);let s=new RegExp(`(\\{\\{\\s*steps\\.)(${n.map(wi).join("|")})(\\.|\\/|\\s*\\}\\})`,"g"),r=new RegExp(`(\\bsteps\\.)(${n.map(wi).join("|")})(\\.|\\/)`,"g"),i=(o,l)=>{if(typeof o=="string"){let v=o.replace(s,(p,c,m,g)=>`${c}${t[m]||m}${g}`);return l==="expression"&&(v=v.replace(r,(p,c,m,g)=>`${c}${t[m]||m}${g}`)),v}if(Array.isArray(o))return l==="stepIds"?o.map(v=>typeof v=="string"?ki(v,t):i(v)):o.map(v=>i(v));if(o&&typeof o=="object"){let v={};for(let[p,c]of Object.entries(o))p==="againstStepId"&&typeof c=="string"?v[p]=ki(c,t):v[p]=i(c,p);return v}return o};return i(e)}function Wl(e,t){let n=e.replace(/[^a-zA-Z0-9_-]/g,"_")||"step";if(!t.has(n))return t.add(n),n;let s=n.replace(/_\d+$/,""),r=2;for(;t.has(`${s}_${r}`);)r++;let i=`${s}_${r}`;return t.add(i),i}function Bi(e,t,n={}){let s=en(e);s.steps=s.steps||[],s.inputs=s.inputs||{};let r=new Set(s.steps.map(C=>C.id)),i=new Set(r),o=new Set(t.steps.map(C=>C.id)),l={};for(let C of t.steps)l[C.id]=Wl(C.id,i);let v={},p=(C,x,D,I,B)=>{let L=v[C]||[];L.push({fromStepId:C,edgeKind:x,branchName:I,exitName:B,originalTarget:D,suggestedTarget:r.has(D)?D:void 0}),v[C]=L},c=(C,x,D,I,B)=>{let L=(D||"").trim();if(L){if(kn(L))return L;if(o.has(L))return l[L];p(C,x,L,I,B)}},m=[];for(let C of t.steps){let x=Mi(en(C),l),D=l[C.id];if(x.id=D,x.next&&(x.next=c(D,"next",x.next)),x.onApprove&&(x.onApprove=c(D,"onApprove",x.onApprove)),x.onReject&&(x.onReject=c(D,"onReject",x.onReject)),x.onPass&&(x.onPass=c(D,"onPass",x.onPass)),x.onFail&&(x.onFail=c(D,"onFail",x.onFail)),x.onMergeFail&&(x.onMergeFail=c(D,"onMergeFail",x.onMergeFail)),x.onMaxIterations&&(x.onMaxIterations=c(D,"onMaxIterations",x.onMaxIterations)),Array.isArray(x.branches)&&(x.branches=x.branches.map(I=>({...I,target:c(D,"decisionBranch",I.target,I.name)||""}))),x.exits&&typeof x.exits=="object"){let I={};for(let[B,L]of Object.entries(x.exits)){let h=c(D,"subflowExit",L,void 0,B);h&&(I[B]=h)}x.exits=I}m.push(x)}let g=null,f=t.entryStepIds[0]?l[t.entryStepIds[0]]:m[0]?.id;if(n.anchorStepId&&f){let C=s.steps.find(x=>x.id===n.anchorStepId);if(C){let x=$t(C.kind);x==="agent"||x==="parallel"?(C.next=f,g=C.id):x==="approval"?(C.onApprove=f,g=C.id):(x==="verify"||x==="publish")&&(C.onPass=f,g=C.id)}}s.steps.push(...m),!s.entry&&f&&(s.entry=f);let R=[];for(let[C,x]of Object.entries(t.referencedInputs||{}))s.inputs[C]||(s.inputs[C]=en(x),R.push(C));let W=Object.entries(l).filter(([C,x])=>C!==x).length,T=Object.values(v).reduce((C,x)=>C+x.length,0),M=[`已粘贴 ${m.length} 个节点`];return W>0&&M.push(`重命名 ${W} 个冲突 ID`),R.length>0&&M.push(`自动导入 ${R.length} 个 inputs`),g&&M.push(`已接在 ${g} 后`),T>0&&M.push(`${T} 条外部悬空边待连线`),{nextDef:s,pastedStepIds:m.map(C=>C.id),renamedMap:l,importedInputNames:R,danglingByStep:v,anchoredFrom:g,summary:M.join(" · ")}}function Ei(e,t,n,s){let r=ia(e,t,e.id);if(!r||r.steps.length===0)return null;let i=new Set(r.steps.map(p=>p.id)),o=[],l=p=>{let c=p.toLowerCase().replace(/[^a-z0-9_-]/g,"_")||"done";return o.includes(c)||o.push(c),c},v=en(r.steps).map(p=>{let c=(m,g,f)=>{let R=(g||"").trim();return R?i.has(R)||kn(R)?R:l(f||(m==="onFail"||m==="onReject"?"fail":"done")):void 0};if(p.next&&(p.next=c("next",p.next)),p.onApprove&&(p.onApprove=c("onApprove",p.onApprove)),p.onReject&&(p.onReject=c("onReject",p.onReject)),p.onPass&&(p.onPass=c("onPass",p.onPass)),p.onFail&&(p.onFail=c("onFail",p.onFail)),p.onMergeFail&&(p.onMergeFail=c("onMergeFail",p.onMergeFail)),p.onMaxIterations&&(p.onMaxIterations=c("onMaxIterations",p.onMaxIterations)),p.exits&&typeof p.exits=="object"){let m={};for(let[g,f]of Object.entries(p.exits)){let R=c("subflowExit",f,g);R&&(m[g]=R)}p.exits=m}return Array.isArray(p.branches)&&(p.branches=p.branches.map(m=>{let g={...m,target:c("decisionBranch",m.target,m.name)||l(m.name||"done")};return delete g.startsNewRound,g})),p});return o.length===0&&o.push("done"),{schemaVersion:1,id:n,name:s||n,description:`从 ${e.id||"workflow"} 提取的子流程`,kind:"subflow",entry:r.entryStepIds[0]||v[0].id,maxTotalSteps:25,inputs:r.referencedInputs,exits:o,steps:v}}function Pi(e,t,n){let s=n.trim();if(!s||s===t)return e;let r={[t]:s},i=Mi(en(e),r);i.entry===t&&(i.entry=s),i.budgets?.onBudgetExceeded===t&&(i.budgets={...i.budgets,onBudgetExceeded:s});for(let o of i.steps||[]){if(o.id===t&&(o.id=s),o.next===t&&(o.next=s),o.onApprove===t&&(o.onApprove=s),o.onReject===t&&(o.onReject=s),o.onPass===t&&(o.onPass=s),o.onFail===t&&(o.onFail=s),o.onMergeFail===t&&(o.onMergeFail=s),o.onMaxIterations===t&&(o.onMaxIterations=s),Array.isArray(o.branches))for(let l of o.branches)l.target===t&&(l.target=s);if(o.exits)for(let l of Object.keys(o.exits))o.exits[l]===t&&(o.exits[l]=s)}return i}var Fl=[["artifact_exists","artifact_exists (产物存在)"],["required_outputs","required_outputs (必填产物)"],["verdict","verdict (审阅结论)"],["reviewer_independent","reviewer_independent (独立审阅)"],["test_passed","test_passed (测试通过)"],["workspace_clean","workspace_clean (工作区干净)"],["has_changes","has_changes (存在有效改动)"],["scope_compliant","scope_compliant (范围合规)"],["expression","expression (安全表达式)"]];function it(e){return e?e.trim().replace(/([a-z0-9])([A-Z])/g,"$1_$2").replace(/-/g,"_").toLowerCase():""}var qe=(e,t)=>e.map(([n,s])=>`<option value="${a(n)}"${t===n?" selected":""}>${a(s)}</option>`).join(""),Ye=(e,t,n,s,r={})=>`<label class="field"><span>${e}</span><input id="${t}" type="${r.type||"text"}"${r.cls?` class="${r.cls}"`:""} value="${a(String(n))}"${r.ph?` placeholder="${a(r.ph)}"`:""}${r.min!==void 0?` min="${r.min}"`:""}${r.max!==void 0?` max="${r.max}"`:""}${s?" disabled":""}/></label>`,je=(e,t,n,s,r="")=>`<label class="field"><span>${e}</span><select${t?` id="${t}"`:""}${r?` ${r}`:""}${s?" disabled":""}>${n}</select></label>`;function Dt(e,t,n){let s=(t||"").trim(),r=[["","— 未连接 —"]],i=new Set(["","$escalate","$fail"]);for(let o of e.steps||[])o.id!==n&&(i.add(o.id),r.push([o.id,o.title?`${o.id} (${o.title})`:o.id]));if(e.kind?.toLowerCase()==="subflow")for(let o of e.exits||[])i.add(o),r.push([o,`出口: ${o}`]);return r.push(["$escalate","$escalate (人工介入)"],["$fail","$fail (失败终止)"]),s&&!i.has(s)&&r.push([s,`${s} (未定义)`]),qe(r,s)}function Ci(e){let t=e.trim();if(t){if(/^\d+(\.\d+)?$/.test(t)){let n=Number(t);if(Number.isFinite(n))return n}return t}}function Li(e,t,n,s){let r=e||[],i=r.map(v=>`<span class="wf-skill-tag"><span>${a(v)}</span>${n?"":`<button type="button" class="wf-tag-x" data-rm-skill="${a(v)}" data-skill-prefix="${s}">×</button>`}</span>`).join(""),o=t.filter(v=>!r.includes(v.canonicalRef)&&!r.includes(v.bareId)),l=!n&&r.length<8?`<select class="wf-mini-select" data-add-skill="${s}"><option value="">+ 添加 Skill (${r.length}/8)…</option>${o.map(v=>`<option value="${a(v.canonicalRef)}">[${a(v.layer)}] ${a(v.name||v.bareId)} (${(v.byteLength/1024).toFixed(1)}KB)</option>`).join("")}</select><div class="wf-insp-row" style="margin-top:3px;"><input type="text" class="mono" data-add-custom-skill-input="${s}" placeholder="或输入动态模板如 {{inputs.skill}}" /><button type="button" class="btn btn-xs" data-add-custom-skill-btn="${s}">+ 模板</button></div>`:"";return`<div class="wf-skill-picker"><div class="wf-skill-chips">${i||'<span class="text-faint" style="font-size:11px;">未挂载 Skill</span>'}</div>${l}</div>`}function Ai(e,t,n){let s=e||{},r=t?" disabled":"";return`<div class="wf-insp-subbox"><label class="checkbox-inline"><input id="${n}KnowEnabled" type="checkbox"${s.enabled?" checked":""}${r}/><strong>启用仓库经验注入 (knowledge)</strong></label>`+(s.enabled?'<div class="wf-insp-row" style="margin-top:6px;">'+je("模式 (mode)",`${n}KnowMode`,qe([["","search (默认检索)"],["search","search (动态检索)"],["pinned","pinned (固定前缀缓存)"]],it(s.mode)),t)+je("范围 (scope)",`${n}KnowScope`,qe([["","repo (默认仓库)"],["repo","repo (仅仓库)"],["task","task (仅任务)"],["task_first","task_first (任务优先)"]],it(s.scope)),t)+'</div><div class="wf-insp-row">'+je("来源 (sourceKind)",`${n}KnowSource`,qe(["all","lesson","task","audit","workflow"].map(i=>[i,i]),s.sourceKind||"all"),t)+Ye("分类 (category)",`${n}KnowCategory`,s.category||"",t,{cls:"mono",ph:"如 architecture"})+'</div><div class="wf-insp-row">'+Ye("条数",`${n}KnowMaxItems`,s.maxItems??5,t,{type:"number",min:1,max:20})+Ye("字节",`${n}KnowMaxBytes`,s.maxBytes??2048,t,{type:"number",min:256,max:16384})+"</div>"+Ye("查询词 (query)",`${n}KnowQuery`,s.query||"",t,{ph:"默认按任务标题检索"}):"")+"</div>"}function ra(e,t,n){let s=t?" disabled":"",r=e.map((i,o)=>{let l=it(i.kind||"artifact_exists")||"artifact_exists",v="";if(l==="artifact_exists")v=`<input type="text" class="mono" data-ck-field="artifactPath" data-ck-idx="${o}" value="${a(i.artifactPath||"")}" placeholder="artifactPath (如 plan.md)"${s}/><div class="wf-insp-row"><select data-ck-field="pathScope" data-ck-idx="${o}"${s}>${qe([["","scope: storage"],["workspace","workspace"],["auto","auto"]],it(i.pathScope))}</select><label class="checkbox-inline"><input type="checkbox" data-ck-field="nonEmpty" data-ck-idx="${o}"${i.nonEmpty?" checked":""}${s}/>非空</label></div><div class="wf-insp-row"><input type="number" min="0" data-ck-field="minBytes" data-ck-idx="${o}" value="${a(i.minBytes!=null?String(i.minBytes):"")}" placeholder="minBytes (可选)"${s}/><input type="number" min="1" data-ck-field="maxBytes" data-ck-idx="${o}" value="${a(i.maxBytes!=null?String(i.maxBytes):"")}" placeholder="maxBytes (防膨胀上限)"${s}/></div>`;else if(l==="verdict")v=`<input type="text" class="mono" data-ck-field="artifactPath" data-ck-idx="${o}" value="${a(i.artifactPath||"")}" placeholder="产物路径 (可选)"${s}/><div class="wf-insp-row"><input type="text" data-ck-field="passValues" data-ck-idx="${o}" value="${a((i.passValues||[]).join(","))}" placeholder="passValues"${s}/><input type="text" data-ck-field="failValues" data-ck-idx="${o}" value="${a((i.failValues||[]).join(","))}" placeholder="failValues"${s}/></div>`;else if(l==="reviewer_independent"){let p=i.requireCandidateMatchMode!=null?String(i.requireCandidateMatchMode).toLowerCase():"";v=`<input type="text" class="mono" data-ck-field="againstStepId" data-ck-idx="${o}" value="${a(i.againstStepId||"")}" placeholder="againstStepId (如 implement)"${s}/><input type="text" class="mono" data-ck-field="stepIds" data-ck-idx="${o}" value="${a((i.stepIds||[]).join(", "))}" placeholder="stepIds 逗号分隔 (如 dual_review/a, dual_review/b)"${s}/><div class="wf-insp-row"><label class="checkbox-inline"><input type="checkbox" data-ck-field="requireDistinctReviewers" data-ck-idx="${o}"${i.requireDistinctReviewers!==!1?" checked":""}${s}/>多审阅者互异</label><select data-ck-field="requireCandidateMatchMode" data-ck-idx="${o}"${s}>${qe([["","候选指纹: 默认"],["auto","auto"],["true","true (强制匹配)"],["false","false (不要求)"]],p)}</select></div>`}else l==="test_passed"?v=`<input type="text" data-ck-field="verifyPreset" data-ck-idx="${o}" value="${a(i.verifyPreset||"")}" placeholder="verifyPreset (默认 default)"${s}/>`:l==="expression"&&(v=`<input type="text" class="mono" data-ck-field="expression" data-ck-idx="${o}" value="${a(i.expression||"")}" placeholder="安全布尔表达式"${s}/>`);return`<div class="wf-check-card" data-ck-group="${n}"><div class="wf-insp-row"><select data-ck-field="kind" data-ck-idx="${o}"${s}>${qe(Fl,l)}</select>${t?"":`<button type="button" class="btn btn-ghost btn-xs" data-ck-rm="${o}" data-ck-group="${n}">✕</button>`}</div>${v}</div>`}).join("");return`<div class="wf-checks-list" data-ck-container="${n}">${r||'<div class="text-faint" style="font-size:11px;">尚未配置检查项</div>'}${t?"":`<button type="button" class="btn btn-xs" data-ck-add="${n}">+ 添加确定性检查</button>`}</div>`}function Ri(e){let t=[],n=()=>{for(let p of t)try{p.destroy()}catch{}t=[]},s=(p,c,m,g,f)=>{let R=p.querySelector(`[data-ck-container="${c}"]`);R&&(R.querySelector(`[data-ck-add="${c}"]`)?.addEventListener("click",()=>{f.onMutate(W=>g(W,[...m(W),{kind:"artifact_exists",artifactPath:"",nonEmpty:!0}]))}),R.querySelectorAll(`[data-ck-rm][data-ck-group="${c}"]`).forEach(W=>{W.onclick=()=>{let T=Number(W.dataset.ckRm);f.onMutate(M=>g(M,m(M).filter((C,x)=>x!==T)))}}),R.querySelectorAll("[data-ck-field]").forEach(W=>{W.onchange=()=>{let T=Number(W.dataset.ckIdx),M=W.dataset.ckField;f.onMutate(C=>{let x=[...m(C)];if(M==="kind"){let D=W.value.trim()||"artifact_exists";x[T]=D==="artifact_exists"?{kind:D,artifactPath:"",nonEmpty:!0}:{kind:D}}else{let D={...x[T]||{kind:"artifact_exists"}};if(M==="nonEmpty")D.nonEmpty=W.checked;else if(M==="requireDistinctReviewers")D.requireDistinctReviewers=W.checked;else if(M==="minBytes"||M==="maxBytes"){let I=W.value.trim(),B=I===""?void 0:Number(I);D[M]=B!==void 0&&Number.isFinite(B)&&B>=0?Math.floor(B):void 0}else if(M==="passValues"||M==="failValues"||M==="stepIds"){let I=W.value.split(",").map(B=>B.trim()).filter(Boolean);D[M]=I.length>0?I:void 0}else D[M]=W.value.trim()||void 0;x[T]=D}g(C,x)})}}))},r=(p,c,m,g,f,R)=>{if(f.readOnly){c&&(c.innerHTML=`<div class="mono text-muted" style="font-size:11.5px;">${a(g||"继承默认模型")}</div>`);return}p&&Kt(p,f.boardState,{adapterName:m||"auto",model:g||""},{onSelectTier:W=>R(W),onOpenTierConfig:f.onOpenUserTierConfig}),c&&t.push(gt(c,{transport:f.transport,boardState:f.boardState,adapterName:m||f.boardState?.config?.defaultAdapter||"antigravity",value:g||"",allowEmpty:!0,emptyLabel:"继承默认 / 不指定",includeTierOptions:!0,allowCustom:!0,allowSaveCustom:!1,onChange:W=>R(W||void 0)}))},i=(p,c,m,g)=>{e.querySelector(`#${p}KnowEnabled`)?.addEventListener("change",R=>{let W=R.target.checked;g.onMutate(T=>{m(T,W?{...c(T)||{},enabled:!0}:void 0)})});let f=(R,W)=>{let T=e.querySelector(`#${p}${R}`);T&&(T.onchange=()=>g.onMutate(M=>{let C={...c(M)||{},enabled:!0};W(C,T.value),m(M,C)}))};f("KnowMode",(R,W)=>{R.mode=W||void 0}),f("KnowScope",(R,W)=>{R.scope=W||void 0}),f("KnowSource",(R,W)=>{R.sourceKind=W||void 0}),f("KnowCategory",(R,W)=>{R.category=W.trim()||void 0}),f("KnowMaxItems",(R,W)=>{let T=Number(W);R.maxItems=Number.isFinite(T)&&T>=1?Math.floor(T):5}),f("KnowMaxBytes",(R,W)=>{let T=Number(W);R.maxBytes=Number.isFinite(T)&&T>=256?Math.floor(T):2048}),f("KnowQuery",(R,W)=>{R.query=W.trim()||void 0})},o=p=>{let{def:c,readOnly:m,skills:g,schema:f}=p,R=m?" disabled":"",W=c.defaults||{},T=W.knowledge||{},M=c.contextPrefix||{},C=c.budgets||{},x=(c.kind||"").toLowerCase()==="subflow",D=Object.entries(c.inputs||{}),I=c.exits||[],B=f?.availableAdapters?.length?f.availableAdapters:(p.boardState?.adapters||[]).map($=>$.name),L=f?.verifyPresets?.length?f.verifyPresets:p.boardState?.config?.verifyPresets||["default","affected","fast","docs-only"],h=(c.steps||[]).some($=>$t($.kind)==="verify"&&($.verifyMode==="Command"||($.mode||"").toLowerCase()==="command"));if(e.innerHTML=`<div class="wf-insp-head"><div><strong>流程属性</strong><span class="text-faint" style="margin-left:6px;">${c.steps?.length||0} 步骤</span></div><div class="action-bar">${m?'<button type="button" class="btn btn-primary btn-xs" id="wfInspForkBtn">派生副本编辑</button>':""}${p.onCloseSheet?'<button type="button" class="btn btn-xs wf-sheet-back-btn" id="wfInspBackBtn">← 返回画布</button>':""}</div></div><div class="wf-insp-body">`+(m?'<div class="banner banner-info" style="font-size:11.5px;">内置模板只读。可多选节点复制，或点击「派生副本编辑」。</div>':"")+(h?'<div class="banner banner-warn" style="font-size:11.5px;">⚠ 含 <code>verify(command)</code>：MCP 禁止保存，仅限 Web 看板人工授信保存。</div>':"")+'<div class="wf-insp-sec"><div class="wf-insp-sec-title">基本信息</div>'+Ye("名称","wfMetaName",c.name||"",m)+`<div class="wf-insp-row">${Ye("流程 ID","wfMetaId",c.id||"",m,{cls:"mono"})}${je("类型","wfMetaKind",qe([["workflow","主流程 (workflow)"],["subflow","子流程 (subflow)"]],(c.kind||"workflow").toLowerCase()),m)}</div><div class="wf-insp-row">${je("入口步骤","wfMetaEntry",qe((c.steps||[]).map($=>[$.id,$.id]),c.entry||""),m)}${Ye("最大步数","wfMetaMaxSteps",c.maxTotalSteps??50,m,{type:"number",min:1,max:1e3})}</div><label class="field"><span>描述</span><textarea id="wfMetaDesc" rows="2"${R}>${a(c.description||"")}</textarea></label></div>`+(x?"":`<div class="wf-insp-sec"><div class="wf-insp-sec-title">运行预算控制 (budgets)</div><div class="wf-insp-row">${Ye("最大 Token（数字或 {{inputs.*}}）","wfBudgetTokens",C.maxTotalTokens??"",m,{cls:"mono",ph:"如 300000 或 {{inputs.maxTokens}}"})}${Ye("最大估算成本 USD","wfBudgetCost",C.maxEstimatedCostUsd??"",m,{cls:"mono",ph:"如 2.5 或 {{inputs.maxCost}}"})}</div>`+je("超预算跳转 (onBudgetExceeded)","wfBudgetExceeded",Dt(c,C.onBudgetExceeded),m)+"</div>")+`<div class="wf-insp-sec"><div class="wf-insp-sec-title">稳定前缀注入 (contextPrefix · Prompt Cache)</div><label class="field"><span>文件列表（逗号或换行分隔，最多 5 个仓内相对路径）</span><textarea id="wfCtxPrefixFiles" rows="2" class="mono" style="font-size:11px;" placeholder="AGENTS.md, docs/spec.md"${R}>${a((M.files||[]).join(`
`))}</textarea></label><div class="wf-insp-row">${Ye("最大字节 (maxBytes)","wfCtxPrefixMaxBytes",M.maxBytes??"",m,{type:"number",min:256,max:32768,ph:"默认 6144"})}<label class="checkbox-inline" style="margin-top:14px;"><input id="wfCtxPrefixHint" type="checkbox"${M.includeMissingHint?" checked":""}${R}/>缺失文件提示</label></div></div><div class="wf-insp-sec"><div class="wf-insp-sec-title">默认运行配置 (defaults)</div><div id="wfDefTierHost"></div><div id="wfDefModelHost" style="margin-top:6px;"></div><div class="wf-insp-row" style="margin-top:6px;">${je("默认 Adapter","wfDefAdapter",qe([["","自动"],...B.map($=>[$,$])],W.adapter||""),m)}${je("VerifyPreset","wfDefVerifyPreset",qe([["","默认"],...L.map($=>[$,$])],W.verifyPreset||""),m)}</div><div class="wf-insp-row">${je("Workspace","wfDefWorkspace",qe([["","未指定"],["inherit","inherit"],["read_only","read_only"],["isolated","isolated"]],it(W.workspace)),m)}${je("Session","wfDefSession",qe([["","未指定"],["reuse","reuse"],["fresh","fresh"]],it(W.session)),m)}</div><div class="field" style="margin-top:6px;"><span>默认 Skills（冻结在稳定前缀区）</span>${Li(W.skills||[],g,m,"defaults")}</div>`+Ai(T,m,"wfDef")+`</div><div class="wf-insp-sec"><div class="wf-insp-sec-head"><span class="wf-insp-sec-title">输入参数 (inputs)</span>${m?"":'<button type="button" class="btn btn-xs" id="wfAddInputBtn">+ 新增</button>'}</div><div class="wf-kv-list">`+(D.length===0?'<div class="text-faint" style="font-size:11px;">暂无 inputs</div>':D.map(([$,P])=>`<div class="wf-kv-card" data-input-name="${a($)}"><div class="wf-insp-row"><input type="text" class="mono" data-in-rename="${a($)}" value="${a($)}" style="max-width:110px;font-size:11.5px;font-weight:600;"${R}/><select data-in-field="type"${R}>${qe([["string","string"],["boolean","boolean"],["number","number"]],P.type||"string")}</select><label class="checkbox-inline"><input type="checkbox" data-in-field="required"${P.required?" checked":""}${R}/>必填</label>${m?"":`<button type="button" class="btn btn-ghost btn-xs" data-rm-input="${a($)}">✕</button>`}</div><div class="wf-insp-row"><input type="text" data-in-field="default" value="${a(P.default??"")}" placeholder="默认值"${R}/><input type="text" data-in-field="description" value="${a(P.description||"")}" placeholder="说明"${R}/></div></div>`).join(""))+"</div></div>"+(x?`<div class="wf-insp-sec"><div class="wf-insp-sec-head"><span class="wf-insp-sec-title">子流程出口 (exits)</span>${m?"":'<button type="button" class="btn btn-xs" id="wfAddExitBtn">+ 出口</button>'}</div><div class="wf-skill-chips">${I.map($=>`<span class="wf-skill-tag mono">${a($)}${m?"":`<button type="button" class="wf-tag-x" data-rm-exit="${a($)}">×</button>`}</span>`).join("")||'<span class="text-faint" style="font-size:11px;">暂无出口</span>'}</div></div>`:"")+"</div>",e.querySelector("#wfInspForkBtn")?.addEventListener("click",()=>p.onForkWorkflow()),e.querySelector("#wfInspBackBtn")?.addEventListener("click",()=>p.onCloseSheet?.()),r(e.querySelector("#wfDefTierHost"),e.querySelector("#wfDefModelHost"),W.adapter||"",W.model||"",p,$=>{p.onMutate(P=>{P.defaults={...P.defaults||{},model:$}})}),m)return;let H=($,P)=>{let w=e.querySelector(`#${$}`);w&&(w.onchange=()=>p.onMutate(j=>P(j,w.value)))},F=$=>{$.budgets&&$.budgets.maxTotalTokens==null&&$.budgets.maxEstimatedCostUsd==null&&!$.budgets.onBudgetExceeded&&($.budgets=void 0)},z=$=>{$.contextPrefix&&(!$.contextPrefix.files||$.contextPrefix.files.length===0)&&$.contextPrefix.maxBytes==null&&!$.contextPrefix.includeMissingHint&&($.contextPrefix=void 0)};H("wfMetaName",($,P)=>{$.name=P.trim()}),H("wfMetaId",($,P)=>{P.trim()&&($.id=P.trim())}),H("wfMetaKind",($,P)=>{$.kind=P,P==="subflow"&&((!$.exits||$.exits.length===0)&&($.exits=["done"]),$.budgets=void 0)}),H("wfMetaEntry",($,P)=>{$.entry=P}),H("wfMetaMaxSteps",($,P)=>{let w=Number(P);$.maxTotalSteps=Number.isFinite(w)&&w>0?w:50}),H("wfMetaDesc",($,P)=>{$.description=P.trim()}),H("wfBudgetTokens",($,P)=>{$.budgets={...$.budgets||{},maxTotalTokens:Ci(P)??null},F($)}),H("wfBudgetCost",($,P)=>{$.budgets={...$.budgets||{},maxEstimatedCostUsd:Ci(P)??null},F($)}),H("wfBudgetExceeded",($,P)=>{$.budgets={...$.budgets||{},onBudgetExceeded:P.trim()||void 0},F($)}),H("wfCtxPrefixFiles",($,P)=>{let w=P.split(/[\n,]/).map(j=>j.trim()).filter(Boolean).slice(0,5);$.contextPrefix={...$.contextPrefix||{},files:w},z($)}),H("wfCtxPrefixMaxBytes",($,P)=>{let w=P.trim()===""?void 0:Number(P);$.contextPrefix={...$.contextPrefix||{},maxBytes:w!==void 0&&Number.isFinite(w)?Math.floor(w):void 0},z($)}),e.querySelector("#wfCtxPrefixHint")?.addEventListener("change",$=>{let P=$.target.checked;p.onMutate(w=>{w.contextPrefix={...w.contextPrefix||{},includeMissingHint:P||void 0},z(w)})}),H("wfDefAdapter",($,P)=>{$.defaults={...$.defaults||{},adapter:P||void 0}}),H("wfDefVerifyPreset",($,P)=>{$.defaults={...$.defaults||{},verifyPreset:P||void 0}}),H("wfDefWorkspace",($,P)=>{$.defaults={...$.defaults||{},workspace:P||void 0}}),H("wfDefSession",($,P)=>{$.defaults={...$.defaults||{},session:P||void 0}}),i("wfDef",$=>$.defaults?.knowledge,($,P)=>{$.defaults={...$.defaults||{},knowledge:P}},p);let G=$=>{let P=$.trim();P&&p.onMutate(w=>{let j=[...w.defaults?.skills||[]];!j.includes(P)&&j.length<8&&j.push(P),w.defaults={...w.defaults||{},skills:j}})};e.querySelector('[data-add-skill="defaults"]')?.addEventListener("change",$=>{G($.target.value)}),e.querySelector('[data-add-custom-skill-btn="defaults"]')?.addEventListener("click",()=>{let $=e.querySelector('[data-add-custom-skill-input="defaults"]');$?.value.trim()&&G($.value)}),e.querySelectorAll('[data-rm-skill][data-skill-prefix="defaults"]').forEach($=>{$.onclick=()=>p.onMutate(P=>{P.defaults={...P.defaults||{},skills:(P.defaults?.skills||[]).filter(w=>w!==$.dataset.rmSkill)}})}),e.querySelector("#wfAddInputBtn")?.addEventListener("click",()=>{p.onMutate($=>{$.inputs=$.inputs||{};let P=Object.keys($.inputs).length+1;for(;$.inputs[`param_${P}`];)P++;$.inputs[`param_${P}`]={type:"string",required:!1,default:"",description:""}})}),e.querySelectorAll("[data-rm-input]").forEach($=>{$.onclick=()=>p.onMutate(P=>{P.inputs&&delete P.inputs[$.dataset.rmInput]})}),e.querySelectorAll("[data-input-name]").forEach($=>{let P=$.dataset.inputName,w=$.querySelector("[data-in-rename]");w&&(w.onchange=()=>{let j=w.value.trim();if(!j||j===P){w.value=P;return}if(!/^[a-zA-Z0-9][a-zA-Z0-9_-]{0,63}$/.test(j)){A("输入参数名仅支持字母、数字、下划线和短横线"),w.value=P;return}if(c.inputs&&c.inputs[j]!==void 0){A(`输入参数 '${j}' 已存在`),w.value=P;return}p.onMutate(k=>{if(!k.inputs||k.inputs[P]===void 0)return;let q={};for(let[d,u]of Object.entries(k.inputs))q[d===P?j:d]=u;k.inputs=q})}),$.querySelectorAll("[data-in-field]").forEach(j=>{j.onchange=()=>p.onMutate(k=>{k.inputs=k.inputs||{};let q={...k.inputs[P]||{type:"string"}},d=j.dataset.inField;d==="required"?q.required=j.checked:d==="default"?q.default=j.value===""?void 0:j.value:d==="type"?q.type=j.value:d==="description"&&(q.description=j.value.trim()||void 0),k.inputs[P]=q})})}),e.querySelector("#wfAddExitBtn")?.addEventListener("click",()=>{p.onMutate($=>{$.exits=[...$.exits||[]];let P=$.exits.length+1;for(;$.exits.includes(`exit_${P}`);)P++;$.exits.push(`exit_${P}`)})}),e.querySelectorAll("[data-rm-exit]").forEach($=>{$.onclick=()=>p.onMutate(P=>{P.exits=(P.exits||[]).filter(w=>w!==$.dataset.rmExit)})})},l=(p,c)=>{let{def:m,readOnly:g,skills:f,schema:R,subflows:W}=p,T=g?" disabled":"",M=$t(c.kind),C=p.danglingByStep[c.id]||[],x=R?.availableAdapters?.length?R.availableAdapters:(p.boardState?.adapters||[]).map(d=>d.name),D=R?.verifyPresets?.length?R.verifyPresets:p.boardState?.config?.verifyPresets||["default","affected","fast","docs-only"],I=R?.checkPresets||[],B=it(c.verifyMode||c.mode||"test_queue")||"test_queue",L=it(c.deliverMode||c.mode||"auto")||"auto",h=it(c.publishMode||c.mode||"push_branch")||"push_branch",H=[...Object.keys(m.inputs||{}).map(d=>`{{inputs.${d}}}`),...(m.steps||[]).filter(d=>d.id!==c.id).slice(0,4).map(d=>`{{steps.${d.id}.summary}}`),"{{task.title}}","{{task.branch}}","{{run.storageDir}}","{{run.round}}","{{run.lastCheckpointId}}"],F=C.length>0?`<div class="banner banner-warn wf-dangling-banner"><div style="font-weight:600;margin-bottom:4px;">⚠ 跨流程粘贴产生 ${C.length} 条悬空出边</div>${C.map((d,u)=>`<div class="wf-dangling-row"><span><code>${a(d.edgeKind)}</code> 原→<code>${a(d.originalTarget)}</code></span><div class="action-bar">${!g&&d.suggestedTarget?`<button type="button" class="btn btn-primary btn-xs" data-dangling-connect="${u}">一键连向 ${a(d.suggestedTarget)}</button>`:""}${g?"":`<button type="button" class="btn btn-ghost btn-xs" data-dangling-dismiss="${u}">忽略</button>`}</div></div>`).join("")}</div>`:"",z=M==="agent"||M==="decision"?`<div class="wf-insp-row" style="margin-top:4px;">${je("自动注入 Diff (includeDiff)","wfStepIncludeDiff",qe([["","none (不注入)"],["round","round (本轮增量)"],["cumulative","cumulative (相对基线累计)"]],it(c.includeDiff)),g)}${Ye("Diff 上限字节","wfStepDiffMaxBytes",c.diffMaxBytes??"",g,{type:"number",min:1024,max:65536,ph:"默认 16384"})}</div>`:"",G="";if(M==="agent"){let d=c.outputs||[];G=`<div class="wf-insp-sec"><div class="wf-insp-sec-title">模型与执行环境</div><div id="wfStepTierHost"></div><div id="wfStepModelHost" style="margin-top:6px;"></div><div class="wf-insp-row" style="margin-top:6px;">${je("Adapter","wfStepAdapter",qe([["","继承"],...x.map(u=>[u,u])],c.adapter||""),g)}${je("Workspace","wfStepWorkspace",qe([["","继承"],["inherit","inherit"],["read_only","read_only"],["isolated","isolated"]],it(c.workspace)),g)}${je("Session","wfStepSession",qe([["","继承"],["reuse","reuse"],["fresh","fresh"]],it(c.session)),g)}</div><div class="field" style="margin-top:6px;"><span>挂载 Skills（支持 {{inputs.*}} 动态模板）</span>${Li(c.skills||[],f,g,"step")}</div>`+Ai(c.knowledge,g,"wfStep")+z+'</div><div class="wf-insp-sec"><div class="wf-insp-sec-title">Prompt 提示词与变量芯片</div>'+(g?"":`<div class="wf-var-chips">${H.map(u=>`<button type="button" class="wf-var-chip mono" data-insert-var="${a(u)}">${a(u)}</button>`).join("")}</div>`)+`<textarea id="wfStepPrompt" rows="5" class="mono" style="font-size:11.5px;" placeholder="输入步骤执行提示词..."${T}>${a(c.prompt||"")}</textarea><div class="wf-insp-row">${je("证据类型","wfStepEvidence",qe(["","none","plan","review","code","walkthrough","artifact"].map(u=>[u,u||"默认"]),it(c.evidenceKind)),g)}${je("治理桥接","wfStepBridge",qe(["","none","submit_plan","update_plan","record_review","record_parent_audit","record_lesson"].map(u=>[u,u||"无"]),it(c.governanceBridge)),g)}</div><div class="wf-insp-subbox"><div class="wf-insp-sec-head"><span style="font-size:11.5px;font-weight:600;">声明产物 (outputs)</span>${g?"":'<button type="button" class="btn btn-xs" id="wfAddOutputBtn">+ 产物</button>'}</div>`+(d.map((u,y)=>`<div class="wf-insp-row" style="margin-top:4px;"><input type="text" class="mono" data-out-path="${y}" value="${a(u.path)}" placeholder="plan.md"${T}/><label class="checkbox-inline"><input type="checkbox" data-out-req="${y}"${u.required!==!1?" checked":""}${T}/>必填</label>${g?"":`<button type="button" class="btn btn-ghost btn-xs" data-out-rm="${y}">✕</button>`}</div>`).join("")||'<div class="text-faint" style="font-size:11px;">无显式声明产物</div>')+`</div></div><div class="wf-insp-sec"><div class="wf-insp-sec-title">确定性退出门禁 (exitConditions)</div><div class="wf-insp-row">${je("匹配模式","wfExitMatch",qe([["all","all (全部满足)"],["any","any (任一满足)"]],(c.exitConditions?.match||"all").toLowerCase()),g)}${Ye("最大拒退","wfExitMaxRej",c.exitConditions?.maxRejections??3,g,{type:"number",min:1,max:10})}</div>${ra(c.exitConditions?.checks||[],g,"exit")}</div>`}else if(M==="parallel"){let d=c.parallelBranches||[],u=it(c.joinMode||"all")||"all";G=`<div class="wf-insp-sec"><div class="wf-insp-sec-head"><span class="wf-insp-sec-title">并行只读扇出 (parallel · ${d.length}/6)</span>${!g&&d.length<6?'<button type="button" class="btn btn-xs" id="wfAddParallelBranchBtn">+ 分支</button>':""}</div><div class="banner banner-info" style="font-size:11px;margin:0;">所有并行分支强制以 <code>read_only</code> + <code>fresh</code> 独立会话执行；可通过 <code>steps.${a(c.id)}/&lt;branchId&gt;.*</code> 引用分支结果。</div>`+je("汇合策略 (joinMode)","wfParallelJoinMode",qe([["all","all (等待全部完成)"],["fail_fast","fail_fast (遇失败立即中止其余)"]],u),g)+'<div class="wf-kv-list" style="margin-top:4px;">'+(d.length===0?'<div class="text-faint" style="font-size:11px;">至少需要 1 个并行分支</div>':d.map((y,O)=>`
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
                    <label class="field"><span>证据类型</span><select data-pb-field="evidenceKind" data-pb-idx="${O}"${T}>${qe(["","none","plan","review","code","walkthrough","artifact"].map(_=>[_,_||"默认"]),it(y.evidenceKind))}</select></label>
                    <label class="field"><span>治理桥接</span><select data-pb-field="governanceBridge" data-pb-idx="${O}"${T}>${qe(["","none","submit_plan","update_plan","record_review","record_parent_audit","record_lesson"].map(_=>[_,_||"无"]),it(y.governanceBridge))}</select></label>
                  </div>
                  <label class="field"><span>Skills（逗号分隔，支持 {{inputs.*}}）</span><input type="text" class="mono" data-pb-field="skills" data-pb-idx="${O}" value="${a((y.skills||[]).join(", "))}" placeholder="可选"${T}/></label>
                  <label class="field"><span>声明产物路径（逗号分隔）</span><input type="text" class="mono" data-pb-field="outputs" data-pb-idx="${O}" value="${a((y.outputs||[]).map(_=>_.path).join(", "))}" placeholder="review-a.md"${T}/></label>
                  <label class="field"><span>分支提示词 (prompt)</span><textarea rows="3" class="mono" style="font-size:11px;" data-pb-field="prompt" data-pb-idx="${O}" placeholder="输入该并行分支的独立审阅/分析指令..."${T}>${a(y.prompt||"")}</textarea></label>
                  <div class="wf-insp-subbox">
                    <span style="font-size:11px;font-weight:600;">分支退出门禁 (exitConditions)</span>
                    ${ra(y.exitConditions?.checks||[],g,`pb_exit_${O}`)}
                  </div>
                </div>
              </details>
            `).join(""))+"</div></div>"}else if(M==="approval")G=`<div class="wf-insp-sec"><div class="wf-insp-sec-title">人工审批配置</div><label class="field"><span>审批提示说明</span><textarea id="wfStepPrompt" rows="3"${T}>${a(c.prompt||"")}</textarea></label>${Ye("关联产物路径（逗号分隔）","wfStepArtifacts",(c.artifactPaths||[]).join(", "),g,{cls:"mono",ph:"plan.md, review.md"})}<label class="checkbox-inline"><input id="wfStepReqNote" type="checkbox"${c.requireNoteOnReject?" checked":""}${T}/>驳回时必须填写原因说明</label></div>`;else if(M==="verify"){let d=c.checks?.length?c.checks:c.check?.checks||[],u=[["","— 选择预设 —"],...I.map(y=>[y.name,y.description?`${y.name} · ${y.description}`:y.name])];c.checkPreset&&!I.some(y=>y.name===c.checkPreset)&&u.push([c.checkPreset,c.checkPreset]),G='<div class="wf-insp-sec"><div class="wf-insp-sec-title">服务端验证配置 (verify)</div>'+je("验证模式 (mode)","wfVerifyMode",qe([["test_queue","test_queue (托管测试队列)"],["check_preset","check_preset (受信任预设)"],["check","check (确定性门禁)"],["command","command (自定义命令 · 需授信)"]],B),g)+(B==="command"?'<div class="banner banner-warn" style="font-size:11px;">MCP 通道禁止保存 verify(command)，建议使用 check_preset 或在 Web 看板授信保存。</div>':"")+(B==="test_queue"?`<div class="wf-insp-row">${je("VerifyPreset","wfStepVerifyPreset",qe([["","默认"],...D.map(y=>[y,y])],c.verifyPreset||""),g)}${Ye("Filter","wfStepFilter",c.filter||"",g,{cls:"mono"})}</div>`:"")+(B==="check_preset"?je("CheckPreset","wfStepCheckPreset",qe(u,c.checkPreset||""),g):"")+(B==="check"?`${je("匹配模式","wfVerifyMatch",qe([["all","all"],["any","any"]],(c.match||c.check?.match||"all").toLowerCase()),g)}${ra(d,g,"verify")}`:"")+(B==="command"?`${Ye("命令 (command)","wfStepCommand",c.command||"",g,{cls:"mono"})}<div class="wf-insp-row">${Ye("工作目录","wfStepWorkDir",c.workingDirectory||"",g,{cls:"mono"})}${Ye("超时(秒)","wfStepTimeout",c.timeoutSeconds??300,g,{type:"number",min:5,max:3600})}</div>`:"")+"</div>"}else if(M==="decision"){let d=c.branches||[];G=`<div class="wf-insp-sec"><div class="wf-insp-sec-head"><span class="wf-insp-sec-title">决策分支 (branches)</span>${g?"":'<button type="button" class="btn btn-xs" id="wfAddBranchBtn">+ 分支</button>'}</div><label class="field"><span>决策说明</span><textarea id="wfStepPrompt" rows="2"${T}>${a(c.prompt||"")}</textarea></label>`+z+'<div class="wf-kv-list">'+(d.map((u,y)=>`<div class="wf-kv-card"><div class="wf-insp-row"><input type="text" class="mono" data-br-field="name" data-br-idx="${y}" value="${a(u.name)}" placeholder="分支名"${T}/><select data-br-field="role" data-br-idx="${y}"${T}>${qe([["pass","pass"],["fail","fail"],["escalate","escalate"]],(u.role||"pass").toLowerCase())}</select>${g?"":`<button type="button" class="btn btn-ghost btn-xs" data-br-rm="${y}">✕</button>`}</div><div class="wf-insp-row"><select data-br-field="target" data-br-idx="${y}"${T}>${Dt(m,u.target,c.id)}</select></div><div class="wf-insp-row"><label class="checkbox-inline"><input type="checkbox" data-br-field="countsTowardLoop" data-br-idx="${y}"${u.countsTowardLoop??u.role?.toLowerCase()==="fail"?" checked":""}${T}/>计入循环</label><label class="checkbox-inline"><input type="checkbox" data-br-field="startsNewRound" data-br-idx="${y}"${u.startsNewRound?" checked":""}${T}/>开启新轮次 (startsNewRound)</label></div></div>`).join("")||'<div class="text-faint" style="font-size:11px;">暂无分支</div>')+"</div></div>"}else if(M==="publish")G=`<div class="wf-insp-sec"><div class="wf-insp-sec-title">分阶段分支交付 (publish · 非终态)</div>${je("发布模式","wfPublishMode",qe([["push_branch","push_branch (推任务分支)"],["merge_branch","merge_branch (合入目标分支并推)"]],h),g)}<div class="wf-insp-row">${Ye("目标分支","wfStepTargetBranch",c.targetBranch||"",g,{cls:"mono",ph:"dev / {{inputs.stageBranch}}"})}${Ye("远端分支","wfStepRemoteBranch",c.remoteBranch||"",g,{cls:"mono"})}</div></div>`;else if(M==="deliver")G=`<div class="wf-insp-sec"><div class="wf-insp-sec-title">终态交付配置 (deliver)</div>${je("交付模式","wfDeliverMode",qe([["auto","auto"],["merge_queue","merge_queue"],["branch_only","branch_only"],["complete","complete"]],L),g)}<div class="wf-insp-row">${Ye("目标分支","wfStepTargetBranch",c.targetBranch||"",g,{cls:"mono",ph:"默认主干"})}${Ye("Walkthrough","wfStepWalkthrough",c.walkthroughPath||"",g,{cls:"mono"})}</div><label class="checkbox-inline"><input id="wfStepPushBranch" type="checkbox"${c.pushBranch?" checked":""}${T}/>自动推送分支 (pushBranch)</label><label class="field"><span>总结模板</span><textarea id="wfStepSummaryTpl" rows="2"${T}>${a(c.summaryTemplate||"")}</textarea></label></div>`;else if(M==="subflow"){let d=[["","— 选择子流程 —"],...W.map(y=>[y.canonicalRef,`${y.name||y.bareId} (${y.canonicalRef})`])];c.uses&&!W.some(y=>y.canonicalRef===c.uses||y.bareId===c.uses)&&d.push([c.uses,c.uses]);let u=Object.entries(c.exits||{});G=`<div class="wf-insp-sec"><div class="wf-insp-sec-title">子流程调用 (subflow)</div>${je("引用子流程 (uses)","wfStepUses",qe(d,c.uses||""),g)}<div class="wf-insp-sec-head" style="margin-top:6px;"><span style="font-size:11.5px;font-weight:600;">出口映射 (exits)</span>${g?"":'<button type="button" class="btn btn-xs" id="wfAddSfExitBtn">+ 映射</button>'}</div>${u.map(([y,O])=>`<div class="wf-insp-row" style="margin-top:4px;"><input type="text" class="mono" data-sf-exit-rename="${a(y)}" value="${a(y)}" style="max-width:96px;"${T}/><select data-sf-exit="${a(y)}"${T}>${Dt(m,O,c.id)}</select>${g?"":`<button type="button" class="btn btn-ghost btn-xs" data-sf-exit-rm="${a(y)}">✕</button>`}</div>`).join("")||'<div class="text-faint" style="font-size:11px;">尚未配置出口映射</div>'}</div>`}let $=M!=="subflow"?`<div class="wf-insp-sec"><div class="wf-insp-sec-title">检查点与宿主资源锁 (checkpoint / resourceLock)</div><div class="wf-insp-row">${je("检查点 (checkpoint)","wfStepCheckpoint",qe([["","none (不保存)"],["before","before (步前)"],["after","after (步后)"],["both","both (步前后)"]],it(c.checkpoint)),g)}${Ye("检查点标签","wfStepCheckpointLabel",c.checkpointLabel||"",g,{cls:"mono",ph:"可选，如 round-{{run.round}}"})}</div>`+Ye("宿主互斥资源锁 (resourceLock)","wfStepResourceLock",c.resourceLock||"",g,{cls:"mono",ph:"如 gpu-0 或 {{inputs.benchLock}}"})+"</div>":"",P="";if(M==="agent"||M==="parallel"?P=je("下一步 (next)","",Dt(m,c.next,c.id),g,'data-edge-field="next"'):M==="approval"?P=`<div class="wf-insp-row">${je("批准 (onApprove)","",Dt(m,c.onApprove,c.id),g,'data-edge-field="onApprove"')}${je("驳回 (onReject)","",Dt(m,c.onReject,c.id),g,'data-edge-field="onReject"')}</div>`:M==="verify"||M==="publish"?P=`<div class="wf-insp-row">${je("通过 (onPass)","",Dt(m,c.onPass,c.id),g,'data-edge-field="onPass"')}${je("失败 (onFail)","",Dt(m,c.onFail,c.id),g,'data-edge-field="onFail"')}</div>`:M==="deliver"&&(P=je("合入失败 (onMergeFail)","",Dt(m,c.onMergeFail,c.id),g,'data-edge-field="onMergeFail"')),e.innerHTML=`<div class="wf-insp-head"><div style="min-width:0;display:flex;align-items:center;gap:6px;"><strong style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${a(c.title||c.id)}</strong><span class="tag">${a(M)}</span></div><div class="action-bar"><button type="button" class="btn btn-xs" id="wfStepCopyBtn">复制</button>${g?"":'<button type="button" class="btn btn-danger btn-xs" id="wfStepDelBtn">删除</button>'}${p.onCloseSheet?'<button type="button" class="btn btn-xs wf-sheet-back-btn" id="wfInspBackBtn">← 返回画布</button>':""}</div></div><div class="wf-insp-body">${F}<div class="wf-insp-sec"><div class="wf-insp-sec-title">步骤标识与类型</div><div class="wf-insp-row">${Ye("步骤 ID（级联重命名）","wfStepId",c.id,g,{cls:"mono"})}${je("类型","wfStepKind",qe(["agent","parallel","approval","verify","decision","publish","deliver","subflow"].map(d=>[d,d]),M),g)}</div><div class="wf-insp-row">${Ye("显示标题","wfStepTitle",c.title||"",g,{ph:"步骤标题"})}${Ye("条件跳过 (when)","wfStepWhen",c.when||"",g,{cls:"mono",ph:"inputs.skip != 'true'"})}</div></div>`+G+$+`<div class="wf-insp-sec"><div class="wf-insp-sec-title">连线与循环上限</div>${P}<div class="wf-insp-row" style="margin-top:4px;">${Ye("最大循环","wfStepMaxIter",c.maxIterations??"",g,{type:"number",min:1,max:50,ph:"无限制"})}${je("超限逃逸","",Dt(m,c.onMaxIterations,c.id),g,'data-edge-field="onMaxIterations"')}</div></div></div>`,e.querySelector("#wfStepCopyBtn")?.addEventListener("click",()=>p.onCopySelection()),e.querySelector("#wfStepDelBtn")?.addEventListener("click",()=>p.onDeleteSelection()),e.querySelector("#wfInspBackBtn")?.addEventListener("click",()=>p.onCloseSheet?.()),e.querySelectorAll("[data-dangling-connect]").forEach(d=>{d.onclick=()=>{let u=C[Number(d.dataset.danglingConnect)];u?.suggestedTarget&&p.onResolveDangling(c.id,u,u.suggestedTarget)}}),e.querySelectorAll("[data-dangling-dismiss]").forEach(d=>{d.onclick=()=>p.onDismissDangling(c.id,Number(d.dataset.danglingDismiss))}),M==="agent"&&r(e.querySelector("#wfStepTierHost"),e.querySelector("#wfStepModelHost"),c.adapter||m.defaults?.adapter||"",c.model||"",p,d=>{p.onMutate(u=>{let y=u.steps.find(O=>O.id===c.id);y&&(y.model=d)})}),g)return;let w=d=>{p.onMutate(u=>{let y=u.steps.find(O=>O.id===c.id);y&&d(y)})},j=e.querySelector("#wfStepId");j&&(j.onchange=()=>{let d=j.value.trim();if(!(!d||d===c.id)){if(!/^[a-zA-Z0-9][a-zA-Z0-9_-]{0,63}$/.test(d)){A("步骤 ID 仅支持字母、数字、下划线和短横线"),j.value=c.id;return}if(m.steps.some(u=>u.id===d)){A(`步骤 ID '${d}' 已存在`),j.value=c.id;return}p.onMutate(u=>{let y=Pi(u,c.id,d);u.entry=y.entry,u.budgets=y.budgets,u.steps=y.steps}),p.onSelectSteps([d])}});let k=(d,u)=>{let y=e.querySelector(`#${d}`);y&&(y.onchange=()=>w(O=>u(O,y.value)))};k("wfStepKind",(d,u)=>{d.kind=u,d.mode=void 0,d.verifyMode=void 0,d.deliverMode=void 0,d.publishMode=void 0,u==="verify"?d.mode="test_queue":u==="deliver"?d.mode="auto":u==="publish"?d.mode="push_branch":u==="parallel"&&(d.joinMode=d.joinMode||"all",(!d.parallelBranches||d.parallelBranches.length===0)&&(d.parallelBranches=[{id:"reviewer_a",title:"独立评审 A",workspace:"read_only",session:"fresh",prompt:"请独立审查当前变更。"},{id:"reviewer_b",title:"独立评审 B",workspace:"read_only",session:"fresh",prompt:"请从独立视角审查当前变更。"}]))}),k("wfStepTitle",(d,u)=>{d.title=u.trim()||void 0}),k("wfStepWhen",(d,u)=>{d.when=u.trim()||void 0}),k("wfStepAdapter",(d,u)=>{d.adapter=u||void 0}),k("wfStepWorkspace",(d,u)=>{d.workspace=u||void 0}),k("wfStepSession",(d,u)=>{d.session=u||void 0}),k("wfStepPrompt",(d,u)=>{d.prompt=u||void 0}),k("wfStepEvidence",(d,u)=>{d.evidenceKind=u||void 0}),k("wfStepBridge",(d,u)=>{d.governanceBridge=u||void 0}),k("wfStepCheckpoint",(d,u)=>{d.checkpoint=u||void 0}),k("wfStepCheckpointLabel",(d,u)=>{d.checkpointLabel=u.trim()||void 0}),k("wfStepIncludeDiff",(d,u)=>{d.includeDiff=u||void 0}),k("wfStepDiffMaxBytes",(d,u)=>{let y=u.trim()===""?void 0:Number(u);d.diffMaxBytes=y!==void 0&&Number.isFinite(y)&&y>=1024?Math.floor(y):void 0}),k("wfStepResourceLock",(d,u)=>{d.resourceLock=u.trim()||void 0}),k("wfParallelJoinMode",(d,u)=>{d.joinMode=u||"all"}),k("wfStepArtifacts",(d,u)=>{d.artifactPaths=u.split(",").map(y=>y.trim()).filter(Boolean)}),k("wfVerifyMode",(d,u)=>{d.mode=u,d.verifyMode=void 0}),k("wfStepVerifyPreset",(d,u)=>{d.verifyPreset=u||void 0}),k("wfStepFilter",(d,u)=>{d.filter=u.trim()||void 0}),k("wfStepCheckPreset",(d,u)=>{d.checkPreset=u||void 0}),k("wfVerifyMatch",(d,u)=>{d.match=u}),k("wfStepCommand",(d,u)=>{d.command=u.trim()||void 0}),k("wfStepWorkDir",(d,u)=>{d.workingDirectory=u.trim()||void 0}),k("wfStepTimeout",(d,u)=>{d.timeoutSeconds=Number(u)||void 0}),k("wfPublishMode",(d,u)=>{d.mode=u,d.publishMode=void 0}),k("wfDeliverMode",(d,u)=>{d.mode=u,d.deliverMode=void 0}),k("wfStepTargetBranch",(d,u)=>{d.targetBranch=u.trim()||void 0}),k("wfStepRemoteBranch",(d,u)=>{d.remoteBranch=u.trim()||void 0}),k("wfStepWalkthrough",(d,u)=>{d.walkthroughPath=u.trim()||void 0}),k("wfStepSummaryTpl",(d,u)=>{d.summaryTemplate=u||void 0}),k("wfStepUses",(d,u)=>{d.uses=u||void 0}),k("wfStepMaxIter",(d,u)=>{let y=Number(u);d.maxIterations=Number.isFinite(y)&&y>=1?y:void 0}),k("wfExitMatch",(d,u)=>{d.exitConditions={...d.exitConditions||{},match:u}}),k("wfExitMaxRej",(d,u)=>{d.exitConditions={...d.exitConditions||{},maxRejections:Number(u)||3}}),e.querySelector("#wfStepReqNote")?.addEventListener("change",d=>w(u=>{u.requireNoteOnReject=d.target.checked})),e.querySelector("#wfStepPushBranch")?.addEventListener("change",d=>w(u=>{u.pushBranch=d.target.checked})),e.querySelectorAll("[data-insert-var]").forEach(d=>{d.onclick=()=>{let u=e.querySelector("#wfStepPrompt"),y=d.dataset.insertVar||"";if(!u||!y)return;let O=u.selectionStart??u.value.length,_=u.selectionEnd??u.value.length;u.value=u.value.slice(0,O)+y+u.value.slice(_),u.focus(),u.setSelectionRange(O+y.length,O+y.length),w(b=>{b.prompt=u.value})}});let q=d=>{let u=d.trim();u&&w(y=>{let O=[...y.skills||[]];!O.includes(u)&&O.length<8&&O.push(u),y.skills=O})};e.querySelector('[data-add-skill="step"]')?.addEventListener("change",d=>{q(d.target.value)}),e.querySelector('[data-add-custom-skill-btn="step"]')?.addEventListener("click",()=>{let d=e.querySelector('[data-add-custom-skill-input="step"]');d?.value.trim()&&q(d.value)}),e.querySelectorAll('[data-rm-skill][data-skill-prefix="step"]').forEach(d=>{d.onclick=()=>w(u=>{u.skills=(u.skills||[]).filter(y=>y!==d.dataset.rmSkill)})}),M==="agent"&&i("wfStep",d=>d.steps.find(u=>u.id===c.id)?.knowledge,(d,u)=>{let y=d.steps.find(O=>O.id===c.id);y&&(y.knowledge=u)},p),M==="parallel"&&(e.querySelector("#wfAddParallelBranchBtn")?.addEventListener("click",()=>w(d=>{let u=[...d.parallelBranches||[]];if(u.length>=6)return;let y=u.length+1;for(;u.some(O=>O.id===`branch_${y}`);)y++;u.push({id:`branch_${y}`,title:`并行分支 ${y}`,workspace:"read_only",session:"fresh",prompt:"请独立完成分析并汇报结果。"}),d.parallelBranches=u})),e.querySelectorAll("[data-pb-rm]").forEach(d=>{d.onclick=u=>{u.preventDefault(),u.stopPropagation();let y=Number(d.dataset.pbRm);w(O=>{O.parallelBranches=(O.parallelBranches||[]).filter((_,b)=>b!==y)})}}),e.querySelectorAll("[data-pb-field]").forEach(d=>{d.onchange=()=>{let u=Number(d.dataset.pbIdx),y=d.dataset.pbField,O=d.value;w(_=>{let b=[..._.parallelBranches||[]],E=b[u];if(E){if(y==="id"){let S=O.trim();if(!S||!/^[a-zA-Z0-9][a-zA-Z0-9_-]{0,63}$/.test(S)){A("分支 ID 仅支持字母、数字、下划线和短横线"),d.value=E.id;return}if(b.some((V,Q)=>Q!==u&&V.id===S)){A(`并行分支 ID '${S}' 已存在`),d.value=E.id;return}E.id=S}else if(y==="diffMaxBytes"){let S=O.trim()===""?void 0:Number(O);E.diffMaxBytes=S!==void 0&&Number.isFinite(S)&&S>=1024?Math.floor(S):void 0}else y==="skills"?E.skills=O.split(",").map(S=>S.trim()).filter(Boolean).slice(0,8):y==="outputs"?E.outputs=O.split(",").map(S=>S.trim()).filter(Boolean).map(S=>({path:S,required:!0})):y==="prompt"?E.prompt=O||void 0:E[y]=O.trim()||void 0;_.parallelBranches=b}})}}),(c.parallelBranches||[]).forEach((d,u)=>{s(e,`pb_exit_${u}`,y=>y.steps.find(O=>O.id===c.id)?.parallelBranches?.[u]?.exitConditions?.checks||[],(y,O)=>{let _=y.steps.find(b=>b.id===c.id)?.parallelBranches?.[u];_&&(_.exitConditions=O.length>0?{..._.exitConditions||{},checks:O}:void 0)},p)})),e.querySelector("#wfAddOutputBtn")?.addEventListener("click",()=>w(d=>{d.outputs=[...d.outputs||[],{path:"artifact.md",required:!0}]})),e.querySelectorAll("[data-out-path]").forEach(d=>{d.onchange=()=>w(u=>{u.outputs?.[Number(d.dataset.outPath)]&&(u.outputs[Number(d.dataset.outPath)].path=d.value.trim())})}),e.querySelectorAll("[data-out-req]").forEach(d=>{d.onchange=()=>w(u=>{u.outputs?.[Number(d.dataset.outReq)]&&(u.outputs[Number(d.dataset.outReq)].required=d.checked)})}),e.querySelectorAll("[data-out-rm]").forEach(d=>{d.onclick=()=>w(u=>{u.outputs=(u.outputs||[]).filter((y,O)=>O!==Number(d.dataset.outRm))})}),s(e,"exit",d=>d.steps.find(u=>u.id===c.id)?.exitConditions?.checks||[],(d,u)=>{let y=d.steps.find(O=>O.id===c.id);y&&(y.exitConditions=u.length>0?{...y.exitConditions||{},checks:u}:void 0)},p),s(e,"verify",d=>{let u=d.steps.find(y=>y.id===c.id);return u?.checks?.length?u.checks:u?.check?.checks||[]},(d,u)=>{let y=d.steps.find(O=>O.id===c.id);y&&(y.checks=u,y.check=void 0)},p),e.querySelector("#wfAddBranchBtn")?.addEventListener("click",()=>w(d=>{d.branches=[...d.branches||[],{name:`branch_${(d.branches?.length||0)+1}`,target:"",role:"pass"}]})),e.querySelectorAll("[data-br-rm]").forEach(d=>{d.onclick=()=>w(u=>{u.branches=(u.branches||[]).filter((y,O)=>O!==Number(d.dataset.brRm))})}),e.querySelectorAll("[data-br-field]").forEach(d=>{d.onchange=()=>w(u=>{let y=u.branches?.[Number(d.dataset.brIdx)];if(!y)return;let O=d.dataset.brField;O==="countsTowardLoop"?y.countsTowardLoop=d.checked:O==="startsNewRound"?y.startsNewRound=d.checked||void 0:O==="name"?y.name=d.value.trim():O==="role"?y.role=d.value:O==="target"&&(y.target=d.value)})}),e.querySelector("#wfAddSfExitBtn")?.addEventListener("click",()=>w(d=>{d.exits={...d.exits||{}};let u=Object.keys(d.exits).length+1,y=u===1?"done":`exit_${u}`;for(;d.exits[y]!==void 0;)u++,y=`exit_${u}`;d.exits[y]=""})),e.querySelectorAll("[data-sf-exit-rename]").forEach(d=>{d.onchange=()=>{let u=d.dataset.sfExitRename,y=d.value.trim();if(!y||y===u){d.value=u;return}if(!/^[a-zA-Z0-9][a-zA-Z0-9_-]{0,63}$/.test(y)){A("出口名仅支持字母、数字、下划线和短横线"),d.value=u;return}if(c.exits&&c.exits[y]!==void 0){A(`出口 '${y}' 已存在`),d.value=u;return}w(O=>{if(!O.exits||O.exits[u]===void 0)return;let _={};for(let[b,E]of Object.entries(O.exits))_[b===u?y:b]=E;O.exits=_})}}),e.querySelectorAll("[data-sf-exit]").forEach(d=>{d.onchange=()=>w(u=>{u.exits={...u.exits||{},[d.dataset.sfExit]:d.value}})}),e.querySelectorAll("[data-sf-exit-rm]").forEach(d=>{d.onclick=()=>w(u=>{u.exits&&delete u.exits[d.dataset.sfExitRm]})}),e.querySelectorAll("[data-edge-field]").forEach(d=>{d.onchange=()=>w(u=>{u[d.dataset.edgeField]=d.value||void 0})})},v=p=>{let{def:c,selectedStepIds:m,readOnly:g,skills:f}=p,R=new Set(m),W=(c.steps||[]).filter(M=>R.has(M.id)),T=W.filter(M=>$t(M.kind)==="agent").length;e.innerHTML=`<div class="wf-insp-head"><strong>已多选 ${W.length} 个节点</strong>${p.onCloseSheet?'<button type="button" class="btn btn-xs wf-sheet-back-btn" id="wfInspBackBtn">← 返回画布</button>':""}</div><div class="wf-insp-body"><div class="wf-skill-chips">${W.map(M=>`<span class="tag mono">${a(M.id)}</span>`).join("")}</div><div class="wf-insp-sec"><div class="wf-insp-sec-title">批量操作</div><div class="action-bar" style="flex-wrap:wrap;"><button type="button" class="btn btn-primary btn-sm" id="wfMultiCopyBtn">📋 复制 (${W.length})</button><button type="button" class="btn btn-sm" id="wfMultiSubflowBtn">⧉ 另存子流程</button>${g?"":'<button type="button" class="btn btn-danger btn-sm" id="wfMultiDelBtn">删除选中</button>'}</div></div>`+(!g&&T>0?`<div class="wf-insp-sec"><div class="wf-insp-sec-title">批量模型档位 (${T} Agent)</div><div class="action-bar" style="flex-wrap:wrap;"><button type="button" class="btn btn-xs" data-batch-tier="pro">Pro</button><button type="button" class="btn btn-xs" data-batch-tier="flash">Flash</button><button type="button" class="btn btn-xs" data-batch-tier="lite">Lite</button><button type="button" class="btn btn-ghost btn-xs" data-batch-tier="">清除</button></div></div><div class="wf-insp-sec"><div class="wf-insp-sec-title">批量追加 Skill</div><select id="wfBatchAddSkill" class="wf-mini-select"><option value="">选择 Skill…</option>${f.map(M=>`<option value="${a(M.canonicalRef)}">[${a(M.layer)}] ${a(M.name||M.bareId)}</option>`).join("")}</select></div>`:"")+"</div>",e.querySelector("#wfInspBackBtn")?.addEventListener("click",()=>p.onCloseSheet?.()),e.querySelector("#wfMultiCopyBtn")?.addEventListener("click",()=>p.onCopySelection()),e.querySelector("#wfMultiSubflowBtn")?.addEventListener("click",()=>p.onSaveAsSubflow()),e.querySelector("#wfMultiDelBtn")?.addEventListener("click",()=>p.onDeleteSelection()),e.querySelectorAll("[data-batch-tier]").forEach(M=>{M.onclick=()=>{let C=M.dataset.batchTier||void 0;p.onMutate(x=>{for(let D of x.steps)R.has(D.id)&&$t(D.kind)==="agent"&&(D.model=C)}),A(`已批量设置 ${T} 个节点模型档位`)}}),e.querySelector("#wfBatchAddSkill")?.addEventListener("change",M=>{let C=M.target.value;C&&(p.onMutate(x=>{for(let D of x.steps)if(R.has(D.id)&&$t(D.kind)==="agent"){let I=[...D.skills||[]];!I.includes(C)&&I.length<8&&I.push(C),D.skills=I}}),A(`已向 ${T} 个节点追加 Skill`))})};return{render(p){if(n(),p.selectedStepIds.length>1)v(p);else if(p.selectedStepIds.length===1){let c=(p.def.steps||[]).find(m=>m.id===p.selectedStepIds[0]);c?l(p,c):o(p)}else o(p)},destroy(){n()}}}function Di(e){return e==="Repo"?'<span class="tag tag-branch">Repo</span>':e==="Global"?'<span class="tag tag-plan">Global</span>':'<span class="tag">Builtin</span>'}function Hi(e,t,n={}){let{state:s}=e,r=null,i=null,o=null,l=null,v=null,p=()=>!!(r&&r.querySelector(".wf-studio")),c=()=>{if(!r)return;let h=r.querySelector("#wfStudioList");if(!h)return;let H=s.searchQuery.trim().toLowerCase(),F=s.workflows.filter(z=>!s.includeShadowed&&z.shadowedBy||s.layerFilter&&z.layer!==s.layerFilter||s.kindFilter&&z.kind!==s.kindFilter?!1:H?`${z.canonicalRef} ${z.bareId} ${z.name} ${z.description}`.toLowerCase().includes(H):!0);if(F.length===0){h.innerHTML='<div class="empty-col" style="padding:16px;">未匹配到工作流模板</div>';return}h.innerHTML=F.map(z=>`
        <button type="button" class="wf-lib-item ${s.selectedRef===z.canonicalRef&&!s.isNewDraft?"is-selected":""}" data-studio-ref="${a(z.canonicalRef)}">
          <div class="wf-lib-item-top">
            <strong class="wf-lib-item-name">${a(z.name||z.bareId)}</strong>
            ${Di(z.layer)}
          </div>
          <div class="wf-lib-item-ref mono">${a(z.canonicalRef)}</div>
          <div class="wf-lib-item-badges">
            <span class="tag">${z.kind==="Subflow"?"子流程":"主流程"}</span>
            ${z.isReadOnly?'<span class="tag">只读</span>':""}
            ${z.hasCommandVerify?'<span class="tag tag-warn">command</span>':""}
            ${z.shadowedBy?`<span class="tag tag-warn">被 ${a(z.shadowedBy)} 遮蔽</span>`:""}
          </div>
        </button>
      `).join(""),h.querySelectorAll("[data-studio-ref]").forEach(z=>{z.onclick=()=>{let G=z.dataset.studioRef;G&&e.loadWorkflowByRef(G)}})},m=()=>{if(!r)return;let h=r.querySelector("#wfClipboardTray");if(!h)return;let H=Gn();if(!H){h.classList.add("hidden"),h.innerHTML="";return}let F=s.selectedStepIds.length===1;h.classList.remove("hidden"),h.innerHTML=`
      <span class="wf-clip-info">📋 已复制 <strong>${H.steps.length}</strong> 个节点 <span class="text-muted mono">(${a(H.sourceWorkflowRef)})</span></span>
      <div class="action-bar" style="gap:4px;">
        <button type="button" class="btn btn-primary btn-xs" id="wfClipPasteBtn" title="智能粘贴到当前工作流 (Ctrl+V)">粘贴 Ctrl+V</button>
        ${F?`<button type="button" class="btn btn-xs" id="wfClipPasteAfterBtn" title="接在所选节点 ${a(s.selectedStepIds[0])} 后粘贴">接在选中后</button>`:""}
        <button type="button" class="btn btn-ghost btn-xs" id="wfClipClearBtn" title="清空节点剪贴板">✕</button>
      </div>
    `,h.querySelector("#wfClipPasteBtn")?.addEventListener("click",()=>{e.handleSmartPaste(!1)}),h.querySelector("#wfClipPasteAfterBtn")?.addEventListener("click",()=>{e.handleSmartPaste(!0)}),h.querySelector("#wfClipClearBtn")?.addEventListener("click",()=>{Ti()})},g=()=>{if(!r)return;let h=r.querySelector("#wfDiskConflictBanner");if(h){if(!s.diskConflictSha){h.classList.add("hidden"),h.innerHTML="";return}h.classList.remove("hidden"),h.innerHTML=`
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
    `,h.querySelectorAll("[data-diag-step]").forEach(F=>{F.onclick=()=>{let z=F.dataset.diagStep?.split("/")[0];!z||!s.draftDef||s.draftDef.steps.some(G=>G.id===z)&&(s.selectedStepIds=[z],s.activePane="canvas",D(!1),i?.centerOnNodes([z]))}})},R=()=>{if(!r)return;let h=r.querySelector("#wfStudioTitle"),H=r.querySelector("#wfStudioMeta");h&&(h.innerHTML=`
        <span>${a(s.draftDef?.name||s.draftDef?.id||"未选择工作流")}</span>
        ${s.isDirty?'<span class="wf-dirty-dot" title="有未保存改动">●</span>':""}
        ${Di(s.loadedLayer)}
        ${s.loadedReadOnly?'<span class="tag">只读</span>':""}
      `),H&&(H.textContent=s.selectedRef||(s.draftDef?`${s.draftScope}:${s.draftDef.id} (草稿)`:""));let F=r.querySelector("#wfUndoBtn"),z=r.querySelector("#wfRedoBtn");F&&(F.disabled=s.loadedReadOnly||s.undoStack.length===0),z&&(z.disabled=s.loadedReadOnly||s.redoStack.length===0);let G=r.querySelector("#wfSaveBtn"),$=r.querySelector("#wfForkBtn"),P=r.querySelector("#wfDeleteBtn"),w=r.querySelector("#wfRunLocalBtn"),j=r.querySelector("#wfSaveScopeSel");if(G&&(G.classList.toggle("hidden",s.loadedReadOnly),G.disabled=s.hasCommandVerify&&t.mode==="mcp"),$&&$.classList.toggle("hidden",!s.loadedReadOnly),P&&P.classList.toggle("hidden",s.loadedReadOnly||s.isNewDraft||!s.selectedRef),w){let u=!!(s.selectedRef&&!s.isDirty&&s.sessionLocalCompatible&&(s.draftDef?.kind||"workflow").toLowerCase()!=="subflow");w.classList.toggle("hidden",!u)}if(j){j.classList.toggle("hidden",s.loadedReadOnly);let u=j.querySelector('option[value="repo"]');u&&(u.disabled=!s.hasRepoLibrary),j.value=s.draftScope}let k=r.querySelector("#wfTrustBar");if(k){k.classList.toggle("hidden",!s.hasCommandVerify||s.loadedReadOnly);let u=k.querySelector("#wfStudioTrustCommandVerify"),y=k.querySelector("#wfStudioTrustHint");u&&(u.disabled=t.mode==="mcp",u.checked=s.trustCommandVerify),y&&(y.textContent=t.mode==="mcp"?"MCP 模式禁止保存 verify(command)，请切换至 Web 看板人工授信保存。":"勾选后将记录人工授信审计日志并允许保存。")}r.querySelectorAll("[data-studio-pane]").forEach(u=>{u.classList.toggle("active",u.dataset.studioPane===s.activePane)}),r.querySelectorAll("[data-graph-mode]").forEach(u=>{u.classList.toggle("active",u.dataset.graphMode===s.graphViewMode)});let q=r.querySelector("#wfDirToggleBtn");q&&(q.textContent=s.direction==="TD"?"方向: 纵向":"方向: 横向");let d=r.querySelector("#wfToolToggleBtn");d&&(d.textContent=s.interactionTool==="pan"?"抓手":"框选"),m()},W=()=>{if(!r)return;let h=r.querySelector("#wfStudioYamlEditor");h&&(h.readOnly=s.loadedReadOnly,document.activeElement!==h&&(h.value=s.draftYaml));let H=r.querySelector("#wfStudioMermaidPre");H&&(H.textContent=s.preview?.mermaid||"（当前工作流尚未编译出 Mermaid 源码）"),f(),R()},T=()=>{if(!r)return;let h=r.querySelector(".wf-studio");h&&(h.classList.toggle("is-lib-open",s.libraryDrawerOpen),h.classList.toggle("is-sheet-open",s.narrowSheetOpen))},M=()=>{if(!o||!s.draftDef)return;let h=s.workflows.filter(H=>H.kind==="Subflow");o.render({transport:t,boardState:s.boardState,def:s.draftDef,selectedStepIds:s.selectedStepIds,readOnly:s.loadedReadOnly,skills:s.skills,schema:s.schema,subflows:h,danglingByStep:s.danglingByStep,onMutate:(H,F)=>{e.mutateDefinition(H,F)},onSelectSteps:H=>{s.selectedStepIds=H,x()},onResolveDangling:(H,F,z)=>e.handleResolveDangling(H,F,z),onDismissDangling:(H,F)=>e.handleDismissDangling(H,F),onCopySelection:()=>e.handleCopySelection(),onDeleteSelection:()=>{e.handleDeleteSelection()},onSaveAsSubflow:()=>{e.handleSaveAsSubflow()},onForkWorkflow:()=>{e.forkCurrentToCustom()},onOpenUserTierConfig:n.onOpenUserTierConfig,onCloseSheet:()=>{s.narrowSheetOpen=!1,T()}})},C=(h=!1)=>{if(r){if(i&&(s.draftDef||s.preview)){let H=s.graphViewMode==="flattened"&&s.preview?on(s.preview,s.draftDef,s.diagnostics):s.draftDef?no(s.draftDef,s.diagnostics,s.danglingByStep):on(s.preview,null,s.diagnostics);i.render(H,{direction:s.direction,readOnly:s.loadedReadOnly||s.graphViewMode==="flattened",selectedStepIds:s.selectedStepIds,selectedEdgeId:s.selectedEdge?.id||null,fitIfFirst:h})}m()}},x=(h=!1)=>{r&&(C(h),M())},D=(h=!1)=>{r&&(r.querySelector("#wfPaneCanvas")?.classList.toggle("hidden",s.activePane!=="canvas"),r.querySelector("#wfPaneYaml")?.classList.toggle("hidden",s.activePane!=="yaml"),r.querySelector("#wfPaneMermaid")?.classList.toggle("hidden",s.activePane!=="mermaid"),c(),R(),g(),W(),x(h),T())},I=()=>`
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
  `,B=h=>{let H=h.querySelector("#wfPaneCanvas"),F=h.querySelector("#wfStudioInspector");i=$n(H,{mode:"studio",direction:s.direction,readOnly:s.loadedReadOnly,initialViewport:s.savedViewport,onSelectionChange:(k,q)=>{s.selectedStepIds=k,s.selectedEdge=q,k.length>0&&h.clientWidth<720&&(s.narrowSheetOpen=!0,T()),M(),m()},onConnectPort:(k,q,d)=>{e.handleConnectPort(k,q,d)},onDeleteEdge:k=>{s.selectedEdge=k,e.handleDeleteSelection()},onNodeDoubleClick:k=>{s.selectedStepIds=[k],s.narrowSheetOpen=!0,T(),M()},onViewportChange:k=>{s.savedViewport=k}}),i.setInteractionTool(s.interactionTool),o=Ri(F);let z=h.querySelector("#wfStudioSearch");z.oninput=()=>{s.searchQuery=z.value,c()};let G=h.querySelector("#wfStudioLayerFilter");G.onchange=()=>{s.layerFilter=G.value,c()};let $=h.querySelector("#wfStudioKindFilter");$.onchange=()=>{s.kindFilter=$.value,c()};let P=h.querySelector("#wfStudioIncludeShadowed");P.onchange=()=>{s.includeShadowed=P.checked,c()},h.querySelector("#wfNewFlowBtn")?.addEventListener("click",()=>{e.startNewWorkflow("workflow")}),h.querySelector("#wfNewSubflowBtn")?.addEventListener("click",()=>{e.startNewWorkflow("subflow")}),h.querySelector("#wfRefreshLibBtn")?.addEventListener("click",()=>{Ft(),e.loadCatalog()}),h.querySelector("#wfToggleLibBtn")?.addEventListener("click",()=>{s.libraryDrawerOpen=!s.libraryDrawerOpen,T()}),h.querySelector("#wfCloseLibDrawerBtn")?.addEventListener("click",()=>{s.libraryDrawerOpen=!1,T()}),h.querySelector("#wfLibBackdrop")?.addEventListener("click",()=>{s.libraryDrawerOpen=!1,T()}),h.querySelector("#wfToggleSheetBtn")?.addEventListener("click",()=>{s.narrowSheetOpen=!s.narrowSheetOpen,T()}),h.querySelector("#wfSaveBtn")?.addEventListener("click",()=>{e.handleSaveWorkflow(!1)}),h.querySelector("#wfForkBtn")?.addEventListener("click",()=>{e.forkCurrentToCustom()}),h.querySelector("#wfDeleteBtn")?.addEventListener("click",()=>{e.handleDeleteWorkflow()}),h.querySelector("#wfRunLocalBtn")?.addEventListener("click",()=>{s.selectedRef&&n.onStartSessionLocal?.(s.selectedRef)}),h.querySelector("#wfSaveScopeSel")?.addEventListener("change",k=>{let q=k.target.value;s.draftScope=q==="repo"&&s.hasRepoLibrary?"repo":"global"}),h.querySelector("#wfStudioTrustCommandVerify")?.addEventListener("change",k=>{s.trustCommandVerify=k.target.checked}),h.querySelectorAll("[data-studio-pane]").forEach(k=>{k.onclick=()=>{let q=k.dataset.studioPane;if(q===s.activePane)return;let d=s.activePane==="yaml";s.activePane=q,D(!1),d&&s.isDirty&&e.syncFromYaml()}}),h.querySelectorAll("[data-graph-mode]").forEach(k=>{k.onclick=()=>{let q=k.dataset.graphMode;q!==s.graphViewMode&&(s.graphViewMode=q,q==="flattened"&&!s.preview&&s.draftDef?e.syncFromDefinition(!0):(R(),x(!1)))}}),h.querySelector("#wfDirToggleBtn")?.addEventListener("click",()=>{s.direction=s.direction==="TD"?"LR":"TD",R(),x(!1),window.requestAnimationFrame(()=>i?.fitToView())}),h.querySelector("#wfToolToggleBtn")?.addEventListener("click",()=>{s.interactionTool=s.interactionTool==="pan"?"select":"pan",i?.setInteractionTool(s.interactionTool),R()}),h.querySelector("#wfFitBtn")?.addEventListener("click",()=>i?.fitToView()),h.querySelector("#wfZoomInBtn")?.addEventListener("click",()=>i?.zoomBy(1.18)),h.querySelector("#wfZoomOutBtn")?.addEventListener("click",()=>i?.zoomBy(1/1.18)),h.querySelector("#wfUndoBtn")?.addEventListener("click",()=>e.applyUndoRedo("undo")),h.querySelector("#wfRedoBtn")?.addEventListener("click",()=>e.applyUndoRedo("redo"));let w=h.querySelector("#wfAddStepSel");w.onchange=()=>{let k=w.value;w.value="",k&&e.handleAddStep(k)};let j=h.querySelector("#wfStudioYamlEditor");j.oninput=()=>{e.cancelPendingSync(),s.draftYaml=j.value,s.loadedReadOnly||(s.isDirty=!0,s.yamlDirtyFromDef=!1,R())},h.querySelector("#wfYamlValidateBtn")?.addEventListener("click",()=>{e.syncFromYaml().then(k=>{A(k?"YAML 校验通过，已同步画布":"YAML 存在校验错误，请查看诊断条")})}),h.querySelector("#wfYamlCopyBtn")?.addEventListener("click",()=>{Oe(s.draftYaml,"已复制工作流 YAML")}),h.querySelector("#wfCopyMermaidBtn")?.addEventListener("click",()=>{s.preview?.mermaid&&Oe(s.preview.mermaid,"已复制 Mermaid 源码")}),l=Si(()=>{p()&&m()}),v=k=>{if(!p()||Pn()!==null)return;let q=k.target,d=q?.tagName;if(d==="INPUT"||d==="TEXTAREA"||d==="SELECT"||!!q?.isContentEditable){(k.ctrlKey||k.metaKey)&&k.key.toLowerCase()==="s"&&(k.preventDefault(),e.handleSaveWorkflow(!1));return}let y=k.ctrlKey||k.metaKey,O=k.key.toLowerCase();y&&O==="z"&&!k.shiftKey?(k.preventDefault(),e.applyUndoRedo("undo")):y&&O==="z"&&k.shiftKey||y&&O==="y"?(k.preventDefault(),e.applyUndoRedo("redo")):y&&O==="c"&&s.selectedStepIds.length>0?(k.preventDefault(),e.handleCopySelection()):y&&O==="v"&&Gn()?(k.preventDefault(),e.handleSmartPaste(!1)):y&&O==="s"?(k.preventDefault(),e.handleSaveWorkflow(!1)):y&&O==="a"&&s.activePane==="canvas"&&s.draftDef?(k.preventDefault(),s.selectedStepIds=(s.draftDef.steps||[]).map(_=>_.id),x(!1)):(k.key==="Delete"||k.key==="Backspace")&&s.activePane==="canvas"&&!s.loadedReadOnly&&(s.selectedStepIds.length>0||s.selectedEdge)?(k.preventDefault(),e.handleDeleteSelection()):!y&&k.key==="0"&&s.activePane==="canvas"?(k.preventDefault(),i?.fitToView()):k.key==="Escape"&&(s.narrowSheetOpen?(s.narrowSheetOpen=!1,T()):s.libraryDrawerOpen?(s.libraryDrawerOpen=!1,T()):(s.selectedStepIds.length>0||s.selectedEdge)&&(s.selectedStepIds=[],s.selectedEdge=null,x(!1)))},window.addEventListener("keydown",v)},L=()=>{e.cancelPendingSync(),i&&(s.savedViewport=i.getViewport(),i.destroy(),i=null),o&&(o.destroy(),o=null),l&&(l(),l=null),v&&(window.removeEventListener("keydown",v),v=null),r=null};return{mount(h){L(),r=h,h.className="wf-studio-host",h.innerHTML=I(),B(h)},unmount:L,isMounted:p,renderSidebarList:c,renderClipboardTray:m,renderDiskConflictBanner:g,updateDiagnosticsUi:f,renderToolbarState:R,updateYamlAndMetaUi:W,renderInspectorOnly:M,renderCanvasOnly:C,renderCanvasAndInspector:x,renderAllPanes:D,centerOnNodes(h){i?.centerOnNodes(h)},async flushFocusedInspectorInput(){let h=r?.querySelector("#wfStudioInspector"),H=document.activeElement;h&&H&&h.contains(H)&&(H.blur(),await Promise.resolve())},isInspectorFocused(){let h=r?.querySelector("#wfStudioInspector");return!!(h&&document.activeElement&&h.contains(document.activeElement))},setCatalogError(h){let H=r?.querySelector("#wfStudioList");H&&(H.innerHTML=`<div class="banner banner-err">${a(h)}</div>`)}}}var Ol=50;function In(e){return JSON.parse(JSON.stringify(e))}function Nl(e="workflow"){return e==="subflow"?{schemaVersion:1,id:"custom-subflow",name:"自定义子流程",description:"可复用的子流程模板",kind:"subflow",entry:"step_1",maxTotalSteps:20,inputs:{},exits:["done"],steps:[{id:"step_1",title:"执行子步骤",kind:"agent",workspace:"isolated",session:"fresh",prompt:"请完成子流程任务并汇报结果。",next:"done"}]}:{schemaVersion:1,id:"custom-flow",name:"自定义工作流",description:"多步骤可视化编排工作流",kind:"workflow",entry:"implement",maxTotalSteps:40,inputs:{},steps:[{id:"implement",title:"实现需求",kind:"agent",workspace:"isolated",session:"fresh",prompt:"请完成需求开发并提交改动。",next:"verify_tests"},{id:"verify_tests",title:"运行托管测试",kind:"verify",mode:"test_queue",verifyPreset:"default",maxIterations:3,onMaxIterations:"$escalate",onPass:"deliver_main",onFail:"implement"},{id:"deliver_main",title:"提交交付队列",kind:"deliver",mode:"auto",onMergeFail:"implement"}]}}function la(e){return e?JSON.stringify({repoId:e.activeRepositoryId||"",defaultAdapter:e.config?.defaultAdapter||"",defaultModel:e.config?.defaultModel||"",verifyPresets:e.config?.verifyPresets||[],tiers:e.userConfig?.modelTiers||null,adapters:(e.adapters||[]).map(t=>`${t.name}:${t.isAvailable}:${t.statusSummary||""}`)}):""}function Wi(e,t={}){let n={boardState:null,workflows:[],hasRepoLibrary:!1,skills:[],schema:null,skillsLoaded:!1,searchQuery:"",layerFilter:"",kindFilter:"",includeShadowed:!0,selectedRef:null,loadedLayer:"Global",loadedReadOnly:!1,loadedSourceSha256:"",diskConflictSha:null,diskConflictIgnoredSha:null,draftDef:null,draftYaml:"",draftScope:"global",draftHasComments:!1,visualCommentWarned:!1,isDirty:!1,yamlDirtyFromDef:!1,isNewDraft:!1,trustCommandVerify:!1,lastBoardInspectorSig:"",preview:null,diagnostics:[],hasCommandVerify:!1,sessionLocalCompatible:!1,activePane:"canvas",graphViewMode:"author",direction:"TD",interactionTool:"pan",savedViewport:null,selectedStepIds:[],selectedEdge:null,danglingByStep:{},undoStack:[],redoStack:[],libraryDrawerOpen:!1,narrowSheetOpen:!1},s=null,r,i=0,o=()=>!!s?.isMounted(),l=()=>{window.clearTimeout(r),r=void 0,i++},v=()=>{n.draftDef&&(n.undoStack.push({def:In(n.draftDef),selectedStepIds:[...n.selectedStepIds],danglingByStep:In(n.danglingByStep)}),n.undoStack.length>Ol&&n.undoStack.shift(),n.redoStack=[])},p=async(P=!1)=>{if(!n.draftDef)return!1;window.clearTimeout(r),r=void 0;let w=async()=>{if(!n.draftDef)return!1;let j=++i;try{let k=await e.serializeWorkflow({definition:n.draftDef,workflowId:n.draftDef.id||"custom-flow",scope:n.draftScope});return j!==i?!1:(n.draftYaml=k.yamlContent||n.draftYaml,n.yamlDirtyFromDef=!1,n.preview=k.preview||null,n.diagnostics=k.diagnostics||[],n.hasCommandVerify=!!k.hasCommandVerify,n.sessionLocalCompatible=!!k.sessionLocalCompatible,s?.updateYamlAndMetaUi(),s?.renderCanvasOnly(),!0)}catch(k){return j!==i||(n.diagnostics=[{code:"SERIALIZE_ERROR",message:k.message}],s?.updateDiagnosticsUi()),!1}};return P?await w():(r=window.setTimeout(()=>{w()},220),!0)},c=async()=>{let P=++i;try{let w=await e.parseWorkflow({yamlContent:n.draftYaml,workflowId:n.draftDef?.id||void 0,scope:n.draftScope});return P!==i?!1:(w.definition&&(n.draftDef=w.definition),n.draftHasComments=!!w.hasComments,n.preview=w.preview||null,n.diagnostics=w.diagnostics||[],n.hasCommandVerify=!!w.hasCommandVerify,n.sessionLocalCompatible=!!w.sessionLocalCompatible,s?.updateYamlAndMetaUi(),s?.renderCanvasAndInspector(),w.valid)}catch(w){return n.diagnostics=[{code:"PARSE_ERROR",message:w.message}],s?.updateDiagnosticsUi(),!1}},m=async(P,w,j={})=>{if(!n.draftDef)return!1;if(n.loadedReadOnly)return A("内置模板只读，请先点击「派生副本」或粘贴时一键派生"),!1;if(n.draftHasComments&&!n.visualCommentWarned&&!j.skipCommentPrompt){if(!await Fe(`该 YAML 包含手工 # 注释。可视化编辑重新序列化后会移除手工注释；如需完整保留注释，请切换至「YAML 源码」标签页直接编辑。

是否继续可视化编辑？`,"YAML 注释保留提示","继续可视化编辑"))return!1;n.visualCommentWarned=!0}return v(),P(n.draftDef),j.nextSelection&&(n.selectedStepIds=j.nextSelection),j.nextDangling&&(n.danglingByStep=j.nextDangling),n.isDirty=!0,n.yamlDirtyFromDef=!0,s?.renderToolbarState(),s?.renderCanvasAndInspector(),p(!1),!0},g=P=>{if(!n.draftDef||n.loadedReadOnly)return;let w=P==="undo"?n.undoStack:n.redoStack,j=P==="undo"?n.redoStack:n.undoStack,k=w.pop();k&&(j.push({def:In(n.draftDef),selectedStepIds:[...n.selectedStepIds],danglingByStep:In(n.danglingByStep)}),n.draftDef=k.def,n.selectedStepIds=k.selectedStepIds,n.danglingByStep=k.danglingByStep,n.selectedEdge=null,n.isDirty=!0,n.yamlDirtyFromDef=!0,s?.renderToolbarState(),s?.renderCanvasAndInspector(),p(!1))},f=async()=>{if(!n.skillsLoaded){n.skillsLoaded=!0;try{let[P,w]=await Promise.all([e.listSkills().catch(()=>null),e.getWorkflowSchema().catch(()=>null)]);P?.skills&&(n.skills=P.skills),w&&(n.schema=w),o()&&s?.renderInspectorOnly()}catch{}}},R=async(P,w=!1)=>{if(!(!w&&n.isDirty&&!await Fe("当前工作流有未保存改动，切换将丢弃草稿。确定切换吗？","未保存改动","丢弃并切换",!0))){l();try{let j=await e.getWorkflow(P);n.selectedRef=j.canonicalRef,n.loadedLayer=j.layer,n.loadedReadOnly=!!j.isReadOnly,n.loadedSourceSha256=j.sourceSha256||"",n.diskConflictSha=null,n.diskConflictIgnoredSha=null,n.draftYaml=j.yamlContent||"",n.draftDef=j.definition?In(j.definition):null,n.draftHasComments=!!j.hasComments,n.visualCommentWarned=!1,n.draftScope=j.layer==="Repo"&&n.hasRepoLibrary?"repo":"global",n.isDirty=!1,n.yamlDirtyFromDef=!1,n.isNewDraft=!1,n.trustCommandVerify=!1,n.preview=j.preview||null,n.diagnostics=j.diagnostics||[],n.hasCommandVerify=!!j.hasCommandVerify,n.sessionLocalCompatible=typeof j.sessionLocalCompatible=="boolean"?j.sessionLocalCompatible:!!(j.valid&&!j.hasCommandVerify),n.selectedStepIds=[],n.selectedEdge=null,n.danglingByStep={},n.undoStack=[],n.redoStack=[],n.savedViewport=null,n.libraryDrawerOpen=!1,n.narrowSheetOpen=!1,n.draftDef||(n.activePane="yaml"),t.onSelectedRefChange?.(n.selectedRef),o()&&s?.renderAllPanes(!0)}catch(j){A(`加载工作流失败：${j.message}`)}}},W=async P=>{try{let w=await e.listWorkflows({includeShadowed:!0});if(n.workflows=w.workflows||[],n.hasRepoLibrary=!!w.hasRepoLibrary,!n.hasRepoLibrary&&n.draftScope==="repo"&&(n.draftScope="global"),n.selectedRef&&!n.isNewDraft){let k=n.workflows.find(q=>q.canonicalRef===n.selectedRef);k&&n.loadedSourceSha256&&k.sourceSha256&&k.sourceSha256!==n.loadedSourceSha256&&k.sourceSha256!==n.diskConflictIgnoredSha&&(n.diskConflictSha=k.sourceSha256)}o()&&(s?.renderSidebarList(),s?.renderDiskConflictBanner());let j=P||(n.draftDef?null:n.selectedRef||n.workflows[0]?.canonicalRef||null);j&&j!==n.selectedRef?await R(j,!0):j&&!n.draftDef&&await R(j,!0)}catch(w){o()&&s?.setCatalogError(w.message)}},T=async P=>{if(n.isDirty&&!await Fe("当前草稿尚未保存，新建将替换当前编辑区。确定继续吗？","新建工作流","继续新建",!0))return;l();let w=Nl(P);n.selectedRef=null,n.loadedLayer=n.hasRepoLibrary?"Repo":"Global",n.loadedReadOnly=!1,n.loadedSourceSha256="",n.diskConflictSha=null,n.diskConflictIgnoredSha=null,n.draftDef=w,n.draftScope=n.hasRepoLibrary?"repo":"global",n.draftHasComments=!1,n.visualCommentWarned=!1,n.isDirty=!0,n.yamlDirtyFromDef=!0,n.isNewDraft=!0,n.trustCommandVerify=!1,n.selectedStepIds=[],n.selectedEdge=null,n.danglingByStep={},n.undoStack=[],n.redoStack=[],n.savedViewport=null,n.activePane="canvas",n.graphViewMode="author",n.libraryDrawerOpen=!1,t.onSelectedRefChange?.(null),o()&&s?.renderAllPanes(!0),await p(!0)},M=async()=>{if(!n.draftDef)return!1;l();let P=(n.draftDef.id||"custom-flow").replace(/[^a-z0-9/_-]/gi,"-").toLowerCase(),w=P.endsWith("-custom")?`${P}-2`:`${P}-custom`;return n.draftDef=In(n.draftDef),n.draftDef.id=w,n.draftDef.name=`${n.draftDef.name||P} (自定义副本)`,n.selectedRef=null,n.loadedReadOnly=!1,n.loadedSourceSha256="",n.diskConflictSha=null,n.draftScope=n.hasRepoLibrary?"repo":"global",n.loadedLayer=n.draftScope==="repo"?"Repo":"Global",n.isDirty=!0,n.yamlDirtyFromDef=!0,n.isNewDraft=!0,n.graphViewMode="author",n.undoStack=[],n.redoStack=[],t.onSelectedRefChange?.(null),o()&&s?.renderAllPanes(!1),await p(!0),A(`已派生自定义副本 ${w}，可自由编辑并保存`),!0};return{state:n,bindDom(P){s=P},cancelPendingSync:l,syncFromDefinition:p,syncFromYaml:c,mutateDefinition:m,applyUndoRedo:g,loadSkillsAndSchema:f,loadCatalog:W,loadWorkflowByRef:R,startNewWorkflow:T,forkCurrentToCustom:M,handleCopySelection:()=>{if(!n.draftDef||n.selectedStepIds.length===0){A("请先在画布中选中至少 1 个节点");return}let P=ia(n.draftDef,n.selectedStepIds,n.selectedRef||n.draftDef.id||"draft");P&&(Ii(P),A(`已复制 ${P.steps.length} 个节点（可跨工作流粘贴）`),s?.renderClipboardTray())},handleSmartPaste:async(P=!1)=>{let w=Gn();if(!w){A("剪贴板为空，请先在任意工作流中复制节点");return}if(n.draftDef||await T("workflow"),!n.draftDef)return;if(n.loadedReadOnly){if(!await Fe(`当前打开的是只读内置模板 (${n.selectedRef||n.draftDef.id})。
是否一键派生自定义副本并将剪贴板中的 ${w.steps.length} 个节点粘贴进去？`,"派生副本并粘贴","派生并粘贴"))return;await M()}let j=P&&n.selectedStepIds.length===1?n.selectedStepIds[0]:null,k=Bi(n.draftDef,w,{anchorStepId:j}),q={...n.danglingByStep};for(let[u,y]of Object.entries(k.danglingByStep))q[u]=[...q[u]||[],...y];await m(u=>{u.entry=k.nextDef.entry,u.inputs=k.nextDef.inputs,u.steps=k.nextDef.steps},"智能粘贴节点",{nextSelection:k.pastedStepIds,nextDangling:q})&&(n.activePane="canvas",n.graphViewMode="author",s?.renderAllPanes(!1),window.requestAnimationFrame(()=>s?.centerOnNodes(k.pastedStepIds)),A(k.summary))},handleDeleteSelection:async()=>{if(!n.draftDef||n.loadedReadOnly)return;if(n.selectedEdge){let w=n.selectedEdge;await m(j=>{let k=j.steps.find(q=>q.id===w.from);k&&(w.kind==="next"&&k.next===w.to?k.next=void 0:w.kind==="onApprove"&&k.onApprove===w.to?k.onApprove=void 0:w.kind==="onReject"&&k.onReject===w.to?k.onReject=void 0:w.kind==="onPass"&&k.onPass===w.to?k.onPass=void 0:w.kind==="onFail"&&k.onFail===w.to?k.onFail=void 0:w.kind==="onMergeFail"&&k.onMergeFail===w.to?k.onMergeFail=void 0:w.kind==="decisionBranch"&&k.branches?k.branches=k.branches.filter(q=>!(q.target===w.to&&(!w.branchName||q.name===w.branchName))):w.kind==="subflowExit"&&k.exits&&w.exitName&&delete k.exits[w.exitName])},"删除连线"),n.selectedEdge=null;return}if(n.selectedStepIds.length===0)return;let P=new Set(n.selectedStepIds);await m(w=>{w.steps=w.steps.filter(j=>!P.has(j.id));for(let j of w.steps)if(j.next&&P.has(j.next)&&(j.next=void 0),j.onApprove&&P.has(j.onApprove)&&(j.onApprove=void 0),j.onReject&&P.has(j.onReject)&&(j.onReject=void 0),j.onPass&&P.has(j.onPass)&&(j.onPass=void 0),j.onFail&&P.has(j.onFail)&&(j.onFail=void 0),j.onMergeFail&&P.has(j.onMergeFail)&&(j.onMergeFail=void 0),j.onMaxIterations&&P.has(j.onMaxIterations)&&(j.onMaxIterations=void 0),j.branches&&(j.branches=j.branches.map(k=>P.has(k.target)?{...k,target:""}:k)),j.exits)for(let k of Object.keys(j.exits))P.has(j.exits[k])&&delete j.exits[k];P.has(w.entry)&&(w.entry=w.steps[0]?.id||""),w.budgets?.onBudgetExceeded&&P.has(w.budgets.onBudgetExceeded)&&(w.budgets={...w.budgets,onBudgetExceeded:void 0})},"删除选中步骤",{nextSelection:[]});for(let w of P)delete n.danglingByStep[w]},handleAddStep:async P=>{if(n.draftDef||await T("workflow"),!n.draftDef)return;if(n.loadedReadOnly){if(!await Fe("内置模板只读，是否先派生自定义副本再添加节点？","派生副本","派生副本"))return;await M()}let w=new Set(n.draftDef.steps.map(O=>O.id)),j=1,k=`${P}_${j}`;for(;w.has(k);)j++,k=`${P}_${j}`;let d={id:k,title:{agent:"执行步骤",parallel:"并行只读评审",approval:"人工审批",verify:"自动化验证",decision:"分支决策",publish:"分阶段推分支",deliver:"终态交付",subflow:"调用子流程"}[P]||P,kind:P};P==="agent"?(d.workspace="isolated",d.session="fresh",d.prompt="请完成本步骤任务并汇报结果。"):P==="parallel"?(d.joinMode="all",d.parallelBranches=[{id:"reviewer_a",title:"独立评审 A",workspace:"read_only",session:"fresh",prompt:"请独立审查当前变更并输出审查报告。",outputs:[{path:"review-a.md",required:!0}]},{id:"reviewer_b",title:"独立评审 B",workspace:"read_only",session:"fresh",prompt:"请从独立视角审查当前变更并输出审查报告。",outputs:[{path:"review-b.md",required:!0}]}]):P==="verify"?(d.mode="test_queue",d.verifyPreset="default"):P==="publish"?d.mode="push_branch":P==="deliver"?d.mode="auto":P==="decision"?d.branches=[{name:"pass",target:"",role:"pass"},{name:"fail",target:"",role:"fail"}]:P==="subflow"&&(d.uses=n.workflows.find(O=>O.kind==="Subflow")?.canonicalRef||"",d.exits={done:""});let u=n.selectedStepIds.length===1?n.selectedStepIds[0]:null;await m(O=>{if(O.steps.push(d),O.entry||(O.entry=k),u){let _=O.steps.find(b=>b.id===u);if(_){let b=$t(_.kind);(b==="agent"||b==="parallel")&&!_.next?_.next=k:b==="approval"&&!_.onApprove?_.onApprove=k:(b==="verify"||b==="publish")&&!_.onPass&&(_.onPass=k)}}},`添加节点 ${k}`,{nextSelection:[k]})&&(n.activePane="canvas",n.graphViewMode="author",s?.renderAllPanes(!1),window.requestAnimationFrame(()=>s?.centerOnNodes([k])))},handleSaveAsSubflow:async()=>{if(!n.draftDef||n.selectedStepIds.length===0)return;let P=`${(n.draftDef.id||"flow").replace(/[^a-z0-9_-]/gi,"-")}-sub`,w=Ei(n.draftDef,n.selectedStepIds,P,`${n.draftDef.name||"子流程"} · 提取`);w&&(n.isDirty&&!await Fe("将打开新提取的子流程草稿，当前未保存的父流程改动会丢失。确定继续吗？","另存为子流程","继续提取",!0)||(n.selectedRef=null,n.loadedReadOnly=!1,n.loadedSourceSha256="",n.diskConflictSha=null,n.draftDef=w,n.draftScope=n.hasRepoLibrary?"repo":"global",n.loadedLayer=n.draftScope==="repo"?"Repo":"Global",l(),n.isDirty=!0,n.yamlDirtyFromDef=!0,n.isNewDraft=!0,n.selectedStepIds=[],n.danglingByStep={},n.undoStack=[],n.redoStack=[],n.activePane="canvas",n.graphViewMode="author",t.onSelectedRefChange?.(null),s?.renderAllPanes(!0),await p(!0),A(`已从选中节点提取子流程 ${w.id}，请确认 exits 后保存`)))},handleSaveWorkflow:async(P=!1)=>{if(n.activePane==="yaml")await c();else if(n.draftDef&&(await s?.flushFocusedInspectorInput(),(n.yamlDirtyFromDef||!n.draftYaml.trim())&&!await p(!0))){A("工作流 YAML 序列化失败，请检查属性配置后重试");return}let w=(n.draftDef?.id||"").trim();if(!w){A("请先在属性检查器或 YAML 中填写有效的流程 ID");return}if(n.draftScope==="repo"&&!n.hasRepoLibrary){A("当前无活跃仓库，请保存至全局库 (Global)"),n.draftScope="global";return}if(n.hasCommandVerify&&e.mode==="mcp"){A("安全策略禁止经 MCP 保存含 verify(command) 的工作流，请在 Web 看板人工授信保存");return}if(n.hasCommandVerify&&!n.trustCommandVerify){A("含 verify(command) 的工作流须先勾选「人工授信 verify(command)」");return}let j=!P&&!n.isNewDraft&&n.selectedRef===`${n.draftScope}:${w}`&&n.loadedSourceSha256?n.loadedSourceSha256:void 0;try{let k=await e.saveWorkflow({workflowId:w,yamlContent:n.draftYaml,scope:n.draftScope,trustCommandVerify:e.mode==="web"&&n.hasCommandVerify&&n.trustCommandVerify,expectedSourceSha256:j});Ft(),n.loadedSourceSha256=k.sourceSha256||"",n.selectedRef=k.canonicalRef,n.loadedLayer=k.layer,n.loadedReadOnly=!1,n.isDirty=!1,n.yamlDirtyFromDef=!1,n.isNewDraft=!1,n.diskConflictSha=null,n.diskConflictIgnoredSha=null,A(`已保存工作流：${k.canonicalRef}`),t.onSelectedRefChange?.(n.selectedRef),await W(k.canonicalRef),await t.onLibraryChanged?.(),s?.renderToolbarState(),s?.renderDiskConflictBanner()}catch(k){let q=k;q.status===409||q.code==="WORKFLOW_CONFLICT"||q.message.includes("WORKFLOW_CONFLICT")?(n.diskConflictSha=q.actualSourceSha256||"updated",s?.renderDiskConflictBanner(),A("保存冲突：磁盘上的工作流已被其他会话修改，请选择重新加载或强制覆盖")):A(`保存失败：${q.message}`)}},handleDeleteWorkflow:async()=>{if(!n.selectedRef||n.loadedReadOnly||n.isNewDraft)return;let P=n.loadedLayer==="Repo"?"repo":"global";if(await Fe(`确定删除工作流 ${n.selectedRef} 吗？删除后无法恢复。`,"删除工作流","确认删除",!0)){l();try{await e.deleteWorkflow(n.selectedRef,P),Ft(),A(`已删除工作流：${n.selectedRef}`),n.selectedRef=null,n.draftDef=null,n.isDirty=!1,n.yamlDirtyFromDef=!1,await W(),await t.onLibraryChanged?.()}catch(j){A(`删除失败：${j.message}`)}}},handleConnectPort:(P,w,j)=>{!n.draftDef||n.loadedReadOnly||n.graphViewMode==="flattened"||(m(k=>{let q=k.steps.find(d=>d.id===P);if(q){if(w==="next")q.next=j;else if(w==="onApprove")q.onApprove=j;else if(w==="onReject")q.onReject=j;else if(w==="onPass")q.onPass=j;else if(w==="onFail")q.onFail=j;else if(w==="onMergeFail")q.onMergeFail=j;else if(w==="decisionBranch"){q.branches=[...q.branches||[]];let d=q.branches.find(u=>!u.target);d?d.target=j:q.branches.push({name:`to_${j}`,target:j,role:"pass"})}else if(w==="subflowExit"){let d={...q.exits||{}},u=Object.entries(d).find(([,O])=>!O||!String(O).trim()),y=u?u[0]:"done";d[y]=j,q.exits=d}}},`连接 ${P} → ${j}`),n.danglingByStep[P]&&(n.danglingByStep[P]=n.danglingByStep[P].filter(k=>k.edgeKind!==w),n.danglingByStep[P].length===0&&delete n.danglingByStep[P]))},handleResolveDangling:(P,w,j)=>{m(k=>{let q=k.steps.find(d=>d.id===P);if(q)if(w.edgeKind==="next")q.next=j;else if(w.edgeKind==="onApprove")q.onApprove=j;else if(w.edgeKind==="onReject")q.onReject=j;else if(w.edgeKind==="onPass")q.onPass=j;else if(w.edgeKind==="onFail")q.onFail=j;else if(w.edgeKind==="onMergeFail")q.onMergeFail=j;else if(w.edgeKind==="onMaxIterations")q.onMaxIterations=j;else if(w.edgeKind==="decisionBranch"&&q.branches){let d=q.branches.find(u=>u.name===w.branchName);d&&(d.target=j)}else w.edgeKind==="subflowExit"&&w.exitName&&(q.exits={...q.exits||{},[w.exitName]:j})},"重连悬空边"),n.danglingByStep[P]=(n.danglingByStep[P]||[]).filter(k=>k!==w),n.danglingByStep[P].length===0&&delete n.danglingByStep[P]},handleDismissDangling:(P,w)=>{n.danglingByStep[P]=(n.danglingByStep[P]||[]).filter((j,k)=>k!==w),n.danglingByStep[P].length===0&&delete n.danglingByStep[P],s?.renderCanvasAndInspector()},updateBoardState:P=>{if(n.boardState=P,!o())return;let w=la(P);w!==n.lastBoardInspectorSig&&(n.lastBoardInspectorSig=w,!s?.isInspectorFocused()&&s?.renderInspectorOnly())},resetForRepositoryChange:()=>{l(),n.skillsLoaded=!1,n.skills=[],n.schema=null,n.lastBoardInspectorSig="",n.loadedLayer==="Repo"&&(n.selectedRef=null,n.draftDef=null,n.draftYaml="",n.isDirty=!1,n.yamlDirtyFromDef=!1,n.isNewDraft=!1,n.loadedSourceSha256="",n.diskConflictSha=null,n.diskConflictIgnoredSha=null,n.selectedStepIds=[],n.selectedEdge=null,n.danglingByStep={}),o()&&(f(),W())}}}function Fi(e,t={}){let n=Wi(e,t),s=Hi(n,e,t);return n.bindDom(s),{async mount(r,i,o){s.unmount(),n.state.boardState=i,n.state.lastBoardInspectorSig=la(i),s.mount(r),n.loadSkillsAndSchema(),n.state.draftDef&&(!o||o===n.state.selectedRef)?(s.renderAllPanes(!1),n.loadCatalog()):await n.loadCatalog(o||n.state.selectedRef)},unmount:s.unmount,updateBoardState(r){n.updateBoardState(r)},async openRef(r){r&&r!==n.state.selectedRef&&await n.loadWorkflowByRef(r)},async refreshCatalogOnly(){s.isMounted()&&await n.loadCatalog()},resetForRepositoryChange(){n.resetForRepositoryChange()},getSelectedRef(){return n.state.selectedRef},hasUnsavedDraft(){return n.state.isDirty}}}function Oi(e){Do();let t=null,n=null,s=null,r=null,i=Bs(),o=i.view||"board",l=i.ref||null,v=!1,p=!1,c=new Set,m=new Set,g=null,f=!0,R="24h",W=new Map,T=0,M=!1,C="",x="normal",D="",I={timePreset:"all",customFrom:"",customTo:"",filterTerminalOnly:!0,search:"",selectedTagId:null,includeChildTags:!0,includeArchived:!1},B=document.getElementById("mainContent"),L=document.getElementById("batchActionBar"),h=document.getElementById("refreshBtn"),H=document.getElementById("createBtn"),F=document.getElementById("archiveBoxBtn"),z=document.getElementById("sessionLocalBtn"),G=document.getElementById("sessionLocalBadge"),$=document.getElementById("delegatedBtn"),P=document.getElementById("delegatedBadge"),w=document.getElementById("brickDraftBtn"),j=document.getElementById("brickDraftBadge");Jo();let k=Po({onLocateTask:N=>{o!=="board"&&(o="board",fn("board"),Ce()),Xs(B,N)||oe.refreshAll(!0,!0).then(()=>{Xs(B,N)})},onOpenTaskDetail:N=>{Se(N,!1)},onRollbackCheckpoint:N=>{Ds(N),Se(N,!1).then(()=>{document.getElementById("detailSlotCheckpoints")?.scrollIntoView({behavior:"smooth",block:"center"})})},onReconnect:()=>{e.reconnectLiveStream?.(),oe.refreshAll(!0,!1)}}),q=()=>{u(),Ws(),Ft(),Q.reset(),se.reset(),ie.resetCaches(),pe.resetCaches(),J.resetCaches(),p=!1,c.clear(),m.clear(),g=null,W.clear(),I.selectedTagId=null,I.search="",ae.resetFilterInputs(),n=null,s=null,oe.resetSignatures(),Z.resetForRepositoryChange()},d=_o(e,{onRepositoryChanged:async()=>{q(),await oe.refreshAll(!1,!0)},onUserConfigUpdated:async()=>{await oe.refreshAll(!1,!0)}}),u=()=>{r=null,Hs(),Te("detailDrawer")};We({id:"detailDrawer",onClose:u,hasUnsavedChanges:Fs,unsavedMessage:"信箱中有未发送的消息或附件，已阻止点击外侧关闭"}),We({id:"attachModal",onClose:()=>Te("attachModal"),hasUnsavedChanges:()=>{let N=document.getElementById("attachModal");if(!N||N.classList.contains("hidden"))return!1;let ne=document.getElementById("inAttachSessionId").value.trim(),ye=document.getElementById("inAttachTitle").value.trim(),he=document.getElementById("inAttachDesc").value.trim();return!!(ne||ye||he)},unsavedMessage:"绑定会话表单有未保存输入，已阻止点击外侧关闭"}),We({id:"perfPlanModal",onClose:()=>Te("perfPlanModal")}),We({id:"fastForwardModal",onClose:()=>Te("fastForwardModal")});let y=()=>{d.open(t,"user")},O=ii(e,async()=>{await oe.refreshAll(!1,!0)},y),_=Ea(e,async N=>{N&&(m.clear(),g=null),await oe.refreshAll(!1,!0)},y),b=oi(e,async()=>{await oe.refreshAll(!1,!0)}),E=Yo(e,async()=>{await oe.refreshAll(!1,!0)},y),S=ko(e),V=Qo(e),Q=ri(e,(N,ne)=>{Ze(t)&&O.openCreate(t,null,{title:N,description:ne})}),se=To(e),U=ei(e,{onOpenUpdateFeedSettings:()=>{d.open(t,"user")},onReconnectingChange:(N,ne)=>{M=N,C=ne||"新版服务正在重启，预计 2~10 秒自动重连...";let ye=(t?.snapshot?.scheduledTasks||[]).filter(he=>he.hasOverlapWarning);ae.renderSystemAlertBar(ye)},onStatusLoaded:N=>{let ne=document.getElementById("menuUpdateMeta");if(ne){let ye=at(N.currentVersion);ne.textContent=N.lastCheck?.hasUpdate?`${ye} · 有新版`:ye}},onUpdateCompleted:async()=>{await oe.refreshAll(!1,!0)}}),te=ni(e,{onLifecycleModeChange:(N,ne)=>{x=N,D=ne||"";let ye=(t?.snapshot?.scheduledTasks||[]).filter(he=>he.hasOverlapWarning);ae.renderSystemAlertBar(ye)},onRestartCompleted:async()=>{await oe.refreshAll(!1,!0)}}),Y=Xo(e,async()=>{await oe.refreshAll(!1,!0)},N=>{Se(N,!1)},y),ie=Zo(e,{onCountsChanged:(N,ne)=>{let ye=document.getElementById("menuSessionLocalMeta");ye&&(ye.textContent=ne>0?`⚠ ${ne} 待审`:N>0?`${N} 运行`:""),ne>0?(G.textContent=String(ne),G.classList.remove("hidden"),z.classList.add("btn-warn")):N>0?(G.textContent=String(N),G.classList.remove("hidden"),z.classList.remove("btn-warn")):(G.classList.add("hidden"),z.classList.remove("btn-warn"))},onOpenLibrary:N=>{de(N)}}),pe=Da(e,{onPendingCountChanged:N=>{let ne=document.getElementById("menuBrickDraftMeta");ne&&(ne.textContent=N>0?`⚠ ${N} 待审`:""),N>0?(j.textContent=String(N),j.classList.remove("hidden"),w.classList.add("btn-warn")):(j.classList.add("hidden"),w.classList.remove("btn-warn"))},onOpenWorkflowStudio:N=>{de(N)},onOpenTaskDetail:N=>{Se(N,!1)},onLibraryChanged:async()=>{await oe.refreshAll(!0,!1)}}),J=Ua(e,{onCountsChanged:N=>{let ne=document.getElementById("menuDelegationsMeta");ne&&(ne.textContent=N>0?`${N} 活跃`:""),N>0?(P.textContent=String(N),P.classList.remove("hidden")):P.classList.add("hidden")},onOpenWorkflowStudio:N=>{de(N)}}),Z=Fi(e,{onLibraryChanged:async()=>{await oe.refreshAll(!1,!0)},onStartSessionLocal:N=>{ie.open(N)},onSelectedRefChange:N=>{o==="workflows"&&fn("workflows",N)},onOpenUserTierConfig:y});function de(N){N&&(l=N),o!=="workflows"?(o="workflows",fn("workflows",N||Z.getSelectedRef()),Ce()):N&&(fn("workflows",N),Z.openRef(N))}let X={onSelectTask:N=>{Se(N,!1)},onUpdateRuntime:async(N,ne,ye,he,Ae,_e)=>{try{await e.updateRuntime(N,ne,ye,he,Ae,_e),Ae&&A("已手动解除合并独占锁"),_e!==void 0&&A(_e?"已暂停合并与测试队列":"已恢复合并与测试队列"),await oe.refreshAll(!1,!0)}catch(ot){A(`更新运行配置失败：${ot.message}`)}},onProbeAntigravity:async()=>{try{let N=await e.probeAntigravity();return A(N.message||(N.connected?"Antigravity 连接正常":"Antigravity 未连接")),await oe.refreshAll(!1,!0),N}catch(N){return A(`检测 Antigravity 连接失败：${N.message}`),null}},onConnectAntigravity:async N=>{try{let ne=await e.connectAntigravity(N);return A(ne.message||(ne.connected?"Antigravity 已连接":"Antigravity 连接失败")),ne.connected&&await oe.refreshAll(!1,!0),ne}catch(ne){return A(`连接 Antigravity 失败：${ne.message}`),null}},onProbeAdapter:async N=>{try{let ne=await e.probeAdapter(N),ye=ne.connected?`${N} 连接正常`:`${N} 未连接`,he=typeof ne.syncedModelCount=="number"&&ne.syncedModelCount>0?`（已同步 ${ne.syncedModelCount} 个模型）`:"";return A(`${ne.message||ye}${he}`),await oe.refreshAll(!1,!0),ne}catch(ne){return A(`检测 ${N} 连接失败：${ne.message}`),null}},onRefreshAdapterModels:async N=>{try{let ne=await e.refreshAdapterModels(N),ye=ne.models?.length??0;return A(`已刷新 ${ne.adapterName||N} 模型列表（共 ${ye} 个模型）`),await oe.refreshAll(!1,!0),ne}catch(ne){return A(`刷新 ${N} 模型失败：${ne.message}`),null}},onApplyPerformancePreset:async N=>{try{let ne=await e.applyPerformancePreset(N,!1);A(ne.record.succeeded?`已应用性能预设「${ne.record.presetName}」：${ne.record.summary}`:`预设「${ne.record.presetName}」部分失败：${ne.record.errorMessage||ne.record.summary}`),await oe.refreshAll(!1,!0),ee.syncStatus(!0)}catch(ne){A(`应用性能预设失败：${ne.message}`)}},onOpenPerformancePlanModal:()=>{ae.closeAllPopovers(),ke()},onOpenTestProfilerModal:()=>{ae.closeAllPopovers(),Ze(t)&&Q.open(t)},onShowToast:N=>{A(N)}},le={onSwitchRepo:async N=>{try{let ne=await e.switchRepository(N);A(`已切换仓库：${ne.repository.name}`),q(),await oe.refreshAll(!1,!0)}catch(ne){A(`切换仓库失败：${ne.message}`)}},onOpenManager:N=>{d.open(t,N)}},ee=Ko(e,{getBoardState:()=>t,onRefreshAll:(N,ne)=>oe.refreshAll(N,ne),onToggleDispatchPaused:N=>X.onUpdateRuntime(N)}),ae=zo({getBoardState:()=>t,getActiveView:()=>o,filterState:I,popoverCallbacks:X,repoSwitcherCallbacks:le,isUpdateReconnecting:()=>M,getUpdateReconnectMessage:()=>C,getSystemLifecycleMode:()=>x,getSystemLifecycleMessage:()=>D,onRenderHibernateControlsAndBanner:()=>ee.renderControlsAndBanner(),onRenderBatchActionBar:()=>{Ta({batchActionBarEl:L,transport:e,getBoardState:()=>t,getActiveView:()=>o,selectedTaskIds:m,clearLastSelectedTaskId:()=>{g=null},getSelectedTaskId:()=>r,onCloseDetailDrawer:u,onOpenBatchEdit:(N,ne)=>_.open(N,ne),onRenderMainView:Ce,onRefreshAll:(N,ne)=>oe.refreshAll(N,ne)})},onRenderFollowAgentPopover:()=>k.renderPopover(),onOpenUpdateModal:()=>U.open(),onOpenSystemModal:()=>te.open(),onReconnectSystem:()=>te.reconnect(),onOpenScheduleModal:N=>Y.open(N),onOpenDetail:N=>{Se(N,!1)},onOpenRepoManager:(N,ne)=>d.open(N,ne),onTimelineThemeChanged:()=>{o==="timeline"&&t&&n&&Ze(t)&&Ce()},onRefreshAll:(N,ne)=>oe.refreshAll(N,ne)}),oe=xa(e,{getBoardState:()=>t,setBoardState:N=>{t=N},getTimelineReport:()=>n,setTimelineReport:N=>{n=N},setLedgerReport:N=>{s=N},getActiveView:()=>o,getFilterState:()=>I,getArchivedSectionExpanded:()=>p,getTimelineIncludeArchived:()=>f,getTimelineRangePreset:()=>R,getSelectedTaskId:()=>r,isWorkflowStudioMounted:()=>v,isUpdateReconnecting:()=>M,getSystemLifecycleMode:()=>x,isHibernateTrackingActive:()=>ee.isTrackingActive(),onFollowAgentRepoMeta:N=>k.setRepoMeta(N),liveEventCallbacks:{onConnectionState:N=>k.setConnectionState(N),onConnectedMeta:N=>{typeof N.latestSeq=="number"&&k.setRepoMeta({latestSeq:N.latestSeq})},onActivity:N=>k.handleActivity(N),onResyncRequired:N=>k.handleResyncRequired(N)},onRenderMainView:()=>Ce(),onRenderHeaderAndPopovers:()=>ae.renderHeaderAndPopovers(),onSyncHibernateStatus:N=>{ee.syncStatus(N)},onOpenDetailSilent:N=>Se(N,!0),onRefreshWorkflowCatalog:()=>{Z.refreshCatalogOnly()},onRefreshSessionLocalIfOpen:()=>{ie.refreshIfOpen(),J.refreshIfOpen(),pe.refreshIfOpen()},onRenderErrorState:(N,ne)=>xe(N,ne),onInitialConnected:()=>{U.loadInitialStatus(),ee.syncStatus(!0)}}),fe={onRefresh:()=>e.getPerformancePlans(),onSetEnabled:async N=>{let ne=await e.setPerformancePlanEnabled(N);return await oe.refreshAll(!0,!0),ne},onSavePreset:async N=>{let ne=await e.savePerformancePreset(N);return await oe.refreshAll(!0,!0),ne.snapshot},onDeletePreset:async N=>{let ne=await e.deletePerformancePreset(N);return await oe.refreshAll(!0,!0),ne},onApplyPreset:async(N,ne)=>{let ye=await e.applyPerformancePreset(N,ne);return await oe.refreshAll(!0,!0),ee.syncStatus(!0),ye},onSaveRule:async N=>{let ne=await e.savePerformanceRule(N);return await oe.refreshAll(!0,!0),ne.snapshot},onDeleteRule:async N=>{let ne=await e.deletePerformanceRule(N);return await oe.refreshAll(!0,!0),ne},onToggleRule:async(N,ne)=>{let ye=await e.togglePerformanceRule(N,ne);return await oe.refreshAll(!0,!0),ye.snapshot},onApplyTemplate:async N=>{let ne=await e.applyPerformanceTemplate(N);return await oe.refreshAll(!0,!0),ne},onConfirm:(N,ne,ye="确定",he=!1)=>Fe(ne,N,ye,he),onShowToast:N=>A(N)};async function ke(){Re("perfPlanModal");try{t?.performancePlan&&pt(t.performancePlan,fe);let N=await e.getPerformancePlans();pt(N,fe)}catch(N){A(`加载性能计划失败：${N.message}`)}}function ve(){if(!t||!t.snapshot){A("请先添加或选择一个 Git 仓库");return}let N=document.getElementById("fastForwardTargetHint");N&&(N.textContent=`目标仓库：${t.snapshot.repositoryName} · 本地分支：${t.snapshot.baseBranch}`),document.getElementById("fastForwardCleanUntracked").checked=!1,Re("fastForwardModal")}async function Me(){try{if(!Ze(t)){A("请先添加或选择一个 Git 仓库");return}o!=="board"&&(o="board"),p?Ce():(p=!0,await oe.refreshAll(!1,!0)),window.requestAnimationFrame(()=>{mi(B,"archived")})}catch(N){A(`跳转归档区失败：${N.message}`)}}function xe(N,ne){if(t){A(`${N}：${ne}`);return}Tn(B),B.className="tree-page",B.innerHTML=`
      <div style="padding:36px 18px;text-align:center;color:var(--text-muted);">
        <div style="font-size:14px;font-weight:600;color:var(--err);margin-bottom:8px;">${a(N)}</div>
        <div style="font-size:12px;margin-bottom:14px;white-space:pre-wrap;word-break:break-word;">${a(ne)}</div>
        <button id="retryBootBtn" class="btn btn-primary">立即重试</button>
      </div>
    `;let ye=document.getElementById("retryBootBtn");ye&&(ye.onclick=()=>{oe.refreshAll(!1,!0)})}function Ce(){if(t){if(ae.renderHeaderAndPopovers(),o==="workflows"){L.classList.add("hidden"),Tn(B);let N=l;l=null,v?(Z.updateBoardState(t),N&&Z.openRef(N)):(v=!0,Z.mount(B,t,N)),rn();return}if(v&&(Z.unmount(),v=!1),!Ze(t)){L.classList.add("hidden"),Tn(B),Vo(B,t,e,{onRepositoryChanged:async()=>{q(),await oe.refreshAll(!1,!0)},onUserConfigUpdated:async()=>{await oe.refreshAll(!1,!0)},onOpenWorkflowLibrary:()=>{de()},onOpenSessionLocal:()=>{ie.open()}});return}o==="board"?fi(B,t,{archivedSectionExpanded:p,collapsedTaskIds:c,selectedTaskIds:m},{onSelectTask:N=>{Se(N,!1)},onToggleTaskSelection:(N,ne,ye,he)=>{if(ye&&g!==null&&he.length>0){let Ae=he.indexOf(g),_e=he.indexOf(N);if(Ae>=0&&_e>=0){let ot=Math.min(Ae,_e),jt=Math.max(Ae,_e);for(let mt=ot;mt<=jt;mt++)ne?m.add(he[mt]):m.delete(he[mt])}else ne?m.add(N):m.delete(N)}else ne?m.add(N):m.delete(N);g=N,Ce()},onToggleSectionSelection:(N,ne)=>{for(let ye of N)ne?m.add(ye):m.delete(ye);Ce()},onOpenTaskFolder:N=>{(async()=>{try{let ne=await e.openTaskStorageFolder(N);A(ne.message||`已打开工单 #${N} 文件空间`)}catch(ne){A(`打开文件空间失败：${ne.message}`)}})()},onForceWake:N=>{(async()=>{try{await e.forceWake(N,"用户从看板卡片点击强制唤醒"),A(`工单 #${N} 已强制唤醒`),await oe.refreshAll(!1,!0)}catch(ne){A(`强制唤醒失败：${ne.message}`)}})()},onApprovePlan:N=>{(async()=>{let ne=t?.snapshot?.tasks?.find(ye=>ye.id===N);try{await e.approvePlan(N,!0,{expectedRevision:ne?.revision,expectedPlanSha256:ne?.currentPlanSha256??void 0}),A(`工单 #${N} 已批准并开工`),await oe.refreshAll(!1,!0)}catch(ye){await ft(ye,{actionLabel:`批准工单 #${N} 方案`,onRefresh:()=>oe.refreshAll(!1,!0)})||A(`批准失败：${ye.message}`)}})()},onCompleteManualTask:N=>{(async()=>{let ne=t?.snapshot?.tasks?.find(he=>he.id===N);if(await Fe(`确认人工参与工单 #${N}${ne?`《${ne.title}》`:""}已完成并解锁下游依赖工单吗？（如需填写处理备注或拉起 AI 协助会话，请点“取消”后点击卡片进入详情页）`,"确认完成人工工单","确认完成"))try{await e.completeTask(N,"人工确认完成"),A(`人工参与工单 #${N} 已确认完成`),await oe.refreshAll(!1,!0)}catch(he){A(`标记完成失败：${he.message}`)}})()},onRetryTask:N=>{(async()=>{try{await e.retryTask(N),A(`工单 #${N} 已重新激活`),await oe.refreshAll(!1,!0)}catch(ne){A(`重新激活失败：${ne.message}`)}})()},onStartTaskNow:N=>{(async()=>{try{await e.startTaskNow(N),A(`工单 #${N} 已手动开始执行`),await oe.refreshAll(!1,!0)}catch(ne){A(`手动开始执行失败：${ne.message}`)}})()},onArchiveTask:(N,ne)=>{(async()=>{try{let ye=await e.archiveTask(N,ne);A(ye.message||(ne?`工单 #${N} 已归档`:`工单 #${N} 已取消归档`)),ne&&r===N&&u(),await oe.refreshAll(!1,!0)}catch(ye){A(`归档操作失败：${ye.message}`)}})()},onBulkArchiveDone:N=>{N.length&&(async()=>{A(`正在归档 ${N.length} 条已完成工单...`);try{let ne=await e.archiveTasksBatch(N,!0);r!==null&&N.includes(r)&&u(),A(ne.message||`已归档 ${ne.archivedTaskCount??N.length} 条已完成工单`),await oe.refreshAll(!1,!0)}catch(ne){A(`批量归档失败：${ne.message}`)}})()},onToggleTreeNode:N=>{c.has(N)?c.delete(N):c.add(N),Ce()},onSetTreeCollapsedAll:(N,ne)=>{for(let ye of N)ne?c.add(ye):c.delete(ye);Ce()},onToggleArchivedSection:()=>{p=!p,oe.refreshAll(!1,!0)}}):(Tn(B),n?yi(B,n,t.snapshot.tags||[],{onSelectTask:N=>{Se(N,!1)},includeArchived:f,onToggleIncludeArchived:()=>{f=!f,oe.refreshAll(!1,!0)},rangePreset:I.timePreset!=="all"?I.timePreset==="custom"?"custom":I.timePreset:R,onChangeRangePreset:N=>{R=N,I.timePreset!=="all"&&(I.timePreset="all",ae.hideCustomTimeWrap()),oe.refreshAll(!1,!0)},ledgerReport:s}):(B.className="tree-page",B.innerHTML='<div class="empty-col" style="padding:32px;">正在加载时间与并行度分析...</div>')),rn(),O.refresh(t),_.refresh(t),b.refresh(t),E.refresh(t),Y.refresh(t)}}function Ue(N,ne){if(W.delete(N),W.set(N,ne),W.size>40){let ye=W.keys().next().value;ye!==void 0&&W.delete(ye)}}function Le(N){let ne=t?.snapshot;if(!ne)return null;let ye=ne.tasks||[],he=ye.find(Be=>Be.id===N);if(!he)return null;let Ae=new Map(ye.map(Be=>[Be.id,Be])),_e=new Map((ne.tags||[]).map(Be=>[Be.id,Be])),ot=he.parentTaskId?Ae.get(he.parentTaskId)??null:null,jt=ye.filter(Be=>Be.parentTaskId===N),mt=ye.filter(Be=>(Be.dependencyIds||[]).includes(N)),Jn=(he.dependencyIds||[]).map(Be=>Ae.get(Be)).filter(Be=>!!Be).map(Be=>({taskId:Be.id,title:Be.title,status:Be.status,mergedCommitHash:Be.mergedCommitHash??null})),be=(he.tagIds||[]).map(Be=>_e.get(Be)).filter(Be=>!!Be),me=t?.testQueue,He=[...me?.running||[],...me?.queued||[],...me?.recentCompleted||[]].find(Be=>Be.taskId===N)??null;return{detail:{task:he,parentTask:ot,subtasks:jt,subtaskProgress:ne.subtaskProgressByTaskId?.[String(N)]??null,tags:be,prerequisites:Jn,dependents:mt,events:[],stageSpans:[],messages:[],attachments:[],workspaceFiles:[],unreadMessageCount:ne.unreadMessageCounts?.[String(N)]??0},sessionOpenHint:"",liveSessionState:null,waiterConnected:(t?.connectedWaiterTaskIds||[]).includes(N),collabWaiterConnected:(t?.connectedCollabWaiterTaskIds||[]).includes(N),mergeWaiterConnected:(t?.connectedMergeWaiterTaskIds||[]).includes(N),pendingMergeRetry:(t?.pendingMergeRetryTaskIds||[]).includes(N),isStaleSession:(ne.staleSessionTaskIds||[]).includes(N),sessionActivity:ne.sessionActivities?.[String(N)]??null,latestTestRun:He}}function Ve(N){if(!N?.detail?.task)throw new Error("工单详情数据不完整");let ne=new Map((t?.snapshot?.tasks||[]).map(Ae=>[Ae.id,Ae])),ye=t?.mergeQueue?.active??null,he=t?.mergeQueue?.queued?.find(Ae=>Ae.taskId===N.detail.task.id);bo(N,e,{onRefresh:()=>oe.refreshAll(!0,!0),onSelectTask:Ae=>{Se(Ae,!1)},onEditTask:(Ae,_e)=>{t&&O.openEdit(t,Ae,_e)},onCreateSubtask:Ae=>{t&&O.openCreate(t,Ae)},onOpenDocument:Ae=>{S.openDocument(Ae)},onOpenTaskLogs:Ae=>{V.openLiveLogs(Ae)},onOpenTestLogFile:Ae=>{let _e=Ae.startsWith("run-")?`${Ae}.log`:`run-${Ae}.log`;V.openLogFile("test",_e)},onCloseDrawer:u},{schedules:t?.snapshot?.scheduledTasks||[],allTasksById:ne,activeMerge:ye,mergeQueueEntry:he,hibernateActive:!!t?.snapshot?.hibernateActive,adapters:t?.adapters||[]}),rn()}async function Se(N,ne){if(ne){let he=document.getElementById("detailDrawer");if(!he||he.classList.contains("hidden"))return}let ye=++T;if(r=N,!ne){let he=W.get(N),Ae=!1;if(he)try{Ve(he),Ae=!0}catch{W.delete(N)}if(!Ae)try{let _e=Le(N);if(_e){Ve(_e);let ot=document.getElementById("detailSlotEvents");ot&&(ot.innerHTML='<div class="text-muted" style="font-size:11.5px;padding:6px 0;">正在同步完整时间线、消息与附件...</div>')}}catch{}}try{let he=await e.getTask(N);if(ye!==T||r!==N)return;if(!he?.detail?.task)throw new Error("服务端返回的工单详情格式异常");Ve(he),Ue(N,he)}catch(he){if(M||x!=="normal")return;!ne&&ye===T&&r===N&&A(`读取详情失败：${he.message}`)}}h.onclick=()=>{oe.refreshAll(!1,!0)},H.onclick=()=>{ae.closeAllPopovers(),Ze(t)&&O.openCreate(t,null)},z.onclick=()=>{ae.closeAllPopovers(),ie.open()},$.onclick=()=>{ae.closeAllPopovers(),J.open()},w.onclick=()=>{ae.closeAllPopovers(),pe.open()},F.onclick=()=>{ae.closeAllPopovers(),Me()},document.getElementById("menuWorkflowLibraryBtn").onclick=()=>{ae.closeAllPopovers(),de()},document.getElementById("menuBrickDraftBtn").onclick=()=>{ae.closeAllPopovers(),pe.open()},document.getElementById("menuDelegationsBtn").onclick=()=>{ae.closeAllPopovers(),J.open()},document.getElementById("menuSessionWorkflowsBtn").onclick=()=>{ae.closeAllPopovers(),ie.open()},document.getElementById("menuRepoMgrBtn").onclick=()=>{ae.closeAllPopovers(),d.open(t,"repos")},document.getElementById("menuPerfPlanBtn").onclick=()=>{ae.closeAllPopovers(),ke()},document.getElementById("menuTestProfilerBtn").onclick=()=>{ae.closeAllPopovers(),Ze(t)?Q.open(t):A("请先添加或选择一个 Git 仓库")},document.getElementById("menuExtensionsBtn").onclick=()=>{ae.closeAllPopovers(),se.open(t)},document.getElementById("menuFastForwardMainBtn").onclick=()=>{ae.closeAllPopovers(),ve()},document.getElementById("menuScheduleBtn").onclick=()=>{ae.closeAllPopovers(),Ze(t)?Y.open(t):A("请先添加或选择一个 Git 仓库")},document.getElementById("menuTagBtn").onclick=()=>{ae.closeAllPopovers(),Ze(t)?b.open(t):A("请先添加或选择一个 Git 仓库")},document.getElementById("menuMaintBtn").onclick=()=>{ae.closeAllPopovers(),Ze(t)?E.open(t):A("请先添加或选择一个 Git 仓库")},document.getElementById("menuLogsBtn").onclick=()=>{ae.closeAllPopovers(),V.openLiveLogs()},document.getElementById("menuUpdateBtn").onclick=()=>{ae.closeAllPopovers(),U.open()},document.getElementById("menuSystemBtn").onclick=()=>{ae.closeAllPopovers(),te.open()},document.getElementById("menuAttachBtn").onclick=()=>{if(ae.closeAllPopovers(),!Ze(t)){A("请先添加或选择一个 Git 仓库");return}Re("attachModal",{focusSelector:"#inAttachSessionId"})},document.getElementById("closeAttachBtn").onclick=()=>Te("attachModal"),document.getElementById("cancelAttachBtn").onclick=()=>Te("attachModal"),document.getElementById("closePerfPlanModalBtn").onclick=()=>Te("perfPlanModal"),document.getElementById("closeFastForwardModalBtn").onclick=()=>Te("fastForwardModal"),document.getElementById("cancelFastForwardBtn").onclick=()=>Te("fastForwardModal"),document.getElementById("confirmFastForwardBtn").onclick=()=>{let N=document.getElementById("confirmFastForwardBtn"),ne=document.getElementById("fastForwardCleanUntracked").checked;N.disabled=!0,N.textContent="正在快进...",e.fastForwardMain(ne).then(ye=>(Te("fastForwardModal"),A(ye.message||"本地 main 已快进至远端"),oe.refreshAll(!1,!0))).catch(ye=>{A(`快进本地 main 失败：${ye.message}`)}).finally(()=>{N.disabled=!1,N.textContent="确认快进本地 main"})},document.getElementById("closeDetailBtn").onclick=()=>{Xn("detailDrawer","button")};let Ee=N=>{o!==N&&(o=N,fn(N,N==="workflows"?Z.getSelectedRef():null),Ce(),N==="timeline"&&oe.refreshAll(!1,!0))};document.getElementById("viewBoardBtn").onclick=()=>Ee("board"),document.getElementById("viewTimelineBtn").onclick=()=>Ee("timeline"),document.getElementById("viewWorkflowsBtn").onclick=()=>Ee("workflows"),oe.bindHashChange({onOpenWorkflowStudio:N=>de(N),onSwitchView:N=>Ee(N)}),document.getElementById("attachForm").addEventListener("submit",N=>{N.preventDefault(),(async()=>{try{let ne=await e.attachSession({sessionId:document.getElementById("inAttachSessionId").value.trim(),title:document.getElementById("inAttachTitle").value.trim()||void 0,description:document.getElementById("inAttachDesc").value.trim(),autoCompleteOnIdlePush:document.getElementById("inAttachAutoComplete").checked});document.getElementById("attachForm").reset(),document.getElementById("inAttachAutoComplete").checked=!0,Te("attachModal"),A(`已绑定现有会话为工单 #${ne.id}`),await oe.refreshAll(!1,!0)}catch(ne){A(`绑定失败：${ne.message}`)}})()}),window.addEventListener("keydown",N=>{if(N.key==="Escape"){ae.closeAllPopovers(),Pn()===null&&m.size>0&&(m.clear(),g=null,Ce());return}if(Pn()!==null)return;let ne=N.target?.tagName;ne==="INPUT"||ne==="TEXTAREA"||ne==="SELECT"||N.ctrlKey||N.metaKey||N.altKey||(N.key==="/"?o!=="workflows"&&(N.preventDefault(),ae.focusSearch()):N.key==="1"?Ee("board"):N.key==="2"?Ee("timeline"):N.key==="3"&&Ee("workflows"))}),window.addEventListener("error",N=>{xe("看板脚本运行异常",N.message||"未知脚本错误")}),window.addEventListener("unhandledrejection",N=>{if(M||x!=="normal")return;let ne=N.reason instanceof Error?N.reason.message:String(N.reason??"未知异步错误");xe("看板异步请求异常",ne)}),oe.connectAndStart()}function Ni(e,t,n){let s=new Error(e);if(typeof n=="number"&&(s.status=n),!t)return s;let r=t.details&&typeof t.details=="object"?t.details:void 0;typeof t.code=="string"&&t.code.trim()&&(s.code=t.code.trim()),typeof t.actualSourceSha256=="string"&&t.actualSourceSha256.trim()&&(s.actualSourceSha256=t.actualSourceSha256.trim()),typeof t.taskId=="number"?s.taskId=t.taskId:typeof r?.taskId=="number"&&(s.taskId=r.taskId),typeof t.expectedRevision=="number"?s.expectedRevision=t.expectedRevision:typeof r?.expectedRevision=="number"&&(s.expectedRevision=r.expectedRevision),typeof t.currentRevision=="number"?s.currentRevision=t.currentRevision:typeof r?.currentRevision=="number"&&(s.currentRevision=r.currentRevision),typeof t.lastReason=="string"&&(s.lastReason=t.lastReason),typeof t.retryable=="boolean"?s.retryable=t.retryable:typeof r?.retryable=="boolean"&&(s.retryable=r.retryable),typeof t.checkpointId=="string"?s.checkpointId=t.checkpointId:typeof r?.checkpointId=="string"&&(s.checkpointId=r.checkpointId),typeof t.expectedFingerprint=="string"?s.expectedFingerprint=t.expectedFingerprint:typeof r?.expectedFingerprint=="string"&&(s.expectedFingerprint=r.expectedFingerprint),typeof t.currentFingerprint=="string"?s.currentFingerprint=t.currentFingerprint:typeof r?.currentFingerprint=="string"&&(s.currentFingerprint=r.currentFingerprint);let i=Array.isArray(t.divergedFiles)?t.divergedFiles:Array.isArray(r?.divergedFiles)?r.divergedFiles:void 0;return i&&(s.divergedFiles=i.map(String)),r&&(s.details=r),s}function tt(e){let t=new URLSearchParams;for(let[s,r]of Object.entries(e))r==null||r===""||(Array.isArray(r)?r.length>0&&t.set(s,r.join(",")):t.set(s,String(r)));let n=t.toString();return n?`?${n}`:""}var bs="X-AgentBoard-Ui-Token",Et=null,ys=null;function ql(e){let t=(e||"GET").toUpperCase();return t!=="GET"&&t!=="HEAD"&&t!=="OPTIONS"}async function Ul(){return Et||(ys||(ys=(async()=>{try{let e=await fetch("/api/ui/session",{method:"GET",credentials:"same-origin"}),t=e.headers.get(bs);if(t)return Et=t,Et;if(e.ok){let n=await e.json();if(typeof n.uiToken=="string"&&n.uiToken)return Et=n.uiToken,Et}}catch{}finally{ys=null}return Et})()),ys)}async function ue(e,t={}){ql(t.method)&&!Et&&await Ul();let n=new Headers(t.headers);n.has("Content-Type")||n.set("Content-Type","application/json"),Et&&!n.has(bs)&&n.set(bs,Et);let s=await fetch(e,{...t,credentials:t.credentials??"same-origin",headers:n}),r=s.headers.get(bs);r&&(Et=r);let i=await s.text(),o={};if(i)try{o=JSON.parse(i)}catch{throw s.ok?new Error("服务端返回了非 JSON 响应"):new Error(`请求失败（HTTP ${s.status}）`)}if(!s.ok){let l=typeof o.error=="string"&&o.error||`请求失败（HTTP ${s.status}）`;throw Ni(l,o,s.status)}return o}var ws=class{mode="web";eventSource=null;sseReconnectTimer;liveChangeHandler=null;liveCallbacks=null;lastEventSeq=null;hasConnectedOnce=!1;autoSyncStopped=!1;setLiveEventCallbacks(t){this.liveCallbacks=t}reconnectLiveStream(){this.autoSyncStopped&&(this.autoSyncStopped=!1),this.openSse()}openSse(){if(this.autoSyncStopped||!this.liveChangeHandler)return;this.sseReconnectTimer!==void 0&&(window.clearTimeout(this.sseReconnectTimer),this.sseReconnectTimer=void 0),this.eventSource&&(this.eventSource.close(),this.eventSource=null),this.liveCallbacks?.onConnectionState?.(this.hasConnectedOnce?"Reconnecting":"Connecting");let t=this.lastEventSeq!==null&&this.lastEventSeq>0?`/api/events?since=${encodeURIComponent(String(this.lastEventSeq))}`:"/api/events",n=new EventSource(t);this.eventSource=n,n.addEventListener("connected",s=>{this.hasConnectedOnce=!0,this.liveCallbacks?.onConnectionState?.("Connected");try{let r=JSON.parse(s.data||"{}");typeof r.latestSeq=="number"&&r.latestSeq>0&&(this.lastEventSeq===null||r.latestSeq>this.lastEventSeq)&&(this.lastEventSeq=r.latestSeq),this.liveCallbacks?.onConnectedMeta?.(r)}catch{}}),n.addEventListener("board_activity",s=>{if(!this.autoSyncStopped)try{let r=s,i=JSON.parse(r.data||"{}"),o=typeof i.seq=="number"?i.seq:Number(r.lastEventId||0);if(Number.isFinite(o)&&o>0){if(this.lastEventSeq!==null&&o<=this.lastEventSeq)return;this.lastEventSeq=o,i.seq=o}this.liveCallbacks?.onActivity?.(i)}catch{}}),n.addEventListener("resync_required",s=>{if(!this.autoSyncStopped){try{let r=JSON.parse(s.data||"{}");typeof r.latestSeq=="number"&&r.latestSeq>=0&&(this.lastEventSeq=r.latestSeq),this.liveCallbacks?.onResyncRequired?.(r)}catch{this.liveCallbacks?.onResyncRequired?.({reason:"cursor_out_of_range"})}this.liveChangeHandler?.()}}),n.addEventListener("board_changed",()=>{this.autoSyncStopped||this.liveChangeHandler?.()}),n.onerror=()=>{n.close(),this.eventSource===n&&(this.eventSource=null),this.autoSyncStopped?this.liveCallbacks?.onConnectionState?.("Disconnected"):(this.liveCallbacks?.onConnectionState?.("Reconnecting"),this.sseReconnectTimer=window.setTimeout(()=>this.openSse(),3e3))}}async connect(t,n){this.liveChangeHandler=n,this.autoSyncStopped=!1,this.openSse()}stopAutoSync(){this.autoSyncStopped=!0,this.sseReconnectTimer!==void 0&&(window.clearTimeout(this.sseReconnectTimer),this.sseReconnectTimer=void 0),this.eventSource&&(this.eventSource.close(),this.eventSource=null),this.liveCallbacks?.onConnectionState?.("Disconnected")}resumeAutoSync(){this.autoSyncStopped=!1,this.openSse()}getSnapshot(t){return ue(`/api/board${tt(t)}`)}listArchivedTasks(t){return ue(`/api/tasks/archived${tt(t)}`)}getTask(t){return ue(`/api/tasks/${t}`)}createTask(t){return ue("/api/tasks",{method:"POST",body:JSON.stringify(t)})}updateTask(t,n){return ue(`/api/tasks/${t}`,{method:"PUT",body:JSON.stringify(n)})}batchUpdateTasks(t){return ue("/api/tasks/batch-update",{method:"POST",body:JSON.stringify(t)})}attachSession(t){return ue("/api/tasks/attach-session",{method:"POST",body:JSON.stringify(t)})}publishTask(t){return ue(`/api/tasks/${t}/publish`,{method:"POST"})}switchToNewSession(t){return ue(`/api/tasks/${t}/switch-new-session`,{method:"POST"})}approvePlan(t,n,s){let r={launchNewSession:n};return s?.expectedRevision!==void 0&&(r.expectedRevision=s.expectedRevision),s?.expectedPlanSha256&&(r.expectedPlanSha256=s.expectedPlanSha256),ue(`/api/tasks/${t}/approve-plan`,{method:"POST",body:JSON.stringify(r)})}getTaskGovernance(t){return ue(`/api/tasks/${t}/governance`)}approveExpandScope(t,n){return ue(`/api/tasks/${t}/governance/expand-scope`,{method:"POST",body:JSON.stringify(n)})}listCheckpoints(t){return ue(`/api/tasks/${t}/checkpoints`)}saveCheckpoint(t,n){return ue(`/api/tasks/${t}/checkpoints`,{method:"POST",body:JSON.stringify(n?{label:n}:{})})}rollbackCheckpoint(t,n,s=!1){return ue(`/api/tasks/${t}/checkpoints/rollback`,{method:"POST",body:JSON.stringify({checkpointId:n,...s?{force:!0}:{}})})}submitForMerge(t,n,s=!1,r){return ue(`/api/tasks/${t}/submit-merge`,{method:"POST",body:JSON.stringify({completionSummary:n,acknowledgeMessages:s,...r?.skipTestCheck!==void 0?{skipTestCheck:r.skipTestCheck}:{},...r?.selfReviewSummary!==void 0?{selfReviewSummary:r.selfReviewSummary}:{},...r?.reviewFindings!==void 0?{reviewFindings:r.reviewFindings}:{},...r?.walkthroughDocPath!==void 0?{walkthroughDocPath:r.walkthroughDocPath}:{},...r?.walkthroughContent!==void 0?{walkthroughContent:r.walkthroughContent}:{},...r?.unresolved!==void 0?{unresolved:r.unresolved}:{}})})}completeTask(t,n,s){return ue(`/api/tasks/${t}/complete`,{method:"POST",body:JSON.stringify({completionSummary:n,commitHash:s?.trim()||void 0})})}launchAssistSession(t,n){return ue(`/api/tasks/${t}/launch-assist-session`,{method:"POST",body:JSON.stringify({instruction:n?.instruction?.trim()||void 0,adapterName:n?.adapterName?.trim()||void 0,model:n?.model?.trim()||void 0})})}recordParentAudit(t,n){return ue(`/api/tasks/${t}/governance/parent-audit`,{method:"POST",body:JSON.stringify(n)})}retryTask(t,n){return ue(`/api/tasks/${t}/retry`,{method:"POST",body:JSON.stringify(n?{retryMode:n}:{})})}reopenTask(t,n){return ue(`/api/tasks/${t}/reopen`,{method:"POST",body:JSON.stringify(n)})}startTaskNow(t){return ue(`/api/tasks/${t}/start-now`,{method:"POST"})}requeueTask(t,n){return ue(`/api/tasks/${t}/requeue`,{method:"POST",body:JSON.stringify({reason:n})})}archiveTask(t,n,s=!1){return ue(`/api/tasks/${t}/archive`,{method:"POST",body:JSON.stringify({archived:n,includeSubtasks:s})})}archiveTasksBatch(t,n){return ue("/api/tasks/archive-batch",{method:"POST",body:JSON.stringify({taskIds:t,archived:n})})}cancelTask(t,n,s,r){return ue(`/api/tasks/${t}/cancel`,{method:"POST",body:JSON.stringify({cascadePolicy:n,cleanupWorktree:s,...r?{reason:r}:{}})})}listWorkflows(t={}){return ue(`/api/workflows${tt(t)}`)}getWorkflow(t){return ue(`/api/workflows/item${tt({ref:t})}`)}parseWorkflow(t){return ue("/api/workflows/parse",{method:"POST",body:JSON.stringify(t)})}serializeWorkflow(t){return ue("/api/workflows/serialize",{method:"POST",body:JSON.stringify(t)})}validateWorkflow(t){return ue("/api/workflows/validate",{method:"POST",body:JSON.stringify(typeof t=="string"?{workflowId:t}:t)})}previewWorkflowGraph(t){return ue("/api/workflows/preview-graph",{method:"POST",body:JSON.stringify(t)})}saveWorkflow(t){return ue("/api/workflows/save",{method:"POST",body:JSON.stringify(t)})}deleteWorkflow(t,n){return ue(`/api/workflows/item${tt({ref:t,layer:n})}`,{method:"DELETE"})}listSkills(t={}){return ue(`/api/skills${tt(t)}`)}getWorkflowSchema(){return ue("/api/workflows/schema")}getWorkflowAnalytics(t={}){return ue(`/api/workflows/analytics${tt({workflowId:t.workflowId,runId:t.runId,includeRounds:t.includeRounds!==void 0?String(t.includeRounds):void 0,limit:t.limit,carrier:t.carrier})}`)}listBricks(t={}){return ue(`/api/workflows/bricks${tt(t)}`)}getBrick(t){return ue(`/api/workflows/bricks/item${tt({ref:t})}`)}listDrafts(t={}){return ue(`/api/workflows/drafts${tt(t)}`)}getDraft(t){return ue(`/api/workflows/drafts/${encodeURIComponent(t)}`)}approveDraftForTrial(t,n){return ue(`/api/workflows/drafts/${encodeURIComponent(t)}/approve-trial`,{method:"POST",body:JSON.stringify({expectedContentSha256:n.expectedContentSha256,approvedBy:n.approvedBy??"user",approvalSource:"user:http_api"})})}promoteDraft(t,n){return ue(`/api/workflows/drafts/${encodeURIComponent(t)}/promote`,{method:"POST",body:JSON.stringify({expectedContentSha256:n.expectedContentSha256,targetLayer:n.targetLayer??"repo",approvedBy:n.approvedBy??"user",approvalSource:"user:http_api"})})}rejectDraft(t,n){return ue(`/api/workflows/drafts/${encodeURIComponent(t)}/reject`,{method:"POST",body:JSON.stringify({rejectedBy:n?.rejectedBy??"user",approvalSource:"user:http_api"})})}listDelegations(t={}){return ue(`/api/workflows/delegations${tt(t)}`)}getDelegation(t){return ue(`/api/workflows/delegations/${encodeURIComponent(t)}`)}cancelDelegation(t,n){return ue(`/api/workflows/delegations/${encodeURIComponent(t)}/cancel`,{method:"POST",body:JSON.stringify(n?{reason:n}:{})})}listWorkflowRuns(t={}){return ue(`/api/workflows/runs${tt({carrier:t.carrier??"session_local",activeOnly:t.activeOnly,limit:t.limit})}`)}startSessionLocalWorkflow(t){return ue("/api/workflows/runs",{method:"POST",body:JSON.stringify(t)})}cancelSessionLocalWorkflow(t,n){return ue(`/api/workflows/runs/${encodeURIComponent(t)}/cancel`,{method:"POST",body:JSON.stringify(n?{reason:n}:{})})}getWorkflowRun(t){return ue(`/api/workflows/runs/${encodeURIComponent(t)}`)}getWorkflowApproval(t){return ue(`/api/workflows/runs/${encodeURIComponent(t)}/approval`)}resolveWorkflowApproval(t,n){return ue(`/api/workflows/runs/${encodeURIComponent(t)}/approval`,{method:"POST",body:JSON.stringify(n)})}resolveWorkflowEscalation(t,n){return ue(`/api/workflows/runs/${encodeURIComponent(t)}/resolve-escalation`,{method:"POST",body:JSON.stringify(n)})}forceWake(t,n){return ue(`/api/tasks/${t}/force-wake`,{method:"POST",body:JSON.stringify({reason:n})})}getTimeline(t){return ue(`/api/analytics/timeline${tt(t)}`)}getLedgerAnalytics(t={}){return ue(`/api/analytics/ledger${tt(t)}`)}inspectCommits(t){return ue(`/api/tasks/${t}/commits`)}sendMessage(t,n,s,r){return ue(`/api/tasks/${t}/messages`,{method:"POST",body:JSON.stringify({senderRole:"User",kind:s,content:n,attachmentIds:r&&r.length>0?r:[]})})}ackMessages(t){return ue(`/api/tasks/${t}/messages/ack`,{method:"POST",body:"{}"})}listSteeringNotes(t,n=!1){return ue(`/api/tasks/${t}/steering${n?"?pendingOnly=true":""}`)}steerTask(t,n){return ue(`/api/tasks/${t}/steer`,{method:"POST",body:JSON.stringify(n)})}async uploadAttachment(t,n){let s=new FormData;s.append("file",t,t.name||"attachment"),n?.taskId!==void 0&&s.append("taskId",String(n.taskId)),n?.caption&&s.append("caption",n.caption),n?.relativePath&&s.append("relativePath",n.relativePath),n?.overwrite&&s.append("overwrite","true");let r=await fetch("/api/attachments",{method:"POST",body:s}),i=await r.text(),o={};if(i)try{o=JSON.parse(i)}catch{throw r.ok?new Error("上传附件返回了非 JSON 响应"):new Error(`上传附件失败（HTTP ${r.status}）`)}if(!r.ok)throw new Error(typeof o.error=="string"&&o.error||`上传附件失败（HTTP ${r.status}）`);return o}deleteAttachment(t){return ue(`/api/attachments/${encodeURIComponent(t)}`,{method:"DELETE"})}getCachedAttachmentPreviewUrl(t){return t.downloadUrl||`/api/attachments/${encodeURIComponent(t.id)}`}async getAttachmentPreviewUrl(t){return this.getCachedAttachmentPreviewUrl(t)||`/api/attachments/${encodeURIComponent(t.id)}`}async downloadAttachment(t){let n=t.downloadUrl||`/api/attachments/${encodeURIComponent(t.id)}`,s=document.createElement("a");s.href=`${n}?download=1`,s.download=t.fileName||"attachment",s.rel="noopener",document.body.appendChild(s),s.click(),s.remove()}encodeTaskFileUrl(t,n){let s=n.replace(/\\/g,"/").split("/").map(r=>encodeURIComponent(r)).join("/");return`/api/tasks/${t}/files/${s}`}listTaskFiles(t){return ue(`/api/tasks/${t}/files`)}openTaskStorageFolder(t){return ue(`/api/tasks/${t}/files/open-folder`,{method:"POST"})}readTaskTextFile(t,n){return ue(`${this.encodeTaskFileUrl(t,n)}?asText=true`)}writeTaskTextFile(t,n,s){return ue(this.encodeTaskFileUrl(t,n),{method:"PUT",body:JSON.stringify(s)})}deleteTaskFile(t,n){return ue(this.encodeTaskFileUrl(t,n),{method:"DELETE"})}async getTaskFileUrl(t,n){return this.encodeTaskFileUrl(t,n)}async downloadTaskFile(t,n,s){let r=this.encodeTaskFileUrl(t,n),i=document.createElement("a");i.href=`${r}?download=1`,i.download=s||n.split("/").pop()||"file",i.rel="noopener",document.body.appendChild(i),i.click(),i.remove()}queryLogs(t={}){return ue(`/api/logs${tt(t)}`)}listLogFiles(t="all"){return ue(`/api/logs/files${tt({kind:t})}`)}readLogFileTail(t,n,s=400){return ue(`/api/logs/files/content${tt({kind:t,file:n,tailLines:s})}`)}createTag(t){return ue("/api/tags",{method:"POST",body:JSON.stringify(t)})}updateTag(t,n){return ue(`/api/tags/${t}`,{method:"PUT",body:JSON.stringify(n)})}deleteTag(t,n){return ue(`/api/tags/${t}?policy=${encodeURIComponent(n)}`,{method:"DELETE"})}seedDefaultTags(){return ue("/api/tags/seed-defaults",{method:"POST"})}saveModel(t,n,s,r){return ue("/api/models",{method:"POST",body:JSON.stringify({adapterName:t,modelId:n,displayName:s,description:r})})}deleteModel(t,n){return ue(`/api/models/${encodeURIComponent(t)}/${encodeURIComponent(n)}`,{method:"DELETE"})}updateRuntime(t,n,s,r,i,o){return ue("/api/runtime",{method:"PUT",body:JSON.stringify({dispatchPaused:t,maxConcurrency:n,maxConcurrentTestRuns:s,testMaxCpuCores:r,clearMergeLock:i,queuesPaused:o})})}async listOrphanWorktrees(){let t=await ue("/api/maintenance/worktrees");return Array.isArray(t)?t:[]}cleanupOrphanWorktrees(t,n){return ue("/api/maintenance/worktrees/cleanup",{method:"POST",body:JSON.stringify({worktreePaths:t,deleteBranches:n})})}fastForwardMain(t){return ue("/api/maintenance/fast-forward-main",{method:"POST",body:JSON.stringify({cleanUntracked:t})})}getPerformancePlans(){return ue("/api/performance-plans")}setPerformancePlanEnabled(t){return ue("/api/performance-plans/enabled",{method:"PUT",body:JSON.stringify({enabled:t})})}savePerformancePreset(t){return ue("/api/performance-plans/presets",{method:"POST",body:JSON.stringify(t)})}deletePerformancePreset(t){return ue(`/api/performance-plans/presets/${encodeURIComponent(t)}`,{method:"DELETE"})}applyPerformancePreset(t,n=!1){return ue(`/api/performance-plans/presets/${encodeURIComponent(t)}/apply`,{method:"POST",body:JSON.stringify({notify:n})})}savePerformanceRule(t){return ue("/api/performance-plans/rules",{method:"POST",body:JSON.stringify(t)})}deletePerformanceRule(t){return ue(`/api/performance-plans/rules/${encodeURIComponent(t)}`,{method:"DELETE"})}togglePerformanceRule(t,n){return ue(`/api/performance-plans/rules/${encodeURIComponent(t)}/toggle`,{method:"POST",body:JSON.stringify({enabled:n})})}applyPerformanceTemplate(t=!1){return ue("/api/performance-plans/apply-template",{method:"POST",body:JSON.stringify({replaceExisting:t})})}createSchedule(t){return ue("/api/schedules",{method:"POST",body:JSON.stringify(t)})}updateSchedule(t,n){return ue(`/api/schedules/${t}`,{method:"PUT",body:JSON.stringify(n)})}deleteSchedule(t){return ue(`/api/schedules/${t}`,{method:"DELETE"})}toggleSchedule(t,n){return ue(`/api/schedules/${t}/toggle`,{method:"POST",body:JSON.stringify({enabled:n})})}triggerScheduleNow(t){return ue(`/api/schedules/${t}/trigger`,{method:"POST"})}clearScheduleWarning(t){return ue(`/api/schedules/${t}/clear-warning`,{method:"POST"})}probeAntigravity(){return ue("/api/adapters/antigravity/probe",{method:"POST"})}connectAntigravity(t){return ue("/api/adapters/antigravity/connect",{method:"POST",body:JSON.stringify(t)})}probeAdapter(t){return ue(`/api/adapters/${encodeURIComponent(t)}/probe`,{method:"POST"})}refreshAdapterModels(t){return ue(`/api/adapters/${encodeURIComponent(t)}/models/refresh`,{method:"POST"})}listRepositories(){return ue("/api/repos")}addOrCreateRepository(t){return ue("/api/repos",{method:"POST",body:JSON.stringify(t)})}updateRepositorySettings(t,n){return ue(`/api/repos/${encodeURIComponent(t)}`,{method:"PUT",body:JSON.stringify(n)})}switchRepository(t){return ue(`/api/repos/${encodeURIComponent(t)}/activate`,{method:"POST"})}removeRepository(t,n=!1){return ue(`/api/repos/${encodeURIComponent(t)}${n?"?force=true":""}`,{method:"DELETE"})}updateUserConfig(t){return ue("/api/user-config",{method:"PUT",body:JSON.stringify(t)})}browseFileSystem(t){return ue(`/api/fs/browse${tt({path:t?.path,mode:t?.mode,includeHidden:t?.includeHidden?"true":void 0})}`)}createDirectory(t,n){return ue("/api/fs/mkdir",{method:"POST",body:JSON.stringify({parentPath:t,folderName:n})})}getUpdateStatus(){return ue("/api/update/status")}checkForUpdates(){return ue("/api/update/check",{method:"POST",body:"{}"})}applyUpdate(t=!1){return ue("/api/update/apply",{method:"POST",body:JSON.stringify({forceDuringMerge:t})})}cancelUpdate(){return ue("/api/update/cancel",{method:"POST",body:"{}"})}dismissUpdateResult(){return ue("/api/update/dismiss-result",{method:"POST",body:"{}"})}getSystemStatus(){return ue("/api/system/status")}restartSystem(){return ue("/api/system/restart",{method:"POST",body:"{}"})}shutdownSystem(){return ue("/api/system/stop",{method:"POST",body:"{}"})}getHibernateStatus(t){return ue(`/api/system/hibernate-status${tt({scope:t?.scope||"all",repoId:t?.repoId})}`)}hibernateAll(t){return ue("/api/system/hibernate",{method:"POST",body:JSON.stringify({scope:t?.scope||"all",repoId:t?.repoId,reason:t?.reason,triggeredBy:"web_ui",drainMergeTimeoutSeconds:t?.drainMergeTimeoutSeconds})})}resumeAll(t){return ue("/api/system/resume",{method:"POST",body:JSON.stringify({scope:t?.scope||"all",repoId:t?.repoId,reason:t?.reason,triggeredBy:"web_ui"})})}getTestProfiler(t=15,n=15){return ue(`/api/tests/profiler${tt({top:t,recentRuns:n})}`)}previewSmartTest(t){return ue(`/api/tests/smart-config/preview${tt({preset:t?.preset,changedPaths:t?.changedPaths,forceFull:t?.forceFull?"true":void 0})}`)}generateSmartTest(t){return ue("/api/tests/smart-config/generate",{method:"POST",body:JSON.stringify(t||{})})}listExtensions(t=!1){return ue(`/api/extensions${tt({includeShadowed:t?"true":void 0})}`)}describeExtension(t){return ue(`/api/extensions/${encodeURIComponent(t)}`)}planExtension(t){return ue("/api/extensions/plan",{method:"POST",body:JSON.stringify(t)})}runExtension(t){return ue("/api/extensions/run",{method:"POST",body:JSON.stringify(t)})}verifyExtension(t){return ue("/api/extensions/verify",{method:"POST",body:JSON.stringify(t)})}listExtensionJobs(t){return ue(`/api/extensions/jobs${tt({extensionRef:t?.extensionRef,taskId:t?.taskId,limit:t?.limit})}`)}};Oi(new ws);})();
