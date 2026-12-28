"use strict";(()=>{var Mi={sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>',moon:'<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',monitor:'<rect width="20" height="14" x="2" y="3" rx="2"/><line x1="8" x2="16" y1="21" y2="21"/><line x1="12" x2="12" y1="17" y2="21"/>',"chevron-down":'<path d="m6 9 6 6 6-6"/>',"chevron-right":'<path d="m9 18 6-6-6-6"/>',"chevron-up":'<path d="m18 15-6-6-6 6"/>',folder:'<path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/>',"folder-plus":'<path d="M12 10v6M9 13h6"/><path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/>',"git-branch":'<line x1="6" x2="6" y1="3" y2="15"/><circle cx="18" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M18 9a9 9 0 0 1-9 9"/>',"file-text":'<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8M16 13H8M16 17H8"/>',file:'<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/>',image:'<rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/>',play:'<polygon points="6 3 20 12 6 21 6 3"/>',pause:'<rect x="14" y="4" width="4" height="16" rx="1"/><rect x="6" y="4" width="4" height="16" rx="1"/>',refresh:'<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',"rotate-ccw":'<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',check:'<path d="M20 6 9 17l-5-5"/>',x:'<path d="M18 6 6 18M6 6l12 12"/>',plus:'<path d="M5 12h14M12 5v14"/>',search:'<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',filter:'<polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/>',alert:'<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4M12 17h.01"/>',mail:'<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',lock:'<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',unlock:'<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 9.9-1"/>',archive:'<rect width="20" height="5" x="2" y="3" rx="1"/><path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8"/><path d="M10 12h4"/>',"archive-restore":'<rect width="20" height="5" x="2" y="3" rx="1"/><path d="M4 8v11a2 2 0 0 0 2 2h2M20 8v11a2 2 0 0 1-2 2h-2M9 15l3-3 3 3M12 12v9"/>',tag:'<path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z"/><circle cx="7.5" cy="7.5" r=".5" fill="currentColor"/>',clock:'<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',sliders:'<line x1="4" x2="4" y1="21" y2="14"/><line x1="4" x2="4" y1="10" y2="3"/><line x1="12" x2="12" y1="21" y2="12"/><line x1="12" x2="12" y1="8" y2="3"/><line x1="20" x2="20" y1="21" y2="16"/><line x1="20" x2="20" y1="12" y2="3"/><line x1="2" x2="6" y1="14" y2="14"/><line x1="10" x2="14" y1="8" y2="8"/><line x1="18" x2="22" y1="16" y2="16"/>',more:'<circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/>',copy:'<rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',download:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/>',edit:'<path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/>',trash:'<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>',terminal:'<polyline points="4 17 10 11 4 5"/><line x1="12" x2="20" y1="19" y2="19"/>',zap:'<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',link:'<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',eye:'<path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>',"arrow-up":'<path d="m5 12 7-7 7 7"/><path d="M12 19V5"/>',home:'<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>',"hard-drive":'<line x1="22" x2="2" y1="12" y2="12"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/><line x1="6" x2="6.01" y1="16" y2="16"/><line x1="10" x2="10.01" y1="16" y2="16"/>',palette:'<circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/>',bot:'<path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2M20 14h2M15 13v2M9 13v2"/>',"git-merge":'<circle cx="18" cy="18" r="3"/><circle cx="6" cy="6" r="3"/><path d="M6 21V9a9 9 0 0 0 9 9"/>',layers:'<polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/>',flask:'<path d="M10 2v7.527a2 2 0 0 1-.211.896L4.72 20.55a1 1 0 0 0 .9 1.45h12.76a1 1 0 0 0 .9-1.45l-5.069-10.127A2 2 0 0 1 14 9.527V2"/><path d="M8.5 2h7"/><path d="M7 16h10"/>',paperclip:'<path d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.57a2 2 0 0 1-2.83-2.83l8.49-8.48"/>',power:'<path d="M12 2v10"/><path d="M18.4 6.6a9 9 0 1 1-12.77.04"/>'};function fe(e,t=14,n=""){let s=Mi[e]||"";return`<svg class="ab-icon${n?` ${n}`:""}" width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${s}</svg>`}var Ii=1e3,Bi=10,Vn=new Map,it=[],Sn=new Map,ea=!1;function ms(e){let t=["a[href]","button:not([disabled])",'input:not([disabled]):not([type="hidden"])',"select:not([disabled])","textarea:not([disabled])",'[tabindex]:not([tabindex="-1"])'].join(",");return Array.from(e.querySelectorAll(t)).filter(n=>n.offsetParent!==null||n===document.activeElement)}function ta(){it.forEach((e,t)=>{let n=document.getElementById(e.id);n&&(n.style.zIndex=String(Ii+t*Bi))})}function Ei(e){let t=e.querySelector(".modal-card, .lightbox-card, .drawer-panel");t&&(t.classList.remove("modal-unsaved-shake"),t.offsetWidth,t.classList.add("modal-unsaved-shake"),window.setTimeout(()=>t.classList.remove("modal-unsaved-shake"),380))}function na(){ea||(ea=!0,window.addEventListener("keydown",e=>{if(it.length===0)return;let t=it[it.length-1],n=document.getElementById(t.id);if(!n||n.classList.contains("hidden")){it.pop();return}if(e.key==="Escape"){if(Vn.get(t.id)?.closeOnEscape===!1)return;e.preventDefault(),e.stopPropagation(),_n(t.id,"escape");return}if(e.key==="Tab"){let s=ms(n);if(s.length===0)return;let o=s[0],i=s[s.length-1],r=document.activeElement;!r||!n.contains(r)?(e.preventDefault(),(e.shiftKey?i:o).focus()):e.shiftKey&&r===o?(e.preventDefault(),i.focus()):!e.shiftKey&&r===i&&(e.preventDefault(),o.focus())}},!0))}function We(e){na(),Vn.set(e.id,e);let t=document.getElementById(e.id);!t||t.dataset.modalManaged==="1"||(t.dataset.modalManaged="1",t.setAttribute("role","dialog"),t.setAttribute("aria-modal","true"),t.addEventListener("pointerdown",n=>{let s=n.pointerType!=="mouse"||n.button===0;Sn.set(e.id,s&&n.target===t)}),t.addEventListener("pointercancel",()=>{Sn.set(e.id,!1)}),t.addEventListener("pointerup",n=>{let s=Sn.get(e.id)===!0;Sn.set(e.id,!1),s&&n.target===t&&_n(e.id,"backdrop")}))}function Re(e,t){na(),Vn.has(e)||We({id:e});let n=document.getElementById(e);if(!n)return;let s=it.findIndex(r=>r.id===e),o=null;if(s>=0)o=it[s].openerEl,it.splice(s,1);else{let r=document.activeElement;r&&!n.contains(r)&&(o=r)}if(it.push({id:e,openerEl:o}),ta(),n.classList.remove("hidden"),t?.focusSelector){let r=n.querySelector(t.focusSelector);if(r){r.focus();return}}let i=document.activeElement;if(!i||!n.contains(i)){let r=n.querySelector("[autofocus]")||ms(n)[0];r?r.focus():(n.setAttribute("tabindex","-1"),n.focus())}}function Te(e){let t=document.getElementById(e);t&&t.classList.add("hidden"),Sn.delete(e);let n=it.findIndex(o=>o.id===e),s=null;if(n>=0&&(s=it[n].openerEl,it.splice(n,1)),ta(),s&&s.isConnected&&it.length===0)s.focus();else if(it.length>0){let o=document.getElementById(it[it.length-1].id);o&&!o.contains(document.activeElement)&&ms(o)[0]?.focus()}}function _n(e,t="button"){let n=Vn.get(e),s=document.getElementById(e);return!s||s.classList.contains("hidden")?!0:t==="backdrop"&&n?.closeOnBackdrop===!1?!1:(t==="backdrop"||t==="escape")&&n?.hasUnsavedChanges?.()?(Ei(s),R(n.unsavedMessage||"存在未保存的内容，已阻止关闭，请先保存或点击取消按钮。"),!1):(n?.onClose?(n.onClose(t),s.classList.contains("hidden")||Te(e)):Te(e),!0)}function xt(e){let t=document.getElementById(e);return!!(t&&!t.classList.contains("hidden"))}function xn(){for(let e=it.length-1;e>=0;e--){let t=it[e].id,n=document.getElementById(t);if(n&&!n.classList.contains("hidden"))return t}return null}var oa={Approved:"已批准",Pending:"待审批",Rejected:"已驳回",Superseded:"已失效/终态关闭"},Tn={None:"无",RebaseConflict:"变基冲突",VerifyFailed:"验证失败",PushRejected:"推送被拒",WorkspaceInvalid:"工作区无效",InternalError:"内部异常",DeliveryVerificationFailed:"交付校验失败",TransientNetworkFailed:"纯网络抖动故障"};function zn(e,t){let n=(e||"").trim(),s=t?.slice().reverse().find(i=>i.kind==="MergeFailed"||i.kind==="DeliveryMismatch"),o=`${n}
${s?.message||""}`;return o.trim()?/TRANSIENT_NETWORK_FAILED|纯网络故障|瞬时网络故障|纯网络抖动|不计入代码修复失败次数|不会拉起\s*LLM\s*修复会话|svn commit 遇瞬时网络故障/i.test(o)?{kind:"TransientNetworkFailed",label:Tn.TransientNetworkFailed,isTransientNetwork:!0,hint:"远端网络瞬时抖动导致推送/提交失败（代码变更与本地验证均无异常，未计入修复失败次数），待网络恢复后直接重试合入即可。"}:/交付校验未通过|DeliveryVerificationFailed|DeliveryMismatch|READ_ONLY_REVIEW_MUTATED_WORKTREE/i.test(o)?{kind:"DeliveryVerificationFailed",label:Tn.DeliveryVerificationFailed,isTransientNetwork:!1,hint:"交付范围或字节校验未通过（区别于网络故障），请核查改动范围与审阅结论。"}:/推送被拒|PUSH_REJECTED/i.test(o)?{kind:"PushRejected",label:Tn.PushRejected,isTransientNetwork:!1,hint:"上游主干已推进导致推送被拒，需同步最新主干后重交卷。"}:/变基冲突|REBASE_CONFLICT/i.test(o)?{kind:"RebaseConflict",label:Tn.RebaseConflict,isTransientNetwork:!1,hint:"合入主干时发生代码变基冲突，需解决冲突后重新验证提交。"}:/验证失败|VerifyFailed|测试失败/i.test(o)?{kind:"VerifyFailed",label:Tn.VerifyFailed,isTransientNetwork:!1,hint:"合入前构建或测试验证未通过，需修复代码或测试后重新提交。"}:null:null}function et(e){let t=e?.config?.defaultAdapter?.trim();if(t&&t!=="auto")return t;let n=e?.userConfig?.effectiveDefaultAdapter?.trim();if(n)return n;let s=e?.adapters?.find(i=>i.isAvailable)?.name?.trim();if(s)return s;let o=e?.adapters?.[0]?.name?.trim();return o||"paseo"}var nt={Draft:"草稿",Blocked:"等待前置",Queued:"排队就绪",Planning:"规划中",PlanReady:"待审核",Running:"开发中",Waiting:"协作等待",MergeQueued:"等待合入",Done:"已完成",Failed:"需介入",Cancelled:"已撤销"},ln={Draft:"var(--text-faint)",Blocked:"var(--text-muted)",Queued:"var(--border-strong)",Planning:"var(--purple)",PlanReady:"var(--warn)",Running:"var(--info)",Waiting:"var(--orange)",MergeQueued:"var(--cyan)",Done:"var(--ok)",Failed:"var(--err)",Cancelled:"var(--text-faint)"},ia={Instruction:"紧急指令",Question:"提问确认",Reply:"回复",Notice:"提醒"};function Kn(e,t){return e==="Waiting"&&t==="WorkflowApproval"?"待审批":e==="Waiting"&&t==="HumanAction"?"待人工处理":e==="Waiting"&&t==="UserPaused"?"💤 已休眠":nt[e]||e}function a(e){return String(e??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replace(/'/g,"&#39;")}function mt(e){return e?e.slice(0,10):""}function De(e){return e?new Date(e).toLocaleString("zh-CN",{hour12:!1}):"-"}function Gn(e){let t=new Date(e),n=String(t.getMonth()+1).padStart(2,"0"),s=String(t.getDate()).padStart(2,"0"),o=String(t.getHours()).padStart(2,"0"),i=String(t.getMinutes()).padStart(2,"0");return`${n}-${s} ${o}:${i}`}function Jn(e,t){let n=new Date(e),s=String(n.getHours()).padStart(2,"0"),o=String(n.getMinutes()).padStart(2,"0");if(!t)return`${s}:${o}`;let i=String(n.getMonth()+1).padStart(2,"0"),r=String(n.getDate()).padStart(2,"0");return`${i}-${r} ${s}:${o}`}function fs(e){let t=new Date(e),n=String(t.getMonth()+1).padStart(2,"0"),s=String(t.getDate()).padStart(2,"0"),o=String(t.getHours()).padStart(2,"0"),i=String(t.getMinutes()).padStart(2,"0"),r=String(t.getSeconds()).padStart(2,"0");return`${n}-${s} ${o}:${i}:${r}`}function ze(e){let t=Math.max(0,Math.round(e));if(t<60)return`${t}s`;let n=Math.floor(t/60),s=t%60;if(n<60)return s>0?`${n}m ${s}s`:`${n}m`;let o=Math.floor(n/60),i=n%60;return i>0?`${o}h ${i}m`:`${o}h`}function Ge(e){return e==null||!Number.isFinite(e)?"":ze(Math.max(0,e)/1e3)}function Qn(e){if(!e)return"-";let t=Math.round((new Date(e).getTime()-Date.now())/1e3);return t<=0?"已超时待唤醒":`剩余 ${ze(t)}`}var sa=4500,Pi=1e4;function Ci(e){return/(失败|错误|异常|无法|拒绝|denied|error|failed)/i.test(e)}function R(e,t){let n=document.getElementById("toast");if(!n)return;let s=t?.isError??Ci(e),o=t?.durationMs??(s?Pi:sa);n._duration=o;let i=()=>{window.clearTimeout(n._t),n._t=void 0},r=()=>{i(),n._t=window.setTimeout(()=>{n._hovered||n.classList.add("hidden")},n._duration??sa)};n._wired||(n._wired=!0,n.addEventListener("mouseenter",()=>{n._hovered=!0,i()}),n.addEventListener("mouseleave",()=>{n._hovered=!1,n.classList.contains("hidden")||r()})),n.classList.toggle("toast-error",s);let l=s?`<span class="toast-icon toast-icon-err">${fe("alert",15)}</span>`:`<span class="toast-icon toast-icon-info">${fe("check",15)}</span>`;n.innerHTML=`${l}<span class="toast-text">${a(e)}</span><button type="button" class="toast-close-btn" title="关闭提示" aria-label="关闭提示">${fe("x",13)}</button>`;let g=n.querySelector(".toast-close-btn");g&&(g.onclick=()=>{i(),n._hovered=!1,n.classList.add("hidden")}),n.classList.remove("hidden"),n._hovered||r()}function Ne(e,t="已复制"){if(!navigator.clipboard){R(e);return}navigator.clipboard.writeText(e).then(()=>R(`${t}：${e}`)).catch(()=>R(e))}function Tt(e){let t=new Map,n=new Set(e.map(r=>r.id));for(let r of e){let l=r.parentId&&n.has(r.parentId)?r.parentId:null,g=t.get(l)||[];g.push(r),t.set(l,g)}for(let r of t.values())r.sort((l,g)=>l.sortOrder-g.sortOrder||l.id-g.id);let s=[],o=new Set,i=(r,l,g)=>{let u=t.get(r)||[];for(let c of u){if(o.has(c.id))continue;o.add(c.id);let f=g?`${g} / ${c.name}`:c.name;s.push({tag:c,depth:l,fullPath:f}),i(c.id,l+1,f)}};return i(null,0,""),s}function gs(e,t){let n={filterTerminalOnly:e.filterTerminalOnly,includeChildTags:e.includeChildTags,includeArchived:t??!1},s=new Date,o=new Date(Math.ceil(s.getTime()/6e4)*6e4).toISOString();if(e.timePreset==="24h"){let i=Math.ceil(s.getTime()/6e4)*6e4;n.fromUtc=new Date(i-24*36e5).toISOString(),n.toUtc=new Date(i).toISOString()}else if(e.timePreset==="today"){let i=new Date(s.getFullYear(),s.getMonth(),s.getDate());n.fromUtc=i.toISOString(),n.toUtc=o}else if(e.timePreset==="7d")n.fromUtc=new Date(Math.ceil(s.getTime()/6e4)*6e4-7*864e5).toISOString(),n.toUtc=o;else if(e.timePreset==="30d")n.fromUtc=new Date(Math.ceil(s.getTime()/6e4)*6e4-30*864e5).toISOString(),n.toUtc=o;else if(e.timePreset==="custom"&&(e.customFrom&&(n.fromUtc=new Date(e.customFrom).toISOString()),e.customTo)){let i=new Date(e.customTo);i.setHours(23,59,59,999),n.toUtc=i.toISOString()}return e.search.trim()&&(n.search=e.search.trim()),e.selectedTagId!==null&&(n.tagIds=[e.selectedTagId]),n}var Mn=null,aa=!1;function Fe(e,t="确认操作",n="确定",s=!1){let o=document.getElementById("confirmModal"),i=document.getElementById("confirmModalTitle"),r=document.getElementById("confirmModalMessage"),l=document.getElementById("confirmModalOkBtn"),g=document.getElementById("confirmModalCancelBtn"),u=document.getElementById("confirmModalCloseBtn");return!o||!i||!r||!l||!g||!u?Promise.resolve(!1):(Mn&&Mn(!1),aa||(aa=!0,We({id:"confirmModal",onClose:()=>{Mn?.(!1)}})),i.textContent=t,r.textContent=e,l.textContent=n,l.className=s?"btn btn-danger btn-sm":"btn btn-primary btn-sm",new Promise(c=>{let f=!1,h=v=>{f||(f=!0,Mn=null,l.onclick=null,g.onclick=null,u.onclick=null,Te("confirmModal"),c(v))};Mn=h,l.onclick=()=>h(!0),g.onclick=()=>h(!1),u.onclick=()=>h(!1),Re("confirmModal",{focusSelector:"#confirmModalOkBtn"})}))}function In(e){switch(e){case"Healthy":return{label:"✓ 健康跳过",tagClass:"tag-hash",boxClass:"is-healthy"};case"Triggered":return{label:"⚡ 已触发建单",tagClass:"tag-warn",boxClass:"is-triggered"};case"Failed":return{label:"✕ 检查失败",tagClass:"tag-err",boxClass:"is-failed"};default:return{label:"待首次检查",tagClass:"",boxClass:""}}}function Ye(e){return!!(e&&e.hasActiveRepository!==!1&&e.snapshot)}function hs(){try{let e=(window.location.hash||"").replace(/^#/,"");if(!e)return{};let t=new URLSearchParams(e),n=t.get("view"),s=t.get("ref")||void 0;if(n==="board"||n==="timeline"||n==="workflows")return{view:n,ref:s}}catch{}return{}}function dn(e,t){try{if(e==="workflows"){let n=t?`#view=workflows&ref=${encodeURIComponent(t)}`:"#view=workflows";window.location.hash!==n&&window.history.replaceState(null,"",n)}else window.location.hash.startsWith("#view=")&&window.history.replaceState(null,"",`#view=${e}`)}catch{}}function ra(e){let t=e.snapshot?(()=>{let{generatedAtUtc:n,...s}=e.snapshot;return s})():null;return JSON.stringify({hasActiveRepository:e.hasActiveRepository!==!1&&!!e.snapshot,activeRepositoryId:e.activeRepositoryId??null,repositories:e.repositories??[],userConfig:e.userConfig??null,snapshot:t,adapters:e.adapters,modelsByAdapter:e.modelsByAdapter,connectedWaiterTaskIds:e.connectedWaiterTaskIds,connectedCollabWaiterTaskIds:e.connectedCollabWaiterTaskIds,connectedMergeWaiterTaskIds:e.connectedMergeWaiterTaskIds,pendingMergeRetryTaskIds:e.pendingMergeRetryTaskIds,testQueue:e.testQueue,mergeQueue:e.mergeQueue,performancePlan:e.performancePlan})}function la(e,t){let n=!1,s=!1,o=!0,i=!1,r="",l="",g="",u=f=>{t.onFollowAgentRepoMeta({repoName:f.snapshot?.repositoryName||"",boardRevision:typeof f.boardRevision=="number"?f.boardRevision:(f.snapshot?.tasks||[]).reduce((h,v)=>h+(v.revision??1),0),latestSeq:f.latestActivitySeq})};async function c(f=!1,h=!1){if(!(f&&t.getSystemLifecycleMode()==="stopped")){if(n){s=!0,i=i||h,o=o&&f;return}n=!0;try{let v=t.getFilterState(),L=gs(v,t.getArchivedSectionExpanded()),N=await e.getSnapshot(L),x=ra(N),E=t.getBoardState(),I=h||!E||x!==r;t.setBoardState(N),r=x,u(N);let w=!1;if(t.getActiveView()==="timeline"&&Ye(N)){let C=v.timePreset==="all"?{...v,timePreset:t.getTimelineRangePreset()}:v,W=gs(C,t.getTimelineIncludeArchived()),[b,O]=await Promise.all([e.getTimeline(W),e.getLedgerAnalytics({fromUtc:W.fromUtc,toUtc:W.toUtc}).catch(()=>null)]),U=JSON.stringify(b),z=JSON.stringify(O);w=h||!t.getTimelineReport()||U!==l||z!==g,t.setTimelineReport(b),t.setLedgerReport(O),l=U,g=z}I||w?t.onRenderMainView():t.onRenderHeaderAndPopovers(),(Ye(N)&&(!!N.snapshot.hibernateActive||(N.snapshot.userPausedTaskCount??0)>0)||t.isHibernateTrackingActive())&&t.onSyncHibernateStatus(!0);let M=t.getSelectedTaskId();M!==null&&Ye(N)&&await t.onOpenDetailSilent(M),t.getActiveView()==="workflows"&&t.isWorkflowStudioMounted()&&t.onRefreshWorkflowCatalog(),t.onRefreshSessionLocalIfOpen()}catch(v){if(t.isUpdateReconnecting()||t.getSystemLifecycleMode()!=="normal")return;let L=v.message||String(v);t.getBoardState()?f||R(`刷新失败：${L}`):t.onRenderErrorState("暂时无法读取 AgentBoard 数据（将自动重试）",L)}finally{if(n=!1,s){let v=o,L=i;s=!1,o=!0,i=!1,v&&t.getSystemLifecycleMode()==="stopped"||c(v,L)}}}}return t.liveEventCallbacks&&e.setLiveEventCallbacks?.({...t.liveEventCallbacks,onResyncRequired:f=>{t.liveEventCallbacks?.onResyncRequired?.(f),c(!0,!0)}}),{refreshAll:c,resetSignatures(){r="",l="",g=""},connectAndStart(){(async()=>{try{await e.connect(f=>{!f||typeof f!="object"||!("snapshot"in f)&&!("hasActiveRepository"in f)||(t.setBoardState(f),r=ra(f),u(f),t.onRenderMainView())},()=>{c(!0,!1)},f=>{let h=document.getElementById("bootSubText");h&&!t.getBoardState()&&(h.textContent=f)}),t.getBoardState()||await c(!1,!0),t.onInitialConnected?.()}catch(f){t.onRenderErrorState("连接 AgentBoard 失败",f.message||String(f))}})()},bindHashChange(f){window.addEventListener("hashchange",()=>{let h=hs();h.view&&(h.view==="workflows"?f.onOpenWorkflowStudio(h.ref):f.onSwitchView(h.view))})}}}function da(e){let{batchActionBarEl:t,transport:n,selectedTaskIds:s}=e,o=e.getBoardState();if(!o||!Ye(o)||e.getActiveView()!=="board"){t.classList.add("hidden"),t.innerHTML="";return}let i=o.snapshot.tasks||[],r=new Map(i.map(b=>[b.id,b]));for(let b of[...s])r.has(b)||s.delete(b);if(s.size===0){t.classList.add("hidden"),t.innerHTML="";return}let l=[...s].map(b=>r.get(b)).filter(b=>!!b),g=l.filter(b=>b.status!=="Done"&&b.status!=="Cancelled"),u=l.filter(b=>!b.isArchived&&b.status==="Draft"),c=l.filter(b=>!b.isArchived&&(b.status==="Failed"||b.status==="Cancelled")),f=l.filter(b=>!b.isArchived),h=l.filter(b=>!!b.isArchived),v=l.filter(b=>!b.isArchived&&b.status!=="Done"&&b.status!=="Cancelled"),L=i.filter(b=>!b.isArchived&&["Draft","Blocked","Queued"].includes(b.status));t.classList.remove("hidden"),t.innerHTML=`
    <div class="batch-bar-left">
      <span class="batch-count-pill">已选 <strong>${l.length}</strong> 条工单</span>
      ${L.length>0?`<button type="button" class="btn btn-ghost btn-xs" id="batchSelectNotStartedBtn" title="选中当前全部未开始工单（草稿/阻塞/排队）">全选未开始 (${L.length})</button>`:""}
      <button type="button" class="btn btn-ghost btn-xs" id="batchSelectAllVisibleBtn">全选当前 (${i.length})</button>
      <button type="button" class="btn btn-ghost btn-xs" id="batchClearSelectionBtn">取消选择</button>
    </div>
    <div class="batch-bar-actions">
      <button type="button" class="btn btn-primary btn-xs" id="batchOpenEditBtn" ${g.length===0?'disabled title="所选工单均为终态，无法编辑"':'title="批量修改所选工单属性（未改动字段保持各工单原样）"'}>${fe("edit",12)}<span>批量编辑${g.length>0?` (${g.length})`:""}</span></button>
      ${u.length>0?`<button type="button" class="btn btn-xs" id="batchPublishBtn" title="将所选草稿工单批量发布进入调度">${fe("play",12)}<span>发布 (${u.length})</span></button>`:""}
      ${c.length>0?`<button type="button" class="btn btn-xs" id="batchRetryBtn" title="重新激活所选失败或已撤销工单">${fe("rotate-ccw",12)}<span>重激活 (${c.length})</span></button>`:""}
      ${f.length>0?`<button type="button" class="btn btn-xs" id="batchArchiveBtn" title="批量归档所选工单">${fe("archive",12)}<span>归档 (${f.length})</span></button>`:""}
      ${h.length>0?`<button type="button" class="btn btn-xs" id="batchUnarchiveBtn" title="批量取消归档所选工单">${fe("archive-restore",12)}<span>恢复 (${h.length})</span></button>`:""}
      ${v.length>0?`<button type="button" class="btn btn-danger btn-xs" id="batchCancelBtn" title="批量撤销所选未终结工单">${fe("x",12)}<span>撤销 (${v.length})</span></button>`:""}
    </div>
  `;let N=t.querySelector("#batchSelectNotStartedBtn");N&&(N.onclick=()=>{s.clear();for(let b of L)s.add(b.id);e.onRenderMainView()}),t.querySelector("#batchSelectAllVisibleBtn").onclick=()=>{for(let b of i)s.add(b.id);e.onRenderMainView()},t.querySelector("#batchClearSelectionBtn").onclick=()=>{s.clear(),e.clearLastSelectedTaskId(),e.onRenderMainView()};let x=t.querySelector("#batchOpenEditBtn");x&&(x.onclick=()=>{let b=e.getBoardState();b&&l.length>0&&e.onOpenBatchEdit(b,l)});let E=t.querySelector("#batchPublishBtn");E&&(E.onclick=()=>{(async()=>{try{let b=await n.batchUpdateTasks({taskIds:u.map(O=>O.id),publishDrafts:!0});R(b.message||`已批量发布 ${b.updatedCount} 条草稿工单`),s.clear(),await e.onRefreshAll(!1,!0)}catch(b){R(`批量发布失败：${b.message}`)}})()});let I=async(b,O,U)=>{let z=0,K=[];for(let $ of b)try{await U($),z++}catch(B){let S=B instanceof Error?B.message:String(B);console.warn(`[AgentBoard] 批量${O}工单 #${$.id} 失败:`,B),K.push(`#${$.id}: ${S}`)}return{okCount:z,failures:K}},w=(b,O,U)=>{if(U.length===0)return`已批量${b} ${O} 条工单`;let z=U.slice(0,3).join("；"),K=U.length>3?` 等 ${U.length} 项`:"";return`已${b} ${O} 条工单，${U.length} 条失败（${z}${K}）`},A=t.querySelector("#batchRetryBtn");A&&(A.onclick=()=>{(async()=>{let{okCount:b,failures:O}=await I(c,"重新激活",U=>n.retryTask(U.id));R(w("重新激活",b,O)),s.clear(),await e.onRefreshAll(!1,!0)})()});let M=t.querySelector("#batchArchiveBtn");M&&(M.onclick=()=>{(async()=>{if(await Fe(`确定批量归档已选的 ${f.length} 条工单吗？`,"批量归档工单","确认归档"))try{let O=f.map(K=>K.id),U=await n.archiveTasksBatch(O,!0),z=e.getSelectedTaskId();z!==null&&O.includes(z)&&e.onCloseDetailDrawer(),R(U.message||`已批量归档 ${O.length} 条工单`),s.clear(),await e.onRefreshAll(!1,!0)}catch(O){R(`批量归档失败：${O.message}`)}})()});let C=t.querySelector("#batchUnarchiveBtn");C&&(C.onclick=()=>{(async()=>{try{let b=h.map(U=>U.id),O=await n.archiveTasksBatch(b,!1);R(O.message||`已批量恢复 ${b.length} 条工单`),s.clear(),await e.onRefreshAll(!1,!0)}catch(b){R(`批量恢复失败：${b.message}`)}})()});let W=t.querySelector("#batchCancelBtn");W&&(W.onclick=()=>{(async()=>{if(!await Fe(`确定批量撤销已选的 ${v.length} 条未终结工单吗？（下游依赖将保持阻塞，不自动删除 Worktree）`,"批量撤销工单","确认撤销",!0))return;let{okCount:O,failures:U}=await I(v,"撤销",z=>n.cancelTask(z.id,"KeepDependentsBlocked",!1));R(w("撤销",O,U)),s.clear(),await e.onRefreshAll(!1,!0)})()})}function Bn(e){let t=e.trim();return t.startsWith('"')&&t.endsWith('"')||t.startsWith("'")&&t.endsWith("'")?t.slice(1,-1):t}function Li(e){let t=!1,n=!1;for(let s=0;s<e.length;s++){let o=e[s];if(o==="'"&&!n)t=!t;else if(o==='"'&&!t)n=!n;else if(o==="#"&&!t&&!n&&(s===0||/\s/.test(e[s-1])))return e.slice(0,s).trim()}return e.trim()}function Ai(e){if(!e)return[];let t=e.replace(/\r\n/g,`
`).split(`
`),n=[],s=!1,o=-1,i=-1,r=null;for(let l of t){let g=l.trim();if(!g||g.startsWith("#"))continue;let u=l.length-l.trimStart().length;if(!s){u===0&&/^inputs\s*:\s*(#.*)?$/.test(g)&&(s=!0,o=u);continue}if(u<=o)break;let c=Li(g),f=c.indexOf(":");if(f<=0)continue;let h=c.slice(0,f).trim(),v=c.slice(f+1).trim();r===null||u<=i?(r&&n.push(r),i=u,r={name:Bn(h),type:"string",required:!1,defaultValue:v?Bn(v):void 0}):r&&(h==="type"&&v?r.type=Bn(v):h==="required"?r.required=v.toLowerCase()==="true":h==="default"&&v!=="null"&&v!=="~"?r.defaultValue=Bn(v):h==="description"&&v&&(r.description=Bn(v)))}return r&&n.push(r),n}function Ri(e){let t=e.layer==="Builtin"?"内置":e.layer==="Repo"?"仓库":"全局",n=e.name&&e.name!==e.bareId?`${e.name} (${e.canonicalRef})`:e.canonicalRef;return`[${t}] ${n}`}function vt(e){return e?e.replace(/^(builtin|global|repo):/i,""):""}function It(e,t,n="— 请选择工作流模板 —"){let s=e.filter(l=>!l.kind||l.kind==="Workflow"),o=s.length>0?s:e,i=[`<option value="">${a(n)}</option>`],r=!!(t&&o.some(l=>l.canonicalRef===t));t&&!r&&i.push(`<option value="${a(t)}">${a(t)} (已配置)</option>`);for(let l of o)i.push(`<option value="${a(l.canonicalRef)}">${a(Ri(l))}</option>`);return i.join("")}function Nt(e,t,n,s){return e.length===0?'<div class="text-faint" style="font-size:11px;">该工作流未声明额外 inputs 参数，将直接使用工单标题、描述与仓库上下文运行。</div>':`<div class="wf-inputs-grid">${e.map(i=>{let r=t[i.name]??i.defaultValue??"",l=i.required?' <span style="color:var(--err);">*</span>':"",g=i.description?`<span class="text-faint" style="font-size:11px;">${a(i.description)}</span>`:"",u=`${s}_wfInput_${i.name.replace(/[^a-zA-Z0-9_-]/g,"_")}`;return`
      <label class="field">
        <span>${a(i.name)}${l} <code class="text-faint">(${a(i.type||"string")})</code></span>
        <input id="${a(u)}" type="text" data-wf-input="${a(i.name)}" value="${a(r)}" placeholder="${a(i.defaultValue??`输入 ${i.name}`)}" ${n?"disabled":""} />
        ${g}
      </label>
    `}).join("")}</div>`}function gt(e){let t={};return e.querySelectorAll("[data-wf-input]").forEach(n=>{let s=n.dataset.wfInput;s&&(t[s]=n.value)}),t}function qt(e){let t={};for(let[n,s]of Object.entries(e)){let o=n.trim();o&&s!==""&&(t[o]=s)}return Object.keys(t).length>0?t:void 0}var ys=new Map,bs=new Map;function At(){ys.clear(),bs.clear()}function Qt(e){switch(e){case"Completed":return{cls:"tag-hash",label:"已完成"};case"WaitingApproval":return{cls:"tag-warn",label:"待人工审批"};case"WaitingVerify":return{cls:"tag-wf",label:"等待验证"};case"WaitingMerge":return{cls:"tag-wf",label:"等待合入"};case"Running":return{cls:"tag-wf",label:"运行中"};case"Failed":case"Escalated":return{cls:"tag-err",label:e==="Escalated"?"已升级":"失败"};case"Cancelled":return{cls:"",label:"已取消"};default:return{cls:"",label:e||"未知"}}}function yt(e){switch(e){case"Completed":case"Done":return{cls:"is-done",icon:"✓",label:"已完成"};case"Running":return{cls:"is-running",icon:"●",label:"执行中"};case"WaitingVerify":return{cls:"is-running",icon:"🧪",label:"验证中"};case"WaitingMerge":return{cls:"is-running",icon:"🔀",label:"合入中"};case"WaitingApproval":return{cls:"is-approval",icon:"⏳",label:"待审批"};case"Skipped":return{cls:"is-cancelled",icon:"↷",label:"已跳过"};case"Failed":case"Escalated":return{cls:"is-failed",icon:"✕",label:e==="Escalated"?"升级中断":"失败"};case"Cancelled":return{cls:"is-cancelled",icon:"⊘",label:"已中止"};default:return{cls:"is-pending",icon:"○",label:"待执行"}}}async function Bt(e,t,n=!1){let s=t??"__global__";if(!n){let r=ys.get(s);if(r)return r}let o=await e.listWorkflows({kind:"workflow"}),i=Array.isArray(o?.workflows)?o.workflows:[];return ys.set(s,i),i}async function Et(e,t,n=!1){if(!t)return[];let s=n?void 0:bs.get(t);if(s)return s;let o=await e.getWorkflow(t),i;return o.definition&&o.definition.inputs&&typeof o.definition.inputs=="object"?i=Object.entries(o.definition.inputs).map(([r,l])=>({name:r,type:l?.type||"string",required:!!l?.required,defaultValue:l?.default!=null?String(l.default):"",description:l?.description||""})):i=Ai(o.yamlContent),bs.set(t,i),i}function Ot(e){return e==null||!Number.isFinite(e)?"—":e>=1e6?`${(e/1e6).toFixed(2)}M`:e>=1e3?`${(e/1e3).toFixed(1)}k`:String(Math.round(e))}function vs(e){return e==null||!Number.isFinite(e)?"—":e===0?"$0.00":e<.01?`$${e.toFixed(4)}`:`$${e.toFixed(3)}`}function ca(e){return e==null||!Number.isFinite(e)?"—":`${(e*100).toFixed(1)}%`}function ua(e){if(e==null||!Number.isFinite(e))return"—";let t=Math.abs(e);return t===0?"0":t>=1e3?e.toFixed(1):t>=10?e.toFixed(2):Number(e.toFixed(4)).toString()}function pa(e){if(e==null||!Number.isFinite(e))return{text:"—",cls:""};let t=e>0?"+":"",n=e>0?"is-pos":e<0?"is-neg":"";return{text:`${t}${ua(e)}`,cls:n}}function Di(e){let t=Array.from(new Set([...Object.keys(e.metrics||{}),...Object.keys(e.metricDeltas||{})]));return t.length===0?'<span class="text-faint">—</span>':t.map(n=>{let s=e.metrics?.[n],o=e.metricDeltas?.[n],i=o!==void 0?pa(o):null;return`<span class="wf-kpi-chip">${a(n)}=${a(ua(s))}${i?` <span class="wf-kpi-delta ${i.cls}">(${a(i.text)})</span>`:""}</span>`}).join("")}function Hi(e){let t=Object.entries(e.metricGainPerMillionTokens||{});return t.length===0?'<span class="text-faint">—</span>':t.map(([n,s])=>{if(s==null||!Number.isFinite(s))return`<span class="wf-kpi-chip">${a(n)}: —</span>`;let o=pa(s);return`<span class="wf-kpi-chip">${a(n)}: <span class="wf-kpi-delta ${o.cls}">${a(o.text)}/1M</span></span>`}).join("")}function Yn(e,t={}){let n=t.refreshBtnId?`<button type="button" class="btn btn-ghost btn-xs" id="${a(t.refreshBtnId)}" title="刷新分轮 Token/KPI 账本">↻ 刷新账本</button>`:"";if(t.error)return`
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
    `;let s=Array.isArray(e.rounds)?e.rounds:[],o=e.totalInputTokens>0?e.totalCachedTokens/e.totalInputTokens:null,i=(e.totalInputTokens||0)+(e.totalOutputTokens||0),r=`
    <div class="wf-analytics-summary">
      <span class="wf-analytics-stat" title="输入 ${e.totalInputTokens} / 输出 ${e.totalOutputTokens}">
        总 Token <strong>${a(Ot(i))}</strong>
        <span class="text-faint">(${a(Ot(e.totalInputTokens))} in / ${a(Ot(e.totalOutputTokens))} out)</span>
      </span>
      <span class="wf-analytics-stat" title="缓存命中 Token: ${e.totalCachedTokens}">
        Cache 命中 <strong>${a(ca(o))}</strong>
        ${e.totalCachedTokens>0?`<span class="text-faint">(${a(Ot(e.totalCachedTokens))})</span>`:""}
      </span>
      <span class="wf-analytics-stat">
        估算成本 <strong>${a(vs(e.totalEstimatedCostUsd))}</strong>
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
            ${s.map(u=>{let c=[u.startCheckpointId?`起:${u.startCheckpointId}`:"",u.endCheckpointId?`止:${u.endCheckpointId}`:""].filter(Boolean).join(" · "),f=u.durationSeconds!=null&&Number.isFinite(u.durationSeconds)?ze(u.durationSeconds):"—";return`
                <tr>
                  <td class="mono" title="${a(c||`第 ${u.roundIndex} 轮`)}">
                    <strong>R${u.roundIndex}</strong>
                    ${c?'<span class="text-faint" style="font-size:10px;display:block;">📌 CP</span>':""}
                  </td>
                  <td class="mono">${u.stepExecutionCount}</td>
                  <td class="mono">${a(f)}</td>
                  <td class="mono" title="输入 ${u.inputTokens} / 输出 ${u.outputTokens}">${a(Ot(u.inputTokens))} / ${a(Ot(u.outputTokens))}</td>
                  <td class="mono" title="缓存 ${u.cachedTokens} / 总输入 ${u.inputTokens}">${a(ca(u.cacheHitRate))}${u.cachedTokens>0?` <span class="text-faint">(${a(Ot(u.cachedTokens))})</span>`:""}</td>
                  <td class="mono">${a(vs(u.estimatedCostUsd))}</td>
                  <td>${Di(u)}</td>
                  <td>${Hi(u)}</td>
                </tr>
              `}).join("")}
          </tbody>
        </table>
      </div>
    `:'<div class="text-faint" style="font-size:11.5px;">暂无分轮明细（步骤完成并上报 Token 或指标后将自动生成分轮账本）。</div>',g=Array.isArray(e.modelUsage)&&e.modelUsage.length>0?`<div class="wf-analytics-summary" style="margin-top:2px;">
        <span class="text-faint" style="font-size:10.5px;">分模型消耗：</span>
        ${e.modelUsage.map(u=>`<span class="tag mono" title="${a(`${u.adapterName}/${u.model} · ${u.stepExecutionCount} 步 · cache ${u.cachedTokens}`)}">${a(u.model)}: ${a(Ot(u.inputTokens+u.outputTokens))} · ${a(vs(u.estimatedCostUsd))}</span>`).join("")}
      </div>`:"";return`
    <div class="wf-analytics-box">
      <div class="wf-analytics-head">
        <strong>分轮 Token / Cache / KPI 账本</strong>
        ${n}
      </div>
      ${r}
      ${l}
      ${g}
    </div>
  `}var un=[{key:"pro",label:"Pro",shortDesc:"高阶推理 / 架构设计",badgeClass:"tier-badge-pro"},{key:"flash",label:"Flash",shortDesc:"均衡主力 / 常规开发",badgeClass:"tier-badge-flash"},{key:"lite",label:"Lite",shortDesc:"轻量极速 / 文档巡检",badgeClass:"tier-badge-lite"}];function Yt(e){if(!e)return null;let t=e.trim().toLowerCase();return t==="pro"?"pro":t==="flash"?"flash":t==="lite"||t==="flash_lite"||t==="flash-lite"?"lite":null}function En(e,t){let n=e?.userConfig?.effectiveModelTiers?.[t];if(n)return n;let s=e?.userConfig?.modelTiers?.[t],o=et(e),i=s?.adapterName&&s.adapterName!=="auto"?s.adapterName:o,r=e?.adapters?.find(c=>c.name.toLowerCase()===i.toLowerCase()),l=s?.model?.trim()||t,u=(e?.modelsByAdapter?.[i]||[]).find(c=>c.modelId.toLowerCase()===l.toLowerCase());return{tier:t,isConfigured:!!(s?.adapterName?.trim()||s?.model?.trim()),configuredAdapterName:s?.adapterName?.trim()||"",configuredModel:s?.model?.trim()||"",adapterName:i,adapterDisplayName:r?.displayName||i,model:l,modelDisplayName:u?.displayName||l}}function Ut(e,t,n,s){let o=(n.adapterName||"").trim().toLowerCase(),i=(n.model||"").trim().toLowerCase(),r=Yt(i),l=un.map(u=>{let c=En(t,u.key),f=c.isConfigured&&c.adapterName.toLowerCase()===o&&c.model.toLowerCase()===i,h=r===u.key&&(o==="auto"||o===""||!c.isConfigured),v=f||h,L=c.isConfigured?`${c.adapterDisplayName} · ${c.modelDisplayName}`:"未配置（点配置）",N=c.isConfigured?`${u.label} 档位 → ${c.adapterDisplayName} (${c.adapterName}) / ${c.modelDisplayName} (${c.model})`:`${u.label} 档位尚未自定义，将按当前环境默认解析`;return`
      <button type="button" class="tier-pill ${u.badgeClass}${v?" is-active":""}${c.isConfigured?"":" is-unconfigured"}" data-tier-key="${u.key}" title="${a(N)}">
        <span class="tier-pill-head">
          <span class="tier-pill-badge">${a(u.label)}</span>
          ${v?'<span class="tier-pill-check">✓</span>':""}
        </span>
        <span class="tier-pill-target">${a(L)}</span>
      </button>
    `}).join("");e.innerHTML=`
    <div class="tier-shortcut-bar">
      <div class="tier-shortcut-pills">${l}</div>
      ${s.onOpenTierConfig?`<button type="button" class="btn btn-xs tier-config-link" title="前往用户配置设置 Pro / Flash / Lite 实际 Harness 与模型">${fe("sliders",12)}<span>配置档位</span></button>`:""}
    </div>
  `,e.querySelectorAll("[data-tier-key]").forEach(u=>{u.onclick=()=>{let c=u.dataset.tierKey,f=En(t,c);s.onSelectTier(c,f)}});let g=e.querySelector(".tier-config-link");g&&s.onOpenTierConfig&&(g.onclick=()=>s.onOpenTierConfig?.())}var Wi={"antigravity-cli":"Antigravity","antigravity-sync":"Antigravity",paseo:"Paseo","remote-bridge":"远程插件","claude-settings":"Claude 配置","codex-config":"Codex 配置","codex-cache":"Codex 缓存",builtin:"内置",config:"项目配置",custom:"自定义",tier:"用户档位"};function Fi(e){return e.isCustom||e.source==="custom"?"custom":e.source==="builtin"||e.source==="config"?"builtin":"synced"}function Oi(e){return Wi[e]||e||"模型"}var cn=null;function ft(e,t){let n=t.boardState,s=t.adapterName||"",o=t.value??"",i=!!t.allowEmpty,r=t.emptyLabel||"（留空 / 跟随默认）",l=!!t.includeTierOptions,g=t.allowCustom!==!1,u=!!t.allowSaveCustom,c=t.placeholder||"选择模型...",f=!1,h=!1,v=!1,L=!1,N="",x=-1,E=null;e.classList.add("ms-host");let I=()=>s&&s!=="auto"&&s!=="tier"?s:et(n),w=()=>{let d=I();return n?.adapters?.find(p=>p.name.toLowerCase()===d.toLowerCase())||null},A=()=>{let d=I();if(!n?.modelsByAdapter)return[];let p=n.modelsByAdapter[d];if(p)return p;let k=Object.keys(n.modelsByAdapter).find(V=>V.toLowerCase()===d.toLowerCase());return k?n.modelsByAdapter[k]:[]},M=()=>{let d=[],p=new Set;if(l)for(let V of un){let q=En(n,V.key),m=q.isConfigured?`→ ${q.adapterDisplayName} / ${q.modelDisplayName}`:`→ 跟随默认环境 (${q.adapterDisplayName})`;d.push({group:"tier",value:V.key,displayName:`${V.label} 档位`,subtitle:V.key,description:`${V.shortDesc} ${m}`,sourceLabel:"用户档位",tierKey:V.key}),p.add(V.key.toLowerCase())}let k=A();for(let V of k){let q=V.modelId.toLowerCase();l&&p.has(q)||(p.add(q),d.push({group:Fi(V),value:V.modelId,displayName:V.displayName||V.modelId,subtitle:V.displayName&&V.displayName!==V.modelId?V.modelId:"",description:V.description||"",sourceLabel:Oi(V.source)}))}return d},C=d=>{if(!d)return null;let p=M(),k=p.find(V=>V.value.toLowerCase()===d.toLowerCase());if(k)return k;if(l){let V=Yt(d);if(V)return p.find(q=>q.group==="tier"&&q.value===V)||null}return null},W=d=>d?C(d)!==null:i,b=()=>{t.onChange?.(o,{isCustom:f||!!o&&!W(o),saveCustom:h})},O=()=>{L&&(L=!1,N="",x=-1,E&&(E.remove(),E=null),document.removeEventListener("mousedown",U,!0),document.removeEventListener("keydown",z,!0),window.removeEventListener("resize",K),cn===O&&(cn=null),H())},U=d=>{let p=d.target;p&&(e.contains(p)||E?.contains(p)||O())},z=d=>{L&&d.key==="Escape"&&(d.preventDefault(),d.stopPropagation(),O())},K=()=>{if(!E)return;let d=e.querySelector(".ms-trigger");if(!d)return;let p=d.getBoundingClientRect(),k=Math.max(p.width,280),V=Math.min(k,window.innerWidth-20),q=Math.max(10,Math.min(p.left,window.innerWidth-V-10)),m=window.innerHeight-p.bottom-12,D=p.top-12,P=m<220&&D>m,_=Math.max(160,Math.min(340,P?D:m));E.style.width=`${V}px`,E.style.left=`${q}px`,P?(E.style.top="auto",E.style.bottom=`${window.innerHeight-p.top+4}px`):(E.style.bottom="auto",E.style.top=`${p.bottom+4}px`);let ee=E.querySelector(".ms-list");ee&&(ee.style.maxHeight=`${Math.max(120,_-92)}px`)},$=(d,p=!1)=>{o=d,f=p,p||(h=!1),O(),H(),b(),p&&window.setTimeout(()=>{e.querySelector(".ms-custom-input")?.focus()},0)},B=async()=>{let d=I();if(!(!d||v)){v=!0,H(),L&&T();try{let p=await t.transport.refreshAdapterModels(d);n&&(n.modelsByAdapter={...n.modelsByAdapter||{},[p.adapterName||d]:p.models||[]}),t.onModelsRefreshed?.(p.adapterName||d,p.models||[]),R(`已刷新 ${d} 模型列表（${(p.models||[]).length} 个）`)}catch(p){R(`刷新模型失败：${p.message}`)}finally{v=!1,H(),L&&T()}}},S=()=>{let d=N.trim().toLowerCase(),p=[];i&&(!d||r.toLowerCase().includes(d)||"默认".includes(d)||"留空".includes(d))&&p.push({type:"empty"});for(let k of M())(!d||k.displayName.toLowerCase().includes(d)||k.value.toLowerCase().includes(d)||k.description.toLowerCase().includes(d)||k.sourceLabel.toLowerCase().includes(d))&&p.push({type:"entry",entry:k});return p},T=()=>{if(!E)return;let d=E.querySelector(".ms-list");if(!d)return;let p=S();if(p.length===0){d.innerHTML=`<div class="ms-empty">未找到匹配「${a(N)}」的模型${g?"，可在下方手动输入自定义 ID":""}</div>`;return}let k={tier:"用户模型档位（自动匹配实际 Harness + 模型）",synced:"已同步可用模型",builtin:"内置与预设模型",custom:"自定义已保存模型"},V=[],q=0,m=null;for(let D of p){if(D.type==="empty"){let F=!f&&o==="",X=q===x;V.push(`
          <button type="button" class="ms-option${F?" is-selected":""}${X?" is-highlighted":""}" data-ms-idx="${q}" data-ms-val="">
            <div class="ms-option-main">
              <span class="ms-option-name">${a(r)}</span>
            </div>
            ${F?'<span class="ms-check">✓</span>':""}
          </button>
        `),q++;continue}let{entry:P}=D;P.group!==m&&(m=P.group,V.push(`<div class="ms-group-label">${a(k[P.group])}</div>`));let _=!f&&o.toLowerCase()===P.value.toLowerCase(),ee=q===x,se=P.tierKey?`<span class="ms-tier-tag tier-badge-${P.tierKey}">${a(P.tierKey.toUpperCase())}</span>`:"";V.push(`
        <button type="button" class="ms-option${_?" is-selected":""}${ee?" is-highlighted":""}" data-ms-idx="${q}" data-ms-val="${a(P.value)}">
          <div class="ms-option-body">
            <div class="ms-option-main">
              ${se}
              <span class="ms-option-name">${a(P.displayName)}</span>
              ${P.subtitle?`<span class="ms-option-id mono">${a(P.subtitle)}</span>`:""}
              <span class="ms-option-source">${a(P.sourceLabel)}</span>
            </div>
            ${P.description?`<div class="ms-option-desc">${a(P.description)}</div>`:""}
          </div>
          ${_?'<span class="ms-check">✓</span>':""}
        </button>
      `),q++}d.innerHTML=V.join(""),d.querySelectorAll("[data-ms-val]").forEach(D=>{D.onclick=()=>{$(D.dataset.msVal??"",!1)}})},y=()=>{if(L){O();return}cn&&cn!==O&&cn(),cn=O,L=!0,N="",x=-1;let d=w(),p=!!d?.capabilities?.supportsDynamicModelSync,k=I();E=document.createElement("div"),E.className="ms-dropdown",E.innerHTML=`
      <div class="ms-search-row">
        <input type="text" class="ms-search-input" placeholder="搜索 ${a(d?.displayName||k||"")} 模型名称或 ID..." />
        ${p?`<button type="button" class="btn btn-xs ms-dropdown-refresh" title="从 ${a(d?.displayName||k)} 重新拉取模型列表">${fe("refresh",12)}</button>`:""}
      </div>
      <div class="ms-list"></div>
      ${g?`
        <div class="ms-footer">
          <button type="button" class="ms-custom-trigger">+ 手动输入自定义模型 ID</button>
        </div>
      `:""}
    `,document.body.appendChild(E),T(),K(),H();let V=E.querySelector(".ms-search-input");V.oninput=()=>{N=V.value,x=0,T()},V.onkeydown=D=>{let P=S();if(D.key==="ArrowDown")D.preventDefault(),P.length>0&&(x=(x+1)%P.length,T(),E?.querySelector(`[data-ms-idx="${x}"]`)?.scrollIntoView({block:"nearest"}));else if(D.key==="ArrowUp")D.preventDefault(),P.length>0&&(x=x<=0?P.length-1:x-1,T(),E?.querySelector(`[data-ms-idx="${x}"]`)?.scrollIntoView({block:"nearest"}));else if(D.key==="Enter"){D.preventDefault();let _=P[x>=0?x:0];_?$(_.type==="empty"?"":_.entry.value,!1):g&&N.trim()&&$(N.trim(),!0)}};let q=E.querySelector(".ms-dropdown-refresh");q&&(q.onclick=()=>{B()});let m=E.querySelector(".ms-custom-trigger");m&&(m.onclick=()=>{let D=N.trim()||o;$(D,!0)}),window.setTimeout(()=>V.focus(),0),document.addEventListener("mousedown",U,!0),document.addEventListener("keydown",z,!0),window.addEventListener("resize",K)},H=()=>{let p=!!w()?.capabilities?.supportsDynamicModelSync,k=C(o),V="";f?V=`<span class="ms-trigger-text"><span class="ms-option-source">自定义</span><span class="ms-trigger-name mono">${a(o||"手动输入中...")}</span></span>`:o?k?V=`
        <span class="ms-trigger-text">
          ${k.tierKey?`<span class="ms-tier-tag tier-badge-${k.tierKey}">${a(k.tierKey.toUpperCase())}</span>`:""}
          <span class="ms-trigger-name">${a(k.displayName)}</span>
          ${k.subtitle?`<span class="ms-trigger-id mono">${a(k.subtitle)}</span>`:""}
        </span>
      `:V=`<span class="ms-trigger-text"><span class="ms-trigger-name mono">${a(o)}</span><span class="ms-option-source">自定义</span></span>`:V=`<span class="ms-trigger-text ms-trigger-placeholder">${a(i?r:c)}</span>`,e.innerHTML=`
      <div class="ms-control-row">
        <button type="button" class="ms-trigger${L?" is-open":""}" aria-expanded="${L?"true":"false"}">
          ${V}
          <span class="ms-chevron">▾</span>
        </button>
        ${p?`<button type="button" class="btn btn-sm ms-refresh-btn${v?" is-spinning":""}" title="刷新当前运行环境可用模型列表" ${v?"disabled":""}>${fe("refresh",13)}</button>`:""}
      </div>
      ${g&&f?`
        <div class="ms-custom-box">
          <input type="text" class="ms-custom-input" value="${a(o)}" placeholder="输入自定义模型 ID（例如：provider/model-id）" />
          <div class="ms-custom-actions">
            ${u?`
              <label class="checkbox-inline" style="font-size:11px;">
                <input type="checkbox" class="ms-save-custom-cb" ${h?"checked":""} />
                <span>保存到模型表</span>
              </label>
            `:"<span></span>"}
            <button type="button" class="btn btn-xs ms-back-picker-btn">返回列表选择</button>
          </div>
        </div>
      `:""}
    `;let q=e.querySelector(".ms-trigger");q.onclick=()=>y();let m=e.querySelector(".ms-refresh-btn");m&&(m.onclick=()=>{B()});let D=e.querySelector(".ms-custom-input");D&&(D.oninput=()=>{o=D.value.trim(),b()});let P=e.querySelector(".ms-save-custom-cb");P&&(P.onchange=()=>{h=P.checked,b()});let _=e.querySelector(".ms-back-picker-btn");_&&(_.onclick=()=>{f=!1,h=!1,H(),y()})};return H(),{getValue:()=>o.trim(),isCustomValue:()=>f||!!o.trim()&&!W(o.trim()),shouldSaveCustom:()=>f&&h,setState(d){d.boardState!==void 0&&(n=d.boardState),d.adapterName!==void 0&&(s=d.adapterName),d.includeTierOptions!==void 0&&(l=d.includeTierOptions),d.allowEmpty!==void 0&&(i=d.allowEmpty),d.value!==void 0&&(o=d.value,f=!1,h=!1),H(),L&&T()},destroy(){O(),e.innerHTML=""}}}var Ni={AutoImplement:"自动开发",PlanOnly:"仅制定方案",Workflow:"工作流编排",Manual:"人工参与"};function ma(e,t,n){let s=document.getElementById("batchEditModal"),o=document.getElementById("batchEditModalTitle"),i=document.getElementById("batchEditModalSub"),r=document.getElementById("batchEditNotice"),l=document.getElementById("batchEditForm"),g=document.getElementById("bePriority"),u=document.getElementById("bePriorityHint"),c=document.getElementById("beMode"),f=document.getElementById("beWorkflowWrap"),h=document.getElementById("beWorkflowId"),v=document.getElementById("beWorkflowMeta"),L=document.getElementById("beClearWorkflow"),N=document.getElementById("beWorkflowInputsHost"),x=document.getElementById("beAutoMerge"),E=document.getElementById("beRequireWalkthrough"),I=document.getElementById("bePreset"),w=document.getElementById("beParentTask"),A=document.getElementById("beModelMode"),M=document.getElementById("beTierShortcutHost"),C=document.getElementById("beModelCustomWrap"),W=document.getElementById("beAdapter"),b=document.getElementById("beModelSelectorHost"),O=document.getElementById("beModelHint"),U=document.getElementById("beTagMode"),z=document.getElementById("beTagPickerWrap"),K=document.getElementById("beTagPicker"),$=document.getElementById("bePublishDraftsWrap"),B=document.getElementById("bePublishDrafts"),S=document.getElementById("bePublishDraftsLabel"),T=document.getElementById("beChangeSummary"),y=document.getElementById("submitBatchEditBtn"),H=null,d=[],p="keep",k=null,V=new Set,q=null,m=[],D=[],P=0,_=()=>{let ie=se();return ie.length>0&&ie.every(Z=>!!Z.workflowRunId)},ee=async ie=>{try{let ue=se().some(Se=>Se.executionMode==="Workflow"||!!Se.workflowId),oe=c.value==="Workflow"||c.value===""&&ue;f.classList.toggle("hidden",!oe);let de=_();if(c.disabled=de,h.disabled=de||L.checked,L.disabled=de||c.value==="Workflow",c.value==="Workflow"&&(L.checked=!1),!oe){v.textContent="",N.classList.add("hidden"),N.innerHTML="";return}let ke=++P,we=ie!==void 0?ie||"":h.value;try{m=await Bt(e,H?.activeRepositoryId)}catch{m=[]}if(ke!==P)return;h.innerHTML=It(m,we,"— 保持各工单原样 —"),h.value=we;let he=m.find(Se=>Se.canonicalRef===we);if(v.textContent=he?[he.description,he.hasCommandVerify?"含 command 验证":""].filter(Boolean).join(" · "):"",!we||L.checked){D=[],N.classList.add("hidden"),N.innerHTML="";return}N.classList.remove("hidden"),N.innerHTML='<div class="text-faint" style="font-size:11px;">正在加载工作流参数定义…</div>';try{D=await Et(e,we)}catch{D=[]}if(ke!==P)return;N.innerHTML=Nt(D,{},de,"be"),G()}catch{}},se=()=>d.filter(ie=>ie.status!=="Done"&&ie.status!=="Cancelled"),F=(ie,Z)=>{let ue=ie?.closest(".field");ue&&ue.classList.toggle("is-batch-modified",Z)},X=()=>{if(A.value=p,C.classList.toggle("hidden",p!=="custom"),F(A,p!=="keep"),H){let Z=et(H),ue=H.config?.defaultModel||"pro";p==="keep"?O.textContent="当前未修改：各工单维持各自原有的运行环境与模型。":p==="default"?O.textContent=`将重置为跟随默认配置（当前：${Z} / ${ue}），后续默认模型变更时未开始工单会自动同步。`:p==="tier"&&k?O.textContent=`将绑定至用户级 ${k.toUpperCase()} 档位，后续档位映射变更时未开始工单会自动同步。`:O.textContent="将统一设为下方指定的具体运行环境与模型。"}Ut(M,H,{adapterName:p==="custom"?W.value:"auto",model:p==="tier"?k||"":p==="custom"&&q?.getValue()||""},{onSelectTier:(Z,ue)=>{p="tier",k=Z,ue.isConfigured||R(`${Z.toUpperCase()} 档位尚未自定义，将按当前默认环境解析`),X(),G()},onOpenTierConfig:n?()=>n():void 0});let ie=M.querySelector(".tier-shortcut-bar");if(ie){let Z=document.createElement("button");Z.type="button",Z.className=`btn btn-xs${p==="keep"?" btn-primary":""}`,Z.textContent=p==="keep"?"✓ 保持原样":"保持原样",Z.onclick=()=>{p="keep",k=null,X(),G()},ie.prepend(Z);let ue=document.createElement("button");ue.type="button",ue.className=`btn btn-xs${p==="default"?" btn-primary":""}`,ue.textContent=p==="default"?"✓ 跟随默认":"跟随默认",ue.onclick=()=>{p="default",k=null,X(),G()},ie.appendChild(ue)}},te=(ie,Z)=>{if(!H)return;let ue=H.modelsByAdapter?.[ie]||[],oe=Z||ue[0]?.modelId||"";q?q.setState({boardState:H,adapterName:ie,value:oe}):q=ft(b,{transport:e,boardState:H,adapterName:ie,value:oe,allowEmpty:!1,includeTierOptions:!1,allowCustom:!0,allowSaveCustom:!0,onChange:()=>{G()}})},ae=()=>{let ie=U.value;if(z.classList.toggle("hidden",!ie),F(U,!!ie),!ie||!H)return;let Z=Tt(H.snapshot?.tags||[]);if(Z.length===0){K.innerHTML='<span class="task-id">暂无标签（可在“更多 → 标签管理”创建）</span>';return}K.innerHTML=Z.map(({tag:ue,depth:oe})=>{let de=V.has(ue.id)?"checked":"";return`
        <label class="picker-row" style="padding-left:${oe*14+4}px;">
          <input type="checkbox" value="${ue.id}" ${de} />
          <span class="color-dot" style="background:${a(ue.color)};"></span>
          <span>${a(ue.name)}</span>
        </label>
      `}).join(""),K.querySelectorAll('input[type="checkbox"]').forEach(ue=>{ue.onchange=()=>{let oe=Number(ue.value);ue.checked?V.add(oe):V.delete(oe),G()}})},pe=()=>{let Z={taskIds:se().map(ke=>ke.id)},ue=[],oe=g.value.trim();if(oe!==""&&(Z.priority=Number(oe),ue.push(`优先级 → P${oe}`)),F(g,oe!==""),c.value){Z.executionMode=c.value;let ke=Ni[c.value]||c.value;ue.push(`执行模式 → ${ke}`)}if(F(c,!!c.value),L.checked&&!L.disabled)Z.clearWorkflowId=!0,Z.clearWorkflowInputs=!0,ue.push("清空工作流绑定");else if(h.value&&!f.classList.contains("hidden")&&(Z.workflowId=h.value,ue.push(`工作流 → ${h.value}`),!_())){let ke=qt(gt(N));ke&&(Z.workflowInputs=ke,ue.push(`工作流参数 (${Object.keys(ke).length} 项)`))}if(F(h,!!(h.value||L.checked)),x.value&&(Z.autoMerge=x.value==="true",ue.push(`交付方式 → ${Z.autoMerge?"验证合入主干":"仅保留分支"}`)),F(x,!!x.value),E.value&&(Z.requireWalkthrough=E.value==="true",ue.push(`Walkthrough → ${Z.requireWalkthrough?"必须提交":"不强制"}`)),F(E,!!E.value),p==="default")Z.useDefaultModel=!0,ue.push("模型 → 跟随默认");else if(p==="tier"&&k)Z.adapterName="auto",Z.model=k,ue.push(`模型 → ${k.toUpperCase()} 档位`);else if(p==="custom"){let ke=q?.getValue()?.trim()||"";W.value&&ke&&(Z.adapterName=W.value,Z.model=ke,ue.push(`模型 → ${W.value} / ${ke}`))}I.value&&(Z.verifyPreset=I.value,ue.push(`验证预设 → ${I.value}`)),F(I,!!I.value),w.value==="__clear__"?(Z.clearParentTaskId=!0,ue.push("所属父工单 → 设为顶层")):w.value&&(Z.parentTaskId=Number(w.value),ue.push(`所属父工单 → #${w.value}`)),F(w,!!w.value);let de=U.value;return de==="replace"?(Z.tagIds=[...V],ue.push(`标签覆盖 (${V.size} 项)`)):de==="add"&&V.size>0?(Z.addTagIds=[...V],ue.push(`追加标签 (+${V.size})`)):de==="remove"&&V.size>0&&(Z.removeTagIds=[...V],ue.push(`移除标签 (-${V.size})`)),B.checked&&!$.classList.contains("hidden")&&(Z.publishDrafts=!0,ue.push("同时发布草稿工单")),{payload:Z,labels:ue}},G=()=>{let ie=se(),{labels:Z}=pe();if(ie.length===0){T.textContent="所选工单均已处于终态（已完成/已撤销），无法进行属性编辑。",y.disabled=!0;return}if(Z.length===0){T.textContent=`尚未改动任何字段（共 ${ie.length} 条可编辑工单；仅你修改的字段会被更新，其余维持原样）。`,y.disabled=!0;return}T.textContent=`将更新 ${ie.length} 条工单的 ${Z.length} 项改动：${Z.join(" · ")}（其余字段维持各工单原样）。`,y.disabled=!1};g.oninput=G,c.onchange=()=>{ee(),G()},h.onchange=()=>{ee(h.value),G()},L.onchange=()=>{ee(),G()},N.oninput=G,x.onchange=G,E.onchange=G,I.onchange=G,w.onchange=G,B.onchange=G,A.onchange=()=>{let ie=A.value;if(p=ie,ie==="tier"&&!k?k="pro":ie!=="tier"&&(k=null),ie==="custom"&&H){let Z=W.value||et(H),ue=H.modelsByAdapter?.[Z]||[];te(Z,q?.getValue()||ue[0]?.modelId||H.config?.defaultModel||"pro")}X(),G()},W.onchange=()=>{let ie=W.value,Z=q?.getValue()||"",ue=H?.modelsByAdapter?.[ie]||[],oe=ue.some(de=>de.modelId.toLowerCase()===Z.toLowerCase());te(ie,oe?Z:ue[0]?.modelId||Z),G()},U.onchange=()=>{ae(),G()};let Q=(ie,Z)=>{H=ie,d=[...Z],p="keep",k=null,V=new Set;let ue=se(),oe=d.length-ue.length,de=ue.filter(Pe=>Pe.status==="Draft").length,ke=ue.filter(Pe=>!!Pe.workflowRunId).length;o.textContent=`批量编辑工单（已选 ${d.length} 条）`;let we=d.slice(0,12).map(Pe=>`#${Pe.id}`).join("、");i.textContent=`${we}${d.length>12?` 等共 ${d.length} 条`:""} · 未改动的字段将在各工单内维持原样`;let he=[];oe>0&&he.push(`包含 ${oe} 条已终结工单，提交时将自动跳过，仅更新其余 ${ue.length} 条未终结工单。`),ke>0&&he.push(`其中 ${ke} 条工单已启动工作流实例，执行模式与工作流引用不可更改。`),he.length>0?(r.textContent=`提示：${he.join(" ")}`,r.classList.remove("hidden")):r.classList.add("hidden"),l.reset(),g.value="";let Se=[...new Set(ue.map(Pe=>Pe.priority))];Se.length===1?u.textContent=`当前一致：P${Se[0]}（留空保持原样）`:Se.length>1?u.textContent=`当前混合：P${Math.min(...Se)} ~ P${Math.max(...Se)}（留空保持各自原样）`:u.textContent="留空保持各工单原样",c.value="",h.innerHTML='<option value="">— 保持各工单原样 —</option>',h.value="",L.checked=!1,D=[],x.value="",E.value="",W.innerHTML=(ie.adapters||[]).map(Pe=>`<option value="${a(Pe.name)}">${a(Pe.displayName||Pe.name)} (${Pe.isAvailable?"就绪":"未连"})</option>`).join(""),W.value=et(ie);let Ie=[...new Set(["default",...ie.config?.verifyPresets||[],"skip"])];I.innerHTML=['<option value="">— 保持各工单原样 —</option>',...Ie.map(Pe=>`<option value="${a(Pe)}">${Pe==="default"?"默认验证":Pe==="skip"?"跳过验证":a(Pe)}</option>`)].join(""),I.value="";let He=new Set(d.map(Pe=>Pe.id)),Ke=(ie.snapshot?.tasks||[]).filter(Pe=>!Pe.isArchived&&!He.has(Pe.id)&&Pe.status!=="Cancelled");w.innerHTML=['<option value="">— 保持各工单原样 —</option>','<option value="__clear__">设为顶层工单（清空所属父工单）</option>',...Ke.map(Pe=>`<option value="${Pe.id}">#${Pe.id} [${a(nt[Pe.status]||Pe.status)}] ${a(Pe.title)}</option>`)].join(""),w.value="",U.value="",z.classList.add("hidden"),de>0?($.classList.remove("hidden"),B.checked=!1,S.textContent=`同时发布其中 ${de} 条草稿工单进入调度`):($.classList.add("hidden"),B.checked=!1),X(),ee(""),G(),Re("batchEditModal")},re=()=>{q?.destroy(),q=null,d=[],Te("batchEditModal")};return We({id:"batchEditModal",onClose:re}),document.getElementById("closeBatchEditModalBtn").onclick=re,document.getElementById("cancelBatchEditBtn").onclick=re,l.addEventListener("submit",ie=>{ie.preventDefault(),(async()=>{try{let{payload:Z,labels:ue}=pe();if(Z.taskIds.length===0){R("没有可编辑的未终结工单");return}if(ue.length===0){R("请至少修改一个字段后再保存");return}if(p==="custom"){let de=!!q?.isCustomValue(),ke=!!q?.shouldSaveCustom();de&&ke&&Z.adapterName&&Z.model&&await e.saveModel(Z.adapterName,Z.model,Z.model,"批量编辑时保存的自定义模型")}y.disabled=!0,y.textContent="正在应用...";let oe=await e.batchUpdateTasks(Z);if(oe.failedTasks&&oe.failedTasks.length>0){let de=oe.failedTasks[0];R(`${oe.message}（例如 #${de.taskId}：${de.error}）`)}else R(oe.message||`已批量更新 ${oe.updatedCount} 条工单`);re(),await t(oe.updatedCount>0)}catch(Z){R(`批量修改失败：${Z.message}`)}finally{y.disabled=!1,y.textContent="应用批量修改"}})()}),{open:Q,refresh:ie=>{H=ie,s.classList.contains("hidden")||(q?.setState({boardState:ie}),X())},close:re}}function fa(e){return!Number.isFinite(e)||e<=0?"0":e>=1e6?`${(e/1e6).toFixed(1)}M`:e>=1e3?`${(e/1e3).toFixed(1)}k`:String(Math.round(e))}function ws(e){return e==null||!Number.isFinite(e)?"-":`${Math.round(e*100)}%`}function ga(e){return e==="Repo"?'<span class="tag tag-branch">Repo</span>':e==="Global"?'<span class="tag tag-plan">Global</span>':'<span class="tag">Builtin</span>'}function ha(e){let t=(e||"").toLowerCase();return t==="builtin"?'<span class="tag tag-wf">builtin</span>':t==="verified"?'<span class="tag tag-ok">verified</span>':`<span class="tag tag-warn">${a(e||"draft")}</span>`}function va(e){switch(e){case"Pending":return'<span class="tag tag-warn">待审批</span>';case"TrialApproved":return'<span class="tag tag-plan">已准试用</span>';case"Promoted":return'<span class="tag tag-ok">已晋升</span>';case"Rejected":return'<span class="tag tag-err">已拒绝</span>';default:return`<span class="tag">${a(e)}</span>`}}function ya(e){return e==="CheckPresetProposal"?'<span class="tag tag-warn">CheckPreset 提案</span>':'<span class="tag tag-wf">Draft Brick</span>'}function qi(e,t){let n=e.replace(/\r\n/g,`
`).split(`
`),s=t.replace(/\r\n/g,`
`).split(`
`);if(n.length*s.length>16e4)return[...n.slice(0,120).map((c,f)=>({kind:"del",oldNo:f+1,text:c})),...s.slice(0,120).map((c,f)=>({kind:"add",newNo:f+1,text:c}))];let o=n.length,i=s.length,r=Array.from({length:o+1},()=>new Uint16Array(i+1));for(let c=o-1;c>=0;c--)for(let f=i-1;f>=0;f--)r[c][f]=n[c]===s[f]?r[c+1][f+1]+1:Math.max(r[c+1][f],r[c][f+1]);let l=[],g=0,u=0;for(;g<o&&u<i;)n[g]===s[u]?(l.push({kind:"ctx",oldNo:g+1,newNo:u+1,text:n[g]}),g++,u++):r[g+1][u]>=r[g][u+1]?(l.push({kind:"del",oldNo:g+1,text:n[g]}),g++):(l.push({kind:"add",newNo:u+1,text:s[u]}),u++);for(;g<o;)l.push({kind:"del",oldNo:g+1,text:n[g]}),g++;for(;u<i;)l.push({kind:"add",newNo:u+1,text:s[u]}),u++;return l}function Ui(e,t){if(e===null)return`
      <div class="l4-diff-box mono">
        ${t.replace(/\r\n/g,`
`).split(`
`).map((r,l)=>`
          <div class="l4-diff-line is-add">
            <span class="l4-diff-no">${l+1}</span>
            <span class="l4-diff-sign">+</span>
            <span class="l4-diff-txt">${a(r)}</span>
          </div>
        `).join("")}
      </div>
    `;let n=qi(e,t),s=n.filter(i=>i.kind==="add").length,o=n.filter(i=>i.kind==="del").length;return`
    <div class="l4-diff-summary">
      <span class="tag tag-ok">+${s} 新增</span>
      <span class="tag tag-err">-${o} 删除</span>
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
  `}function ba(e,t={}){let n=document.getElementById("brickDraftModal"),s=document.getElementById("closeBrickDraftModalBtn"),o=document.getElementById("brickDraftRefreshBtn"),i=document.getElementById("brickTabCatalogBtn"),r=document.getElementById("brickTabDraftsBtn"),l=document.getElementById("brickTabPromotionsBtn"),g=document.getElementById("brickDraftTabBadge"),u=document.getElementById("brickPromoTabBadge"),c=document.getElementById("brickDraftModalBody"),f="bricks",h=!1,v=[],L="",N="",x="",E=!1,I=!1,w=null,A=new Map,M=[],C="",W="",b=null,O="diff",U="repo",z=!1,K=null,$=[],B=null,S=()=>{i.classList.toggle("active",f==="bricks"),r.classList.toggle("active",f==="drafts"),l.classList.toggle("active",f==="promotions");let q=M.filter(m=>m.approvalStatus==="Pending").length;g.textContent=String(q),g.classList.toggle("hidden",q===0),t.onPendingCountChanged?.(q),u.textContent=String($.length),u.classList.toggle("hidden",$.length===0)},T=async q=>{if(A.has(q))return A.get(q);try{let m=await e.getBrick(q);return A.set(q,m),m}catch{return null}},y=()=>{let q=L.trim().toLowerCase(),m=[...new Set(v.map(G=>G.brick?.phase).filter(G=>!!G))].sort(),D=v.filter(G=>N&&G.layer!==N||x&&(G.brick?.phase||"")!==x?!1:q?[G.canonicalRef,G.bareId,G.name,G.description,G.brick?.phase||"",...G.brick?.tags||[],...G.brick?.capabilities||[]].join(" ").toLowerCase().includes(q):!0);w&&!D.some(G=>G.canonicalRef===w)?w=D[0]?.canonicalRef??null:!w&&D.length>0&&(w=D[0].canonicalRef);let P=D.find(G=>G.canonicalRef===w)??null,_=P?A.get(P.canonicalRef)??null:null,ee=D.length>0?D.map(G=>{let Q=G.canonicalRef===w,re=G.analytics,Y=re?re.totalInputTokens+re.totalOutputTokens:0;return`
            <button type="button" class="wf-lib-item ${Q?"is-selected":""}" data-brick-ref="${a(G.canonicalRef)}">
              <div class="wf-lib-item-top">
                <strong class="wf-lib-item-name">${a(G.name||G.bareId)}</strong>
                <span class="action-bar" style="gap:3px;">${ga(G.layer)}${ha(G.trustLevel)}</span>
              </div>
              <div class="wf-lib-item-ref mono">${a(G.canonicalRef)}</div>
              <div class="wf-lib-item-badges">
                ${G.brick?.phase?`<span class="tag tag-plan">${a(G.brick.phase)}</span>`:""}
                ${(G.brick?.capabilities||[]).slice(0,2).map(ie=>`<span class="tag tag-ok">⚡ ${a(ie)}</span>`).join("")}
                ${(G.brick?.tags||[]).slice(0,2).map(ie=>`<span class="tag">#${a(ie)}</span>`).join("")}
                ${G.shadowedBy?`<span class="tag tag-warn">被 ${a(G.shadowedBy)} 遮蔽</span>`:""}
                ${G.brick&&!G.brick.enabled?'<span class="tag tag-err">已禁用</span>':""}
              </div>
              <div class="l4-mini-metrics">
                <span>调用 <strong>${re?.invocationCount??0}</strong></span>
                <span>通过率 <strong>${re&&re.invocationCount>0?ws(re.passRate):"-"}</strong></span>
                <span>均耗 <strong>${re?.averageDurationSeconds?ze(re.averageDurationSeconds):"-"}</strong></span>
                <span>Token <strong>${Y>0?fa(Y):"-"}</strong></span>
              </div>
            </button>
          `}).join(""):'<div class="empty-col" style="padding:18px;">未匹配到符合条件的 Brick 积木。</div>',se='<div class="empty-col" style="padding:20px;">选择左侧一个 Brick 查看能力声明、契约参数、历史统计与 YAML 源码。</div>';if(P){let G=_?.analytics??P.analytics,Q=P.brick,re=G?G.totalInputTokens+G.totalOutputTokens:0,Y=Object.entries(P.inputs||{});se=`
        <div class="l4-detail-head">
          <div style="min-width:0;flex:1;">
            <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
              <strong>${a(P.name||P.bareId)}</strong>
              ${ga(P.layer)}
              ${ha(P.trustLevel)}
              ${Q?.phase?`<span class="tag tag-plan">阶段: ${a(Q.phase)}</span>`:""}
              ${P.hasCommandVerify?'<span class="tag tag-warn">含 verify(command)</span>':""}
            </div>
            <div class="mono text-faint" style="font-size:11px;margin-top:3px;">${a(P.canonicalRef)} · sha:${a(mt(P.sourceSha256))}</div>
            ${P.description?`<div class="text-muted" style="font-size:12px;margin-top:4px;">${a(P.description)}</div>`:""}
          </div>
          <div class="action-bar" style="flex-shrink:0;">
            <button type="button" class="btn btn-xs" id="brickCopyRefBtn">复制引用</button>
            ${t.onOpenWorkflowStudio?'<button type="button" class="btn btn-primary btn-xs" id="brickOpenStudioBtn">在工作流 Studio 打开</button>':""}
          </div>
        </div>

        <div class="l4-kpi-grid">
          <div class="l4-kpi-card">
            <span class="l4-kpi-label">历史调用 / 运行</span>
            <strong class="l4-kpi-val">${G?`${G.invocationCount} / ${G.runCount}`:"0 / 0"}</strong>
          </div>
          <div class="l4-kpi-card">
            <span class="l4-kpi-label">通过率</span>
            <strong class="l4-kpi-val">${G&&G.invocationCount>0?ws(G.passRate):"-"}</strong>
          </div>
          <div class="l4-kpi-card">
            <span class="l4-kpi-label">平均耗时</span>
            <strong class="l4-kpi-val">${G?.averageDurationSeconds?ze(G.averageDurationSeconds):"-"}</strong>
          </div>
          <div class="l4-kpi-card">
            <span class="l4-kpi-label">累计 Token / 费用</span>
            <strong class="l4-kpi-val">${re>0?fa(re):"0"}${G&&G.totalEstimatedCostUsd>0?` · $${G.totalEstimatedCostUsd.toFixed(3)}`:""}</strong>
          </div>
        </div>

        <div class="section">
          <div class="section-head"><h3>能力声明与契约边界</h3></div>
          <div class="l4-meta-rows">
            <div class="l4-meta-row">
              <span class="l4-meta-k">能力声明 (capabilities)</span>
              <div class="l4-chip-wrap">${(Q?.capabilities||[]).length>0?Q.capabilities.map(ie=>`<span class="tag tag-ok">⚡ ${a(ie)}</span>`).join(""):'<span class="text-faint">无</span>'}</div>
            </div>
            <div class="l4-meta-row">
              <span class="l4-meta-k">标签 (tags)</span>
              <div class="l4-chip-wrap">${(Q?.tags||[]).length>0?Q.tags.map(ie=>`<span class="tag">#${a(ie)}</span>`).join(""):'<span class="text-faint">无</span>'}</div>
            </div>
            <div class="l4-meta-row">
              <span class="l4-meta-k">兼容载体 (carriers)</span>
              <div class="l4-chip-wrap">${(Q?.compatibleCarriers||[]).length>0?Q.compatibleCarriers.map(ie=>`<span class="tag tag-wf">${a(ie)}</span>`).join(""):'<span class="text-faint">默认全部</span>'}</div>
            </div>
            <div class="l4-meta-row">
              <span class="l4-meta-k">出口 (exits)</span>
              <div class="l4-chip-wrap">${(P.exits||[]).length>0?P.exits.map(ie=>`<span class="tag mono">${a(ie)}</span>`).join(""):'<span class="text-faint">无</span>'}</div>
            </div>
            ${Q?.workspaceRequirement?`
              <div class="l4-meta-row">
                <span class="l4-meta-k">工作区要求</span>
                <span class="tag mono">${a(Q.workspaceRequirement)}</span>
              </div>
            `:""}
            ${Y.length>0?`
              <div class="l4-meta-row">
                <span class="l4-meta-k">输入参数 (inputs)</span>
                <div class="l4-chip-wrap">${Y.map(([ie,Z])=>`<span class="tag mono" title="${a(Z.description||"")}">${a(ie)}${Z.required?"*":""}</span>`).join("")}</div>
              </div>
            `:""}
          </div>
        </div>

        <div class="section">
          <div class="section-head">
            <h3>Brick YAML 定义</h3>
            ${_?.yamlContent?'<button type="button" class="btn btn-xs" id="brickCopyYamlBtn">复制 YAML</button>':""}
          </div>
          ${_?`<pre class="l4-code-pre mono">${a(_.yamlContent||"")}</pre>`:'<div class="text-faint" style="font-size:11.5px;">正在加载 YAML 源码…</div>'}
        </div>
      `}c.innerHTML=`
      <div class="l4-filter-bar">
        <input type="text" id="brickSearchInput" value="${a(L)}" placeholder="搜索 Brick 名称 / 标签 / 能力 / 阶段..." style="flex:1;min-width:180px;" />
        <select id="brickLayerSel" class="inline-select">
          <option value="">全部层级</option>
          <option value="Builtin" ${N==="Builtin"?"selected":""}>Builtin 内置</option>
          <option value="Global" ${N==="Global"?"selected":""}>Global 用户</option>
          <option value="Repo" ${N==="Repo"?"selected":""}>Repo 仓库</option>
        </select>
        <select id="brickPhaseSel" class="inline-select">
          <option value="">全部阶段</option>
          ${m.map(G=>`<option value="${a(G)}" ${x===G?"selected":""}>${a(G)}</option>`).join("")}
        </select>
        <label class="checkbox-inline" style="font-size:11.5px;">
          <input type="checkbox" id="brickShadowedCb" ${E?"checked":""} />
          <span>含被遮蔽</span>
        </label>
        <label class="checkbox-inline" style="font-size:11.5px;">
          <input type="checkbox" id="brickDisabledCb" ${I?"checked":""} />
          <span>含已禁用</span>
        </label>
      </div>
      <div class="wf-lib-split">
        <div class="wf-lib-sidebar">
          <div class="wf-lib-list">${ee}</div>
        </div>
        <div class="wf-lib-inspector">${se}</div>
      </div>
    `;let F=c.querySelector("#brickSearchInput");F&&(F.oninput=()=>{L=F.value,y()});let X=c.querySelector("#brickLayerSel");X&&(X.onchange=()=>{N=X.value,y()});let te=c.querySelector("#brickPhaseSel");te&&(te.onchange=()=>{x=te.value,y()});let ae=c.querySelector("#brickShadowedCb");ae&&(ae.onchange=()=>{E=ae.checked,k()});let pe=c.querySelector("#brickDisabledCb");pe&&(pe.onchange=()=>{I=pe.checked,k()}),c.querySelectorAll("[data-brick-ref]").forEach(G=>{G.onclick=()=>{let Q=G.dataset.brickRef||"";Q&&(w=Q,y(),A.has(Q)||T(Q).then(()=>{f==="bricks"&&w===Q&&y()}))}}),P&&!_&&T(P.canonicalRef).then(()=>{f==="bricks"&&w===P.canonicalRef&&y()}),c.querySelector("#brickCopyRefBtn")?.addEventListener("click",()=>{P&&Ne(P.canonicalRef,"已复制 Brick 引用")}),c.querySelector("#brickOpenStudioBtn")?.addEventListener("click",()=>{P&&(V(),t.onOpenWorkflowStudio?.(P.canonicalRef))}),c.querySelector("#brickCopyYamlBtn")?.addEventListener("click",()=>{_?.yamlContent&&Ne(_.yamlContent,"已复制 Brick YAML")})},H=()=>{let q=M.filter(F=>!(C&&F.assetKind!==C||W&&F.approvalStatus!==W));b&&!q.some(F=>F.draftId===b)?b=q[0]?.draftId??null:!b&&q.length>0&&(b=q.find(F=>F.approvalStatus==="Pending")?.draftId??q[0].draftId);let m=q.find(F=>F.draftId===b)??null,D=m&&m.assetKind==="Brick"?v.find(F=>F.bareId===m.bareId&&!F.shadowedBy)??v.find(F=>F.bareId===m.bareId)??null:null,P=D?A.get(D.canonicalRef)??null:null;D&&!P&&T(D.canonicalRef).then(()=>{f==="drafts"&&b===m?.draftId&&H()});let _=K?`<div class="banner banner-err">${a(K)}</div>`:q.length>0?q.map(F=>{let X=F.draftId===b,te=F.approvalStatus==="Pending";return`
              <button type="button" class="wf-lib-item ${X?"is-selected":""}${te?" is-approval-item":""}" data-draft-id="${a(F.draftId)}">
                <div class="wf-lib-item-top">
                  <strong class="wf-lib-item-name">${a(F.bareId)}</strong>
                  ${va(F.approvalStatus)}
                </div>
                <div class="wf-lib-item-ref mono">${a(F.draftId)}</div>
                <div class="wf-lib-item-badges">
                  ${ya(F.assetKind)}
                  ${F.sourceTaskId?`<span class="tag">#${F.sourceTaskId}</span>`:""}
                  <span class="text-faint mono" style="font-size:10px;">sha:${a(mt(F.contentSha256))}</span>
                </div>
              </button>
            `}).join(""):'<div class="empty-col" style="padding:18px;">暂无待审或历史草稿资产（Draft Brick / CheckPresetProposal）。</div>',ee='<div class="empty-col" style="padding:20px;">选择左侧一条草稿资产查看内容 Diff 并进行轻量独立审批。</div>';if(m){let F=m.approvalStatus==="Pending",X=m.approvalStatus==="Pending"||m.approvalStatus==="TrialApproved",te=m.approvalStatus==="Pending"||m.approvalStatus==="TrialApproved",ae=m.assetKind==="Brick",pe=O==="diff";ee=`
        <div class="l4-detail-head">
          <div style="min-width:0;flex:1;">
            <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
              <strong>${a(m.bareId)}</strong>
              ${ya(m.assetKind)}
              ${va(m.approvalStatus)}
            </div>
            <div class="mono text-faint" style="font-size:11px;margin-top:3px;">
              ${a(m.draftId)} · SHA-256: <button type="button" class="btn btn-ghost btn-xs mono" id="draftCopyShaBtn" title="复制完整 SHA-256">${a(mt(m.contentSha256))}</button>
              · 创建于 ${a(De(m.createdAtUtc))}
            </div>
            <div class="action-bar" style="gap:6px;margin-top:4px;font-size:11px;">
              ${m.sourceTaskId?`<button type="button" class="btn btn-xs" id="draftOpenTaskBtn">来源工单 #${m.sourceTaskId}</button>`:""}
              ${m.sourceRunId?`<span class="tag mono">来源运行: ${a(m.sourceRunId)}</span>`:""}
              ${m.approvedBy?`<span class="text-faint">审批人: ${a(m.approvedBy)} ${m.approvedAtUtc?`(${a(De(m.approvedAtUtc))})`:""}</span>`:""}
            </div>
          </div>
        </div>

        ${m.approvalStatus==="Promoted"&&m.promotedTargetRef?`
          <div class="banner banner-info" style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
            <span>✓ 已晋升至受信任库：<code>${a(m.promotedTargetRef)}</code></span>
            ${ae&&t.onOpenWorkflowStudio?'<button type="button" class="btn btn-xs" id="draftOpenPromotedBtn">在 Studio 打开</button>':""}
          </div>
        `:""}

        ${F||X||te?`
          <div class="l4-approval-strip">
            <div class="l4-approval-strip-info">
              <strong>轻量独立审批</strong>
              <span class="text-faint">校验内容指纹 <code>${a(mt(m.contentSha256))}</code>，点击即生效（无重型弹窗打断）。</span>
            </div>
            <div class="action-bar" style="gap:6px;flex-wrap:wrap;">
              ${F?`<button type="button" class="btn btn-sm" id="draftApproveTrialBtn" ${z?"disabled":""}>✓ 批准试用</button>`:""}
              ${X?`
                ${ae?`
                  <select id="draftTargetLayerSel" class="inline-select" title="晋升目标层" ${z?"disabled":""}>
                    <option value="repo" ${U==="repo"?"selected":""} ${h?"":"disabled"}>晋升至 Repo 层</option>
                    <option value="global" ${U==="global"||!h?"selected":""}>晋升至 Global 层</option>
                  </select>
                `:""}
                <button type="button" class="btn btn-success btn-sm" id="draftPromoteBtn" ${z?"disabled":""}>⬆ 晋升至受信任库</button>
              `:""}
              ${te?`<button type="button" class="btn btn-danger btn-sm" id="draftRejectBtn" ${z?"disabled":""}>✕ 拒绝</button>`:""}
            </div>
          </div>
        `:""}

        <div class="section">
          <div class="section-head">
            <h3>草稿内容预览与差异</h3>
            <div class="action-bar" style="gap:4px;">
              <div class="view-switch">
                <button type="button" class="view-btn ${pe?"active":""}" id="draftViewDiffBtn">差异对比</button>
                <button type="button" class="view-btn ${pe?"":"active"}" id="draftViewRawBtn">原文</button>
              </div>
              <button type="button" class="btn btn-xs" id="draftCopyContentBtn">复制内容</button>
            </div>
          </div>
          ${pe?Ui(P?.yamlContent??null,m.contentText):`<pre class="l4-code-pre mono">${a(m.contentText)}</pre>`}
        </div>
      `}if(c.innerHTML=`
      <div class="l4-filter-bar">
        <select id="draftKindSel" class="inline-select">
          <option value="">全部草稿类型</option>
          <option value="Brick" ${C==="Brick"?"selected":""}>Draft Brick</option>
          <option value="CheckPresetProposal" ${C==="CheckPresetProposal"?"selected":""}>CheckPresetProposal</option>
        </select>
        <select id="draftStatusSel" class="inline-select">
          <option value="">全部状态</option>
          <option value="Pending" ${W==="Pending"?"selected":""}>待审批 (Pending)</option>
          <option value="TrialApproved" ${W==="TrialApproved"?"selected":""}>已准试用 (TrialApproved)</option>
          <option value="Promoted" ${W==="Promoted"?"selected":""}>已晋升 (Promoted)</option>
          <option value="Rejected" ${W==="Rejected"?"selected":""}>已拒绝 (Rejected)</option>
        </select>
        <span class="text-faint" style="font-size:11.5px;margin-left:auto;">共 ${q.length} 条草稿</span>
      </div>
      <div class="wf-lib-split">
        <div class="wf-lib-sidebar">
          <div class="wf-lib-list">${_}</div>
        </div>
        <div class="wf-lib-inspector">${ee}</div>
      </div>
    `,c.querySelector("#draftKindSel")?.addEventListener("change",F=>{C=F.target.value,H()}),c.querySelector("#draftStatusSel")?.addEventListener("change",F=>{W=F.target.value,H()}),c.querySelectorAll("[data-draft-id]").forEach(F=>{F.onclick=()=>{b=F.dataset.draftId||null,H()}}),!m)return;c.querySelector("#draftCopyShaBtn")?.addEventListener("click",()=>{Ne(m.contentSha256,"已复制草稿 SHA-256 指纹")}),c.querySelector("#draftCopyContentBtn")?.addEventListener("click",()=>{Ne(m.contentText,"已复制草稿内容")}),c.querySelector("#draftViewDiffBtn")?.addEventListener("click",()=>{O="diff",H()}),c.querySelector("#draftViewRawBtn")?.addEventListener("click",()=>{O="raw",H()}),c.querySelector("#draftOpenTaskBtn")?.addEventListener("click",()=>{m.sourceTaskId&&(V(),t.onOpenTaskDetail?.(m.sourceTaskId))}),c.querySelector("#draftOpenPromotedBtn")?.addEventListener("click",()=>{m.promotedTargetRef&&(V(),t.onOpenWorkflowStudio?.(m.promotedTargetRef))}),c.querySelector("#draftTargetLayerSel")?.addEventListener("change",F=>{U=F.target.value==="global"?"global":"repo"});let se=async(F,X)=>{z=!0,H();try{await X(),At(),A.clear(),R(F),await k(),await t.onLibraryChanged?.()}catch(te){R(`操作失败：${te.message}`,{isError:!0})}finally{z=!1,n.classList.contains("hidden")||p()}};c.querySelector("#draftApproveTrialBtn")?.addEventListener("click",()=>{se(`已批准试用草稿 ${m.bareId}`,()=>e.approveDraftForTrial(m.draftId,{expectedContentSha256:m.contentSha256}))}),c.querySelector("#draftPromoteBtn")?.addEventListener("click",()=>{let F=m.assetKind==="Brick"?h?U:"global":"repo";se(`已晋升 ${m.bareId} 至受信任库`,()=>e.promoteDraft(m.draftId,{expectedContentSha256:m.contentSha256,targetLayer:F}))}),c.querySelector("#draftRejectBtn")?.addEventListener("click",()=>{se(`已拒绝草稿 ${m.bareId}`,()=>e.rejectDraft(m.draftId))})},d=()=>{if(B){c.innerHTML=`<div class="banner banner-err">读取 Splice 沉淀建议失败：${a(B)}</div>`;return}if($.length===0){c.innerHTML=`
        <div class="empty-col" style="padding:28px;">
          <div style="font-weight:600;margin-bottom:4px;">暂无 Splice 沉淀建议（SplicePromotionCandidates）</div>
          <div class="text-faint" style="font-size:12px;">
            当某块 Brick 在运行期热插桩（wf splice）中高频出现且插桩后完成率较高时，系统会自动聚合推荐将其沉淀为固化模板或 Recipe（不污染文本经验表）。
          </div>
        </div>
      `;return}c.innerHTML=`
      <div class="l4-promo-list">
        ${$.map(q=>`
          <div class="l4-promo-card">
            <div class="l4-promo-head">
              <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                <span class="tag tag-wf mono">⚡ ${a(q.operation)}</span>
                <strong class="mono">${a(q.brickRef)}</strong>
                <span class="tag">锚点: <code>${a(q.anchorStepId)}${q.anchorExit?`:${a(q.anchorExit)}`:""}</code></span>
              </div>
              <div class="action-bar" style="gap:5px;">
                <span class="tag tag-ok">插桩后完成率 ${ws(q.postSpliceCompletionRate)} (${q.postSpliceCompletedRunCount}/${q.distinctRunCount})</span>
                <span class="tag">${q.spliceCount} 次 / ${q.distinctTaskCount} 工单</span>
              </div>
            </div>
            <div class="l4-promo-rec">${a(q.recommendation)}</div>
            ${q.workflowIds.length>0?`
              <div class="l4-chip-wrap" style="margin-top:6px;">
                <span class="text-faint" style="font-size:11px;">关联模板：</span>
                ${q.workflowIds.map(m=>`<button type="button" class="btn btn-xs mono" data-promo-wf="${a(m)}">${a(m)}</button>`).join("")}
              </div>
            `:""}
            ${q.sampleReasons.length>0?`
              <div class="l4-promo-reasons">
                <span class="text-faint" style="font-size:11px;">典型插桩原因：</span>
                ${q.sampleReasons.map(m=>`<span class="tag">${a(m)}</span>`).join("")}
              </div>
            `:""}
          </div>
        `).join("")}
      </div>
    `,c.querySelectorAll("[data-promo-wf]").forEach(q=>{q.onclick=()=>{let m=q.dataset.promoWf;m&&(V(),t.onOpenWorkflowStudio?.(m))}})},p=()=>{S(),f==="bricks"?y():f==="drafts"?H():d()},k=async()=>{let[q,m,D]=await Promise.allSettled([e.listBricks({includeShadowed:E,includeDisabled:I}),e.listDrafts({limit:100}),e.getWorkflowAnalytics({carrier:"all",limit:100})]);if(q.status==="fulfilled"&&(v=Array.isArray(q.value?.bricks)?q.value.bricks:[],h=!!q.value?.hasRepoLibrary,h||(U="global")),m.status==="fulfilled")M=Array.isArray(m.value?.drafts)?m.value.drafts:[],K=null;else{M=[];let P=m.reason?.message||String(m.reason||"");K=P.includes("仓库")?"请先选择或关联一个仓库以管理仓外草稿审批。":P}D.status==="fulfilled"?($=Array.isArray(D.value?.splicePromotionCandidates)?D.value.splicePromotionCandidates:[],B=null):($=[],B=D.reason?.message||String(D.reason||"")),p()},V=()=>{Te("brickDraftModal")};return We({id:"brickDraftModal",onClose:V}),s.onclick=V,o.onclick=()=>{A.clear(),k()},i.onclick=()=>{f="bricks",p()},r.onclick=()=>{f="drafts",p()},l.onclick=()=>{f="promotions",p()},{async open(q){q&&(f=q),Re("brickDraftModal"),c.innerHTML='<div class="empty-col" style="padding:24px;">正在加载 Brick 目录、待审草稿与沉淀建议…</div>';try{await k()}catch(m){R(`打开 Brick 与草稿面板失败：${m.message}`)}},async refreshBadge(){try{let q=await e.listDrafts({status:"Pending",limit:50}),m=Array.isArray(q?.drafts)?q.drafts.length:0;t.onPendingCountChanged?.(m)}catch{t.onPendingCountChanged?.(0)}},async refreshIfOpen(){n.classList.contains("hidden")?await this.refreshBadge():await k()},resetCaches(){v=[],M=[],$=[],A.clear(),w=null,b=null,K=null,B=null},close:V}}function wa(e,t){let n=(t||"").trim().replace(/^<|>$/g,"");if(!n||n.startsWith("#")||/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(n)||n.startsWith("//"))return null;let s=n.split("#")[0].split("?")[0].replace(/\\/g,"/");if(!s)return null;let o=(e||"").replace(/\\/g,"/").split("/").filter(Boolean);o.length>0&&o.pop();let i=s.startsWith("/")?s.slice(1).split("/"):[...o,...s.split("/")],r=[];for(let l of i)if(!(!l||l===".")){if(l===".."){if(r.length===0)return null;r.pop();continue}r.push(l)}return r.length>0?r.join("/"):null}function ka(e){let t=(e||"").trim();return/^https?:\/\//i.test(t)||/^mailto:/i.test(t)}function Xt(e,t){let n=[],s=e.replace(/`([^`\n]+)`/g,(i,r)=>{let l=n.length;return n.push(`<code>${a(r)}</code>`),`\0CODE${l}\0`}),o=[];return s=s.replace(/!\[([^\]]*)\]\(([^)\s]+)(?:\s+"([^"]*)")?\)/g,(i,r,l,g)=>{let u=o.length,c=wa(t,l),f=a(r||""),h=g?` title="${a(g)}"`:"";return c?o.push(`<span class="md-img-wrap"><img class="md-img" data-md-rel-img="${a(c)}" alt="${f}"${h} loading="lazy" />${f?`<span class="md-img-caption">${f}</span>`:""}</span>`):ka(l)?o.push(`<span class="md-img-wrap"><img class="md-img" src="${a(l)}" alt="${f}"${h} loading="lazy" />${f?`<span class="md-img-caption">${f}</span>`:""}</span>`):o.push(`<span class="md-broken-ref">[图片: ${f||a(l)}]</span>`),`\0MEDIA${u}\0`}),s=s.replace(/\[([^\]]+)\]\(([^)\s]+)(?:\s+"([^"]*)")?\)/g,(i,r,l,g)=>{let u=o.length,c=a(r),f=g?` title="${a(g)}"`:"",h=wa(t,l);return h?o.push(`<a href="#" class="md-rel-link" data-md-rel-link="${a(h)}"${f}>${c}</a>`):ka(l)?o.push(`<a href="${a(l)}" target="_blank" rel="noopener noreferrer"${f}>${c}</a>`):l.startsWith("#")?o.push(`<a href="${a(l)}"${f}>${c}</a>`):o.push(`<span class="md-file-ref"${f}>${c} <span class="text-faint mono">(${a(l)})</span></span>`),`\0MEDIA${u}\0`}),s=a(s),s=s.replace(/\*\*([^*\n]+)\*\*/g,"<strong>$1</strong>"),s=s.replace(/__([^_\n]+)__/g,"<strong>$1</strong>"),s=s.replace(/~~([^~\n]+)~~/g,"<del>$1</del>"),s=s.replace(/(^|[^*])\*([^*\n]+)\*(?!\*)/g,"$1<em>$2</em>"),s=s.replace(/\u0000MEDIA(\d+)\u0000/g,(i,r)=>o[Number(r)]||""),s=s.replace(/\u0000CODE(\d+)\u0000/g,(i,r)=>n[Number(r)]||""),s}function ks(e){return e.trim().replace(/^\|/,"").replace(/\|$/,"").split("|").map(n=>n.trim())}function $a(e){let t=e.trim();if(!t.includes("|")||!t.includes("-"))return!1;let n=ks(t);return n.length>0&&n.every(s=>/^:?-{3,}:?$/.test(s))}function jt(e,t={}){let n=t.currentRelativePath,s=(e||"").replace(/\r\n/g,`
`).split(`
`),o=[],i=0;for(;i<s.length;){let r=s[i];if(!r.trim()){i++;continue}let l=r.match(/^\s*(`{3,}|~{3,})\s*([^\s`]*)\s*$/);if(l){let c=l[1],f=l[2]||"",h=[];for(i++;i<s.length&&!new RegExp(`^\\s*${c[0]}{${c.length},}\\s*$`).test(s[i]);)h.push(s[i]),i++;i<s.length&&i++;let v=f?`<div class="md-code-head"><span>${a(f)}</span></div>`:"";o.push(`<div class="md-code-block">${v}<pre><code>${a(h.join(`
`))}</code></pre></div>`);continue}let g=r.match(/^(#{1,6})\s+(.+?)\s*#*$/);if(g){let c=g[1].length;o.push(`<h${c}>${Xt(g[2],n)}</h${c}>`),i++;continue}if(/^\s*(?:---+|\*\*\*+|___+)\s*$/.test(r)){o.push("<hr />"),i++;continue}if(/^\s*>\s?/.test(r)){let c=[];for(;i<s.length&&/^\s*>\s?/.test(s[i]);)c.push(s[i].replace(/^\s*>\s?/,"")),i++;let f=c[0]?.match(/^\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\]\s*(.*)$/i);if(f){let h=f[1].toUpperCase(),v={NOTE:"说明",TIP:"提示",IMPORTANT:"重要",WARNING:"注意",CAUTION:"警告"},L=[f[2],...c.slice(1)].filter(Boolean).join(`
`);o.push(`<div class="md-alert md-alert-${h.toLowerCase()}"><div class="md-alert-title">${v[h]||h}</div><div class="md-alert-body">${jt(L,t)}</div></div>`)}else o.push(`<blockquote>${jt(c.join(`
`),t)}</blockquote>`);continue}if(r.includes("|")&&i+1<s.length&&$a(s[i+1])){let c=ks(r);i+=2;let f=[];for(;i<s.length&&s[i].trim()&&s[i].includes("|");)f.push(ks(s[i])),i++;let h=c.map(L=>`<th>${Xt(L,n)}</th>`).join(""),v=f.map(L=>`<tr>${c.map((N,x)=>`<td>${Xt(L[x]??"",n)}</td>`).join("")}</tr>`).join("");o.push(`<div class="md-table-wrap"><table class="md-table"><thead><tr>${h}</tr></thead><tbody>${v}</tbody></table></div>`);continue}if(/^\s*[-*+]\s+/.test(r)){let c=[];for(;i<s.length&&/^\s*[-*+]\s+/.test(s[i]);){let f=s[i].replace(/^\s*[-*+]\s+/,""),h=f.match(/^\[( |x|X)\]\s+(.*)$/);if(h){let v=h[1].toLowerCase()==="x";c.push(`<li class="md-task-item"><input type="checkbox" disabled ${v?"checked":""} /> <span>${Xt(h[2],n)}</span></li>`)}else c.push(`<li>${Xt(f,n)}</li>`);i++}o.push(`<ul>${c.join("")}</ul>`);continue}if(/^\s*\d+\.\s+/.test(r)){let c=[];for(;i<s.length&&/^\s*\d+\.\s+/.test(s[i]);){let f=s[i].replace(/^\s*\d+\.\s+/,"");c.push(`<li>${Xt(f,n)}</li>`),i++}o.push(`<ol>${c.join("")}</ol>`);continue}let u=[];for(;i<s.length&&s[i].trim()&&!/^\s*(`{3,}|~{3,})/.test(s[i])&&!/^#{1,6}\s+/.test(s[i])&&!/^\s*>\s?/.test(s[i])&&!/^\s*[-*+]\s+/.test(s[i])&&!/^\s*\d+\.\s+/.test(s[i])&&!/^\s*(?:---+|\*\*\*+|___+)\s*$/.test(s[i])&&!(s[i].includes("|")&&i+1<s.length&&$a(s[i+1]));)u.push(s[i]),i++;o.push(`<p>${u.map(c=>Xt(c,n)).join("<br/>")}</p>`)}return o.join(`
`)}function Zt(e){return!Number.isFinite(e)||e<=0?"0":e>=1e6?`${(e/1e6).toFixed(1)}M`:e>=1e3?`${(e/1e3).toFixed(1)}k`:String(Math.round(e))}function ji(e){let t=new Map,n=[...e].sort((i,r)=>{let l=i.delegationDepth??0,g=r.delegationDepth??0;return l!==g?l-g:new Date(r.createdAtUtc).getTime()-new Date(i.createdAtUtc).getTime()});for(let i of n)t.set(i.runId,{run:i,depth:Math.max(0,i.delegationDepth??0),children:[]});let s=[];for(let i of t.values()){let r=i.run.parentRunId?.trim();r&&r!==i.run.runId&&t.has(r)?t.get(r).children.push(i):s.push(i)}let o=i=>{i.sort((r,l)=>new Date(l.run.createdAtUtc).getTime()-new Date(r.run.createdAtUtc).getTime());for(let r of i)o(r.children)};return o(s),s}function Ta(e,t=0){let n=[];for(let s of e)n.push({run:s.run,indent:t,childCount:s.children.length}),s.children.length>0&&n.push(...Ta(s.children,t+1));return n}function Sa(e){let t=(e||"").trim();return t?t.includes("degraded")?`<span class="tag tag-warn" title="委派调度已降级">${a(t)}</span>`:`<span class="tag tag-wf">${a(t)}</span>`:'<span class="tag">dispatch:default</span>'}function xa(e){let t=(e||"").trim();return t?t.includes("best_effort")||t.includes("dirty")?`<span class="tag tag-warn" title="隔离降级为尽力而为">${a(t)}</span>`:`<span class="tag tag-ok">${a(t)}</span>`:'<span class="tag">isolation:default</span>'}function Vi(e){let t=Object.entries(e);return t.length===0?"":`
    <div class="l4-brief-kv-grid">
      ${t.map(([n,s])=>{let o="";return typeof s=="string"?o=`<div class="l4-brief-val">${a(s)}</div>`:typeof s=="number"||typeof s=="boolean"?o=`<div class="l4-brief-val mono">${a(String(s))}</div>`:Array.isArray(s)?o=s.length>0?`<ul class="l4-brief-list">${s.slice(0,12).map(i=>`<li>${a(typeof i=="string"?i:JSON.stringify(i))}</li>`).join("")}</ul>`:'<span class="text-faint">[]</span>':s&&typeof s=="object"?o=`<pre class="l4-brief-inline-json mono">${a(JSON.stringify(s,null,2))}</pre>`:o='<span class="text-faint">-</span>',`
          <div class="l4-brief-kv-card">
            <div class="l4-brief-k mono">${a(n)}</div>
            ${o}
          </div>
        `}).join("")}
    </div>
  `}function _i(e,t){if(!e||!e.hasMarkdown&&!e.hasJson)return`
      <div class="section">
        <div class="section-head"><h3>Decision Brief 预览</h3></div>
        <div class="text-faint" style="font-size:11.5px;">该只读委派尚未产出 <code>decision-brief.md</code> 或 <code>decision-brief.json</code>。</div>
      </div>
    `;let n=t==="json"?e.hasJson?"json":"md":e.hasMarkdown?"md":"json",s=n==="md"&&e.markdownTruncated||n==="json"&&e.jsonTruncated?'<span class="tag tag-warn">已按安全上限截断预览</span>':"",o=e.parsedJson&&typeof e.parsedJson=="object"?Vi(e.parsedJson):"",i=n==="md"&&e.markdownPreview?`<div class="l4-brief-md">${jt(e.markdownPreview)}</div>`:`<pre class="l4-code-pre mono">${a(e.jsonPreview||e.markdownPreview||"")}</pre>`;return`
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
      ${o}
      ${i}
    </div>
  `}function Ma(e,t={}){let n=document.getElementById("delegatedWorkflowModal"),s=document.getElementById("closeDelegatedModalBtn"),o=document.getElementById("wfdRefreshBtn"),i=document.getElementById("wfdActiveOnlyCb"),r=document.getElementById("wfdTreeList"),l=document.getElementById("wfdDetailHost"),g=[],u=null,c=null,f="md",h=!1,v=w=>{let A=w.filter(M=>!M.isTerminal).length;t.onCountsChanged?.(A)},L=()=>{let w=i.checked?g.filter(M=>!M.isTerminal):g;if(w.length===0){r.innerHTML=`<div class="empty-col" style="padding:16px;">${i.checked?"暂无活跃的只读委派（wfd_*）。取消勾选“仅看活跃”可查看近期历史。":"暂无只读委派记录（wfd_*）。组长通过 <code>agentboard wf delegate</code> 发起探索与对抗评审后将在此展示。"}</div>`;return}let A=Ta(ji(w));r.innerHTML=A.map(({run:M,indent:C,childCount:W})=>{let b=Qt(M.status),O=u===M.runId,U=(M.totalInputTokens||0)+(M.totalOutputTokens||0),z=M.allocatedMaxTokens||0,K=z>0?`${Zt(U)}/${Zt(z)}`:Zt(U),$=Math.min(C,3)*14;return`
        <button type="button" class="wf-lib-item l4-wfd-tree-item ${O?"is-selected":""}" data-wfd-run="${a(M.runId)}" style="margin-left:${$}px;">
          <div class="wf-lib-item-top">
            <span style="display:flex;align-items:center;gap:4px;min-width:0;">
              ${C>0?'<span class="text-faint mono">└</span>':""}
              <span class="tag tag-wf mono">D${M.delegationDepth??0}</span>
              <strong class="wf-lib-item-name">${a(M.workflowName||vt(M.workflowId))}</strong>
            </span>
            <span class="tag ${b.cls}">${a(b.label)}</span>
          </div>
          <div class="wf-lib-item-ref mono">${a(M.runId)}${W>0?` · ${W} 子委派`:""}</div>
          <div class="wf-lib-item-badges">
            ${Sa(M.effectiveDispatchMode)}
            ${xa(M.isolationGuarantee)}
            <span class="tag ${M.budgetExceededTriggered?"tag-err":""}" title="Token 用量">Tok ${a(K)}</span>
          </div>
        </button>
      `}).join(""),r.querySelectorAll("[data-wfd-run]").forEach(M=>{M.onclick=()=>{let C=M.dataset.wfdRun;C&&x(C)}})},N=()=>{if(!c?.run){l.innerHTML='<div class="empty-col" style="padding:22px;">选择左侧一条只读委派（wfd_*）查看多级树血缘、隔离担保、预算用量与 Decision Brief 预览。</div>';return}let w=c,A=w.run,M=Qt(A.status),C=(A.totalInputTokens||0)+(A.totalOutputTokens||0),W=A.totalCachedTokens||0,b=A.allocatedMaxTokens||0,O=b>0?Math.min(100,Math.round(C/b*100)):0,U=A.totalEstimatedCostUsd||0,z=A.allocatedMaxCostUsd||0,K=Array.isArray(w.executions)?w.executions:[],$=Array.isArray(w.descendants)?w.descendants:[],B=K.slice(-15).reverse().map(T=>{let y=yt(T.status),H=T.endedAtUtc?ze(Math.max(0,(new Date(T.endedAtUtc).getTime()-new Date(T.startedAtUtc).getTime())/1e3)):"进行中",d=T.error||T.summary||"";return`
        <div class="wf-exec-row">
          <span class="wf-exec-badge ${y.cls}">${y.icon} ${a(T.stepId)}</span>
          <span class="tag">${a(T.stepKind)}</span>
          ${T.model?`<span class="tag mono">${a(T.model)}</span>`:""}
          ${T.verdict?`<span class="tag tag-plan">结论:${a(T.verdict)}</span>`:""}
          <span class="text-faint wf-exec-dur">${a(H)}</span>
          ${d?`<div class="wf-exec-note">${a(d)}</div>`:""}
        </div>
      `}).join(""),S=$.length>0?`
        <div class="section">
          <div class="section-head"><h3>下级对抗/探索子委派 (${$.length})</h3></div>
          <div class="l4-descendant-list">
            ${$.map(T=>{let y=Qt(T.status),H=(T.totalInputTokens||0)+(T.totalOutputTokens||0);return`
                <button type="button" class="l4-descendant-row" data-jump-wfd="${a(T.runId)}">
                  <span class="tag tag-wf mono">D${T.delegationDepth??0}</span>
                  <strong class="mono">${a(T.runId)}</strong>
                  <span class="text-muted">${a(T.workflowName||vt(T.workflowId))}</span>
                  <span class="tag ${y.cls}" style="margin-left:auto;">${a(y.label)}</span>
                  <span class="text-faint mono" style="font-size:10.5px;">${Zt(H)} tok</span>
                </button>
              `}).join("")}
          </div>
        </div>
      `:"";l.innerHTML=`
      <div class="l4-detail-head">
        <div style="min-width:0;flex:1;">
          <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
            <span class="tag tag-wf mono">Depth ${w.delegationDepth??A.delegationDepth??0}</span>
            <strong>${a(A.workflowName||A.workflowId)}</strong>
            <span class="tag ${M.cls}">${a(M.label)}</span>
            <button type="button" class="btn btn-xs mono" id="wfdCopyIdBtn" title="复制 Run ID">${a(A.runId)}</button>
          </div>
          <div class="text-faint" style="font-size:11px;margin-top:4px;display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
            <span>模板: <code>${a(A.workflowId)}</code></span>
            ${w.rootRunId?`<span>Root: <button type="button" class="btn btn-ghost btn-xs mono" data-jump-wfd="${a(w.rootRunId)}">${a(w.rootRunId)}</button></span>`:""}
            ${w.parentRunId?`<span>Parent: <button type="button" class="btn btn-ghost btn-xs mono" data-jump-wfd="${a(w.parentRunId)}">${a(w.parentRunId)}</button></span>`:""}
            ${A.adapterName||A.model?`<span>执行器: <code>${a(A.adapterName||"")}${A.model?` / ${a(A.model)}`:""}</code></span>`:""}
          </div>
        </div>
        <div class="action-bar" style="flex-shrink:0;">
          ${t.onOpenWorkflowStudio?'<button type="button" class="btn btn-xs" id="wfdOpenTplBtn">查看模板</button>':""}
          ${A.isTerminal?"":`<button type="button" class="btn btn-danger btn-xs" id="wfdCancelRunBtn" ${h?"disabled":""}>✕ 取消委派</button>`}
        </div>
      </div>

      ${w.dirtyWorkspaceWarning?'<div class="banner banner-warn">⚠ 写忙诚实降级（dirtyWorkspaceWarning）：当前只读委派读取了含活跃写工单的 InPlaceBackup 工作区。</div>':""}
      ${A.budgetExceededTriggered?'<div class="banner banner-err">⚠ 已触发预算超支保护（budgetExceededTriggered），已广播级联取消。</div>':""}
      ${A.lastError?`<div class="banner banner-err">${a(A.lastError)}</div>`:""}
      ${A.outcomeSummary?`<div class="banner banner-info">${a(A.outcomeSummary)}</div>`:""}

      <div class="l4-kpi-grid">
        <div class="l4-kpi-card">
          <span class="l4-kpi-label">调度模式 (dispatchMode)</span>
          <div>${Sa(w.effectiveDispatchMode??A.effectiveDispatchMode)}</div>
        </div>
        <div class="l4-kpi-card">
          <span class="l4-kpi-label">隔离担保 (isolationGuarantee)</span>
          <div>${xa(w.isolationGuarantee??A.isolationGuarantee)}</div>
        </div>
        <div class="l4-kpi-card">
          <span class="l4-kpi-label">Token 预算用量</span>
          <strong class="l4-kpi-val mono">${Zt(C)}${b>0?` / ${Zt(b)} (${O}%)`:""}</strong>
          ${b>0?`<div class="l4-budget-bar"><div class="l4-budget-fill ${O>=90?"is-danger":""}" style="width:${O}%;"></div></div>`:""}
          ${W>0?`<span class="text-faint" style="font-size:10px;">含缓存 ${Zt(W)}</span>`:""}
        </div>
        <div class="l4-kpi-card">
          <span class="l4-kpi-label">估算费用 / 步数</span>
          <strong class="l4-kpi-val mono">$${U.toFixed(4)}${z>0?` / $${z.toFixed(2)}`:""} · ${A.totalStepsExecuted}/${w.maxTotalSteps} 步</strong>
          <span class="text-faint" style="font-size:10px;">更新于 ${a(De(A.updatedAtUtc))}</span>
        </div>
      </div>

      <div class="l4-path-meta">
        ${w.workspacePath?`<div><span class="text-faint">只读工作区:</span> <code class="mono">${a(w.workspacePath)}</code></div>`:""}
        ${w.artifactsDirectory?`<div><span class="text-faint">产物目录:</span> <code class="mono">${a(w.artifactsDirectory)}</code></div>`:""}
      </div>

      ${_i(w.decisionBrief,f)}
      ${S}

      <div class="section">
        <div class="section-head"><h3>执行历史 (${K.length})</h3></div>
        <div class="wf-exec-list">${B||'<div class="text-faint" style="font-size:11.5px;">暂无步骤执行记录</div>'}</div>
      </div>
    `,l.querySelector("#wfdCopyIdBtn")?.addEventListener("click",()=>{Ne(A.runId,"已复制 wfd_* Run ID")}),l.querySelector("#wfdOpenTplBtn")?.addEventListener("click",()=>{I(),t.onOpenWorkflowStudio?.(A.workflowId)}),l.querySelectorAll("[data-jump-wfd]").forEach(T=>{T.onclick=()=>{let y=T.dataset.jumpWfd;y&&y!==u&&x(y)}}),l.querySelector("#wfdBriefModeMdBtn")?.addEventListener("click",()=>{f="md",N()}),l.querySelector("#wfdBriefModeJsonBtn")?.addEventListener("click",()=>{f="json",N()}),l.querySelector("#wfdCopyBriefBtn")?.addEventListener("click",()=>{let T=f==="json"?w.decisionBrief?.jsonPreview||w.decisionBrief?.markdownPreview||"":w.decisionBrief?.markdownPreview||w.decisionBrief?.jsonPreview||"";T&&Ne(T,"已复制 Decision Brief 预览内容")}),l.querySelector("#wfdCancelRunBtn")?.addEventListener("click",()=>{(async()=>{if(await Fe(`确定取消只读委派 ${A.runId} 吗？取消将级联中止其全部活跃下级子委派。`,"取消只读委派","确认取消",!0)){h=!0,N();try{let y=await e.cancelDelegation(A.runId,"用户在只读委派观测抽屉取消");R(`已取消委派 ${A.runId}（共中止 ${y.cancelledCount||1} 条运行）`),await E(A.runId)}catch(y){R(`取消委派失败：${y.message}`,{isError:!0})}finally{h=!1,n.classList.contains("hidden")||N()}}})()})},x=async w=>{u=w,L();try{let A=await e.getDelegation(w);if(u!==w)return;c=A,N()}catch(A){u===w&&(l.innerHTML=`<div class="banner banner-err">加载只读委派详情失败：${a(A.message)}</div>`)}},E=async w=>{try{let A=await e.listDelegations({limit:100});g=Array.isArray(A?.runs)?A.runs:[],v(g),L();let M=w||(u&&g.some(C=>C.runId===u)?u:null)||g.find(C=>!C.isTerminal)?.runId||g[0]?.runId||null;M?await x(M):(u=null,c=null,N())}catch(A){r.innerHTML=`<div class="banner banner-err">${a(A.message)}</div>`}},I=()=>{Te("delegatedWorkflowModal")};return We({id:"delegatedWorkflowModal",onClose:I}),s.onclick=I,o.onclick=()=>{E()},i.onchange=L,{async open(w){Re("delegatedWorkflowModal"),await E(w)},async refreshBadge(){try{let w=await e.listDelegations({activeOnly:!0,limit:50});v(Array.isArray(w?.runs)?w.runs:[])}catch{}},async refreshIfOpen(){n.classList.contains("hidden")?await this.refreshBadge():await E()},resetCaches(){g=[],u=null,c=null},close:I}}function zi(e){if(!e||typeof e!="object")return!1;let t=e;if(t.code==="STALE_REVISION")return!0;let n=typeof t.message=="string"?t.message:"";return t.status===409&&/STALE_REVISION|修订号已过期|expectedRevision/i.test(n)}function Ki(e){if(!e||typeof e!="object")return!1;let t=e;if(t.code==="WORKSPACE_DIVERGED")return!0;let n=typeof t.message=="string"?t.message:"";return t.status===409&&/WORKSPACE_DIVERGED|工作区.*分叉|diverged/i.test(n)}async function ht(e,t){if(!zi(e))return!1;let n=[];typeof e.expectedRevision=="number"&&n.push(`页面版本 r${e.expectedRevision}`),typeof e.currentRevision=="number"&&n.push(`当前最新 r${e.currentRevision}`);let s=n.length>0?`（${n.join(" → ")}）`:"",o=e.lastReason?`
最近变更原因：${e.lastReason}`:"",i=`「${t.actionLabel}」已被拦截：工单修订号已过期${s}。${o}

为防止覆盖并发修改或他人审批，系统禁止静默重试。请先刷新查看最新状态后再决定是否继续操作。`;return await Fe(i,"修订号冲突（409 STALE_REVISION）","刷新最新状态",!1)&&(await t.onRefresh(),R("已刷新至最新工单修订状态")),!0}async function Ia(e,t){if(!Ki(e))return!1;let n=Array.isArray(e.divergedFiles)?e.divergedFiles:[],s=n.slice(0,12),o=s.length>0?`

检测到分叉文件（${n.length} 个）：
${s.map(g=>`• ${g}`).join(`
`)}${n.length>s.length?`
… 以及其余 ${n.length-s.length} 个文件`:""}`:"",i=e.expectedFingerprint&&e.currentFingerprint?`
预期指纹：${e.expectedFingerprint.slice(0,12)} · 当前指纹：${e.currentFingerprint.slice(0,12)}`:"",r=`工作区在检查点 ${t.checkpointId} 之后存在未归属改动或人工修改（409 WORKSPACE_DIVERGED），默认已拒绝自动回滚以防误删。${i}${o}

如确认放弃上述分叉修改并强制回滚至 ${t.checkpointId}，请点击「强制回滚」。`;return await Fe(r,"工作区分叉冲突（409 WORKSPACE_DIVERGED）","强制回滚",!0)&&await t.onForceRollback(),!0}function Ba(e,t){return(t.priority??0)-(e.priority??0)||e.id-t.id}function Ea(e,t){if(e.length<=1)return{nodes:e.map(W=>({task:W,waveIndex:0,inSiblingDeps:[],indirectSiblingDeps:[],externalDeps:(W.dependencyIds||[]).filter(b=>b!==W.id),inCycle:!1})),waveCount:e.length>0?1:0,hasInternalDeps:!1,hasCycle:!1};let n=new Set(e.map(W=>W.id)),s=new Map(e.map(W=>[W.id,W])),o=new Map,i=new Map,r=new Map,l=new Map,g=new Map;for(let W of e)o.set(W.id,[]),i.set(W.id,[]),r.set(W.id,[]),l.set(W.id,0),g.set(W.id,[]);let u=new Map,c=(W,b)=>{let O=u.get(W);if(O)return O;if(b.has(W))return new Set;b.add(W);let U=new Set,z=t?.get(W);if(z)for(let K of z.dependencyIds||[])if(n.has(K))U.add(K);else for(let $ of c(K,b))U.add($);return b.delete(W),u.set(W,U),U},f=!1;for(let W of e){let b=new Set,O=o.get(W.id),U=i.get(W.id),z=r.get(W.id);for(let K of W.dependencyIds||[])if(K!==W.id){if(n.has(K))O.includes(K)||O.push(K),b.add(K);else if(z.includes(K)||z.push(K),t){let $=c(K,new Set);for(let B of $)B!==W.id&&!O.includes(B)&&!U.includes(B)&&(U.push(B),b.add(B))}}for(let K of b)f=!0,g.get(K).push(W.id),l.set(W.id,(l.get(W.id)||0)+1)}let h=new Map,v=[];for(let W of e)h.set(W.id,0),(l.get(W.id)||0)===0&&v.push(W);let L=()=>{v.sort((W,b)=>(h.get(W.id)||0)-(h.get(b.id)||0)||Ba(W,b))};L();let N=[];for(;v.length>0;){let W=v.shift();N.push(W.id);let b=h.get(W.id)||0,O=!1;for(let U of g.get(W.id)||[]){let z=Math.max(h.get(U)||0,b+1);h.set(U,z);let K=(l.get(U)||0)-1;l.set(U,K),K===0&&(v.push(s.get(U)),O=!0)}O&&L()}let x=new Set(N),E=N.reduce((W,b)=>Math.max(W,h.get(b)||0),0),I=e.filter(W=>!x.has(W.id)),w=I.length>0;w&&I.sort((W,b)=>(l.get(W.id)||0)-(l.get(b.id)||0)||Ba(W,b));let A=[];for(let W of N)A.push({task:s.get(W),waveIndex:h.get(W)||0,inSiblingDeps:o.get(W)||[],indirectSiblingDeps:i.get(W)||[],externalDeps:r.get(W)||[],inCycle:!1});let M=N.length>0?E+1:0;for(let W of I)A.push({task:W,waveIndex:M,inSiblingDeps:o.get(W.id)||[],indirectSiblingDeps:i.get(W.id)||[],externalDeps:r.get(W.id)||[],inCycle:!0});let C=A.length>0?Math.max(...A.map(W=>W.waveIndex))+1:0;return{nodes:A,waveCount:C,hasInternalDeps:f,hasCycle:w}}var Gi=25*1024*1024;function Pn(e){return!Number.isFinite(e)||e<0?"0 B":e<1024?`${e} B`:e<1024*1024?`${(e/1024).toFixed(1)} KB`:`${(e/(1024*1024)).toFixed(2)} MB`}function La(e){if(e.isImage)return"🖼";let t=(e.fileName||"").toLowerCase();return t.endsWith(".pdf")?"📕":/\.(zip|7z|tar|gz|rar)$/.test(t)?"🗜":/\.(json|yaml|yml|xml|csv|md|txt)$/.test(t)?"📄":/\.(cs|ts|js|py|gd|gdshader|html|css)$/.test(t)?"🧾":/\.(mp3|wav|ogg|flac)$/.test(t)?"🎵":/\.(mp4|webm|mov)$/.test(t)?"🎬":"📎"}function Pa(e){let t=(e.name||"").trim();if(t&&t.toLowerCase()!=="image.png"&&t.toLowerCase()!=="blob")return e;let n=new Date,s=[n.getFullYear(),String(n.getMonth()+1).padStart(2,"0"),String(n.getDate()).padStart(2,"0"),"_",String(n.getHours()).padStart(2,"0"),String(n.getMinutes()).padStart(2,"0"),String(n.getSeconds()).padStart(2,"0")].join(""),o=Ji(e.type,t),i=e.type?.startsWith("image/")?"screenshot":"attachment";return new File([e],`${i}_${s}${o}`,{type:e.type||"application/octet-stream"})}function Ji(e,t){let n=t.lastIndexOf(".");return n>0&&n<t.length-1?t.slice(n):{"image/png":".png","image/jpeg":".jpg","image/gif":".gif","image/webp":".webp","image/bmp":".bmp","image/svg+xml":".svg","application/pdf":".pdf","text/plain":".txt","application/json":".json"}[(e||"").toLowerCase()]||""}function pn(e){if(!e)return[];let t=[];if(e.items&&e.items.length>0)for(let n=0;n<e.items.length;n++){let s=e.items[n];if(s.kind==="file"){let o=s.getAsFile();o&&o.size>0&&t.push(Pa(o))}}else if(e.files&&e.files.length>0)for(let n=0;n<e.files.length;n++){let s=e.files[n];s&&s.size>0&&t.push(Pa(s))}return t}function Qi(e){if(!e?.files||e.files.length===0)return[];let t=[];for(let n=0;n<e.files.length;n++){let s=e.files[n];s&&s.size>0&&t.push(s)}return t}async function Cn(e,t,n){let s=[],o=n?.maxCount??50,i=n?.currentCount??0;for(let r of e){if(i>=o){R(`最多可附带 ${o} 个附件，已忽略超出部分`,{isError:!0});break}if(r.size<=0){R(`已跳过空文件：${r.name}`,{isError:!0});continue}if(r.size>Gi){R(`文件 ${r.name} 超过 25 MB 上限`,{isError:!0});continue}let l=await t.uploadAttachment(r,{taskId:n?.taskId});s.push(l),i++}return s}function $s(e,t,n){if(!e||e.length===0)return"";let s=e.filter(u=>u.isImage),o=e.filter(u=>!u.isImage),i=!!n?.canDelete,r=n?.compact?"att-gallery-compact":"",l=s.length>0?`
      <div class="att-image-grid ${r}">
        ${s.map(u=>{let c=t.getCachedAttachmentPreviewUrl(u),f=c?`src="${a(c)}"`:"";return`
            <div class="att-img-card" data-att-id="${a(u.id)}">
              <button type="button" class="att-img-thumb-btn" data-att-preview="${a(u.id)}" title="点击放大预览 ${a(u.fileName)}">
                <img class="att-img-thumb" data-att-img-id="${a(u.id)}" ${f} alt="${a(u.fileName)}" loading="lazy" />
                ${c?"":'<span class="att-img-loading">加载中...</span>'}
              </button>
              <div class="att-img-meta">
                <span class="att-name" title="${a(u.fileName)} (${Pn(u.sizeBytes)})">${a(u.fileName)}</span>
                <span class="att-actions">
                  <button type="button" class="att-icon-btn" data-att-copy-path="${a(u.id)}" title="复制本地绝对路径（供 AI 会话读取）">📋</button>
                  <button type="button" class="att-icon-btn" data-att-download="${a(u.id)}" title="下载原图">⬇</button>
                  ${i?`<button type="button" class="att-icon-btn att-icon-danger" data-att-delete="${a(u.id)}" title="移除附件">✕</button>`:""}
                </span>
              </div>
            </div>
          `}).join("")}
      </div>
    `:"",g=o.length>0?`
      <div class="att-file-list">
        ${o.map(u=>`
          <div class="att-file-row" data-att-id="${a(u.id)}">
            <span class="att-file-icon">${La(u)}</span>
            <div class="att-file-info">
              <span class="att-name" title="${a(u.fileName)}">${a(u.fileName)}</span>
              <span class="att-size">${Pn(u.sizeBytes)} · ${a(u.mimeType)}</span>
            </div>
            <span class="att-actions">
              <button type="button" class="btn btn-xs" data-att-copy-path="${a(u.id)}" title="复制本地绝对路径">复制路径</button>
              <button type="button" class="btn btn-xs" data-att-download="${a(u.id)}" title="下载文件">下载</button>
              ${i?`<button type="button" class="btn btn-xs btn-danger" data-att-delete="${a(u.id)}" title="移除附件">✕</button>`:""}
            </span>
          </div>
        `).join("")}
      </div>
    `:"";return`<div class="att-gallery">${l}${g}</div>`}function Xn(e,t){return!e||e.length===0?"":e.map(n=>{let s=n.isImage?t.getCachedAttachmentPreviewUrl(n):null,o=n.isImage?`<img class="att-pending-thumb" data-att-img-id="${a(n.id)}" ${s?`src="${a(s)}"`:""} alt="${a(n.fileName)}" />`:`<span class="att-pending-icon">${La(n)}</span>`;return`
      <div class="att-pending-chip" title="${a(n.fileName)} (${Pn(n.sizeBytes)})">
        <button type="button" class="att-pending-preview-btn" data-att-preview="${a(n.id)}">
          ${o}
          <span class="att-pending-name">${a(n.fileName)}</span>
          <span class="att-pending-size">${Pn(n.sizeBytes)}</span>
        </button>
        <button type="button" class="att-pending-remove" data-att-remove-pending="${a(n.id)}" title="移除">✕</button>
      </div>
    `}).join("")}function Yi(e,t,n){if(!t||t.length===0)return;let s=new Map(t.map(o=>[o.id,o]));e.querySelectorAll("img[data-att-img-id]").forEach(o=>{let i=o.dataset.attImgId;if(!i)return;let r=s.get(i);if(!r||!r.isImage)return;let l=n.getCachedAttachmentPreviewUrl(r);if(l){o.getAttribute("src")!==l&&(o.src=l),o.parentElement?.querySelector(".att-img-loading")?.remove();return}o.dataset.loading!=="1"&&(o.dataset.loading="1",n.getAttachmentPreviewUrl(r).then(g=>{o.src=g,o.parentElement?.querySelector(".att-img-loading")?.remove()}).catch(()=>{let g=o.parentElement?.querySelector(".att-img-loading");g&&(g.textContent="预览失败")}))})}function mn(e,t,n,s){let o=new Map(t.map(i=>[i.id,i]));Yi(e,t,n),e.querySelectorAll("[data-att-preview]").forEach(i=>{i.onclick=r=>{r.stopPropagation();let l=o.get(i.dataset.attPreview||"");l&&(l.isImage?Ln(l,n):n.downloadAttachment(l).catch(g=>R(`下载失败：${g.message}`)))}}),e.querySelectorAll("[data-att-copy-path]").forEach(i=>{i.onclick=r=>{r.stopPropagation();let l=o.get(i.dataset.attCopyPath||"");l&&Ne(l.storagePath,"已复制附件本地路径")}}),e.querySelectorAll("[data-att-download]").forEach(i=>{i.onclick=r=>{r.stopPropagation();let l=o.get(i.dataset.attDownload||"");l&&n.downloadAttachment(l).catch(g=>R(`下载失败：${g.message}`))}}),s?.onDelete&&e.querySelectorAll("[data-att-delete]").forEach(i=>{i.onclick=r=>{r.stopPropagation();let l=o.get(i.dataset.attDelete||"");l&&Promise.resolve(s.onDelete(l)).catch(g=>R(`删除失败：${g.message}`))}}),s?.onRemovePending&&e.querySelectorAll("[data-att-remove-pending]").forEach(i=>{i.onclick=r=>{r.stopPropagation();let l=o.get(i.dataset.attRemovePending||"");l&&Promise.resolve(s.onRemovePending(l)).catch(g=>R(`移除失败：${g.message}`))}})}var Ca=!1;function Ln(e,t,n){let s=document.getElementById("imageLightbox"),o=document.getElementById("lightboxImage"),i=document.getElementById("lightboxTitle"),r=document.getElementById("lightboxPath"),l=document.getElementById("lightboxCopyPathBtn"),g=document.getElementById("lightboxDownloadBtn"),u=document.getElementById("closeLightboxBtn");if(!s||!o||!i||!r)return;i.textContent=`${e.fileName} (${Pn(e.sizeBytes)})`,r.textContent=e.storagePath,o.alt=e.fileName;let c=n||t.getCachedAttachmentPreviewUrl(e);c?o.src=c:(o.removeAttribute("src"),t.getAttachmentPreviewUrl(e).then(h=>{o.src=h}).catch(h=>{R(`加载图片预览失败：${h.message}`)}));let f=()=>{Te("imageLightbox")};Ca||(Ca=!0,We({id:"imageLightbox",onClose:f})),u&&(u.onclick=f),l&&(l.onclick=()=>Ne(e.storagePath,"已复制图片本地路径")),g&&(g.onclick=()=>{t.downloadAttachment(e).catch(h=>R(`下载失败：${h.message}`))}),Re("imageLightbox")}function Vt(e,t){let n=0;e.ondragenter=s=>{s.preventDefault(),n++,e.classList.add("is-dragover")},e.ondragover=s=>{s.preventDefault(),s.dataTransfer&&(s.dataTransfer.dropEffect="copy")},e.ondragleave=s=>{s.preventDefault(),n=Math.max(0,n-1),n===0&&e.classList.remove("is-dragover")},e.ondrop=s=>{s.preventDefault(),n=0,e.classList.remove("is-dragover");let o=Qi(s.dataTransfer);o.length>0&&t(o)}}var J={mountedTaskId:null,commitInspectCache:new Map,archivedSubtasksExpandedByParent:new Set,pendingMsgAttachmentsByTask:new Map,msgUploadingCount:0,workflowRunCache:new Map,workflowRunLastFetchAt:new Map,workflowAnalyticsCache:new Map,workflowAnalyticsError:new Map,workflowAnalyticsLastFetchAt:new Map,workflowPreviewCache:new Map,workflowApprovalCache:new Map,workflowApprovalError:new Map,workflowFetchInFlight:new Set,workflowApprovalDraftByRun:new Map,workflowRetryModeByTask:new Map,manualCompleteSummaryDraftByTask:new Map,manualCommitHashDraftByTask:new Map,manualAssistInstructionDraftByTask:new Map,manualAssistAdapterByTask:new Map,manualAssistExpandedByTask:new Set,governanceDetailCache:new Map,governanceFetchInFlight:new Set,checkpointsCache:new Map,checkpointsFetchInFlight:new Set,checkpointsOpenByTask:new Set,steeringCache:new Map,steeringFetchInFlight:new Set,steeringLastFetchAt:new Map,currentTaskRevisionById:new Map,lastRenderedHumanSlotKey:"",detailRuntimeCanvas:null,detailWfViewMode:"graph"};function Ss(e){J.checkpointsOpenByTask.add(e),J.checkpointsCache.delete(e)}function fn(){J.detailRuntimeCanvas&&(J.detailRuntimeCanvas.destroy(),J.detailRuntimeCanvas=null)}function _t(e,t){return`${e}:${t?.run?.currentExecutionId||t?.run?.currentStepId||""}`}function gn(e){let t=`${e}:`;for(let s of[...J.workflowApprovalCache.keys()])(s===e||s.startsWith(t))&&J.workflowApprovalCache.delete(s);for(let s of[...J.workflowApprovalError.keys()])(s===e||s.startsWith(t))&&J.workflowApprovalError.delete(s);let n=J.workflowRunCache.get(e);n&&n.pendingApproval&&J.workflowRunCache.set(e,{...n,pendingApproval:null})}function xs(){J.mountedTaskId=null,J.msgUploadingCount=0,J.lastRenderedHumanSlotKey="",fn()}function Ts(){J.commitInspectCache.clear(),J.archivedSubtasksExpandedByParent.clear(),J.pendingMsgAttachmentsByTask.clear(),J.workflowRunCache.clear(),J.workflowRunLastFetchAt.clear(),J.steeringCache.clear(),J.steeringFetchInFlight.clear(),J.steeringLastFetchAt.clear(),J.workflowAnalyticsCache.clear(),J.workflowAnalyticsError.clear(),J.workflowAnalyticsLastFetchAt.clear(),J.workflowPreviewCache.clear(),J.workflowApprovalCache.clear(),J.workflowApprovalError.clear(),J.workflowApprovalDraftByRun.clear(),J.workflowRetryModeByTask.clear(),J.manualCompleteSummaryDraftByTask.clear(),J.manualCommitHashDraftByTask.clear(),J.manualAssistInstructionDraftByTask.clear(),J.manualAssistAdapterByTask.clear(),J.manualAssistExpandedByTask.clear(),J.governanceDetailCache.clear(),J.governanceFetchInFlight.clear(),J.checkpointsCache.clear(),J.checkpointsFetchInFlight.clear(),J.checkpointsOpenByTask.clear(),J.currentTaskRevisionById.clear(),J.lastRenderedHumanSlotKey=""}function Ms(){if(J.mountedTaskId===null)return!1;if(J.msgUploadingCount>0)return!0;let e=J.pendingMsgAttachmentsByTask.get(J.mountedTaskId);if(e&&e.length>0)return!0;let t=document.getElementById("msgContent");return!!(t&&t.value.trim().length>0)}function zt(e,t,n){let s=document.getElementById("detailSlotCheckpoints");if(!s)return;let o=e.detail.task,i=J.checkpointsOpenByTask.has(o.id),r=J.checkpointsCache.get(o.id);i&&!r&&!J.checkpointsFetchInFlight.has(o.id)&&(J.checkpointsFetchInFlight.add(o.id),t.listCheckpoints(o.id).then(u=>{J.checkpointsCache.set(o.id,Array.isArray(u?.checkpoints)?u.checkpoints:[]),J.mountedTaskId===o.id&&zt(e,t,n)}).catch(()=>{J.checkpointsCache.set(o.id,[]),J.mountedTaskId===o.id&&zt(e,t,n)}).finally(()=>{J.checkpointsFetchInFlight.delete(o.id)}));let l=r||[],g=o.executionMode==="PlanOnly";s.innerHTML=`
    <div class="section">
      <div class="section-head">
        <h3>📍 检查点（Checkpoints${r?` · ${l.length}`:""}）</h3>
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
        ${g?'<div class="banner banner-warn" style="margin-bottom:6px;font-size:11.5px;">🔒 PlanOnly 只读方案模式下禁止执行检查点回滚。</div>':""}
        ${r?l.length===0?'<div class="text-muted" style="font-size:12px;">暂无检查点记录。</div>':`<div class="stack-sm">
                ${l.map(u=>`
                  <div class="checkpoint-row">
                    <div style="min-width:0;flex:1;">
                      <strong class="mono">${a(u.checkpointId)}</strong>
                      ${u.label?` · ${a(u.label)}`:""}
                      <div class="text-muted" style="font-size:11px;">${u.changedFileCount} 文件 · ${a(De(u.createdAtUtc))}</div>
                    </div>
                    <button type="button" class="btn btn-warn btn-xs" data-rollback-cp="${a(u.checkpointId)}" ${g?"disabled":""}>↺ 回滚到此检查点</button>
                  </div>
                `).join("")}
              </div>`:'<div class="text-muted" style="font-size:12px;">正在读取检查点列表…</div>'}
      `:'<div class="text-muted" style="font-size:11.5px;">支持全 VCS 检查点保存与带人工分叉保护（409 WORKSPACE_DIVERGED）的安全回滚。</div>'}
    </div>
  `,s.querySelector("#actToggleCheckpoints")?.addEventListener("click",()=>{J.checkpointsOpenByTask.has(o.id)?J.checkpointsOpenByTask.delete(o.id):J.checkpointsOpenByTask.add(o.id),zt(e,t,n)}),s.querySelector("#actRefreshCheckpoints")?.addEventListener("click",()=>{J.checkpointsCache.delete(o.id),zt(e,t,n)}),s.querySelector("#actSaveCheckpoint")?.addEventListener("click",()=>{let c=document.getElementById("detailCheckpointLabelInput")?.value.trim()||void 0;(async()=>{try{await t.saveCheckpoint(o.id,c),J.checkpointsCache.delete(o.id),R(`工单 #${o.id} 已保存检查点`),zt(e,t,n)}catch(f){R(`保存检查点失败：${f.message}`)}})()}),s.querySelectorAll("[data-rollback-cp]").forEach(u=>{u.addEventListener("click",()=>{let c=u.dataset.rollbackCp||"";c&&(u.disabled=!0,(async()=>{try{await t.rollbackCheckpoint(o.id,c,!1),J.checkpointsCache.delete(o.id),R(`工单 #${o.id} 已回滚至检查点 ${c}`),await n.onRefresh()}catch(f){await Ia(f,{checkpointId:c,onForceRollback:async()=>{await t.rollbackCheckpoint(o.id,c,!0),J.checkpointsCache.delete(o.id),R(`工单 #${o.id} 已强制回滚至检查点 ${c}`),await n.onRefresh()}})||await ht(f,{actionLabel:`回滚工单 #${o.id} 检查点 ${c}`,onRefresh:()=>n.onRefresh()})||R(`回滚检查点失败：${f.message}`),u.disabled=!1}})())})})}function Aa(e){if(!e)return"";if(e==="default")return' <span class="tag" title="跟随当前仓库/用户默认模型配置，默认项修改时未开始工单会自动同步">跟随默认</span>';if(e.startsWith("tier:")){let t=e.slice(5).toUpperCase();return` <span class="tag tag-plan" title="跟随用户 ${a(t)} 模型档位配置，档位修改时未开始工单会自动同步">${a(t)} 档位</span>`}return""}function Is(e,t,n){let s=t.get(e);if(!s)return`<span class="dep-pill ${n?"dep-pill-ext":""}" data-dep-jump="${e}">${n?"↗ ":"← "}#${e}</span>`;let o=s.status==="Done",i=o?"dep-pill-done":n?"dep-pill-ext":"dep-pill-wait",r=o?"✓":n?"↗":"⏳";return`<span class="dep-pill ${i}" data-dep-jump="${s.id}" title="${a(`#${s.id} [${nt[s.status]||s.status}] ${s.title}`)}">${r} #${s.id}</span>`}function Ra(e){if(!e||e.length===0)return"";let t=Date.now(),n=e.map(r=>{let l=new Date(r.startedAtUtc).getTime(),g=r.endedAtUtc?new Date(r.endedAtUtc).getTime():t;return{span:r,sec:Math.max(.5,(g-l)/1e3)}}),s=n.reduce((r,l)=>r+l.sec,0)||1,o=n.map(({span:r,sec:l})=>{let g=l/s*100,u=ln[r.status]||"#64748b",c=`${nt[r.status]||r.status}（第${r.attempt}次）：${ze(l)}`;return`<div style="width:${g.toFixed(2)}%;background:${u};height:100%;" title="${a(c)}"></div>`}).join(""),i=n.map(({span:r,sec:l})=>`
    <div class="span-row">
      <span><i class="legend-dot" style="background:${ln[r.status]||"#64748b"};margin-right:5px;"></i>${a(nt[r.status]||r.status)} #${r.attempt}</span>
      <span class="text-muted">${De(r.startedAtUtc)} → ${r.endedAtUtc?De(r.endedAtUtc):"进行中"}</span>
      <strong class="mono">${ze(l)}</strong>
    </div>
  `).join("");return`
    <div class="section">
      <div class="section-head">
        <h3>阶段耗时分布（总计 ${ze(s)}）</h3>
      </div>
      <div class="mini-stage-bar">${o}</div>
      <div class="span-list">${i}</div>
    </div>
  `}function Bs(e){let t=Array.isArray(e?.dirtyFiles)?e.dirtyFiles:[],n=Array.isArray(e?.commits)?e.commits:[],s=t.length>0?`<div style="color:var(--warn);margin-top:6px;">未提交改动（${t.length}）：<pre class="event-detail">${a(t.join(`
`))}</pre></div>`:'<div style="color:var(--ok);margin-top:4px;">工作区干净（无未提交文件）</div>',o=n.length>0?n.map(i=>`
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
    <div style="margin-top:6px;">${o}</div>
    ${e.diffStat?`<pre class="event-detail" style="margin-top:6px;">${a(e.diffStat)}</pre>`:""}
  `}function Da(e){if(!e||e.kind==="None")return"";let t=e.detail?` title="${a(e.detail)}"`:"";switch(e.kind){case"WaitingTest":return` <span class="tag tag-wait"${t}>⏳ 等待测试</span>`;case"WaitingMerge":return` <span class="tag tag-wait"${t}>⏳ 等待合入</span>`;case"WaitingCollab":return` <span class="tag tag-wait"${t}>⏳ 等待协作</span>`;case"WaitingDispatch":return` <span class="tag tag-wait"${t}>⏳ 等待派发</span>`;case"SubagentActive":return` <span class="tag tag-branch"${t}>🤖 子代理活跃${e.runningSubagentCount>0?`(${e.runningSubagentCount})`:""}</span>`;case"SuspectedStale":return` <span class="tag tag-err"${t}>⚠ 会话疑卡住</span>`;case"SessionNotFound":return` <span class="tag tag-err"${t}>⚠ 会话已失联</span>`;case"Active":return` <span class="tag tag-hash"${t}>● 活跃</span>`;default:return""}}function Ha(e){if(!e)return"";let t=!!(e.precheckCommand&&e.precheckCommand.trim()),n=e.lastPrecheckOutcome&&e.lastPrecheckOutcome!=="None";if(!t&&!n&&(e.healthySkipCount||0)<=0)return"";let s=In(e.lastPrecheckOutcome),o=e.lastPrecheckAtUtc?` · ${De(e.lastPrecheckAtUtc)}`:"",i=e.lastPrecheckSummary?`<div class="schedule-precheck-summary" style="margin-top:3px;">${a(e.lastPrecheckSummary)}</div>`:"";return`
    <div class="schedule-precheck-box ${s.boxClass}" style="margin-top:5px;">
      <div class="schedule-precheck-head">
        <span>
          <span class="tag ${s.tagClass}">${a(s.label)}</span>
          <span class="tag">健康跳过 ${e.healthySkipCount||0} 次</span>
        </span>
        <span class="text-muted">最近检查${a(o||"：-")}</span>
      </div>
      ${i}
    </div>
  `}function An(e,t,n){let s=document.getElementById("detailSlotGovernance");if(!s)return;let o=e.detail.task,i=e.detail.governance,r=i?.pendingExpandCount??0;if(!!!(i&&(r>0||(i.scopeRevision??0)>0||(i.excludedScopeCount??0)>0||["Done","Cancelled","Failed"].includes(o.status)))){J.governanceDetailCache.delete(o.id),s.innerHTML="";return}let g=J.governanceDetailCache.get(o.id);!g&&!J.governanceFetchInFlight.has(o.id)&&(J.governanceFetchInFlight.add(o.id),t.getTaskGovernance(o.id).then(v=>{J.governanceDetailCache.set(o.id,v),J.mountedTaskId===o.id&&An(e,t,n)}).catch(()=>{}).finally(()=>{J.governanceFetchInFlight.delete(o.id)}));let u=g?.scopeRevisions||[],c=g?g.pendingScopeRevisions&&g.pendingScopeRevisions.length>0?g.pendingScopeRevisions:u.filter(v=>v.status==="Pending"):[],f=u.filter(v=>v.status!=="Pending");if(r<=0&&c.length===0&&f.length===0){s.innerHTML="";return}let h=v=>{let L=oa[v]||v;return`<span class="tag ${v==="Approved"?"tag-hash":v==="Pending"?"tag-warn":v==="Rejected"?"tag-err":""}">${a(L)}</span>`};s.innerHTML=`
    <div class="section" style="${r>0?"border-color:color-mix(in srgb, var(--warn) 60%, var(--border));":""}">
      <div class="section-head">
        <h3>${r>0?`⚠ 待审批扩范围申请（${r} · r${o.revision??1}）`:`🛡 范围变更与豁免记录（${f.length} · r${o.revision??1}）`}</h3>
        <button type="button" class="btn btn-xs" id="actRefreshGovScope">刷新申请</button>
      </div>
      ${r>0&&c.length===0?'<div class="text-muted" style="font-size:12px;">正在加载待审批扩范围明细…</div>':c.map(v=>`
            <div class="checkpoint-row" style="margin-top:4px;flex-direction:column;align-items:stretch;gap:6px;">
              <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;">
                <div style="min-width:0;flex:1;">
                  <div>
                    <strong>申请 #${v.id}</strong> ${h(v.status)}
                    ${v.isExcludedOverride?' <span class="tag tag-warn">黑名单精确豁免</span>':""}
                    · <span class="mono">${a((v.addedPaths||[]).join(", "))}</span>
                  </div>
                  ${v.reason?`<div class="text-muted" style="font-size:11.5px;margin-top:2px;">理由：${a(v.reason)}</div>`:""}
                </div>
                <button type="button" class="btn btn-success btn-xs" data-approve-scope-id="${v.id}">✓ 批准扩范围</button>
              </div>
              <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;font-size:11.5px;">
                <label style="display:inline-flex;align-items:center;gap:4px;cursor:pointer;">
                  <input type="checkbox" data-override-scope-id="${v.id}" ${v.isExcludedOverride?"checked":""} />
                  <span>允许黑名单精确豁免 (allowExcludedOverride)</span>
                </label>
                <input type="text" data-approval-text-id="${v.id}" placeholder="审批意见/豁免依据（豁免时必填）" style="flex:1;min-width:160px;font-size:11.5px;padding:2px 6px;" />
              </div>
            </div>
          `).join("")}
      ${f.length>0?`
          <div style="margin-top:${c.length>0?"8px":"2px"};display:flex;flex-direction:column;gap:4px;">
            ${f.slice().reverse().map(v=>`
              <div class="checkpoint-row" style="margin-top:2px;">
                <div style="min-width:0;flex:1;font-size:12px;">
                  <div>
                    <strong>#${v.id}${v.revision>0?` · Rev.${v.revision}`:""}</strong>
                    ${h(v.status)}
                    ${v.isExcludedOverride?' <span class="tag tag-warn">黑名单精确豁免</span>':""}
                    · <span class="mono">${a((v.addedPaths||[]).join(", "))}</span>
                  </div>
                  ${v.approvalText||v.reason?`<div class="text-muted" style="font-size:11.5px;margin-top:2px;">${a(v.approvalText||v.reason||"")}</div>`:""}
                </div>
              </div>
            `).join("")}
          </div>
        `:""}
    </div>
  `,s.querySelector("#actRefreshGovScope")?.addEventListener("click",()=>{J.governanceDetailCache.delete(o.id),An(e,t,n)}),s.querySelectorAll("[data-approve-scope-id]").forEach(v=>{v.addEventListener("click",()=>{let L=Number(v.dataset.approveScopeId),N=s.querySelector(`[data-override-scope-id="${L}"]`),x=s.querySelector(`[data-approval-text-id="${L}"]`),E=!!N?.checked,w=x?.value.trim()||""||(E?"人工在看板 UI 批准黑名单精确豁免":void 0);v.disabled=!0,(async()=>{try{await t.approveExpandScope(o.id,{pendingRevisionId:L,allowExcludedOverride:E,...w?{approvalText:w}:{},expectedRevision:o.revision}),J.governanceDetailCache.delete(o.id),R(`工单 #${o.id} 扩范围申请 #${L} 已批准${E?"（含黑名单精确豁免）":""}`),await n.onRefresh()}catch(A){await ht(A,{actionLabel:`批准工单 #${o.id} 扩范围申请 #${L}`,onRefresh:async()=>{J.governanceDetailCache.delete(o.id),await n.onRefresh()}})||R(`批准扩范围失败：${A.message}`),v.disabled=!1}})()})})}function Zn(e,t,n,s,o){let i=document.getElementById("detailSlotHuman");if(!i)return;let r=e.detail.task;if(r.executionMode!=="Manual"){i.innerHTML="",J.lastRenderedHumanSlotKey="";return}let l=i.querySelector("#humanCompleteSummary");l&&J.manualCompleteSummaryDraftByTask.set(r.id,l.value);let g=i.querySelector("#humanCompleteCommit");g&&J.manualCommitHashDraftByTask.set(r.id,g.value);let u=i.querySelector("#humanAssistInstruction");u&&J.manualAssistInstructionDraftByTask.set(r.id,u.value);let c=i.querySelector("#humanAssistAdapter");c&&J.manualAssistAdapterByTask.set(r.id,c.value);let h=(Array.isArray(e.detail.prerequisites)?e.detail.prerequisites:[]).filter(k=>k.status!=="Done"&&k.status!=="Cancelled"),v=r.status==="Done"||r.status==="Cancelled",L=r.status==="Waiting"&&r.waitKind==="HumanAction",N=!v&&(L||r.status==="Failed"),x=J.manualAssistExpandedByTask.has(r.id),E=s.adapters||[],I=JSON.stringify({id:r.id,status:r.status,waitKind:r.waitKind,desc:r.description,sessionId:r.sessionId||"",sessionTitle:r.sessionTitle||"",openHint:o||"",unmetIds:h.map(k=>k.taskId),assistExpanded:x,adapters:E.map(k=>`${k.name}:${k.isAvailable?1:0}`)});if(I===J.lastRenderedHumanSlotKey&&i.children.length>0)return;J.lastRenderedHumanSlotKey=I;let w=r.description?.trim()?jt(r.description):'<p class="text-muted">（未填写操作说明，可点击上方「编辑工单」补充面向人类的 Markdown 指引）</p>',A=J.manualCompleteSummaryDraftByTask.get(r.id)??"",M=J.manualCommitHashDraftByTask.get(r.id)??"",C=J.manualAssistInstructionDraftByTask.get(r.id)??"",W=J.manualAssistAdapterByTask.get(r.id)??"",b=[`<option value=""${W?"":" selected"}>跟随当前仓库/用户默认环境</option>`,...E.map(k=>{let V=k.displayName||k.name;return`<option value="${a(k.name)}"${W===k.name?" selected":""}>${a(V)}（${k.isAvailable?"就绪":"未连"}）</option>`})].join(""),O=L?"👤 已就绪 · 等待您人工处理并确认完成":r.status==="Blocked"?`⏳ 等待前置完成（${h.map(k=>`#${k.taskId}`).join("、")||"前置未就绪"}）`:r.status==="Draft"?"📝 草稿状态 · 发布后按前置依赖自动流转":r.status==="Failed"?"⚠️ 当前处于需介入状态 · 可处理后确认完成或重新激活":"",U=r.sessionId?`
      <div class="text-muted" style="font-size:11.5px;display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
        <span>最近协助会话：<strong>${a(r.sessionTitle||r.sessionId)}</strong></span>
        ${o?`<code style="font-size:11px;">${a(o)}</code><button type="button" class="btn btn-xs" id="humanCopyAssistSessionBtn">复制</button>`:""}
      </div>
    `:"",z=v?"":`
      <div class="human-workbench-card ${r.status==="Blocked"?"is-blocked":""}" id="humanWorkbenchCard">
        <div class="human-workbench-head">
          <div>
            <div style="font-weight:700;font-size:13px;">${a(O)}</div>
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
        ${U}
        ${N?`
          <div class="human-workbench-form">
            <label class="field">
              <span>处理备注 / 操作结果（可选，确认完成后会自动带入下游 AI 工单上下文）</span>
              <textarea id="humanCompleteSummary" rows="2" placeholder="例如：已审核通过并完成受保护分支推送 / 已在生产控制台完成密钥配置...">${a(A)}</textarea>
            </label>
            <div class="field-row" style="align-items:flex-end;">
              <label class="field" style="flex:1;">
                <span>相关提交哈希（可选，如手动推送 Git 受保护分支后的 commit）</span>
                <input id="humanCompleteCommit" type="text" class="mono" value="${a(M)}" placeholder="留空表示无代码提交" />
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
              <textarea id="humanAssistInstruction" rows="3" placeholder="例如：审核发现前置接口字段命名不规范，请帮我调整下游工单 #12 的描述并新增一个修复子单...">${a(C)}</textarea>
            </label>
            <div class="field-row" style="align-items:flex-end;">
              <label class="field" style="flex:1;">
                <span>执行环境（Harness）</span>
                <select id="humanAssistAdapter">${b}</select>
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
      <div class="md-body human-guide-body" id="humanGuideMarkdownBody">${w}</div>
    </div>
    ${z}
  `;let K=i.querySelector("#humanGuideMarkdownBody");K&&K.querySelectorAll("a.md-rel-link").forEach(k=>{k.onclick=V=>{V.preventDefault();let q=k.dataset.mdRelLink;q&&n.onOpenDocument({taskId:r.id,taskTitle:r.title,relativePath:q,readOnly:v||!!r.isArchived})}});let $=i.querySelector("#humanCompleteSummary");$&&($.oninput=()=>J.manualCompleteSummaryDraftByTask.set(r.id,$.value));let B=i.querySelector("#humanCompleteCommit");B&&(B.oninput=()=>J.manualCommitHashDraftByTask.set(r.id,B.value));let S=i.querySelector("#humanAssistInstruction");S&&(S.oninput=()=>J.manualAssistInstructionDraftByTask.set(r.id,S.value));let T=i.querySelector("#humanAssistAdapter");T&&(T.onchange=()=>J.manualAssistAdapterByTask.set(r.id,T.value));let y=i.querySelector("#humanCopyAssistSessionBtn");y&&o&&(y.onclick=()=>Ne(o,"已复制协助会话标识"));let H=i.querySelector("#humanAssistToggleBtn");H&&(H.onclick=()=>{J.manualAssistExpandedByTask.has(r.id)?J.manualAssistExpandedByTask.delete(r.id):J.manualAssistExpandedByTask.add(r.id),Zn(e,t,n,s,o)});let d=i.querySelector("#humanCompleteBtn");d&&(d.onclick=()=>{(async()=>{let k=($?.value||"").trim()||"人工确认完成",V=(B?.value||"").trim()||void 0;d.disabled=!0,d.textContent="提交中...";try{await t.completeTask(r.id,k,V),J.manualCompleteSummaryDraftByTask.delete(r.id),J.manualCommitHashDraftByTask.delete(r.id),J.manualAssistExpandedByTask.delete(r.id),J.lastRenderedHumanSlotKey="",R(`人工参与工单 #${r.id} 已确认完成，已解锁下游工单`),await n.onRefresh()}catch(q){R(`确认完成失败：${q.message}`),d.disabled=!1,d.textContent="✓ 确认完成并解锁下游"}})()});let p=i.querySelector("#humanAssistLaunchBtn");p&&(p.onclick=()=>{(async()=>{let k=(S?.value||"").trim()||void 0,V=(T?.value||"").trim()||void 0;p.disabled=!0,p.textContent="正在拉起会话...";try{let q=await t.launchAssistSession(r.id,{instruction:k,adapterName:V});J.manualAssistInstructionDraftByTask.delete(r.id),J.lastRenderedHumanSlotKey="",R(`已拉起 AI 协助会话：${q.sessionTitle||q.sessionId}（${q.adapterName}）`),await n.onRefresh()}catch(q){R(`拉起 AI 协助会话失败：${q.message}`),p.disabled=!1,p.textContent="🚀 立即拉起 AI 协助会话"}})()})}function Xi(e){return e.consumedAtUtc?e.deliveryChannel==="live_delivered"?'<span class="tag tag-hash">已即时投递</span>':`<span class="tag tag-hash">已消费${e.consumedByStepExecutionId?` · ${a(e.consumedByStepExecutionId)}`:""}</span>`:e.deliveryChannel==="degraded_to_step_boundary"?'<span class="tag tag-warn">已降级排队（下一步生效）</span>':'<span class="tag tag-warn">已排队（下一步生效）</span>'}function Wa(e,t,n){let s=document.getElementById("steerTaskForm");s&&(s.onsubmit=o=>{o.preventDefault(),(async()=>{let i=document.getElementById("steerContent"),r=document.getElementById("steerLiveCheck"),l=i?.value.trim()||"";if(!l){R("请输入补充指令内容");return}try{let g=!!r?.checked,u=J.currentTaskRevisionById.get(e),c=await t.steerTask(e,{content:l,live:g,deliveryMode:g?"LiveIfSupported":"NextStepBoundary",author:"human",expectedRevision:u});i&&(i.value=""),J.steeringCache.delete(e),J.steeringLastFetchAt.delete(e),c.liveDelivered?R(`补充指令 #${c.note.id} 已即时追发至活跃会话`):c.degradedToQueue?R(`即时追发已安全降级排队：${c.degradationReason||"将在下一步骤边界注入"}`):R(`补充指令 #${c.note.id} 已排队（r${c.revisionAfter}），将在下一步生效`),await n.onRefresh()}catch(g){if(await ht(g,{actionLabel:`向工单 #${e} 追加补充指令`,onRefresh:()=>n.onRefresh()}))return;R(`发送补充指令失败：${g.message}`)}})()})}function Es(e,t){let n=document.getElementById("detailSteeringSection"),s=document.getElementById("detailSteeringHeading"),o=document.getElementById("detailSteeringMeta"),i=document.getElementById("detailSteeringCapHint"),r=document.getElementById("detailSteeringList"),l=document.getElementById("steerTaskForm");if(!n||!s||!o||!i||!r)return;let g=e.status==="Done"||e.status==="Cancelled"||!!e.isArchived,u=J.steeringCache.get(e.id),c=Date.now(),f=J.steeringLastFetchAt.get(e.id)??0;!J.steeringFetchInFlight.has(e.id)&&(!u||c-f>=5e3)&&(J.steeringFetchInFlight.add(e.id),J.steeringLastFetchAt.set(e.id,c),t.listSteeringNotes(e.id).then(L=>{J.steeringCache.set(e.id,L),J.mountedTaskId===e.id&&Es(e,t)}).catch(()=>{}).finally(()=>{J.steeringFetchInFlight.delete(e.id)}));let h=u?.notes??[],v=u?.pendingCount??h.filter(L=>!L.consumedAtUtc).length;if(g&&h.length===0){n.classList.add("hidden");return}n.classList.remove("hidden"),s.textContent=v>0?`补充指令（下一步生效 · 待消费 ${v}）`:`补充指令（下一步生效 · 共 ${h.length}）`,o.textContent=u?.adapterName?`${u.adapterName}${u.supportsLiveSteering?" · 支持即时追发":" · 仅步骤边界安全排队"}`:"",u&&u.supportsLiveSteering===!1&&u.steeringDegradationReason?i.textContent=`ℹ ${u.steeringDegradationReason}`:u&&u.supportsLiveSteering?i.textContent="默认在下一步骤边界注入动态尾部（不破坏 Prefix Cache）；勾选即时追发可尝试原地投递活跃会话。":i.textContent="追加的纠偏指令默认在下一步骤边界自动注入动态尾部，无需取消或重启当前步骤。",l&&l.classList.toggle("hidden",g),r.innerHTML=h.length>0?h.map(L=>`
        <div class="msg-item ${L.consumedAtUtc?"":"msg-unread"}">
          <div class="msg-head">
            <span><strong>${a(L.author||"human")}</strong> · <span class="tag">#${L.id} · r${L.baseRevision}</span> ${Xi(L)}</span>
            <span class="text-muted">${De(L.createdAtUtc)}</span>
          </div>
          <div class="msg-body">${a(L.content)}</div>
        </div>
      `).join(""):'<div class="text-muted">暂无运行中补充指令</div>'}function wt(e){let t=(e||"agent").trim().toLowerCase();return t==="approval"||t==="verify"||t==="decision"||t==="deliver"||t==="publish"||t==="subflow"||t==="parallel"?t:"agent"}function hn(e){return e==="$escalate"||e==="$fail"}function es(e,t,n){if(n)return n;if(t)return t;switch(e){case"onApprove":case"OnApprove":return"批准";case"onReject":case"OnReject":return"驳回";case"onPass":case"OnPass":return"通过";case"onFail":case"OnFail":return"失败";case"onMergeFail":case"OnMergeFail":return"合入失败";case"onMaxIterations":case"OnMaxIterations":return"超限";case"onBudgetExceeded":case"OnBudgetExceeded":return"超预算";case"Skip":case"skip":return"跳过";default:return""}}function Fa(e,t){let n=e.toLowerCase(),s=(t||"").toLowerCase();return n==="onreject"||n==="onfail"||n==="onmergefail"||s==="fail"?{isHappy:!1,isFail:!0}:n==="next"||n==="onapprove"||n==="onpass"||s==="pass"||n==="subflowexit"?{isHappy:!0,isFail:!1}:{isHappy:!1,isFail:!1}}function Oa(e){if(!e)return 0;let t=0;return e.exitConditions?.checks?.length&&(t+=e.exitConditions.checks.length),e.checks?.length&&(t+=e.checks.length),e.check?.checks?.length&&(t+=e.check.checks.length),t}function Na(e,t=[],n={}){let s=Array.isArray(e.steps)?e.steps:[],o=new Set(s.map(I=>I.id)),i=new Set((e.exits||[]).map(I=>I.trim()).filter(Boolean)),r=new Map,l=new Map;for(let I of t){if(!I.stepId)continue;let w=I.stepId.split("/")[0];I.isWarning?l.set(w,(l.get(w)||0)+1):r.set(w,(r.get(w)||0)+1)}let g=[],u=[],c=0,f=(I,w,A,M,C,W,b,O=!1)=>{let U=(A||"").trim();if(!U)return;if(hn(U)){I.escapeBadges.push({label:M==="onMaxIterations"?`超限→${U}`:`${es(M,C,b)||M}→${U}`,target:U,kind:U==="$escalate"?"escalate":"fail"});return}if(e.kind?.toLowerCase()==="subflow"&&i.has(U)&&!o.has(U)){I.escapeBadges.push({label:`出口:${U}`,target:U,kind:"max_iter"});return}if(M==="onMaxIterations"){I.escapeBadges.push({label:`超限→${U}`,target:U,kind:"max_iter"});return}if(!o.has(U))return;let{isHappy:z,isFail:K}=Fa(M,W);u.push({id:`e_${c++}_${w}_${U}`,from:w,to:U,kind:M,label:es(M,C,b),branchName:C||null,exitName:b||null,isHappy:z,isFail:K,isLoopEdge:!1,maxIterations:I.maxIterations,startsNewRound:O})};for(let I of s){let w=wt(I.kind),A=(I.mode||"").trim().toLowerCase(),M=w==="parallel"?(I.parallelBranches||[]).map(W=>({id:W.id,compiledId:`${I.id}/${W.id}`,title:W.title||null,model:W.model||e.defaults?.model||null,adapter:W.adapter||e.defaults?.adapter||null,when:W.when||null})):void 0,C={id:I.id,label:I.title?.trim()||I.id,kind:w,isEntry:I.id===e.entry,isTerminal:w==="deliver",model:I.model||e.defaults?.model||null,workspace:I.workspace||e.defaults?.workspace||null,session:I.session||e.defaults?.session||null,skills:(I.skills&&I.skills.length>0?I.skills:e.defaults?.skills)||[],exitCheckCount:Oa(I),verifyMode:w==="verify"?I.verifyMode||A||"test_queue":null,deliverMode:w==="deliver"?I.deliverMode||A||"auto":null,publishMode:w==="publish"?I.publishMode||A||"push_branch":null,targetBranch:I.targetBranch||null,when:I.when||null,uses:I.uses||null,joinMode:w==="parallel"?I.joinMode||"all":null,parallelBranches:M,parallelBranchIds:M?.map(W=>W.compiledId),checkpoint:I.checkpoint&&I.checkpoint.toLowerCase()!=="none"?I.checkpoint:null,includeDiff:I.includeDiff&&I.includeDiff.toLowerCase()!=="none"?I.includeDiff:null,resourceLock:I.resourceLock?.trim()||null,maxIterations:I.maxIterations??null,onMaxIterations:I.onMaxIterations||null,escapeBadges:[],danglingEdges:n[I.id]||[],errorCount:r.get(I.id)||0,warningCount:l.get(I.id)||0};if(I.onMaxIterations&&f(C,I.id,I.onMaxIterations,"onMaxIterations"),w==="agent"||w==="parallel")f(C,I.id,I.next,"next");else if(w==="approval")f(C,I.id,I.onApprove,"onApprove"),f(C,I.id,I.onReject,"onReject");else if(w==="verify"||w==="publish")f(C,I.id,I.onPass,"onPass"),f(C,I.id,I.onFail,"onFail");else if(w==="decision")for(let W of I.branches||[])f(C,I.id,W.target,"decisionBranch",W.name,W.role,null,!!W.startsNewRound);else if(w==="deliver")f(C,I.id,I.onMergeFail,"onMergeFail");else if(w==="subflow"){for(let[W,b]of Object.entries(I.exits||{}))f(C,I.id,b,"subflowExit",null,W==="fail"?"fail":"pass",W);I.next&&Object.keys(I.exits||{}).length===0&&f(C,I.id,I.next,"next")}g.push(C)}let h=new Map;for(let I of u){let w=h.get(I.from)||[];w.push(I),h.set(I.from,w)}for(let I of h.values())I.sort((w,A)=>w.isHappy===A.isHappy?0:w.isHappy?-1:1);let v=new Set,L=new Set,N=[],x=new Map,E=I=>{v.add(I),L.add(I),N.push(I);for(let w of h.get(I)||[])if(L.has(w.to)){w.isLoopEdge=!0,w.isBoundedLoopEdge=!!w.maxIterations;let A=N.indexOf(w.to);if(A>=0){let M=new Set(N.slice(A));for(let C of M){let W=x.get(C)||new Set;for(let b of M)W.add(b);x.set(C,W)}}}else v.has(w.to)||E(w.to);N.pop(),L.delete(I)};e.entry&&o.has(e.entry)&&E(e.entry);for(let I of g)v.has(I.id)||E(I.id);return{entryId:e.entry||g[0]?.id||"",nodes:g,edges:u,subflowDomains:[],loopCycleMap:x}}function en(e,t,n=[]){let s=new Map;for(let h of t?.steps||[])s.set(h.id,h);let o=new Map;for(let h of e.subflowDomains||[])o.set(h.domainId,h);let i=new Map,r=new Map;for(let h of n)h.stepId&&(h.isWarning?r.set(h.stepId,(r.get(h.stepId)||0)+1):i.set(h.stepId,(i.get(h.stepId)||0)+1));let l=new Map,g=[];for(let h of e.nodes||[]){let v=s.get(h.id)||(h.localStepId?s.get(h.localStepId):void 0),L=wt(h.kind),N=h.subflowDomainId?o.get(h.subflowDomainId):void 0,x=new Map((v?.parallelBranches||[]).map(A=>[A.id,A])),E=h.parallelBranchIds&&h.parallelBranchIds.length>0?h.parallelBranchIds:(v?.parallelBranches||[]).map(A=>`${h.id}/${A.id}`),I=L==="parallel"?E.map(A=>{let M=A.includes("/")?A.slice(A.lastIndexOf("/")+1):A,C=x.get(M);return{id:M,compiledId:A,title:C?.title||null,model:C?.model||t?.defaults?.model||null,adapter:C?.adapter||t?.defaults?.adapter||null,when:C?.when||null}}):void 0,w={id:h.id,label:h.title||h.label||h.localStepId||h.id,kind:L,isEntry:h.isEntry||h.id===e.entryStepId,isTerminal:h.isTerminal||L==="deliver",model:v?.model||t?.defaults?.model||null,workspace:h.workspace||v?.workspace||null,session:h.session||v?.session||null,skills:v?.skills||[],exitCheckCount:Oa(v),verifyMode:h.verifyMode||null,deliverMode:h.deliverMode||null,publishMode:h.publishMode||null,targetBranch:v?.targetBranch||null,when:h.when||v?.when||null,joinMode:L==="parallel"?h.joinMode||v?.joinMode||"all":null,parallelBranches:I,parallelBranchIds:L==="parallel"?E:void 0,checkpoint:h.checkpoint||(v?.checkpoint&&v.checkpoint.toLowerCase()!=="none"?v.checkpoint:null),includeDiff:h.includeDiff||(v?.includeDiff&&v.includeDiff.toLowerCase()!=="none"?v.includeDiff:null),resourceLock:h.resourceLock||v?.resourceLock||null,maxIterations:h.maxIterations??null,onMaxIterations:h.onMaxIterations||null,subflowDomainId:h.subflowDomainId||null,subflowRef:N?.subflowRef||null,escapeBadges:[],danglingEdges:[],errorCount:i.get(h.id)||0,warningCount:r.get(h.id)||0};g.push(w),l.set(w.id,w)}let u=[],c=0;for(let h of e.edges||[]){let v=l.get(h.fromStepId);if(!v)continue;let L=(h.kind||"").toLowerCase();if(L==="onmaxiterations"||L==="onbudgetexceeded"||hn(h.toStepId)){let E=h.toStepId,I=L==="onmaxiterations"?`超限→${E}`:L==="onbudgetexceeded"?`超预算→${E}`:`${es(h.kind,h.branchName,h.sourceSubflowExit)||h.kind}→${E}`;v.escapeBadges.some(w=>w.label===I)||v.escapeBadges.push({label:I,target:E,kind:E==="$escalate"?"escalate":E==="$fail"?"fail":"max_iter"});continue}if(!l.has(h.toStepId))continue;let{isHappy:N,isFail:x}=Fa(h.kind,h.decisionRole);u.push({id:`pe_${c++}_${h.fromStepId}_${h.toStepId}`,from:h.fromStepId,to:h.toStepId,kind:h.kind,label:es(h.kind,h.branchName,h.sourceSubflowExit),branchName:h.branchName||null,exitName:h.sourceSubflowExit||null,isHappy:N,isFail:x,isLoopEdge:!!h.isLoopEdge,isBoundedLoopEdge:!!h.isBoundedLoopEdge,maxIterations:h.maxIterations??v.maxIterations,startsNewRound:!!h.startsNewRound})}let f=new Map;for(let h of e.loopBoundaries||[]){let v=new Set(h.cycleStepIds||[h.stepId]);for(let L of v){let N=f.get(L)||new Set;for(let x of v)N.add(x);f.set(L,N)}}return{entryId:e.entryStepId||g[0]?.id||"",nodes:g,edges:u,subflowDomains:e.subflowDomains||[],loopCycleMap:f}}function Zi(e){let t=76;if(!!(e.model||e.skills&&e.skills.length>0||e.exitCheckCount&&e.exitCheckCount>0||e.targetBranch||e.verifyMode||e.deliverMode||e.publishMode||e.joinMode||e.checkpoint||e.includeDiff||e.resourceLock||e.uses||e.when)&&(t+=22),e.kind==="parallel"){let s=Math.min(6,e.parallelBranches?.length||e.parallelBranchIds?.length||0);s>0&&(t+=s*20+10)}return(e.escapeBadges.length>0||e.danglingEdges.length>0)&&(t+=20),t}function qa(e,t="TD"){let n=t==="TD"?224:210,s=t==="TD"?56:72,o=t==="TD"?42:34,i=36,r=36,l=e.nodes;if(l.length===0)return{direction:t,width:320,height:180,nodes:[],edges:[],subflowBoxes:[],nodeMap:new Map,loopCycleMap:e.loopCycleMap};let g=e.edges.filter(P=>!P.isLoopEdge&&P.from!==P.to),u=e.edges.filter(P=>P.isLoopEdge||P.from===P.to),c=new Map,f=new Map;for(let P of l)c.set(P.id,[]),f.set(P.id,[]);for(let P of g)c.get(P.from)?.push(P),f.get(P.to)?.push(P);let h=new Map;for(let P of l)h.set(P.id,(f.get(P.id)||[]).length);let v=new Map,L=[];e.entryId&&h.get(e.entryId)===0&&(L.push(e.entryId),v.set(e.entryId,0));for(let P of l)P.id!==e.entryId&&(h.get(P.id)||0)===0&&(L.push(P.id),v.set(P.id,0));if(L.length===0){let P=e.entryId||l[0].id;L.push(P),v.set(P,0)}let N=new Set,x=0;for(;x<L.length;){let P=L[x++];if(N.has(P))continue;N.add(P);let _=v.get(P)??0;for(let ee of c.get(P)||[]){let se=v.get(ee.to)??-1;_+1>se&&v.set(ee.to,_+1);let F=(h.get(ee.to)||1)-1;h.set(ee.to,F),F<=0&&!N.has(ee.to)&&L.push(ee.to)}}for(let P of l)if(!v.has(P.id)){let _=(f.get(P.id)||[]).map(ee=>v.get(ee.from)).filter(ee=>ee!==void 0);v.set(P.id,_.length>0?Math.max(..._)+1:0)}let E=new Set,I=e.entryId||l[0].id;for(;I&&!E.has(I);){E.add(I);let P=c.get(I)||[];I=(P.find(ee=>ee.isHappy)||P[0])?.to}let w=Math.max(0,...v.values()),A=Array.from({length:w+1},()=>[]);for(let P of l)A[v.get(P.id)??0].push(P);let M=new Map;for(let P=0;P<=w;P++){let _=A[P];_.sort((ee,se)=>{let F=E.has(ee.id)?0:1,X=E.has(se.id)?0:1;if(F!==X)return F-X;let te=pe=>{let G=(f.get(pe)||[]).map(Q=>M.get(Q.from)).filter(Q=>Q!==void 0);return G.length?G.reduce((Q,re)=>Q+re,0)/G.length:99},ae=te(ee.id)-te(se.id);return Math.abs(ae)>.01?ae:ee.id.localeCompare(se.id)}),_.forEach((ee,se)=>M.set(ee.id,se))}let C=new Map;for(let P of l)C.set(P.id,Zi(P));let W=A.map(P=>P.reduce((_,ee)=>Math.max(_,t==="TD"?C.get(ee.id)||88:n),88)),b=[],O=t==="TD"?r:i;for(let P=0;P<=w;P++)b.push(O),O+=W[P]+s;let U=Math.max(1,...A.map(P=>P.length)),z=Array.from({length:U},()=>t==="TD"?n:96);if(t==="LR")for(let P of l){let _=M.get(P.id)||0;z[_]=Math.max(z[_],C.get(P.id)||92)}let K=[],$=t==="TD"?i:r;for(let P=0;P<U;P++)K.push($),$+=z[P]+o;let B=[],S=new Map;for(let P of l){let _=v.get(P.id)??0,ee=M.get(P.id)??0,se=C.get(P.id)||88,F=t==="TD"?K[ee]:b[_],X=t==="TD"?b[_]:K[ee],te={...P,x:F,y:X,w:n,h:se,layer:_,lane:ee};B.push(te),S.set(te.id,te)}let T=[];for(let P of e.subflowDomains){let _=P.stepIds.map(te=>S.get(te)).filter(te=>!!te);if(_.length===0)continue;let ee=Math.min(..._.map(te=>te.x))-14,se=Math.min(..._.map(te=>te.y))-26,F=Math.max(..._.map(te=>te.x+te.w))+14,X=Math.max(..._.map(te=>te.y+te.h))+14;T.push({domainId:P.domainId,subflowRef:P.subflowRef,x:ee,y:se,w:F-ee,h:X-se})}let y=[],H=new Map;for(let P of g){let _=H.get(P.from)||[];_.push(P),H.set(P.from,_)}for(let P of g){let _=S.get(P.from),ee=S.get(P.to);if(!_||!ee)continue;let se=H.get(P.from)||[P],F=se.indexOf(P),X=se.length>1?(F-(se.length-1)/2)*20:0;if(t==="TD"){let te=_.x+_.w/2+X,ae=_.y+_.h,pe=ee.x+ee.w/2,G=ee.y,Q=Math.max(28,Math.abs(G-ae)*.48),re=`M ${te} ${ae} C ${te} ${ae+Q}, ${pe} ${G-Q}, ${pe} ${G}`;y.push({...P,path:re,labelX:(te+pe)/2+(Math.abs(te-pe)<12?0:pe>te?8:-8),labelY:(ae+G)/2})}else{let te=_.x+_.w,ae=_.y+_.h/2+X*.7,pe=ee.x,G=ee.y+ee.h/2,Q=Math.max(28,Math.abs(pe-te)*.48),re=`M ${te} ${ae} C ${te+Q} ${ae}, ${pe-Q} ${G}, ${pe} ${G}`;y.push({...P,path:re,labelX:(te+pe)/2,labelY:(ae+G)/2-8})}}let d=Math.max(...B.map(P=>P.x+P.w)),p=Math.max(...B.map(P=>P.y+P.h)),k=[],V=[...u].sort((P,_)=>{let ee=S.get(P.from),se=S.get(P.to),F=S.get(_.from),X=S.get(_.to),te=ee&&se?Math.abs(ee.layer-se.layer):0,ae=F&&X?Math.abs(F.layer-X.layer):0;return te-ae}),q=t==="TD"?d:p;for(let P of V){let _=S.get(P.from),ee=S.get(P.to);if(!_||!ee)continue;let se=Math.min(_.layer,ee.layer),F=Math.max(_.layer,ee.layer),X=0;for(;X<k.length&&k[X].some(([ae,pe])=>!(F<ae||se>pe));)X++;if(k[X]||(k[X]=[]),k[X].push([se,F]),t==="TD"){let te=d+36+X*34;q=Math.max(q,te+34);let ae=_.x+_.w,pe=_.y+_.h*.62,G=ee.x+ee.w,Q=ee.y+ee.h*.36,re=Q<pe?-1:1,Y=Math.min(12,Math.abs(Q-pe)/2),ie=pe===Q?`M ${ae} ${pe} C ${te} ${pe-28}, ${te} ${Q+28}, ${G} ${Q}`:`M ${ae} ${pe} L ${te-Y} ${pe} Q ${te} ${pe} ${te} ${pe+re*Y} L ${te} ${Q-re*Y} Q ${te} ${Q} ${te-Y} ${Q} L ${G} ${Q}`;y.push({...P,path:ie,labelX:te,labelY:(pe+Q)/2,loopTrack:X})}else{let te=p+34+X*30;q=Math.max(q,te+26);let ae=_.x+_.w*.62,pe=_.y+_.h,G=ee.x+ee.w*.36,Q=ee.y+ee.h,re=G<ae?-1:1,Y=Math.min(12,Math.abs(G-ae)/2),ie=ae===G?`M ${ae} ${pe} C ${ae-28} ${te}, ${G+28} ${te}, ${G} ${Q}`:`M ${ae} ${pe} L ${ae} ${te-Y} Q ${ae} ${te} ${ae+re*Y} ${te} L ${G-re*Y} ${te} Q ${G} ${te} ${G} ${te-Y} L ${G} ${Q}`;y.push({...P,path:ie,labelX:(ae+G)/2,labelY:te-4,loopTrack:X})}}let m=Math.max(360,(t==="TD"?q:d)+i+20),D=Math.max(240,(t==="TD"?p:q)+r+20);return{direction:t,width:m,height:D,nodes:B,edges:y,subflowBoxes:T,nodeMap:S,loopCycleMap:e.loopCycleMap}}var ts={agent:{icon:"🤖",label:"Agent",cls:"wf-kind-agent"},parallel:{icon:"⑂",label:"并行",cls:"wf-kind-parallel"},approval:{icon:"🛡",label:"审批",cls:"wf-kind-approval"},verify:{icon:"✓",label:"验证",cls:"wf-kind-verify"},decision:{icon:"❖",label:"决策",cls:"wf-kind-decision"},publish:{icon:"↗",label:"发布",cls:"wf-kind-publish"},deliver:{icon:"🚀",label:"交付",cls:"wf-kind-deliver"},subflow:{icon:"⧉",label:"子流程",cls:"wf-kind-subflow"}};function er(e){switch(e){case"approval":return[{portKind:"onApprove",label:"批准",cls:"is-happy"},{portKind:"onReject",label:"驳回",cls:"is-fail"}];case"verify":case"publish":return[{portKind:"onPass",label:"通过",cls:"is-happy"},{portKind:"onFail",label:"失败",cls:"is-fail"}];case"decision":return[{portKind:"decisionBranch",label:"+分支",cls:"is-happy"}];case"deliver":return[{portKind:"onMergeFail",label:"合入失败",cls:"is-fail"}];case"subflow":return[{portKind:"subflowExit",label:"出口",cls:"is-happy"}];case"parallel":default:return[{portKind:"next",label:"下一步",cls:"is-happy"}]}}function tr(e){if(!e)return"";let t=Yt(e);if(t==="pro")return'<span class="wf-chip wf-chip-pro">PRO</span>';if(t==="flash")return'<span class="wf-chip wf-chip-flash">FLASH</span>';if(t==="lite")return'<span class="wf-chip wf-chip-lite">LITE</span>';let n=e.length>16?`${e.slice(0,15)}…`:e;return`<span class="wf-chip wf-chip-model" title="${a(e)}">${a(n)}</span>`}function ja(e){return e>=1e6?`${(e/1e6).toFixed(1)}M`:e>=1e3?`${(e/1e3).toFixed(1)}k`:String(e)}function Ua(e){let t=new Map,n=new Map;if(!Array.isArray(e))return{byStepId:t,byDomainId:n};for(let s of e)if(s&&(s.insertedDomainId&&n.set(s.insertedDomainId,s),s.insertedEntryStepId&&t.set(s.insertedEntryStepId,s),Array.isArray(s.insertedStepIds)))for(let o of s.insertedStepIds)o&&t.set(o,s);return{byStepId:t,byDomainId:n}}function nr(e,t){let n=t.executions.filter(w=>w.stepId===e.id),s=e.kind==="parallel"?t.executions.filter(w=>w.stepId.startsWith(`${e.id}/`)):[],o=n[n.length-1],i=t.run,r=!!(i?.currentStepId&&i.currentStepId===e.id&&!i.isTerminal),l=o?.status||"Pending";r&&(t.isApprovalWait||i?.waitingApproval||i?.status==="WaitingApproval")?l="WaitingApproval":r&&i?.status==="WaitingVerify"?(!o||o.status==="Pending"||o.status==="Running"||o.status==="WaitingVerify")&&(l="WaitingVerify"):r&&i?.status==="WaitingMerge"?(!o||o.status==="Pending"||o.status==="Running"||o.status==="WaitingMerge")&&(l="WaitingMerge"):r&&i?.status==="Running"&&(!o||o.status==="Pending"||o.status==="Running")&&(l="Running");let g="rt-pending",u="○",c="待执行";l==="Completed"||l==="Done"?(g="rt-done",u="✓",c="已完成"):l==="Running"?(g="rt-running",u="●",c="执行中"):l==="WaitingVerify"?(g="rt-running",u="🧪",c="验证中"):l==="WaitingMerge"?(g="rt-running",u="🔀",c="合入中"):l==="WaitingApproval"?(g="rt-approval",u="⏳",c="待审批"):l==="Skipped"?(g="rt-skipped",u="↷",c="已跳过"):l==="Failed"||l==="Escalated"?(g="rt-failed",u="✕",c=l==="Escalated"?"已升级":"失败"):l==="Cancelled"&&(g="rt-cancelled",u="⊘",c="已中止");let f,h;if(e.kind==="parallel"){let w=new Map((i?.activeParallelBranches||[]).map(C=>[C.compiledBranchId,C])),A=new Map;for(let C of s)A.set(C.stepId,C);let M=e.parallelBranches&&e.parallelBranches.length>0?e.parallelBranches:[...new Set([...e.parallelBranchIds||[],...s.map(C=>C.stepId),...(i?.activeParallelBranches||[]).filter(C=>C.compiledBranchId.startsWith(`${e.id}/`)).map(C=>C.compiledBranchId)])].map(C=>({id:C.includes("/")?C.slice(C.lastIndexOf("/")+1):C,compiledId:C,title:null,model:null,adapter:null}));if(M.length>0){h=M.map(b=>{let O=w.get(b.compiledId),U=A.get(b.compiledId),z=O?.status||U?.status||"Pending",K=yt(z);return{branchId:b.id,compiledId:b.compiledId,title:b.title,status:z,icon:K.icon,cls:K.cls,model:O?.model||U?.model||b.model||null,adapter:O?.adapterName||U?.adapterName||b.adapter||null,sessionId:O?.sessionId||null,verdict:O?.verdict||U?.verdict||null}});let C=h.filter(b=>b.status==="Completed"||b.status==="Done"||b.status==="Skipped").length,W=h.filter(b=>b.status==="Running").length;f=W>0?`⑂ ${C}/${h.length} (运行:${W})`:`⑂ ${C}/${h.length}`}}let v=0;if(i?.loopDomainIterations)for(let[w,A]of Object.entries(i.loopDomainIterations))(w===e.id||w.endsWith(`::${e.id}`))&&(v=Math.max(v,A));let L=i?.stepGlobalAttempts?.[e.id]||n.length,N="";e.maxIterations&&(v>0||L>1)?N=`↺ ${Math.max(v,L)}/${e.maxIterations}`:L>1&&(N=`↺ ×${L}`);let x=[];if(o?.startedAtUtc){let w=new Date(o.startedAtUtc).getTime(),A=o.endedAtUtc?new Date(o.endedAtUtc).getTime():Date.now(),M=Math.max(0,(A-w)/1e3);Number.isFinite(M)&&x.push(ze(M))}let I=[...n,...s].reduce((w,A)=>w+(A.inputTokens||0)+(A.outputTokens||0),0);return I>0&&x.push(`${ja(I)} tok`),{statusCls:g,statusIcon:u,statusLabel:c,loopText:N,telemetryText:x.join(" · "),isCurrent:r,parallelSummary:f,parallelBranches:h}}function vn(e,t){let n=`wfc_${Math.random().toString(36).slice(2,8)}`,s=t.direction||"TD",o=!!t.readOnly,i="pan",r=null,l=new Set,g=null,u=null,c=!!t.initialViewport,f=t.initialViewport?{...t.initialViewport}:{tx:20,ty:20,scale:1};e.innerHTML=`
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
  `;let h=e.querySelector(".wf-dag-stage"),v=e.querySelector(".wf-canvas-world"),L=e.querySelector(".wf-svg-layer"),N=e.querySelector(".wf-html-layer"),x=e.querySelector(".wf-marquee-box"),E=e.querySelector(".wf-edge-floating-bar"),I=e.querySelector(".wf-runtime-step-detail"),w=null,A={x:0,y:0},M={tx:0,ty:0},C=null,W=null,b=!1,O=()=>{v.style.transform=`translate3d(${f.tx.toFixed(1)}px, ${f.ty.toFixed(1)}px, 0) scale(${f.scale.toFixed(3)})`,t.onViewportChange?.({...f})},U=(m,D)=>{let P=h.getBoundingClientRect();return{x:(m-P.left-f.tx)/f.scale,y:(D-P.top-f.ty)/f.scale}},z=()=>{if(!r||r.nodes.length===0)return;let m=h.getBoundingClientRect(),D=Math.max(240,m.width||h.clientWidth||640),P=Math.max(180,m.height||h.clientHeight||360),_=24,ee=(D-_*2)/Math.max(1,r.width),se=(P-_*2)/Math.max(1,r.height),F=Math.max(.32,Math.min(t.mode==="runtime"?1.05:1.12,Math.min(ee,se)));f={scale:F,tx:Math.max(_,(D-r.width*F)/2),ty:Math.max(_,(P-r.height*F)/2)},c=!0,O()},K=(m,D)=>{let P=h.getBoundingClientRect(),_=D?D.x-P.left:P.width/2,ee=D?D.y-P.top:P.height/2,se=f.scale,F=Math.max(.25,Math.min(2.2,se*m)),X=F/se;f={scale:F,tx:_-(_-f.tx)*X,ty:ee-(ee-f.ty)*X},O()},$=m=>{if(!r||m.length===0)return;let D=m.map(ae=>r.nodeMap.get(ae)).filter(ae=>!!ae);if(D.length===0)return;let P=Math.min(...D.map(ae=>ae.x)),_=Math.min(...D.map(ae=>ae.y)),ee=Math.max(...D.map(ae=>ae.x+ae.w)),se=Math.max(...D.map(ae=>ae.y+ae.h)),F=(P+ee)/2,X=(_+se)/2,te=h.getBoundingClientRect();f.tx=te.width/2-F*f.scale,f.ty=te.height/2-X*f.scale,O()},B=()=>{let m=g&&r&&r.edges.find(D=>D.id===g)||null;S(m),t.onSelectionChange?.([...l],m),t.mode==="runtime"&&H()},S=m=>{if(!m||t.mode!=="studio"||o||!t.onDeleteEdge){E.classList.add("hidden"),E.innerHTML="";return}E.classList.remove("hidden"),E.innerHTML=`
      <span class="mono" style="font-size:11px;">${a(m.from)} → ${a(m.to)} (${a(m.label||m.kind)})</span>
      <button type="button" class="btn btn-danger btn-xs" id="${n}_delEdge">删除连线</button>
    `,E.querySelector(`#${n}_delEdge`)?.addEventListener("click",D=>{D.stopPropagation(),t.onDeleteEdge?.(m)})},T=()=>{if(!r)return;let m=N.querySelectorAll(".wf-node-card"),D=L.querySelectorAll("g[data-edge-id]");if(!W){m.forEach(se=>{se.classList.remove("is-related","is-dimmed","is-loop-member")}),D.forEach(se=>{se.classList.remove("is-related","is-dimmed")});return}let P=new Set([W]),_=r.loopCycleMap.get(W)||new Set;for(let se of _)P.add(se);let ee=new Set;for(let se of r.edges)(se.from===W||se.to===W||_.has(se.from)&&_.has(se.to))&&(ee.add(se.id),P.add(se.from),P.add(se.to));m.forEach(se=>{let F=se.dataset.stepId||"";se.classList.toggle("is-related",P.has(F)),se.classList.toggle("is-loop-member",_.has(F)&&F!==W),se.classList.toggle("is-dimmed",!P.has(F))}),D.forEach(se=>{let F=se.dataset.edgeId||"";se.classList.toggle("is-related",ee.has(F)),se.classList.toggle("is-dimmed",!ee.has(F))})},y=()=>{N.querySelectorAll(".wf-node-card").forEach(m=>{m.classList.toggle("is-selected",l.has(m.dataset.stepId||""))}),L.querySelectorAll("g[data-edge-id]").forEach(m=>{m.classList.toggle("is-selected",m.dataset.edgeId===g)})},H=()=>{if(!I||t.mode!=="runtime")return;let m=[...l][0];if(!m||!r||!u){I.classList.add("hidden"),I.innerHTML="";return}let D=r.nodeMap.get(m);if(!D){I.classList.add("hidden");return}let P=u.executions.filter(G=>G.stepId===m||D.kind==="parallel"&&G.stepId.startsWith(`${m}/`)).slice().reverse(),_=new Map((u.run?.activeParallelBranches||[]).map(G=>[G.executionId,G])),ee=u.currentPrompt?.stepId===m&&!u.run?.isTerminal,se=ts[D.kind]||ts.agent,F=Ua(u.run?.spliceHistory),X=F.byStepId.get(m)||(D.subflowDomainId?F.byDomainId.get(D.subflowDomainId):void 0),te=X?`
        <div class="wf-rt-splice-origin">
          <div style="display:flex;align-items:center;gap:5px;flex-wrap:wrap;">
            <span class="tag tag-splice">⚡ 运行期热插桩 v${X.graphVersionBefore}→v${X.graphVersionAfter}</span>
            <span class="tag mono">${a(X.operation)}</span>
            <span class="tag mono">锚点: ${a(X.anchorStepId)}${X.anchorExit?`:${a(X.anchorExit)}`:""}${X.anchorBranch?`@${a(X.anchorBranch)}`:""}</span>
            <span class="tag mono">${a(X.brickRef)}</span>
            ${X.draftId?`<span class="tag tag-warn mono">draft:${a(X.draftId)}</span>`:""}
          </div>
          ${X.reason?`<div class="wf-rt-note" style="margin-top:3px;">原因: ${a(X.reason)}</div>`:""}
          <div class="text-faint" style="font-size:10.5px;margin-top:2px;">
            ${X.actor?`操作者: ${a(X.actor)} · `:""}${a(De(X.createdAtUtc))}
          </div>
        </div>
      `:"",ae=P.length>0?P.map(G=>{let Q=G.startedAtUtc?ze(Math.max(0,((G.endedAtUtc?new Date(G.endedAtUtc).getTime():Date.now())-new Date(G.startedAtUtc).getTime())/1e3)):"-",re=(G.inputTokens||0)+(G.outputTokens||0),ie=G.stepId!==m&&G.stepId.startsWith(`${m}/`)?G.stepId.slice(m.length+1):G.parallelBranchId||"",Z=_.get(G.executionId),ue=yt(G.status);return`
            <div class="wf-rt-attempt">
              <div class="wf-rt-attempt-head">
                ${ie?`<span class="tag tag-wf mono">⑂ ${a(ie)}</span>`:""}
                <span class="tag">#${G.globalAttempt}${G.loopIteration>0?` / 环#${G.loopIteration}`:""}</span>
                <span class="tag ${ue.cls}">${ue.icon} ${a(ue.label)}</span>
                ${G.adapterName?`<span class="tag">${a(G.adapterName)}</span>`:""}
                ${G.model?`<span class="tag mono">${a(G.model)}</span>`:""}
                ${Z?.sessionId?`<span class="tag mono" title="会话 ID: ${a(Z.sessionId)}">sess:${a(Z.sessionId.slice(0,8))}</span>`:""}
                ${G.verdict?`<span class="tag tag-plan">结论: ${a(G.verdict)}</span>`:""}
                ${G.nextStepId?`<span class="tag">→ ${a(G.nextStepId)}</span>`:""}
                <span class="text-faint" style="margin-left:auto;">${a(Q)}${re>0?` · ${ja(re)} tok`:""} · ${a(De(G.startedAtUtc))}</span>
              </div>
              ${G.artifactPath?`
                <div class="wf-rt-artifact">
                  <span>产物:</span>
                  <button type="button" class="btn btn-ghost btn-xs mono" data-open-artifact="${a(G.artifactPath)}">${a(G.artifactPath)}</button>
                </div>
              `:""}
              ${G.summary?`<div class="wf-rt-note">${a(G.summary)}</div>`:""}
              ${G.error?`<div class="wf-rt-note is-err">${a(G.error)}</div>`:""}
            </div>
          `}).join(""):'<div class="text-faint" style="font-size:11.5px;">该步骤尚未产生执行记录。</div>',pe=ee&&(u.currentPrompt?.fullPrompt||u.currentPrompt?.prompt)?`
        <details class="wf-rt-prompt-box">
          <summary>查看当前步骤 Prompt</summary>
          <pre class="wf-local-prompt-pre">${a(u.currentPrompt.fullPrompt||u.currentPrompt.prompt||"")}</pre>
        </details>
      `:"";I.classList.remove("hidden"),I.innerHTML=`
      <div class="wf-rt-detail-head">
        <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
          <span>${se.icon}</span>
          <strong>${a(D.label)}</strong>
          <code class="text-muted">${a(D.id)}</code>
          <span class="tag">${a(se.label)}</span>
          ${X?`<span class="tag tag-splice">⚡ Splice v${X.graphVersionAfter}</span>`:""}
        </div>
        <button type="button" class="btn btn-ghost btn-xs" id="${n}_closeRtDetail">收起</button>
      </div>
      ${te}
      <div class="wf-rt-attempts">${ae}</div>
      ${pe}
    `,I.querySelector(`#${n}_closeRtDetail`)?.addEventListener("click",()=>{l.clear(),y(),I.classList.add("hidden")}),I.querySelectorAll("[data-open-artifact]").forEach(G=>{G.onclick=()=>{let Q=G.dataset.openArtifact||"";Q&&(u?.onOpenArtifact?u.onOpenArtifact(Q):Ne(Q,"已复制产物路径"))}})},d=m=>{r=qa(m,s),L.setAttribute("width",String(r.width)),L.setAttribute("height",String(r.height)),L.setAttribute("viewBox",`0 0 ${r.width} ${r.height}`),v.style.width=`${r.width}px`,v.style.height=`${r.height}px`;let D=u?.run&&!u.run.isTerminal?u.run.currentStepId:null,P=u?.executions[u.executions.length-1],_=Ua(u?.run?.spliceHistory),ee=r.subflowBoxes.map(F=>{let X=_.byDomainId.get(F.domainId),te=X?" is-spliced-subflow":"",ae=X?`⚡[v${X.graphVersionAfter} Splice] `:"";return`
      <g class="wf-subflow-group${te}">
        <rect class="wf-subflow-box" x="${F.x}" y="${F.y}" width="${F.w}" height="${F.h}" rx="10" ry="10"></rect>
        <text class="wf-subflow-label" x="${F.x+10}" y="${F.y+16}">${ae}⧉ ${a(F.domainId)} (${a(F.subflowRef)})</text>
      </g>
    `}).join(""),se=r.edges.map(F=>{let X=F.id===g,te=!!(D&&(F.to===D&&P?.stepId===F.from||F.from===D)),ae=F.isLoopEdge?`${n}_arr_loop`:F.isFail?`${n}_arr_fail`:F.isHappy?`${n}_arr_happy`:`${n}_arr_def`,pe=["wf-edge-group",F.isLoopEdge?"is-loop":"",F.isFail?"is-fail":"",F.isHappy?"is-happy":"",X?"is-selected":"",te?"is-runtime-active":""].filter(Boolean).join(" "),G=F.isLoopEdge&&F.maxIterations?`${F.label||"回环"} ≤${F.maxIterations}`:F.label,Q=F.startsNewRound?`${G?`${G} · `:""}↻新轮`:G,re=Q?Math.max(32,Q.length*10+14):0,Y=Q?`<g class="wf-edge-label-g" transform="translate(${F.labelX.toFixed(1)}, ${F.labelY.toFixed(1)})">
             <rect class="wf-edge-label-bg" x="${(-re/2).toFixed(1)}" y="-9" width="${re}" height="18" rx="9"></rect>
             <text class="wf-edge-label-txt" text-anchor="middle" dominant-baseline="central">${a(Q)}</text>
           </g>`:"";return`
        <g class="${pe}" data-edge-id="${a(F.id)}">
          <path class="wf-edge-path" d="${F.path}" marker-end="url(#${ae})"></path>
          <path class="wf-edge-hit" d="${F.path}"></path>
          ${Y}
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
      ${ee}
      ${se}
      <path class="wf-edge-draft hidden" id="${n}_draftPath" d=""></path>
    `,N.innerHTML=r.nodes.map(F=>{let X=ts[F.kind]||ts.agent,te=l.has(F.id),ae=u?nr(F,u):null,pe=_.byStepId.get(F.id)||(F.subflowDomainId?_.byDomainId.get(F.subflowDomainId):void 0),G=[];if(pe){let Z=`运行期热插桩 v${pe.graphVersionBefore}→v${pe.graphVersionAfter} · ${pe.operation} @ ${pe.anchorStepId}${pe.reason?` · ${pe.reason}`:""}`;G.push(`<span class="wf-chip wf-chip-splice" title="${a(Z)}">⚡ Splice v${pe.graphVersionAfter}</span>`)}if(F.kind==="agent"&&F.model&&G.push(tr(F.model)),F.skills&&F.skills.length>0){let Z=F.skills.slice(0,2).map(ue=>ue.replace(/^(repo|global|user|builtin):/i,""));for(let ue of Z)G.push(`<span class="wf-chip wf-chip-skill" title="Skill: ${a(ue)}">${a(ue)}</span>`);F.skills.length>2&&G.push(`<span class="wf-chip wf-chip-skill">+${F.skills.length-2}</span>`)}F.exitCheckCount&&F.exitCheckCount>0&&G.push(`<span class="wf-chip wf-chip-check" title="确定性门禁检查数">✓${F.exitCheckCount}</span>`),F.verifyMode&&G.push(`<span class="wf-chip">${a(F.verifyMode)}</span>`),F.publishMode&&G.push(`<span class="wf-chip wf-chip-branch">${a(F.publishMode)}</span>`),F.deliverMode&&G.push(`<span class="wf-chip wf-chip-branch">${a(F.deliverMode)}</span>`),F.kind==="parallel"&&F.joinMode&&G.push(`<span class="wf-chip wf-chip-join" title="并行汇合策略">join:${a(F.joinMode)}</span>`),ae?.parallelSummary&&G.push(`<span class="wf-chip wf-chip-tel" title="并行分支进度">${a(ae.parallelSummary)}</span>`),F.checkpoint&&G.push(`<span class="wf-chip wf-chip-cp" title="检查点策略: ${a(F.checkpoint)}">📌 ${a(F.checkpoint)}</span>`),F.includeDiff&&G.push(`<span class="wf-chip wf-chip-diff" title="自动注入 Diff: ${a(F.includeDiff)}">Δ ${a(F.includeDiff)}</span>`),F.resourceLock&&G.push(`<span class="wf-chip wf-chip-lock" title="宿主资源锁: ${a(F.resourceLock)}">🔒 ${a(F.resourceLock)}</span>`),F.targetBranch&&G.push(`<span class="wf-chip wf-chip-branch" title="目标分支">⎇ ${a(F.targetBranch)}</span>`),F.uses&&G.push(`<span class="wf-chip wf-chip-subflow" title="${a(F.uses)}">uses:${a(F.uses.replace(/^(builtin|global|repo):/i,""))}</span>`),F.when&&G.push(`<span class="wf-chip" title="when: ${a(F.when)}">when</span>`),F.maxIterations&&!ae?.loopText&&G.push(`<span class="wf-chip wf-chip-loop" title="最大循环次数">↺≤${F.maxIterations}</span>`),ae?.loopText&&G.push(`<span class="wf-chip wf-chip-loop">${a(ae.loopText)}</span>`),ae?.telemetryText&&G.push(`<span class="wf-chip wf-chip-tel">${a(ae.telemetryText)}</span>`);let Q="";F.kind==="parallel"&&(ae?.parallelBranches&&ae.parallelBranches.length>0?Q=`<div class="wf-parallel-branches">${ae.parallelBranches.map(Z=>`
            <div class="wf-parallel-branch-row ${Z.cls}" title="${a(`${Z.compiledId}${Z.sessionId?` · 会话 ${Z.sessionId}`:""}${Z.verdict?` · 结论 ${Z.verdict}`:""}`)}">
              <span class="wf-parallel-branch-dot">${Z.icon}</span>
              <span class="wf-parallel-branch-name mono">${a(Z.branchId)}</span>
              ${Z.verdict?`<span class="wf-parallel-branch-meta">${a(Z.verdict)}</span>`:Z.model?`<span class="wf-parallel-branch-meta">${a(Z.model.length>10?`${Z.model.slice(0,9)}…`:Z.model)}</span>`:""}
            </div>
          `).join("")}</div>`:F.parallelBranches&&F.parallelBranches.length>0&&(Q=`<div class="wf-parallel-branches">${F.parallelBranches.map(Z=>`
            <div class="wf-parallel-branch-row" title="${a(`${Z.id}${Z.title?` (${Z.title})`:""}${Z.model?` · ${Z.model}`:""}`)}">
              <span class="wf-parallel-branch-dot">⑂</span>
              <span class="wf-parallel-branch-name mono">${a(Z.id)}</span>
              ${Z.model?`<span class="wf-parallel-branch-meta">${a(Z.model.length>10?`${Z.model.slice(0,9)}…`:Z.model)}</span>`:""}
            </div>
          `).join("")}</div>`));let re=[];for(let Z of F.escapeBadges)re.push(`<span class="wf-esc-badge is-${Z.kind}" title="${a(Z.label)}">⚡ ${a(Z.label)}</span>`);for(let Z of F.danglingEdges)re.push(`<span class="wf-esc-badge is-dangling" title="外部悬空边，请在右侧检查器重新连接">⚠ 待连线 (原→${a(Z.originalTarget)})</span>`);let Y=t.mode==="studio"&&!o?`<div class="wf-node-ports">
             ${er(F.kind).map(Z=>`<button type="button" class="wf-port ${Z.cls}" data-port-from="${a(F.id)}" data-port-kind="${a(Z.portKind)}" title="拖拽连线：${a(Z.label)}">●</button>`).join("")}
           </div>`:"";return`
        <div class="${["wf-node-card",X.cls,te?"is-selected":"",F.isEntry?"is-entry":"",F.errorCount>0?"has-error":"",pe?"is-spliced-node":"",ae?ae.statusCls:"",ae?.isCurrent?"is-current-step":""].filter(Boolean).join(" ")}" data-step-id="${a(F.id)}" style="left:${F.x}px;top:${F.y}px;width:${F.w}px;min-height:${F.h}px;">
          <div class="wf-node-head">
            <span class="wf-node-icon">${ae?ae.statusIcon:X.icon}</span>
            <span class="wf-node-title" title="${a(F.label)}">${a(F.label)}</span>
            ${F.isEntry?'<span class="wf-node-entry-dot" title="入口步骤">IN</span>':""}
            ${F.errorCount>0?`<span class="wf-node-err-dot" title="${F.errorCount} 个校验错误">!${F.errorCount}</span>`:""}
          </div>
          <div class="wf-node-id mono">${a(F.id)} <span class="wf-node-kind-lbl">· ${a(X.label)}</span></div>
          ${G.length>0?`<div class="wf-node-chips">${G.join("")}</div>`:""}
          ${Q}
          ${re.length>0?`<div class="wf-node-alerts">${re.join("")}</div>`:""}
          ${Y}
        </div>
      `}).join(""),N.querySelectorAll(".wf-node-card").forEach(F=>{let X=F.dataset.stepId||"";F.addEventListener("mouseenter",()=>{W=X,T()}),F.addEventListener("mouseleave",()=>{W===X&&(W=null,T())}),F.addEventListener("click",te=>{te.stopPropagation(),g=null,t.mode==="studio"&&(te.shiftKey||te.ctrlKey||te.metaKey)?l.has(X)?l.delete(X):l.add(X):l=new Set([X]),y(),B()}),F.addEventListener("dblclick",te=>{te.stopPropagation(),t.onNodeDoubleClick?.(X)})}),N.querySelectorAll(".wf-port").forEach(F=>{F.addEventListener("pointerdown",X=>{X.stopPropagation(),X.preventDefault();let te=F.dataset.portFrom||"",ae=F.dataset.portKind||"next",pe=U(X.clientX,X.clientY);w="connect",C={stepId:te,portKind:ae,x:pe.x,y:pe.y},h.classList.add("is-connecting")})}),L.querySelectorAll("g[data-edge-id]").forEach(F=>{F.addEventListener("click",X=>{X.stopPropagation();let te=F.dataset.edgeId||null;l.clear(),g=g===te?null:te,y(),B()})}),O(),t.mode==="runtime"&&H()},p=m=>{m.preventDefault();let D=m.deltaY<0?1.12:1/1.12;K(D,{x:m.clientX,y:m.clientY})},k=m=>{if(m.button!==0&&m.button!==1)return;let D=m.target;if(!(D?.closest(".wf-node-card")||D?.closest(".wf-runtime-mini-controls")||D?.closest(".wf-edge-floating-bar")))if(A={x:m.clientX,y:m.clientY},t.mode==="studio"&&(m.shiftKey||i==="select")&&m.button===0){w="marquee",x.classList.remove("hidden");let P=h.getBoundingClientRect();x.style.left=`${m.clientX-P.left}px`,x.style.top=`${m.clientY-P.top}px`,x.style.width="0px",x.style.height="0px"}else w="pan",M={tx:f.tx,ty:f.ty},h.classList.add("is-panning")},V=m=>{if(!(!w||b)){if(w==="pan")f.tx=M.tx+(m.clientX-A.x),f.ty=M.ty+(m.clientY-A.y),O();else if(w==="marquee"){let D=h.getBoundingClientRect(),P=Math.min(A.x,m.clientX)-D.left,_=Math.min(A.y,m.clientY)-D.top,ee=Math.abs(m.clientX-A.x),se=Math.abs(m.clientY-A.y);x.style.left=`${P}px`,x.style.top=`${_}px`,x.style.width=`${ee}px`,x.style.height=`${se}px`}else if(w==="connect"&&C){let D=U(m.clientX,m.clientY),P=L.querySelector(`#${n}_draftPath`);if(P){P.classList.remove("hidden");let _=C.x,ee=C.y,se=(D.x-_)*.45,F=(D.y-ee)*.45,X=s==="TD"?`M ${_} ${ee} C ${_} ${ee+F}, ${D.x} ${D.y-F}, ${D.x} ${D.y}`:`M ${_} ${ee} C ${_+se} ${ee}, ${D.x-se} ${D.y}, ${D.x} ${D.y}`;P.setAttribute("d",X)}}}},q=m=>{if(!w||b)return;let D=w;if(w=null,h.classList.remove("is-panning","is-connecting"),D==="pan")Math.hypot(m.clientX-A.x,m.clientY-A.y)<5&&(l.size>0||g)&&(l.clear(),g=null,y(),B());else if(D==="marquee"){if(x.classList.add("hidden"),r){let P=U(Math.min(A.x,m.clientX),Math.min(A.y,m.clientY)),_=U(Math.max(A.x,m.clientX),Math.max(A.y,m.clientY)),ee=m.shiftKey?new Set(l):new Set;for(let se of r.nodes)se.x<_.x&&se.x+se.w>P.x&&se.y<_.y&&se.y+se.h>P.y&&ee.add(se.id);l=ee,g=null,y(),B()}}else if(D==="connect"&&C){let P=L.querySelector(`#${n}_draftPath`);P&&P.classList.add("hidden");let ee=document.elementFromPoint(m.clientX,m.clientY)?.closest(".wf-node-card")?.dataset.stepId;ee&&ee!==C.stepId&&t.onConnectPort?.(C.stepId,C.portKind,ee),C=null}};return h.addEventListener("wheel",p,{passive:!1}),h.addEventListener("pointerdown",k),window.addEventListener("pointermove",V),window.addEventListener("pointerup",q),e.querySelectorAll("[data-rt-act]").forEach(m=>{m.onclick=D=>{D.stopPropagation();let P=m.dataset.rtAct;P==="fit"?z():P==="zoomIn"?K(1.18):P==="zoomOut"&&K(1/1.18)}}),{render(m,D={}){D.direction&&(s=D.direction),D.readOnly!==void 0&&(o=D.readOnly),D.selectedStepIds!==void 0&&(l=new Set(D.selectedStepIds)),D.selectedEdgeId!==void 0&&(g=D.selectedEdgeId),D.runtimeOverlay!==void 0&&(u=D.runtimeOverlay),d(m),D.fitIfFirst&&!c&&window.requestAnimationFrame(()=>{b||z()})},setInteractionTool(m){i=m,h.classList.toggle("is-select-tool",m==="select")},fitToView:z,zoomBy(m){K(m)},centerOnNodes:$,getViewport(){return{...f}},setViewport(m){f={...m},c=!0,O()},getLayout(){return r},destroy(){b=!0,h.removeEventListener("wheel",p),h.removeEventListener("pointerdown",k),window.removeEventListener("pointermove",V),window.removeEventListener("pointerup",q)}}}function sr(e){let t=new Map,n=e?.run?.spliceHistory;if(!Array.isArray(n))return t;for(let s of n)if(s&&(s.insertedEntryStepId&&t.set(s.insertedEntryStepId,s),Array.isArray(s.insertedStepIds)))for(let o of s.insertedStepIds)o&&t.set(o,s);return t}function ar(e){let t=e?.run;if(!t)return"";let n=Array.isArray(t.spliceHistory)?t.spliceHistory:[],s=Math.max(1,t.graphVersion??1);if(n.length===0&&s<=1)return"";let o=n.slice().reverse().map(i=>{let r=`${i.anchorStepId}${i.anchorExit?`:${i.anchorExit}`:""}${i.anchorBranch?`@${i.anchorBranch}`:""}`,l=(i.insertedStepIds||[]).map(g=>`<button type="button" class="btn btn-ghost btn-xs mono" data-focus-splice-step="${a(g)}" title="在拓扑图中定位此热插桩节点">${a(g)}</button>`).join("");return`
      <div class="wf-splice-row">
        <div class="wf-splice-row-head">
          <span class="tag tag-splice mono">⚡ v${i.graphVersionBefore}→v${i.graphVersionAfter}</span>
          <span class="tag tag-wf mono">${a(i.operation)}</span>
          <span class="tag mono" title="插桩锚点">锚点: ${a(r)}</span>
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
      <div class="wf-splice-list">${o||'<div class="text-faint" style="font-size:11px;">暂无插桩明细</div>'}</div>
    </div>
  `}function or(e,t,n){let s=Array.isArray(t?.executions)?t.executions:[],o=sr(t),i=new Map;for(let c of s)i.set(c.stepId,c);let r=[];if(n?.nodes?.length)for(let c of n.nodes)r.push({id:c.id,label:c.label||c.id,kind:c.kind||"step",parallelBranchIds:c.parallelBranchIds});else{let c=new Set;for(let f of s)f.stepId.includes("/")&&c.has(f.stepId.split("/")[0])||c.has(f.stepId)||(c.add(f.stepId),r.push({id:f.stepId,label:f.stepId,kind:f.stepKind}));t?.run?.currentStepId&&!c.has(t.run.currentStepId)&&r.push({id:t.run.currentStepId,label:t.run.currentStepId,kind:"step"})}if(r.length===0)return`
      <div class="text-muted" style="font-size:12px;">
        ${e.workflowRunId?"正在加载工作流步骤进度…":"工作流已绑定，等待调度器启动工作流实例后展示步骤进度。"}
      </div>
    `;let l=t?.run?.currentStepId||"",g=t?.run?.status||(e.status==="Queued"?"Pending":e.status);return`<div class="wf-progress-strip">${r.map((c,f)=>{let h=i.get(c.id),v=l===c.id,L=h?.status||"Pending";v&&e.status==="Waiting"&&e.waitKind==="WorkflowApproval"?L="WaitingApproval":v&&g==="WaitingVerify"?(!h||h.status==="Pending"||h.status==="Running"||h.status==="WaitingVerify")&&(L="WaitingVerify"):v&&g==="WaitingMerge"?(!h||h.status==="Pending"||h.status==="Running"||h.status==="WaitingMerge")&&(L="WaitingMerge"):v&&(g==="Running"||e.status==="Running")&&(!h||h.status==="Pending"||h.status==="Running")&&(L="Running");let N=yt(L),x=h&&(h.globalAttempt>1||h.loopIteration>0)?`<span class="wf-step-iter">#${h.globalAttempt}${h.loopIteration>0?`/L${h.loopIteration}`:""}</span>`:"",E="";if(c.kind.toLowerCase()==="parallel"){let A=c.parallelBranchIds?.length?c.parallelBranchIds:[...new Set(s.filter(M=>M.stepId.startsWith(`${c.id}/`)).map(M=>M.stepId))];A.length>0&&(E=`<span class="wf-step-iter">⑂${A.filter(C=>{let W=i.get(C);return W&&(W.status==="Completed"||W.status==="Done"||W.status==="Skipped")}).length}/${A.length}</span>`)}let I=o.get(c.id),w=I?`<span class="wf-step-iter wf-step-splice-badge" title="${a(`运行期热插桩 v${I.graphVersionAfter} · ${I.operation}`)}">⚡v${I.graphVersionAfter}</span>`:"";return`
      ${f>0?'<span class="wf-step-arrow" aria-hidden="true">→</span>':""}
      <div class="wf-step-pill ${N.cls}${v?" is-current":""}${I?" is-spliced-step":""}" title="${a(`${c.id} (${c.kind}) · ${N.label}${I?` · Splice v${I.graphVersionAfter}`:""}`)}">
        <span class="wf-step-icon">${N.icon}</span>
        <span class="wf-step-name">${a(c.label)}</span>
        <span class="wf-step-kind">${a(c.kind)}</span>
        ${w}
        ${E}
        ${x}
      </div>
    `}).join("")}</div>`}function ir(e){if(!e?.run)return"";let t=e.run.activeParallelBranches||[],n=e.run.currentStepId||"",s=Array.isArray(e.executions)?e.executions:[],o=n?s.filter(r=>r.stepId.startsWith(`${n}/`)):[];return t.length===0&&o.length===0?"":`
    <div class="wf-parallel-active-strip">
      <span class="text-muted" style="font-size:11px;font-weight:600;">并行分支状态：</span>
      ${(t.length>0?t.map(r=>{let l=yt(r.status);return`<span class="tag ${l.cls}" title="${a(`${r.compiledBranchId}${r.sessionId?` · 会话 ${r.sessionId}`:""}${r.error?` · ${r.error}`:""}`)}">${l.icon} ⑂ ${a(r.branchId)}${r.model?` (${a(r.model)})`:""}${r.sessionId?` · ${a(r.sessionId.slice(0,6))}`:""}</span>`}):o.map(r=>{let l=yt(r.status),g=r.stepId.slice(n.length+1);return`<span class="tag ${l.cls}" title="${a(`${r.stepId} · ${l.label}`)}">${l.icon} ⑂ ${a(g)}${r.model?` (${a(r.model)})`:""}${r.verdict?` · ${a(r.verdict)}`:""}</span>`})).join("")}
    </div>
  `}function rr(e,t){if(!e?.run)return"";let n=Object.entries(e.run.loopDomainIterations||{}),s=Array.isArray(t?.loopBoundaries)?t.loopBoundaries:[],o=Array.isArray(e.executions)?e.executions:[],i=n.map(([l,g])=>{let u=s.find(f=>f.loopKey===l||f.subflowDomainId===l||f.stepId===l),c=u?` / ${u.maxIterations} (超限→${u.onMaxIterations})`:"";return`<span class="tag tag-wf" title="循环域 ${a(l)}">🔁 ${a(l)}: ${g}${a(c)}</span>`});if(i.length===0&&o.length===0)return"";let r=o.slice(-12).reverse().map(l=>{let g=yt(l.status),u=l.transitionEdgeKind?`边:${l.transitionEdgeKind}`:"",c=l.verdict?`结论:${l.verdict}`:"",f=l.nextStepId?`→ ${l.nextStepId}`:"",h=l.loopIteration>0?`循环#${l.loopIteration}`:`第${l.globalAttempt}次`,v=l.error||l.summary||"",L=l.endedAtUtc?ze(Math.max(0,(new Date(l.endedAtUtc).getTime()-new Date(l.startedAtUtc).getTime())/1e3)):"进行中";return`
      <div class="wf-exec-row">
        <span class="wf-exec-badge ${g.cls}">${g.icon} ${a(l.stepId)}</span>
        <span class="tag">${a(l.stepKind)}</span>
        <span class="tag">${a(h)}</span>
        ${u?`<span class="tag tag-plan">${a(u)}</span>`:""}
        ${c?`<span class="tag">${a(c)}</span>`:""}
        ${f?`<span class="tag">${a(f)}</span>`:""}
        <span class="text-faint wf-exec-dur">${a(L)}</span>
        ${v?`<div class="wf-exec-note">${a(v)}</div>`:""}
      </div>
    `}).join("");return`
    <div class="wf-loop-box">
      <div class="wf-loop-head">
        <strong>执行与循环轮次记录</strong>
        <div class="wf-loop-domains">${i.join(" ")||'<span class="text-faint">暂无有界循环迭代</span>'}</div>
      </div>
      ${r?`<div class="wf-exec-list">${r}</div>`:""}
    </div>
  `}function Rt(e,t,n,s,o){let i=document.getElementById("detailSlotWorkflow");if(!i)return;let r=e.detail.task;if(!(r.executionMode==="Workflow"||!!(r.workflowId||r.workflowRunId))){fn(),i.innerHTML="",delete i.dataset.wfSig;return}let g=r.workflowRunId||"",u=g?J.workflowRunCache.get(g):void 0,c=g?J.workflowAnalyticsCache.get(g):void 0,f=g?J.workflowAnalyticsError.get(g):void 0,h=Array.isArray(u?.executions)?u.executions:[],v=r.workflowId?J.workflowPreviewCache.get(r.workflowId):void 0,L=u?.graphPreview||v?.preview||null,N=r.status==="Waiting"&&r.waitKind==="WorkflowApproval",x=g?_t(g,u):"",I=(x?J.workflowApprovalCache.get(x):void 0)||u?.pendingApproval||null,w=x?J.workflowApprovalError.get(x):void 0,A=u?.maxTotalSteps||L?.maxTotalSteps||50,M=Math.max(1,u?.run?.graphVersion??1),C=u?.run?.spliceCount??u?.run?.spliceHistory?.length??0,W=JSON.stringify({taskId:r.id,status:r.status,waitKind:r.waitKind,waitReason:r.waitReason,workflowId:r.workflowId,runId:g,runStatus:u?.run?.status,currentStepId:u?.run?.currentStepId,currentExecutionId:u?.run?.currentExecutionId,currentRound:u?.run?.currentRound,graphVersion:M,spliceCount:C,budgetExceeded:u?.run?.budgetExceededTriggered,activeBranches:u?.run?.activeParallelBranches?.map(y=>`${y.branchId}:${y.status}:${y.sessionId||""}`),totalSteps:u?.run?.totalStepsExecuted,maxSteps:A,execLen:h.length,lastExec:h[h.length-1]?.status,lastExecUpdated:h[h.length-1]?.endedAtUtc,previewNodeCount:L?.nodes?.length??0,hasLivePreview:!!u?.graphPreview?.nodes?.length,approvalStep:I?.stepId,approvalNonce:I?.approvalNonce||"",requireNoteOnReject:!!I?.requireNoteOnReject,approvalErr:w,analyticsRounds:c?.rounds?.length??-1,analyticsTokens:c?`${c.totalInputTokens}:${c.totalOutputTokens}:${c.totalCachedTokens}:${c.totalEstimatedCostUsd}`:"",analyticsErr:f||"",viewMode:J.detailWfViewMode});if(i.dataset.wfSig===W)return;let b=document.getElementById("wfApprovalNote");b&&g&&J.workflowApprovalDraftByRun.set(g,b.value),fn(),i.dataset.wfSig=W;let O="";if(N&&g){let y=I?.approvalNonce||"",H=I?.prompt||r.waitReason||"工作流执行至人工审批关卡，请审阅当前产物的质量与范围后决定批准继续或驳回修改。",d=J.workflowApprovalDraftByRun.get(g)||"";O=`
      <div class="wf-approval-card">
        <div class="wf-approval-head">
          <span class="wf-approval-title">⚠ 工作流人工审批关卡</span>
          <span class="action-bar" style="gap:4px;">
            <span class="tag tag-warn">${a(I?.stepId||u?.run?.currentStepId||"approval")}</span>
            ${I?.requireNoteOnReject?'<span class="tag tag-warn">驳回必填说明</span>':""}
          </span>
        </div>
        <div class="wf-approval-prompt">${a(H)}</div>
        <textarea id="wfApprovalNote" rows="2" placeholder="${I?.requireNoteOnReject?"填写审批意见（驳回时必须填写原因说明）...":"填写审批意见或驳回修改指导（驳回时建议填写原因）..."}">${a(d)}</textarea>
        <div class="action-bar" style="justify-content:space-between;align-items:center;">
          <span class="text-faint" style="font-size:11px;">
            ${y?"审批凭证已就绪，点击批准或驳回将立即驱动工作流推进。":w?`获取审批凭证失败：${a(w)}`:"正在通过安全通道获取审批凭证 (approvalNonce)…"}
          </span>
          <div class="action-bar">
            ${y?"":'<button type="button" class="btn btn-sm" id="actWfRefreshApproval">刷新审批凭证</button>'}
            <button type="button" class="btn btn-danger btn-sm" id="actWfReject" ${y?"":"disabled"}>✕ 驳回</button>
            <button type="button" class="btn btn-success btn-sm" id="actWfApprove" ${y?"":"disabled"}>✓ 批准并继续</button>
          </div>
        </div>
      </div>
    `}let U=u?.run?.totalStepsExecuted??0,z=u?.run?.status||(r.workflowRunId?"加载中…":"待启动"),K=u?.run?.currentRound??(c?.rounds?.length||0),$=!!L?.nodes?.length,B=$&&J.detailWfViewMode==="graph",S=u?.run?C>0?`<span class="tag tag-splice mono" title="运行期已发生 ${C} 次热插桩">⚡ v${M} · ${C} Splice</span>`:`<span class="tag mono" title="编译图版本">v${M}</span>`:"",T=g?Yn(c,{loading:!c&&!f,error:f,refreshBtnId:"actWfRefreshAnalytics",budgetExceededTriggered:u?.run?.budgetExceededTriggered}):"";if(i.innerHTML=`
    ${O}
    <div class="section wf-panel-section">
      <div class="section-head">
        <h3>工作流执行进度</h3>
        <div class="action-bar" style="gap:6px;">
          <span class="text-muted" style="font-size:11.5px;">
            <code>${a(r.workflowId||"Workflow")}</code>
            ${S}
            · 状态 <strong>${a(z)}</strong>
            · 步数 ${U}/${A}
            ${K>0?` · 轮次 <strong>R${K}</strong>`:""}
            ${u?.run?.currentStepId?` · 当前 <code>${a(u.run.currentStepId)}</code>`:""}
          </span>
          ${$?`<button type="button" class="btn btn-xs" id="actWfToggleViewMode" title="切换交互式运行态图与精简步骤条">${B?"精简条":"图视图"}</button>`:""}
        </div>
      </div>
      ${B?'<div id="detailWfGraphHost"></div>':or(r,u,L)}
      ${ir(u)}
      ${ar(u)}
      ${rr(u,L)}
      ${T}
    </div>
  `,document.getElementById("actWfToggleViewMode")?.addEventListener("click",()=>{J.detailWfViewMode=J.detailWfViewMode==="graph"?"strip":"graph",delete i.dataset.wfSig,Rt(e,t,n,s,o)}),document.getElementById("actWfRefreshAnalytics")?.addEventListener("click",()=>{g&&(J.workflowAnalyticsLastFetchAt.delete(g),J.workflowAnalyticsError.delete(g),t.getWorkflowAnalytics({runId:g,includeRounds:!0}).then(y=>{J.workflowAnalyticsCache.set(g,y),J.workflowAnalyticsLastFetchAt.set(g,Date.now()),J.mountedTaskId===r.id&&(delete i.dataset.wfSig,Rt(e,t,n,s,o))}).catch(y=>{J.workflowAnalyticsError.set(g,y.message),J.mountedTaskId===r.id&&(delete i.dataset.wfSig,Rt(e,t,n,s,o))}))}),B&&L){let y=document.getElementById("detailWfGraphHost");y&&(J.detailRuntimeCanvas=vn(y,{mode:"runtime",direction:"LR",readOnly:!0}),J.detailRuntimeCanvas.render(en(L),{direction:"LR",readOnly:!0,fitIfFirst:!0,runtimeOverlay:{run:u?.run,executions:h,currentPrompt:u?.currentPrompt,isApprovalWait:N,onOpenArtifact:H=>{n.onOpenDocument({taskId:r.id,taskTitle:r.title,relativePath:H,mode:"preview"})}}}))}if(i.querySelectorAll("[data-focus-splice-step]").forEach(y=>{y.onclick=()=>{let H=y.dataset.focusSpliceStep;H&&(J.detailWfViewMode!=="graph"&&$&&(J.detailWfViewMode="graph",delete i.dataset.wfSig,Rt(e,t,n,s,o)),J.detailRuntimeCanvas?.centerOnNodes([H]))}}),N&&g){let y=document.getElementById("wfApprovalNote");y&&(y.oninput=()=>{J.workflowApprovalDraftByRun.set(g,y.value)});let H=()=>{gn(g);let q=_t(g,J.workflowRunCache.get(g));t.getWorkflowApproval(g).then(m=>{J.workflowApprovalCache.set(q,m),J.workflowApprovalError.delete(q);try{Rt(e,t,n,s,o)}catch(D){R(`刷新工作流视图失败：${D.message}`)}}).catch(m=>{J.workflowApprovalError.set(q,m.message);try{Rt(e,t,n,s,o)}catch{}})},d=document.getElementById("actWfRefreshApproval");d&&(d.onclick=H);let p=async q=>{let m=document.getElementById("actWfApprove"),D=document.getElementById("actWfReject");try{let P=J.workflowRunCache.get(g),_=_t(g,P),ee=J.workflowApprovalCache.get(_)||P?.pendingApproval,se=ee?.approvalNonce;if(!se){R("尚未获取到审批凭证 (approvalNonce)，请稍候或点击刷新审批凭证");return}let F=document.getElementById("wfApprovalNote"),X=F?.value.trim()||void 0;if(!q&&ee?.requireNoteOnReject&&!X){R("该审批步骤要求驳回时必须填写原因说明"),F?.focus();return}m&&(m.disabled=!0),D&&(D.disabled=!0),await t.resolveWorkflowApproval(g,{approved:q,approvalNonce:se,note:X,expectedTaskRevision:r.revision}),J.workflowApprovalDraftByRun.delete(g),gn(g),J.workflowRunLastFetchAt.delete(g),R(q?"已批准工作流审批，工作流将继续推进":"已驳回当前工作流步骤"),await n.onRefresh()}catch(P){await ht(P,{actionLabel:`工作流审批（工单 #${r.id}）`,onRefresh:()=>n.onRefresh()})||R(`工作流审批操作失败：${P.message}`),gn(g),J.workflowRunLastFetchAt.delete(g),H(),m&&(m.disabled=!1),D&&(D.disabled=!1)}},k=document.getElementById("actWfApprove");k&&(k.onclick=()=>{p(!0)});let V=document.getElementById("actWfReject");V&&(V.onclick=()=>{p(!1)})}}async function Va(e,t,n){let s=e.detail.task;if(!(s.executionMode==="Workflow"||!!(s.workflowId||s.workflowRunId)))return;let i=[];if(s.workflowId&&!J.workflowPreviewCache.has(s.workflowId)){let l=`preview:${s.workflowId}`;J.workflowFetchInFlight.has(l)||(J.workflowFetchInFlight.add(l),i.push(t.validateWorkflow(s.workflowId).then(g=>(J.workflowPreviewCache.set(s.workflowId,g),!0)).catch(()=>!1).finally(()=>{J.workflowFetchInFlight.delete(l)})))}let r=!1;if(s.workflowRunId){let l=s.workflowRunId,g=J.workflowRunCache.get(l),u=J.workflowRunLastFetchAt.get(l)||0,c=["Done","Cancelled"].includes(s.status);if(!g||!c&&Date.now()-u>3e3){let x=`run:${l}`;J.workflowFetchInFlight.has(x)||(J.workflowFetchInFlight.add(x),J.workflowRunLastFetchAt.set(l,Date.now()),i.push(t.getWorkflowRun(l).then(E=>{if(!E?.run)return!1;if(J.workflowRunCache.set(l,E),E.run.status!=="WaitingApproval"&&!E.run.waitingApproval)gn(l);else if(E.pendingApproval?.approvalNonce){let I=_t(l,E);J.workflowApprovalCache.set(I,E.pendingApproval),J.workflowApprovalError.delete(I)}return r=!0,!0}).catch(()=>!1).finally(()=>{J.workflowFetchInFlight.delete(x)})))}let h=J.workflowAnalyticsCache.get(l),v=J.workflowAnalyticsLastFetchAt.get(l)||0;if(!h||!c&&Date.now()-v>5e3){let x=`analytics:${l}`;J.workflowFetchInFlight.has(x)||(J.workflowFetchInFlight.add(x),J.workflowAnalyticsLastFetchAt.set(l,Date.now()),i.push(t.getWorkflowAnalytics({runId:l,includeRounds:!0}).then(E=>(J.workflowAnalyticsCache.set(l,E),J.workflowAnalyticsError.delete(l),!0)).catch(E=>(J.workflowAnalyticsError.set(l,E.message),!0)).finally(()=>{J.workflowFetchInFlight.delete(x)})))}if(s.status==="Waiting"&&s.waitKind==="WorkflowApproval"){let x=J.workflowRunCache.get(l),E=_t(l,x),I=!!(x?.pendingApproval?.approvalNonce||J.workflowApprovalCache.get(E)?.approvalNonce),w=`approval:${E}`;!I&&!J.workflowFetchInFlight.has(w)&&(J.workflowFetchInFlight.add(w),i.push(t.getWorkflowApproval(l).then(A=>{let M=_t(l,J.workflowRunCache.get(l));return J.workflowApprovalCache.set(M,A),J.workflowApprovalError.delete(M),!0}).catch(A=>{let M=_t(l,J.workflowRunCache.get(l));return J.workflowApprovalError.set(M,A.message),!0}).finally(()=>{J.workflowFetchInFlight.delete(w)})))}else gn(l)}if(i.length!==0)try{let l=await Promise.all(i);if(J.mountedTaskId!==s.id)return;l.some(Boolean)&&n(r)}catch(l){R(`同步工作流详情失败：${l.message}`)}}function ns(e){if(!e||e.length===0)return null;let t=0,n=0,s=0,o=0;for(let l of e)l.status==="Done"?t++:l.status==="Cancelled"?n++:l.status==="Failed"?s++:o++;let i=e.length-n,r=i>0?Math.round(t*1e3/i)/10:0;return{totalCount:e.length,effectiveTotalCount:i,completedCount:t,cancelledCount:n,activeCount:o,failedCount:s,completionPercent:r}}function ss(e,t){if(!e||e.totalCount<=0)return"";let n=Math.max(0,Math.min(100,Math.round(e.completionPercent))),s=e.effectiveTotalCount>0&&e.completedCount>=e.effectiveTotalCount,o=e.failedCount>0,i=s?"subtask-progress-fill is-done":o?"subtask-progress-fill is-warn":"subtask-progress-fill",r=[`子单完成率 ${e.completedCount}/${e.effectiveTotalCount}（${n}%）`];e.activeCount>0&&r.push(`进行中/待执行 ${e.activeCount}`),e.failedCount>0&&r.push(`需介入 ${e.failedCount}`),e.cancelledCount>0&&r.push(`已撤销 ${e.cancelledCount}`);let l=r.join(" · "),g=o?`<span class="subtask-progress-fail">· ${e.failedCount}失败</span>`:"",u=e.effectiveTotalCount>0?`${e.completedCount}/${e.effectiveTotalCount}`:"0/0";if(t==="tree"||t==="row")return`
      <span class="subtask-progress-inline" title="${a(l)}">
        <span class="subtask-progress-label">子单</span>
        <span class="subtask-progress-track subtask-progress-track-sm">
          <span class="${i}" style="width:${n}%;"></span>
        </span>
        <span class="subtask-progress-text ${s?"is-done":""}">${a(u)} (${n}%)</span>
        ${g}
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
        <span>子单 ${a(u)} ${g}</span>
        <strong class="subtask-progress-pct ${s?"is-done":""}">${n}%</strong>
      </div>
      <div class="subtask-progress-track">
        <div class="${i}" style="width:${n}%;"></div>
      </div>
    </div>
  `}function _a(e){let t=new Map;if(!e)return t;for(let n of e.recentCompleted||[])t.has(n.taskId)||t.set(n.taskId,n);for(let n of e.queued||[])t.set(n.taskId,n);for(let n of e.running||[])t.set(n.taskId,n);return t}function za(e){let t=new Map;if(!e)return t;for(let n of e.queued||[])t.set(n.taskId,n);return t}function Ka(e){return e.kind==="MergeVerify"?"🔀 合并验证":e.kind==="Filtered"?"🧪 定向测试":"🧪 托管测试"}function Ga(e){if(e.status==="Succeeded")return{pct:100,basePct:100,spanPct:0,currentStepEstMs:0};if(e.status==="Queued")return{pct:0,basePct:0,spanPct:0,currentStepEstMs:0};let t=e.plannedSteps||[],n=e.totalStepCount||t.length||0,s=e.completedStepCount||0;if(n<=0)return{pct:e.status==="Running"?28:0,basePct:15,spanPct:70,currentStepEstMs:0};let o=s/n*100,i=1/n*100,l=t.find(u=>u.status==="Running")?.estimatedDurationMs||0;if(e.status==="Running"&&l>0&&e.currentStepStartedAtUtc){let u=Math.max(0,Date.now()-new Date(e.currentStepStartedAtUtc).getTime()),c=Math.min(.95,Math.max(.08,u/l));return{pct:Math.min(97,Math.max(5,Math.round(o+i*c))),basePct:o,spanPct:i,currentStepEstMs:l}}let g=e.status==="Running"&&s<n?s+.35:s;return{pct:Math.max(6,Math.min(97,Math.round(g/n*100))),basePct:o,spanPct:i,currentStepEstMs:l}}function Rn(e,t){if(!e)return"";let n=new Date(e).getTime();if(!Number.isFinite(n))return"";let s=t?new Date(t).getTime():Date.now();return ze(Math.max(0,(s-n)/1e3))}function lr(e){return!e||e.length===0?"":`
    <div class="step-chips">
      ${e.map(t=>{let n=t.status==="Succeeded"?"is-pass":t.status==="Running"?"is-run":t.status==="Failed"?"is-fail":"",s=t.status==="Succeeded"?"✓":t.status==="Running"?"●":t.status==="Failed"?"✕":"○",o=t.overrideMaxCpuCores&&t.overrideMaxCpuCores>0?` ${t.overrideMaxCpuCores}核`:"",i=t.actualDurationMs?` ${Ge(t.actualDurationMs)}`:t.estimatedDurationMs&&t.status!=="Running"?` ~${Ge(t.estimatedDurationMs)}`:"";return`<span class="step-chip ${n}" title="${a(t.command)}">${s} ${a(t.shortLabel)}${a(o)}${a(i)}</span>`}).join("")}
    </div>
  `}function as(e,t,n){if(e){let s=Math.max(1,e.totalStages||8),o=Math.min(s,Math.max(1,e.stageIndex||1)),i=Array.from({length:s},(c,f)=>`<span class="merge-stage-seg ${f+1<o?"is-done":f+1===o?"is-active":""}"></span>`).join(""),r=Rn(e.startedAtUtc),l=e.estimatedRemainingMs&&e.estimatedRemainingMs>0?` · 约剩 ${Ge(e.estimatedRemainingMs)}`:"",g=e.reusedVerifiedRunId?`<div class="test-progress-cmd" style="color:var(--ok);">⚡ 命中已验证结果 ${a(e.reusedVerifiedRunId)}，跳过重跑</div>`:e.detailNote?`<div class="test-progress-cmd">${a(e.detailNote)}</div>`:"",u=n&&n.status==="Running"?Dn(n,"MergeQueued",!0):"";return`
      <div class="test-progress-box is-merge-active">
        <div class="test-progress-head">
          <span>🔀 <strong>正在合入 · ${a(e.stageLabel)}</strong> (${o}/${s})</span>
          <span class="test-progress-meta" data-live-since="${a(e.startedAtUtc)}" data-live-suffix="${a(l)}">${a(r)}${a(l)}</span>
        </div>
        <div class="merge-stage-segs">${i}</div>
        ${g}
      </div>
      ${u}
    `}if(t){let s=t.likelyReusableVerification?'<span style="color:var(--ok);">⚡ 可复用验证</span>':"",o=t.blockedByMergeLock?'<span style="color:var(--warn);">🔒 等待冲突单解锁</span>':t.estimatedWaitMs!==null&&t.estimatedWaitMs!==void 0?t.estimatedWaitMs<=1e3?"即将轮到":`预计等 ~${Ge(t.estimatedWaitMs)}`:"排队等待合入";return`
      <div class="test-progress-box is-queued">
        <div class="test-progress-head">
          <span>⏳ 合并排队 <strong>第 ${t.queuePosition} 位</strong></span>
          <span class="test-progress-meta">${o}</span>
        </div>
        ${s?`<div class="test-progress-cmd">${s}</div>`:""}
      </div>
    `}return""}function Dn(e,t,n=!1){if(!e||(t==="Done"||t==="Cancelled")&&e.status!=="Running"&&e.status!=="Queued")return"";let o=Ka(e);if(e.status==="Running"){let i=Ga(e),r=e.totalStepCount||e.plannedSteps?.length||0,l=Math.min(e.currentStepIndex||(e.completedStepCount||0)+1,Math.max(1,r)),g=r>0?`${l}/${r}`:"执行中",c=e.plannedSteps?.find(x=>x.status==="Running")?.shortLabel||e.currentStepCommand||`预设 ${e.verifyPreset}`,f=e.startedAtUtc||"",h=e.estimatedTotalMs||0,v=Rn(f),L=e.estimatedRemainingMs&&e.estimatedRemainingMs>0?` · 约剩 ${Ge(e.estimatedRemainingMs)}`:"",N=e.kind==="MergeVerify"?"test-progress-fill is-merge":"test-progress-fill is-running";return`
      <div class="test-progress-box is-running" title="${a(`${o} ${g}
当前命令：${e.currentStepCommand||c}`)}">
        <div class="test-progress-head">
          <span>${a(o)} · <strong>${a(c)}</strong> (${a(g)})</span>
          <span class="test-progress-meta"
            data-live-since="${a(f)}"
            data-live-est-ms="${h>0?h:""}">${a(v)}${a(L)}</span>
        </div>
        <div class="subtask-progress-track">
          <div class="${N}"
            style="width:${i.pct}%;"
            data-live-bar-since="${a(e.currentStepStartedAtUtc||f)}"
            data-live-bar-est-ms="${i.currentStepEstMs}"
            data-live-bar-base-pct="${i.basePct.toFixed(1)}"
            data-live-bar-span-pct="${i.spanPct.toFixed(1)}"></div>
        </div>
        ${!n&&e.plannedSteps?.length?lr(e.plannedSteps):""}
      </div>
    `}if(e.status==="Queued"){let i=e.queuePosition>0?`第 ${e.queuePosition} 位`:"排队中",r=e.estimatedRemainingMs!==null&&e.estimatedRemainingMs!==void 0?e.estimatedRemainingMs<=1e3?"即将开跑":`预计等 ~${Ge(e.estimatedRemainingMs)}`:e.kind==="MergeVerify"?"合并高优插队":`预设 ${e.verifyPreset}`;return`
      <div class="test-progress-box is-queued" title="${a(`${o}排队 ${i}`)}">
        <div class="test-progress-head">
          <span>⏳ ${a(o)}排队 <strong>${a(i)}</strong></span>
          <span class="test-progress-meta">${a(r)}</span>
        </div>
      </div>
    `}if(e.status==="Succeeded"){let i=e.reusableForMerge?" · 合并可复用":"",r=Rn(e.startedAtUtc,e.completedAtUtc);return`
      <div class="test-progress-box is-pass" title="${a(e.summary||"托管测试已通过")}">
        <div class="test-progress-head">
          <span>✓ ${a(o)}通过${a(i)}</span>
          <span class="test-progress-meta">${r?a(r):""}</span>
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
    `:""}function Ja(e,t){if(!e&&!t)return"";if(e){let n=Math.max(1,e.totalStages||8),s=Math.min(n,Math.max(1,e.stageIndex||1)),o=Array.from({length:n},(l,g)=>`<span class="merge-stage-seg ${g+1<s?"is-done":g+1===s?"is-active":""}"></span>`).join(""),i=Rn(e.startedAtUtc),r=e.estimatedRemainingMs&&e.estimatedRemainingMs>0?` · 约剩 ${Ge(e.estimatedRemainingMs)}`:"";return`
      <div class="section">
        <div class="section-head">
          <h3>🔀 实时合并进度（阶段 ${s}/${n}）</h3>
          <span class="test-progress-meta" data-live-since="${a(e.startedAtUtc)}" data-live-suffix="${a(r)}">${a(i)}${a(r)}</span>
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
          <span class="test-progress-meta">${t.estimatedWaitMs?`预计等待 ~${Ge(t.estimatedWaitMs)}`:""}</span>
        </div>
        ${t.likelyReusableVerification?'<div class="text-muted" style="color:var(--ok);">⚡ 该工单已有通过的托管测试记录，变基无冲突时可直接跳过重跑验证</div>':""}
      </div>
    </div>
  `}function Qa(e){if(!e)return"";let t=Ka(e),n=Ga(e),s=e.totalStepCount||e.plannedSteps?.length||e.steps?.length||0,o=e.completedStepCount||0,i=Rn(e.startedAtUtc,e.completedAtUtc),r=e.status==="Running"?"执行中":e.status==="Queued"?`排队第 ${e.queuePosition||1} 位`:e.status==="Yielded"?"已让路重排":e.status==="Succeeded"?"已通过":e.status==="Failed"?"未通过":"已取消",l=e.status==="Succeeded"?"test-progress-fill is-done":e.status==="Failed"?"test-progress-fill is-fail":e.kind==="MergeVerify"?"test-progress-fill is-merge":"test-progress-fill is-running",g=e.plannedSteps&&e.plannedSteps.length>0?e.plannedSteps:null,u=g?`
      <div class="test-step-list">
        ${g.map(f=>{let h=f.status==="Succeeded"?"is-pass":f.status==="Running"?"is-run":f.status==="Failed"?"is-fail":"is-pending",v=f.status==="Succeeded"?"✓":f.status==="Running"?"⟳":f.status==="Failed"?"✕":"○",L="";if(f.actualDurationMs)L=`${(f.actualDurationMs/1e3).toFixed(1)}s${f.exitCode!==null&&f.exitCode!==void 0&&f.exitCode!==0?` · exit=${f.exitCode}`:""}`;else if(f.status==="Running"){let N=f.estimatedDurationMs?` / 预计 ~${Ge(f.estimatedDurationMs)}`:"";L=`<span data-live-since="${a(e.currentStepStartedAtUtc||e.startedAtUtc||"")}" data-live-suffix="${a(N)}">进行中${a(N)}</span>`}else f.estimatedDurationMs?L=`预计 ~${Ge(f.estimatedDurationMs)}`:L=f.status==="Skipped"?"已跳过":"待执行";return`
            <div class="test-step-item ${h}" title="${a(f.command)}">
              <span>${v} [${f.index}] <strong>${a(f.shortLabel)}</strong> <span class="text-faint mono">${a(f.command)}</span></span>
              <span class="test-progress-meta">${L}</span>
            </div>
          `}).join("")}
      </div>
    `:(e.steps||[]).length>0?`
        <div class="test-step-list">
          ${e.steps.map((f,h)=>`
            <div class="test-step-item ${f.succeeded?"is-pass":"is-fail"}">
              <span>${f.succeeded?"✓":"✕"} [${h+1}] ${a(f.command)}</span>
              <span class="test-progress-meta">exit=${f.exitCode} · ${(f.durationMs/1e3).toFixed(1)}s</span>
            </div>
          `).join("")}
        </div>
      `:"",c=e.status==="Running"&&e.estimatedRemainingMs?` · 约剩 ${Ge(e.estimatedRemainingMs)}`:e.status==="Queued"&&e.estimatedRemainingMs?` · 预计等待 ~${Ge(e.estimatedRemainingMs)}`:"";return`
    <div class="section">
      <div class="section-head">
        <h3>${a(t)}进度（${a(r)}）</h3>
        <span class="test-progress-meta" ${e.status==="Running"&&e.startedAtUtc?`data-live-since="${a(e.startedAtUtc)}" data-live-est-ms="${e.estimatedTotalMs||""}"`:""}>${a(e.runId)}${i?` · ${a(i)}`:""}${a(c)}</span>
      </div>
      <div class="test-progress-box test-progress-detail">
        <div class="test-progress-head">
          <span>预设：<strong>${a(e.verifyPreset)}</strong>${e.filter?` · Filter：<code>${a(e.filter)}</code>`:""}${s>0?` · 步骤 ${o}/${s}`:""}</span>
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
  `}function Ya(e,t,n,s){if(!e?.detail?.task)throw new Error("工单详情数据不完整");let{detail:o,sessionOpenHint:i}=e,r=o.task,l=document.getElementById("detailBody"),g=r.status==="Waiting"&&r.waitKind==="WorkflowApproval",u=r.status==="Waiting"&&r.waitKind==="HumanAction",c=r.status==="Waiting"&&r.waitKind==="UserPaused",f=document.getElementById("detailId");f.textContent=`#${r.id}`,f.className=`task-key task-key-lg ${r.status==="Failed"?"task-key-err":r.status==="PlanReady"||g||u?"task-key-warn":""}`,f.onclick=()=>Ne(`#${r.id}`,"已复制工单编号");let h=document.getElementById("detailRevision");if(h){let w=r.revision??1;h.textContent=`r${w}`,h.title=`工单乐观并发修订号 r${w}`}let v=document.getElementById("detailStatus");v.textContent=Kn(r.status,r.waitKind),v.className=`status-badge st-${c?"UserPaused":u?"HumanAction":r.status}`,document.getElementById("detailTitle").textContent=r.title;let L=J.mountedTaskId===r.id&&!!l.querySelector("#detailSlotTop");if(!L){fn(),J.lastRenderedHumanSlotKey="",J.mountedTaskId=r.id,l.innerHTML=`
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
    `;let w=J.commitInspectCache.get(r.id);if(w){let A=document.getElementById("commitInspectArea");if(A)try{A.innerHTML=Bs(w)}catch{J.commitInspectCache.delete(r.id)}}try{dr(r.id,t,n)}catch(A){throw J.mountedTaskId=null,A}}let N=l.scrollTop,x=document.getElementById("detailMsgList"),E=x.scrollTop;try{Ps(e,t,n,s,i)}catch(w){throw L||(J.mountedTaskId=null),w}l.scrollTop=N,x.scrollTop=E,document.getElementById("detailDrawer").classList.contains("hidden")&&Re("detailDrawer")}function Ps(e,t,n,s,o){let{detail:i,liveSessionState:r,waiterConnected:l,collabWaiterConnected:g,mergeWaiterConnected:u,pendingMergeRetry:c,isStaleSession:f,sessionActivity:h}=e,v=i.task,L=Array.isArray(i.subtasks)?i.subtasks:[],N=Array.isArray(i.prerequisites)?i.prerequisites:[],x=Array.isArray(i.dependents)?i.dependents:[],E=Array.isArray(i.events)?i.events:[],I=Array.isArray(i.messages)?i.messages:[],w=Array.isArray(i.tags)?i.tags:[],A=Array.isArray(i.stageSpans)?i.stageSpans:[],M=Array.isArray(i.attachments)?i.attachments:[],C=Array.isArray(i.workspaceFiles)?i.workspaceFiles:[],W=Array.isArray(s.schedules)?s.schedules:[],b=v.executionMode==="Manual",O=v.status==="Waiting"&&v.waitKind==="HumanAction",U=v.executionMode==="Workflow"||!!(v.workflowId||v.workflowRunId),z=v.status==="Waiting"&&v.waitKind==="WorkflowApproval",K=v.status==="Waiting"&&v.waitKind==="UserPaused",$=v.workflowRunId?J.workflowRunCache.get(v.workflowRunId):void 0,B=Array.isArray($?.executions)?$.executions:[],T=(B.find(ce=>ce.stepId===$?.run?.currentStepId)||B[B.length-1])?.stepKind,y=U&&($?.run?.status==="WaitingVerify"||h?.kind==="WaitingTest"||T==="Verify"),H=U&&(z||y||$?.run?.status==="WaitingApproval"||T==="Deliver"||T==="Approval"||v.status==="Running"&&!v.sessionId),d=H||K?void 0:r,p=H||K||b?!1:f,k=(H||K||b)&&h&&(h.kind==="SuspectedStale"||h.kind==="SessionNotFound")?void 0:h,V=[];if(["Done","Cancelled"].includes(v.status)||V.push('<button type="button" class="btn btn-sm" id="actEdit">编辑工单</button>'),v.status==="Draft"&&V.push('<button type="button" class="btn btn-primary btn-sm" id="actPublish">发布工单</button>'),v.status==="Queued"&&!b){let ce=N.filter(Lt=>Lt.status!=="Done"&&Lt.status!=="Cancelled"),ut=ce.length>0,Ft=!!s.hibernateActive,kt=Ft?"当前仓库处于休眠冻结中，请先在顶栏点击「恢复全部」后再启动工单":ut?`前置依赖 ${ce.map(Lt=>`#${Lt.taskId}`).join("、")} 尚未完成`:"忽略暂停派发开关，在槽位不满时立即开始执行此工单";V.push(`<button type="button" class="btn btn-primary btn-sm" id="actStartNow" ${ut||Ft?"disabled":""} title="${a(kt)}">▶ 立即开始执行</button>`)}v.status==="Waiting"&&!z&&!K&&!O&&V.push('<button type="button" class="btn btn-warn btn-sm" id="actForceWake">⚡ 强制唤醒会话</button>'),!U&&!b&&v.dispatchMode==="WakeBoundSession"&&["Draft","Blocked","Queued","Failed"].includes(v.status)&&V.push('<button type="button" class="btn btn-sm" id="actSwitchNew">改由新会话启动</button>'),!U&&!b&&v.status==="PlanReady"&&V.push('<button type="button" class="btn btn-success btn-sm" id="actApprove">✓ 批准方案并开干</button>'),!U&&!b&&v.executionMode!=="ExternalSession"&&["Running","Waiting","Failed"].includes(v.status)&&V.push(`<button type="button" class="btn btn-sm" id="actMerge">${v.autoMerge?"手动送入合并队列":"手动标记分支交付"}</button>`),!U&&!b&&["Running","Planning","PlanReady","Waiting","MergeQueued","Failed"].includes(v.status)&&V.push('<button type="button" class="btn btn-success btn-sm" id="actComplete">标记已完成</button>');let q=!H&&!b&&v.executionMode!=="ExternalSession"&&["Running","Planning"].includes(v.status)&&!v.sessionId,m=d==="NotFound";if(!H&&!b&&v.executionMode!=="ExternalSession"&&["Running","Planning","Waiting"].includes(v.status)&&(p||q||m)&&V.push('<button type="button" class="btn btn-warn btn-sm" id="actRequeue">↻ 重置回排队</button>'),v.status==="Failed"||v.status==="Cancelled")if(U&&v.workflowRunId){let ce=J.workflowRetryModeByTask.get(v.id)||"ResumeFailedStep";V.push(`
        <span class="wf-retry-group">
          <select id="wfRetryMode" class="inline-select" title="选择工作流重试模式">
            <option value="ResumeFailedStep" ${ce==="ResumeFailedStep"?"selected":""}>断点续跑失败步骤 (ResumeFailedStep)</option>
            <option value="RestartWorkflow" ${ce==="RestartWorkflow"?"selected":""}>从头重跑整条工作流 (RestartWorkflow)</option>
          </select>
          <button type="button" class="btn btn-primary btn-sm" id="actRetry">↻ 重试工作流</button>
        </span>
      `)}else V.push('<button type="button" class="btn btn-primary btn-sm" id="actRetry">↻ 重新激活</button>');U&&!["Done","Cancelled"].includes(v.status)&&V.push('<button type="button" class="btn btn-danger btn-sm" id="actWorkflowAbort" title="中止工作流运行并撤销该工单（保留现场与日志）">⛔ 强制中止工作流</button>'),V.push('<button type="button" class="btn btn-sm" id="actOpenStorageDir" title="在系统文件管理器中打开此工单的文件空间目录">📂 打开文件空间</button>'),V.push('<button type="button" class="btn btn-sm" id="actCreateSub">+ 派发子单</button>');let P=L.length>0;v.isArchived?(V.push('<button type="button" class="btn btn-sm" id="actUnarchive">📤 取消归档</button>'),P&&V.push(`<button type="button" class="btn btn-sm" id="actUnarchiveTree">📤 恢复含子单(${L.length})</button>`)):(V.push('<button type="button" class="btn btn-sm" id="actArchive">📦 归档</button>'),P&&V.push(`<button type="button" class="btn btn-sm" id="actArchiveTree">📦 归档含子单(${L.length})</button>`));let _=[];v.isArchived&&_.push(`<div class="banner banner-warn">📦 该工单已于 ${De(v.archivedAtUtc)} 归档（已收纳到归档箱，可随时点击上方“取消归档”恢复）。</div>`);let ee=v.status==="Failed"||v.lastError?zn(v.lastError,E):null;v.status==="Failed"&&ee?.isTransientNetwork&&_.push(`<div class="banner banner-warn">🌐 <strong>${a(ee.label)}（区别于代码冲突/验证失败）</strong>：${a(ee.hint)}</div>`),c&&_.push('<div class="banner banner-warn">⏳ 合并/变基验证失败，修复指令已投递回原会话等待接取。</div>');let se=W.filter(ce=>ce.hasOverlapWarning&&ce.lastTaskId===v.id);for(let ce of se)_.push(`<div class="banner banner-err">⚠ ${a(ce.overlapWarningMessage||`该工单尚未完成，已阻塞定时任务「${ce.name}」创建新工单。`)}</div>`);q?_.push('<div class="banner banner-err">⚠ 该工单处于执行中但未绑定有效会话（可能因服务重启或派发中断导致），可点击上方“↻ 重置回排队”或等待自动巡检恢复。</div>'):m?_.push('<div class="banner banner-err">⚠ 检测到该工单关联会话在远端已不存在，可点击上方“↻ 重置回排队”重新拉起会话（原会话记录将保留供归档）。</div>'):p&&_.push('<div class="banner banner-err">⚠ 检测到该工单关联会话已持续空闲，疑似等待人工确认或忘记提交交付，请打开会话查看或点击“↻ 重置回排队”。</div>'),i.unreadMessageCount>0&&!g&&_.push(`<div class="banner banner-warn">✉ 当前有 ${i.unreadMessageCount} 条未读信箱消息（将在目标会话调用看板工具或交卷前送达）。</div>`);let F=s.activeMerge&&s.activeMerge.taskId===v.id?s.activeMerge:null,X=v.status==="MergeQueued"||F?Ja(F,s.mergeQueueEntry):"",te=Qa(e.latestTestRun);document.getElementById("detailSlotTop").innerHTML=`
    <div class="action-bar">${V.join("")}</div>
    ${_.join("")}
    ${X}
    ${te}
  `,Zn(e,t,n,s,o),Rt(e,t,n,s,o),An(e,t,n),zt(e,t,n);let ae=w.length?w.map(ce=>`<span class="tag tag-custom" style="border-color:${a(ce.color)};color:${a(ce.color)};">${a(ce.name)}</span>`).join(" "):'<span class="text-muted">未打标签</span>',pe=i.parentTask?`<button type="button" class="link-chip" data-jump-task="${i.parentTask.id}">↑ #${i.parentTask.id} [${a(nt[i.parentTask.status]||i.parentTask.status)}] ${a(i.parentTask.title)}</button>`:'<span class="text-muted">顶层工单</span>',G=v.status==="Waiting"?K?`
          <div class="kv-k">休眠挂起</div>
          <div>
            <strong>💤 已休眠（工作区与进度已保留）</strong><br/>
            原因：${a(v.waitReason||"用户或性能计划触发休眠")}<br/>
            <span class="text-muted">点击顶栏「恢复全部」后将按并发上限自动原地续跑或同工作区续跑。</span>
          </div>
        `:z?`
            <div class="kv-k">审批等待</div>
            <div>
              <strong>工作流人工审批关卡</strong>（<code>${a(v.waitReason||"WorkflowApproval")}</code>）
            </div>
          `:O?`
              <div class="kv-k">人工参与</div>
              <div>
                <strong>👤 等待人工处理并确认完成</strong>（不占 AI 并发槽，AI 禁止自动完单）
              </div>
            `:`
            <div class="kv-k">协作等待</div>
            <div>
              目标：${v.waitingForTaskIds?.length?v.waitingForTaskIds.map(ce=>`#${ce}`).join(", "):"等待信箱消息"}（${a(v.waitMode||"All")}）<br/>
              倒计时：<strong>${a(Qn(v.waitTimeoutAtUtc))}</strong>（监听：${g?"在线":"离线"}）
              ${v.waitReason?`<br/>原因：${a(v.waitReason)}`:""}
            </div>
          `:"",Q=v.scheduledTaskId?W.find(ce=>ce.id===v.scheduledTaskId):null,re=v.scheduledTaskId?`
      <div class="kv-k">来源定时</div>
      <div>
        <span class="tag tag-schedule">⏱ ${a(Q?`${Q.name} (#${Q.id})`:`定时任务 #${v.scheduledTaskId}`)}</span>
        ${v.scheduledIssueKey?`<span class="tag tag-parent">问题类型：${a(v.scheduledIssueKey)}</span>`:""}
        ${Ha(Q)}
      </div>
    `:"",Y=v.status==="MergeQueued"?`<div class="kv-k">合入回告</div><div>${u?'<span class="tag tag-hash">原会话在线等待合入结果</span>':'<span class="text-muted">合并完成后将自动同步原会话状态</span>'}</div>`:"",ie=Array.from(new Set([...v.sessionIds||[],...v.sessionId?[v.sessionId]:[]].filter(Boolean))),Z=ie.length>1?`<div class="text-muted" style="margin-top:4px;">共关联 ${ie.length} 个会话（归档时将一并归档）：${ie.map(ce=>`<code>${a(ce)}</code>`).join("、")}</div>`:"",ue=Ra(A),oe=i.storageDirPath||"",de=["Done","Cancelled"].includes(v.status),ke=!de&&!v.isArchived,we=v.walkthroughDocPath?C.find(ce=>ce.relativePath.toLowerCase()===v.walkthroughDocPath.toLowerCase()):C.find(ce=>ce.role==="walkthrough"),he=v.planDocPath?C.find(ce=>ce.relativePath.toLowerCase()===v.planDocPath.toLowerCase()):C.find(ce=>ce.role==="plan"),Se=i.governance,Ie=L.some(ce=>ce.status!=="Cancelled"),He=Se?.parentAuditRoundCount??0,Ke=Se?.latestParentAuditVerdict==="Passed"&&!Se?.parentAuditStale,Pe=Se?.latestParentAuditReportPath||null,$e=Ie&&!!(Se?.requireParentAuditRound||He>0)?`
      <div class="section">
        <div class="wt-banner-card ${Ke?"wt-ready":"wt-missing"}">
          <div style="min-width:0;flex:1;">
            <div style="font-weight:600;font-size:13px;">
              ${Ke?`✅ 父单独立审计已达成共识（第 ${He} 轮）`:He>0?Se?.parentAuditStale?`⚠️ 第 ${He} 轮独立审计已过期（出现新改动，须派新独立子代理重审）`:`🔄 第 ${He} 轮独立审计未达成共识（${a(Se?.latestParentAuditVerdict||"Pending")}，待修正并重审）`:"🛡️ 收尾前需完成独立子代理审计轮次（达成共识前禁止关闭）"}
            </div>
            <div class="text-muted mono" style="font-size:11.5px;margin-top:2px;">
              ${Se?.latestParentAuditorId?`最新审查：${a(Se.latestParentAuditorId)}${Pe?` · ${a(Pe)}`:""}`:"须派遣独立子代理审查完整改动并清理技术债与不干净的程序边界。"}
            </div>
          </div>
          <div class="action-bar">
            ${Pe?'<button type="button" class="btn btn-xs" id="detailReadParentAuditBtn">📖 阅读审计报告</button>':""}
            ${!de&&!v.isArchived&&!Ke?'<button type="button" class="btn btn-primary btn-xs" id="detailApproveParentAuditBtn">👤 人工确认审计通过</button>':""}
          </div>
        </div>
      </div>
    `:"",Ae=v.requireWalkthrough||we?`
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
    `:"",j=C.filter(ce=>!ce.isImage),ne=j.length>0?`
      <div class="ws-file-list">
        ${j.map(ce=>{let ut=ce.role==="walkthrough"?'<span class="tag tag-hash">Walkthrough</span>':ce.role==="plan"?'<span class="tag tag-warn">方案</span>':ce.isMarkdown?'<span class="tag">MD</span>':ce.isText?'<span class="tag">文本</span>':'<span class="tag">文件</span>',Ft=ce.sizeBytes<1024?`${ce.sizeBytes} B`:`${(ce.sizeBytes/1024).toFixed(1)} KB`;return`
            <div class="ws-file-row">
              <div class="ws-file-main" data-ws-open="${a(ce.relativePath)}" data-ws-istext="${ce.isText?"1":"0"}" title="${a(ce.storagePath)}">
                ${ut}
                <span class="ws-file-path">${a(ce.relativePath)}</span>
                <span class="text-faint mono" style="font-size:11px;flex-shrink:0;">${Ft}</span>
              </div>
              <div class="action-bar" style="flex-shrink:0;">
                ${ce.isText?`<button type="button" class="btn btn-xs" data-ws-preview="${a(ce.relativePath)}">📖 阅读</button>`:""}
                ${ce.isText&&ke?`<button type="button" class="btn btn-xs" data-ws-edit="${a(ce.relativePath)}">✏</button>`:""}
                <button type="button" class="btn btn-xs" data-ws-download="${a(ce.relativePath)}" title="下载">⬇</button>
                ${ke?`<button type="button" class="btn btn-xs" data-ws-delete="${a(ce.relativePath)}" title="删除">🗑</button>`:""}
              </div>
            </div>
          `}).join("")}
      </div>
    `:"",ve=M.filter(ce=>ce.isImage),ge=C.filter(ce=>ce.isImage&&!ve.some(ut=>ut.id===ce.attachmentId)),Le=M.filter(ce=>!ce.isImage&&!C.some(ut=>ut.attachmentId===ce.id)),je=[...ve,...Le],at=je.length>0?$s(je,t,{canDelete:ke}):"",Jt=ge.length>0?`
      <div class="ws-file-list" style="margin-top:6px;">
        ${ge.map(ce=>`
          <div class="ws-file-row">
            <div class="ws-file-main" data-ws-open-img="${a(ce.relativePath)}" title="${a(ce.storagePath)}">
              <span class="tag">🖼 图片</span>
              <span class="ws-file-path">${a(ce.relativePath)}</span>
              <span class="text-faint mono" style="font-size:11px;flex-shrink:0;">${(ce.sizeBytes/1024).toFixed(1)} KB</span>
            </div>
            <div class="action-bar" style="flex-shrink:0;">
              <button type="button" class="btn btn-xs" data-ws-open-img="${a(ce.relativePath)}">🔍 预览</button>
              <button type="button" class="btn btn-xs" data-ws-download="${a(ce.relativePath)}">⬇</button>
              ${ke?`<button type="button" class="btn btn-xs" data-ws-delete="${a(ce.relativePath)}">🗑</button>`:""}
            </div>
          </div>
        `).join("")}
      </div>
    `:"",ct=Math.max(C.length,M.length),jn=ct===0?`<div class="text-muted" style="font-size:12px;">${ke?"暂无文档或附件，可点击右上角“新建文档”或拖拽图片/文件到此处（文档内可用相对路径引用图片，归档后依然可查看）":"该工单存储空间内暂无文档或附件"}</div>`:"",ye=v.contextRefs||[],me=v.excludedScopes||[],xe=v.changedFiles||[],Be=i.parentContext,Qe=!!Be?.sharedContextDocRelativePath||ye.length>0||me.length>0?`
      <div class="section">
        <div class="section-head">
          <h3>上下文复用包</h3>
          ${Be?.sharedContextDocRelativePath?`<button type="button" class="btn btn-xs" id="detailReadParentContextBtn">📖 父单底稿（#${Be.parentTaskId}/${a(Be.sharedContextDocRelativePath)}）</button>`:""}
        </div>
        <div class="kv">
          ${Be?.sharedContextDocRelativePath?`<div class="kv-k">继承父单底稿</div><div class="mono">#${Be.parentTaskId} / ${a(Be.sharedContextDocRelativePath)}${Be.sharedContextTotalBytes?` <span class="text-muted">（${(Be.sharedContextTotalBytes/1024).toFixed(1)} KB${Be.sharedContextTruncated?"，派发时截取前段":""}）</span>`:""}</div>`:""}
          ${ye.length>0?`<div class="kv-k">代码锚点（${ye.length}）</div><div class="mono" style="white-space:pre-wrap;font-size:12px;">${ye.map(ce=>a(ce)).join(`
`)}</div>`:""}
          ${me.length>0?`<div class="kv-k">已排除区域</div><div class="tag-row">${me.map(ce=>`<span class="tag">${a(ce)}</span>`).join("")}</div>`:""}
        </div>
      </div>
    `:"",Ve=xe.length>0?`<div class="kv-k">实际改动文件（${xe.length}）</div><div class="mono" style="white-space:pre-wrap;font-size:12px;max-height:140px;overflow:auto;">${xe.map(ce=>a(ce)).join(`
`)}</div>`:"";document.getElementById("detailSlotInfo").innerHTML=`
    ${Ae}
    ${$e}
    ${b?"":`
      <div class="section">
        <h3>需求描述</h3>
        <div class="desc-box">${a(v.description||"（无详细描述）")}</div>
      </div>
    `}
    ${Qe}
    <div class="section" id="detailTaskAttSection">
      <div class="section-head">
        <h3>工单存储空间 · 文档与附件（${ct}）</h3>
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
      ${oe?`
        <div class="ws-dir-bar">
          <span class="mono text-muted" style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;" title="${a(oe)}">📁 ${a(oe)}</span>
          <div class="action-bar" style="flex-shrink:0;">
            <button type="button" class="btn btn-primary btn-xs" id="detailOpenStorageDirBtn" title="在系统文件管理器中打开工单文件空间">📂 打开文件空间</button>
            <button type="button" class="btn btn-xs" id="detailCopyStorageDirBtn">📋 复制目录</button>
          </div>
        </div>
      `:""}
      ${ne}
      <div id="detailTaskAttGallery">${at}</div>
      ${Jt}
      ${jn}
    </div>
    <div class="section">
      <div class="section-head">
        <h3>执行与 Git 信息</h3>
        <button type="button" class="btn btn-xs" id="detailOpenTaskLogsBtn">📋 查运行日志</button>
      </div>
      <div class="kv">
        <div class="kv-k">类型标签</div><div>${ae}</div>
        <div class="kv-k">所属父单</div><div>${pe}</div>
        ${re}
        <div class="kv-k">模式 / 交付</div><div>${v.executionMode==="Manual"?"👤 人工参与（不自动调度 AI · 需人工确认完成）":`${v.executionMode==="PlanOnly"?"仅制定方案":v.executionMode==="ExternalSession"?"绑定现有会话":v.executionMode==="Workflow"?`工作流编排（${a(vt(v.workflowId)||v.workflowId||"默认")}）`:"自动开发"} · ${v.autoMerge?"验证合入主干":"仅分支交付"}`} · P${v.priority}${b?"":` · ${v.requireWalkthrough?"要求 Walkthrough":"不要求 Walkthrough"}`}</div>
        <div class="kv-k">${b?"协助环境":"环境 / 模型"}</div><div>${b?v.sessionId?`${a(v.adapterName)} / <strong>${a(v.model)}</strong>`:'<span class="text-muted">按需手动拉起 AI 协助会话</span>':`${a(v.adapterName)} / <strong>${a(v.model)}</strong>${Aa(v.modelSource)} · 验证：${a(v.verifyPreset)}`}</div>
        <div class="kv-k">派发方式</div><div>${v.dispatchMode==="WakeBoundSession"?`唤醒原会话（${l?"在线":"离线"}）`:"新开会话"}</div>
        ${Y}
        ${G}
        <div class="kv-k">关联会话</div>
        <div class="mono">
          ${a(v.sessionTitle||"-")}${d?` [${a(d)}]`:""}${Da(k)}<br/>
          ${k?.lastUpdateTimeUtc?`<span class="text-muted">最近活跃：${a(De(k.lastUpdateTimeUtc))}</span><br/>`:""}
          ${o?`${a(o)} <button type="button" class="btn btn-xs" id="copySessionBtn">复制</button>`:"-"}
          ${Z}
        </div>
        <div class="kv-k">分支 / 目录</div><div class="mono">${a(v.branchName||"-")}<br/>${a(v.worktreePath||"-")}</div>
        <div class="kv-k">合入 / 交付</div>
        <div class="mono">
          ${v.mergedCommitHash?`主干：${a(v.mergedCommitHash)}`:v.deliveredBranchHash?`分支：${a(v.deliveredBranchHash)}`:"-"}
        </div>
        ${v.planSummary?`<div class="kv-k">方案摘要</div><div class="desc-box">${a(v.planSummary)}${v.planDocPath?`
${a(v.planDocPath)}`:""}</div>`:""}
        ${v.walkthroughDocPath?`<div class="kv-k">Walkthrough</div><div class="mono">${a(v.walkthroughDocPath)}</div>`:""}
        ${v.completionSummary?`<div class="kv-k">交付摘要</div><div class="desc-box">${a(v.completionSummary)}</div>`:""}
        ${Ve}
        ${v.lastError?`<div class="kv-k">${ee?.isTransientNetwork?"网络故障说明":"最近异常"}</div><div style="color:${ee?.isTransientNetwork?"var(--warn)":"var(--err)"};white-space:pre-wrap;">${ee?`<span class="tag ${ee.isTransientNetwork?"tag-warn":"tag-err"}">${a(ee.label)}</span> `:""}${a(v.lastError)}</div>`:""}
      </div>
    </div>
    ${ue}
  `,J.currentTaskRevisionById.set(v.id,v.revision??1),Es(v,t),document.getElementById("detailMsgHeading").textContent=`工单信箱 / 紧急协调消息（${I.length}）`,document.getElementById("detailMsgAckWrap").innerHTML=I.some(ce=>!ce.ackedAtUtc)?'<button type="button" class="btn btn-sm" id="actAckMsgs">全部标为已确认</button>':"";let be=document.getElementById("detailMsgList"),Me=[];be.innerHTML=I.length>0?I.map(ce=>{let ut=ce.senderRole==="User"?"用户":ce.fromTaskId?`工单 #${ce.fromTaskId}`:ce.senderRole,Ft=ce.ackedAtUtc?'<span class="tag tag-hash">已确认</span>':ce.readAtUtc?'<span class="tag">已送达</span>':'<span class="tag tag-warn">未读</span>',kt=ce.attachments||[];kt.length>0&&Me.push(...kt);let Lt=kt.length>0?`<div class="msg-attachments">${$s(kt,t,{canDelete:!1,compact:!0})}</div>`:"",on=ce.content?`<div class="msg-body">${a(ce.content)}</div>`:kt.length>0?"":'<div class="msg-body text-muted">（空消息）</div>';return`
          <div class="msg-item ${ce.readAtUtc?"":"msg-unread"}">
            <div class="msg-head">
              <span><strong>${a(ut)}</strong> · <span class="tag">${a(ia[ce.kind]||ce.kind)}</span> ${Ft}</span>
              <span class="text-muted">${De(ce.createdAtUtc)}</span>
            </div>
            ${on}
            ${Lt}
          </div>
        `}).join(""):'<div class="text-muted">暂无工单信箱消息</div>',Me.length>0&&mn(be,Me,t);let tt=new Map(s.allTasksById);for(let ce of L)tt.set(ce.id,ce);let Ue=L.filter(ce=>!ce.isArchived),_e=L.filter(ce=>ce.isArchived),Ct=i.subtaskProgress||ns(L),$n=ss(Ct,"detail"),Ys=ce=>{if(ce.length===0)return'<span class="text-muted">暂无活跃子工单</span>';let ut=Ea(ce,tt),Ft=ut.hasInternalDeps&&ut.waveCount>1,kt=new Map;for(let $t of ut.nodes)kt.set($t.waveIndex,(kt.get($t.waveIndex)||0)+1);let Lt=-1,on=[];ut.hasCycle&&on.push('<div class="banner banner-err">⚠ 子单存在依赖环，已兜底排到末尾。</div>');for(let $t of ut.nodes){if(Ft&&$t.waveIndex!==Lt){Lt=$t.waveIndex;let rn=kt.get($t.waveIndex)||1,Ti=$t.inCycle?"依赖环兜底":`第 ${$t.waveIndex+1} 批${rn>1?` · 可并行 ×${rn}`:""}`;on.push(`<div class="wave-group-head"><span class="wave-pill">${a(Ti)}</span></div>`)}let St=$t.task,xi=[...$t.inSiblingDeps.map(rn=>Is(rn,tt,!1)),...$t.externalDeps.map(rn=>Is(rn,tt,!0))].join("");on.push(`
        <div class="subtask-row" data-jump-task="${St.id}">
          <span class="task-key task-key-sm">#${St.id}</span>
          <span class="status-badge st-${a(St.status)}">${a(nt[St.status]||St.status)}</span>
          <span style="flex:1;min-width:120px;">${a(St.title)}</span>
          ${xi}
          ${St.mergedCommitHash?`<span class="tag tag-hash">${a(mt(St.mergedCommitHash))}</span>`:""}
          ${!St.mergedCommitHash&&St.deliveredBranchHash?`<span class="tag tag-branch">分支@${a(mt(St.deliveredBranchHash))}</span>`:""}
        </div>
      `)}return on.join("")},Xs=J.archivedSubtasksExpandedByParent.has(v.id),wi=_e.length>0?`
      <button type="button" class="col-subhead col-subhead-sep col-subhead-toggle" id="toggleArchivedSubsBtn">
        <span>📦 已归档子单 (${_e.length})</span>
        <span>${Xs?"▾":"▸"}</span>
      </button>
      ${Xs?`<div class="stack-sm">${Ys(_e)}</div>`:""}
    `:"",ki=N.length?N.map(ce=>`
        <div class="subtask-row" data-jump-task="${ce.taskId}">
          <span class="task-key task-key-sm">#${ce.taskId}</span>
          <span class="status-badge st-${a(ce.status)}">${a(nt[ce.status]||ce.status)}</span>
          <span>${a(ce.title)}</span>
          ${ce.mergedCommitHash?`<span class="tag tag-hash">${a(mt(ce.mergedCommitHash))}</span>`:""}
        </div>
      `).join(""):'<span class="text-muted">无前置任务</span>',$i=x.length?x.map(ce=>`<button type="button" class="link-chip" data-jump-task="${ce.id}">#${ce.id} ${a(ce.title)}</button>`).join(" "):'<span class="text-muted">无下游任务</span>';document.getElementById("detailSlotRelations").innerHTML=`
    <div class="section">
      <div class="section-head">
        <h3>子工单（活跃 ${Ue.length}${_e.length>0?` · 已归档 ${_e.length}`:""}）</h3>
        <span class="text-faint">按前置依赖拓扑排序</span>
      </div>
      ${$n}
      <div class="stack-sm">${Ys(Ue)}</div>
      ${wi}
      <h3 style="margin-top:11px;">前置依赖</h3>
      <div class="stack-sm">${ki}</div>
      <h3 style="margin-top:11px;">下游依赖</h3>
      <div class="action-bar">${$i}</div>
    </div>
  `;let Zs=v.status!=="Done"&&v.status!=="Cancelled",ps=document.getElementById("detailSlotCancel");Zs&&!ps.querySelector("#actCancel")?ps.innerHTML=`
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
    `:Zs||(ps.innerHTML="");let Si=E.slice().reverse().map(ce=>`
    <div class="event-item">
      <div class="event-time">${De(ce.createdAtUtc)} · ${a(ce.kind)}</div>
      <div>${a(ce.message)}</div>
      ${ce.detail?`<pre class="event-detail">${a(ce.detail)}</pre>`:""}
    </div>
  `).join("");document.getElementById("detailSlotEvents").innerHTML=`
    <div class="section">
      <h3>事件记录（最近 ${E.length} 条）</h3>
      <div>${Si}</div>
    </div>
  `,cr(v,o,t,n,e,s),Va(e,t,ce=>{ce?Ps(e,t,n,s,o):(Zn(e,t,n,s,o),Rt(e,t,n,s,o),An(e,t,n),zt(e,t,n))})}function dr(e,t,n){let s=document.getElementById("actInspectCommits");s&&(s.onclick=()=>{(async()=>{let N=document.getElementById("commitInspectArea");N.textContent="正在读取 Git 提交信息...";try{let x=await t.inspectCommits(e),E=Bs(x);J.commitInspectCache.set(e,x),N.innerHTML=E}catch(x){N.innerHTML=`<div class="banner banner-err">${a(x.message)}</div>`}})()});let o=document.getElementById("sendMsgForm"),i=document.getElementById("msgComposerWrap"),r=document.getElementById("msgPendingAtts"),l=document.getElementById("msgContent"),g=document.getElementById("msgAddImgBtn"),u=document.getElementById("msgAddFileBtn"),c=document.getElementById("msgAttImageInput"),f=document.getElementById("msgAttFileInput"),h=()=>J.pendingMsgAttachmentsByTask.get(e)||[],v=()=>{if(!r)return;let N=h();r.classList.toggle("hidden",N.length===0&&J.msgUploadingCount===0);let x=J.msgUploadingCount>0?`<span class="tag tag-wait">⏳ 正在上传 ${J.msgUploadingCount} 个附件...</span>`:"";r.innerHTML=Xn(N,t)+x,mn(r,N,t,{onRemovePending:async E=>{let I=h().filter(w=>w.id!==E.id);J.pendingMsgAttachmentsByTask.set(e,I),v(),await t.deleteAttachment(E.id).catch(()=>{})}})},L=async N=>{if(N.length!==0){J.msgUploadingCount+=N.length,v();try{let x=h(),E=await Cn(N,t,{maxCount:10,currentCount:x.length});E.length>0&&(J.pendingMsgAttachmentsByTask.set(e,[...x,...E]),R(`已附加 ${E.length} 个文件，点击发送即可发出`))}catch(x){R(`附件上传失败：${x.message}`)}finally{J.msgUploadingCount=Math.max(0,J.msgUploadingCount-N.length),v()}}};v(),g&&c&&(g.onclick=()=>{c.value="",c.click()},c.onchange=()=>{let N=c.files?Array.from(c.files):[];N.length>0&&L(N)}),u&&f&&(u.onclick=()=>{f.value="",f.click()},f.onchange=()=>{let N=f.files?Array.from(f.files):[];N.length>0&&L(N)}),i&&Vt(i,N=>{L(N)}),l&&l.addEventListener("paste",N=>{let x=pn(N.clipboardData);x.length>0&&(N.preventDefault(),L(x))}),Wa(e,t,n),o&&(o.onsubmit=N=>{N.preventDefault(),(async()=>{try{if(J.msgUploadingCount>0){R("请等待附件上传完成后再发送");return}let x=document.getElementById("msgKind").value,E=document.getElementById("msgContent"),I=E.value.trim(),w=h();if(!I&&w.length===0){R("请输入消息内容或添加图片/文件附件");return}await t.sendMessage(e,I,x,w.map(A=>A.id)),E.value="",J.pendingMsgAttachmentsByTask.delete(e),v(),R(w.length>0?`已发送消息（含 ${w.length} 个附件）`:"已写入工单信箱"),await n.onRefresh()}catch(x){R(`发送失败：${x.message}`)}})()})}function cr(e,t,n,s,o,i){let r=(T,y)=>{let H=document.getElementById(T);H&&(H.onclick=()=>{y().catch(d=>R(d.message))})},l=document.getElementById("actEdit");l&&(l.onclick=()=>s.onEditTask(e,o.detail.attachments||[]));let g=document.getElementById("detailTaskAttSection"),u=document.getElementById("detailTaskAttGallery"),c=o.detail.attachments||[];u&&c.length>0&&mn(u,c,n,{onDelete:async T=>{await n.deleteAttachment(T.id),R(`已移除附件：${T.fileName}`),await s.onRefresh()}});let h=!["Done","Cancelled"].includes(e.status)&&!e.isArchived,v=o.detail.workspaceFiles||[],L=e.walkthroughDocPath?v.find(T=>T.relativePath.toLowerCase()===e.walkthroughDocPath.toLowerCase()):v.find(T=>T.role==="walkthrough"),N=e.planDocPath?v.find(T=>T.relativePath.toLowerCase()===e.planDocPath.toLowerCase()):v.find(T=>T.role==="plan");document.querySelectorAll("#detailSlotTop [data-open-test-log]").forEach(T=>{T.onclick=()=>{let y=T.dataset.openTestLog;y&&s.onOpenTestLogFile(y)}});let x=document.getElementById("detailOpenTaskLogsBtn");x&&(x.onclick=()=>s.onOpenTaskLogs(e.id));let E=async()=>{let T=await n.openTaskStorageFolder(e.id);R(T.message||`已打开工单 #${e.id} 文件空间`)};r("actOpenStorageDir",E),r("detailOpenStorageDirBtn",E);let I=document.getElementById("detailCopyStorageDirBtn");I&&o.detail.storageDirPath&&(I.onclick=()=>Ne(o.detail.storageDirPath,"已复制工单存储空间目录"));let w=document.getElementById("detailReadWalkthroughBtn");w&&L&&(w.onclick=()=>s.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:L.relativePath,mode:"preview",readOnly:!h,onSaved:s.onRefresh}));let A=document.getElementById("detailEditWalkthroughBtn");A&&(A.onclick=()=>s.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:L?.relativePath||e.walkthroughDocPath||"walkthrough.md",mode:"edit",readOnly:!1,defaultMarkAsWalkthrough:!0,initialTemplate:"walkthrough",onSaved:s.onRefresh}));let M=o.detail.governance?.latestParentAuditReportPath||null,C=document.getElementById("detailReadParentAuditBtn");C&&M&&(C.onclick=()=>s.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:M,mode:"preview",readOnly:!0}));let W=document.getElementById("detailApproveParentAuditBtn");W&&(W.onclick=()=>{(async()=>{if(await Fe(`确认由人工签发父单 #${e.id} 的独立审计通过结论吗？（确认后将允许执行收尾关闭）`,"确认父单审计通过","确认通过")){W.disabled=!0;try{await n.recordParentAudit(e.id,{verdict:"Passed",auditorId:`user:ui-${Date.now()}`,summary:"人工在看板确认父单独立审计通过"}),R(`已记录父单 #${e.id} 审计通过`),await s.onRefresh()}catch(y){R(`记录父单审计失败：${y.message}`),W.disabled=!1}}})()});let b=document.getElementById("detailReadPlanBtn");b&&N&&(b.onclick=()=>s.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:N.relativePath,mode:"preview",readOnly:!h,onSaved:s.onRefresh}));let O=document.getElementById("detailReadParentContextBtn"),U=o.detail.parentContext;O&&U?.sharedContextDocRelativePath&&(O.onclick=()=>s.onOpenDocument({taskId:U.parentTaskId,taskTitle:U.parentTitle,relativePath:U.sharedContextDocRelativePath,mode:"preview",readOnly:!0}));let z=document.getElementById("detailNewDocBtn");if(z&&(z.onclick=()=>s.onOpenDocument({taskId:e.id,taskTitle:e.title,mode:"edit",readOnly:!1,initialTemplate:"plan",onSaved:s.onRefresh})),g&&(g.querySelectorAll("[data-ws-open]").forEach(T=>{T.onclick=()=>{let y=T.dataset.wsOpen||"",H=T.dataset.wsIstext==="1";y&&(H?s.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:y,mode:"preview",readOnly:!h,onSaved:s.onRefresh}):n.downloadTaskFile(e.id,y).catch(d=>R(`下载失败：${d.message}`)))}}),g.querySelectorAll("[data-ws-preview]").forEach(T=>{T.onclick=()=>{let y=T.dataset.wsPreview||"";y&&s.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:y,mode:"preview",readOnly:!h,onSaved:s.onRefresh})}}),g.querySelectorAll("[data-ws-edit]").forEach(T=>{T.onclick=()=>{let y=T.dataset.wsEdit||"";y&&s.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:y,mode:"edit",readOnly:!1,onSaved:s.onRefresh})}}),g.querySelectorAll("[data-ws-open-img]").forEach(T=>{T.onclick=()=>{let y=T.dataset.wsOpenImg||"",H=v.find(d=>d.relativePath===y);!y||!H||n.getTaskFileUrl(e.id,y,H.mimeType).then(d=>{let p={id:H.attachmentId||`file:${e.id}:${y}`,taskId:e.id,ownerKind:"Task",fileName:H.fileName,mimeType:H.mimeType,sizeBytes:H.sizeBytes,isImage:!0,storagePath:H.storagePath,relativePath:H.relativePath,createdAtUtc:H.updatedAtUtc,downloadUrl:d};Ln(p,n,d)}).catch(d=>R(`预览图片失败：${d.message}`))}}),g.querySelectorAll("[data-ws-download]").forEach(T=>{T.onclick=()=>{let y=T.dataset.wsDownload||"";y&&n.downloadTaskFile(e.id,y).catch(H=>R(`下载失败：${H.message}`))}}),g.querySelectorAll("[data-ws-delete]").forEach(T=>{T.onclick=()=>{let y=T.dataset.wsDelete||"";y&&n.deleteTaskFile(e.id,y).then(()=>(R(`已删除文件：${y}`),s.onRefresh())).catch(H=>R(`删除失败：${H.message}`))}})),h&&g){let T=async k=>{if(k.length!==0)try{let V=await Cn(k,n,{taskId:e.id,maxCount:50,currentCount:c.length});V.length>0&&(R(`已为工单 #${e.id} 添加 ${V.length} 个附件`),await s.onRefresh())}catch(V){R(`上传附件失败：${V.message}`)}};Vt(g,k=>{T(k)});let y=document.getElementById("detailAddImgBtn"),H=document.getElementById("detailAddFileBtn"),d=document.getElementById("detailAttImgInput"),p=document.getElementById("detailAttFileInput");y&&d&&(y.onclick=()=>{d.value="",d.click()},d.onchange=()=>{let k=d.files?Array.from(d.files):[];k.length>0&&T(k)}),H&&p&&(H.onclick=()=>{p.value="",p.click()},p.onchange=()=>{let k=p.files?Array.from(p.files):[];k.length>0&&T(k)})}let K=document.getElementById("actCreateSub");K&&(K.onclick=()=>s.onCreateSubtask(e.id));let $=document.getElementById("copySessionBtn");$&&($.onclick=()=>Ne(t,"已复制会话标识"));let B=document.getElementById("toggleArchivedSubsBtn");B&&(B.onclick=()=>{J.archivedSubtasksExpandedByParent.has(e.id)?J.archivedSubtasksExpandedByParent.delete(e.id):J.archivedSubtasksExpandedByParent.add(e.id),Ps(o,n,s,i,t)}),document.getElementById("detailBody").querySelectorAll("[data-jump-task]").forEach(T=>{T.onclick=()=>s.onSelectTask(Number(T.dataset.jumpTask))}),document.getElementById("detailBody").querySelectorAll("[data-dep-jump]").forEach(T=>{T.onclick=y=>{y.stopPropagation(),s.onSelectTask(Number(T.dataset.depJump))}}),r("actPublish",async()=>{await n.publishTask(e.id),R(`工单 #${e.id} 已发布`),await s.onRefresh()}),r("actStartNow",async()=>{await n.startTaskNow(e.id),R(`工单 #${e.id} 已手动开始执行`),await s.onRefresh()}),r("actForceWake",async()=>{await n.forceWake(e.id,"用户从详情抽屉点击强制唤醒"),R(`工单 #${e.id} 已强制唤醒`),await s.onRefresh()}),r("actSwitchNew",async()=>{await n.switchToNewSession(e.id),R(`工单 #${e.id} 已改由新会话启动`),await s.onRefresh()}),r("actApprove",async()=>{try{await n.approvePlan(e.id,!0,{expectedRevision:e.revision,expectedPlanSha256:e.currentPlanSha256??void 0}),R(`工单 #${e.id} 已批准并开工`),await s.onRefresh()}catch(T){if(!await ht(T,{actionLabel:`批准工单 #${e.id} 方案`,onRefresh:()=>s.onRefresh()}))throw T}}),r("actMerge",async()=>{let T=await n.submitForMerge(e.id,"人工手动触发交付",!0);T?.blockedByMissingTestVerification||T?.blockedByUnreadMessages?R(String(T.message||"提交被门禁拦截，请先完成未读消息确认或托管测试验证"),{isError:!0}):R(e.autoMerge?`工单 #${e.id} 已进入合并队列`:`工单 #${e.id} 已标记分支交付完成`),await s.onRefresh()}),r("actComplete",async()=>{await n.completeTask(e.id,"人工确认完成"),R(`工单 #${e.id} 已标记完成`),await s.onRefresh()});let S=document.getElementById("wfRetryMode");S&&(S.onchange=()=>{J.workflowRetryModeByTask.set(e.id,S.value)}),r("actRetry",async()=>{let T=S?.value||J.workflowRetryModeByTask.get(e.id);await n.retryTask(e.id,T),R(`工单 #${e.id} 已重新激活${T?` (${T})`:""}`),await s.onRefresh()}),r("actWorkflowAbort",async()=>{await Fe(`确定强制中止工单 #${e.id} 的工作流运行并撤销当前工单吗？仅中止当前工单及其运行实例，下游依赖工单将保持阻塞（不会连带取消），并保留工作树与日志供排查。`,"强制中止工作流","确认中止",!0)&&(await n.cancelTask(e.id,"KeepDependentsBlocked",!1,"用户在详情抽屉强制中止工作流"),R(`工单 #${e.id} 工作流已中止并撤销（下游依赖保持阻塞）`),await s.onRefresh())}),r("actRequeue",async()=>{await n.requeueTask(e.id,"用户在详情抽屉点击重置回排队"),R(`工单 #${e.id} 已重置回排队，等待调度器重新派发`),await s.onRefresh()}),r("actArchive",async()=>{let T=await n.archiveTask(e.id,!0,!1);R(T.message||`工单 #${e.id} 已归档`),s.onCloseDrawer(),await s.onRefresh()}),r("actArchiveTree",async()=>{let T=await n.archiveTask(e.id,!0,!0);R(T.message||`工单 #${e.id} 及子单已归档`),s.onCloseDrawer(),await s.onRefresh()}),r("actUnarchive",async()=>{let T=await n.archiveTask(e.id,!1,!1);R(T.message||`工单 #${e.id} 已取消归档`),await s.onRefresh()}),r("actUnarchiveTree",async()=>{let T=await n.archiveTask(e.id,!1,!0);R(T.message||`工单 #${e.id} 及子单已取消归档`),await s.onRefresh()}),r("actCancel",async()=>{let T=document.getElementById("cancelPolicy").value,y=document.getElementById("cancelCleanWt").checked,H=await n.cancelTask(e.id,T,y),d=Array.isArray(H?.cancelled)?H.cancelled.length:Array.isArray(H?.cancelledIds)?H.cancelledIds.length:1;R(d>1?`工单 #${e.id} 及关联的 ${d-1} 条工单已撤销`:`工单 #${e.id} 已撤销`),await s.onRefresh()}),r("actAckMsgs",async()=>{await n.ackMessages(e.id),R("已全部标为已确认"),await s.onRefresh()})}var os=`# 改动总结（Walkthrough）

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
`,Xa=`# 实现方案（Plan）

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
`;function Za(e){let t=document.getElementById("docViewerModal"),n=document.getElementById("docViewerTitle"),s=document.getElementById("docViewerSub"),o=document.getElementById("docViewerPathInput"),i=document.getElementById("docViewerFileSelect"),r=document.getElementById("docModePreviewBtn"),l=document.getElementById("docModeEditBtn"),g=document.getElementById("docInsertWtTplBtn"),u=document.getElementById("docInsertImgBtn"),c=document.getElementById("docInsertImgInput"),f=document.getElementById("docMarkPlanCb"),h=document.getElementById("docMarkWtCb"),v=document.getElementById("docRoleFlagsWrap"),L=document.getElementById("docPreviewPane"),N=document.getElementById("docEditorPane"),x=document.getElementById("docEditorTextarea"),E=document.getElementById("docSaveBtn"),I=document.getElementById("docCopyPathBtn"),w=document.getElementById("docDownloadBtn"),A=document.getElementById("closeDocViewerBtn"),M=0,C="",W=null,b="preview",O=!1,U=!1,z="",K="",$,B=()=>t.classList.contains("hidden")||O||b!=="edit"?!1:x.value!==K||o.value.trim()!==z,S=async(m,D)=>{if(i)try{let _=((await e.listTaskFiles(m)).files||[]).filter(ee=>ee.isText||ee.isMarkdown);if(i.innerHTML=['<option value="">已有文档快选...</option>',..._.map(ee=>`<option value="${a(ee.relativePath)}">${a(ee.relativePath)}</option>`)].join(""),D&&_.some(ee=>ee.relativePath.toLowerCase()===D.toLowerCase())){let ee=_.find(se=>se.relativePath.toLowerCase()===D.toLowerCase());i.value=ee?.relativePath||""}else i.value=""}catch{i.innerHTML='<option value="">已有文档快选...</option>'}},T=(m,D)=>{m.querySelectorAll("img[data-md-rel-img]").forEach(P=>{let _=P.dataset.mdRelImg||"";_&&e.getTaskFileUrl(D,_).then(ee=>{P.src=ee,P.style.cursor="zoom-in",P.onclick=()=>{let se={id:`file:${D}:${_}`,ownerKind:"Task",fileName:_.split("/").pop()||_,mimeType:"image/png",sizeBytes:0,isImage:!0,storagePath:_,createdAtUtc:"",downloadUrl:ee};Ln(se,e,ee)}}).catch(()=>{P.alt=`[图片未找到: ${_}]`})}),m.querySelectorAll("a[data-md-rel-link]").forEach(P=>{P.onclick=_=>{_.preventDefault();let ee=P.dataset.mdRelLink||"";if(!ee)return;let se=ee.toLowerCase();/\.(md|markdown|txt|json|yaml|yml|xml|csv|cs|ts|js|css|log|sh|ps1)$/i.test(se)?V({taskId:D,taskTitle:C,relativePath:ee,mode:"preview",readOnly:O,onSaved:$}):e.downloadTaskFile(D,ee).catch(X=>R(`下载失败：${X.message}`))}})},y=()=>{let m=(o.value||W?.relativePath||"").trim(),D=x.value;!m||/\.(md|markdown)$/i.test(m)?(L.innerHTML=D.trim()?`<article class="md-body">${jt(D,{currentRelativePath:m})}</article>`:'<div class="text-muted" style="padding:20px;text-align:center;">文档内容为空，可切换到“编辑”模式编写内容。</div>',T(L,M)):L.innerHTML=`<div class="md-code-block"><div class="md-code-head"><span>${a(m)}</span></div><pre><code>${a(D)}</code></pre></div>`},H=()=>{let m=!O;l.classList.toggle("hidden",!m),E.classList.toggle("hidden",!m||b!=="edit"),g.classList.toggle("hidden",!m||b!=="edit"),u.classList.toggle("hidden",!m||b!=="edit"),v.classList.toggle("hidden",!m||b!=="edit"),r.classList.toggle("active",b==="preview"),l.classList.toggle("active",b==="edit"),o.readOnly=!m||!U&&b==="preview",b==="preview"?(L.classList.remove("hidden"),N.classList.add("hidden"),y()):(L.classList.add("hidden"),N.classList.remove("hidden"),x.focus())},d=m=>{let D=x.selectionStart??x.value.length,P=x.selectionEnd??x.value.length,_=x.value.slice(0,D),ee=x.value.slice(P);x.value=`${_}${m}${ee}`;let se=D+m.length;x.selectionStart=se,x.selectionEnd=se,x.focus()},p=async m=>{if(!M||O||m.length===0)return;let D=(o.value||"").replace(/\\/g,"/").split("/").slice(0,-1).join("/");for(let P of m)try{let _=(P.name||`image_${Date.now()}.png`).replace(/[^\w.\-\u4e00-\u9fa5]/g,"_"),ee=D?`${D}/assets/${_}`:`assets/${_}`,se=await e.uploadAttachment(P,{taskId:M,relativePath:ee,overwrite:!0}),F=se.relativePath||ee,X=D&&F.startsWith(`${D}/`)?`./${F.slice(D.length+1)}`:`./${F}`,te=se.isImage?`
![${se.fileName}](${X})
`:`
[${se.fileName}](${X})
`;d(te),R(`已写入工单空间并插入相对路径：${F}`)}catch(_){R(`上传资源失败：${_.message}`)}},k=async()=>{let m=o.value.trim();if(!m){R("请输入工单相对路径（例如 plan.md 或 walkthrough.md）"),o.focus();return}E.disabled=!0;try{let D=await e.writeTaskTextFile(M,m,{content:x.value,markAsPlan:f.checked,markAsWalkthrough:h.checked});W=D.file,U=!1,o.value=D.file.relativePath,z=D.file.relativePath,K=x.value,s.textContent=D.file.storagePath,R(`已保存 ${D.file.relativePath}`),S(M,D.file.relativePath),$&&await $(),b="preview",H()}catch(D){R(`保存文档失败：${D.message}`)}finally{E.disabled=!1}},V=async m=>{try{if(M=m.taskId,C=m.taskTitle,O=!!m.readOnly,$=m.onSaved,W=null,n.textContent=`工单 #${m.taskId} 文档工作台 · ${m.taskTitle}`,f.checked=!!m.defaultMarkAsPlan,h.checked=!!m.defaultMarkAsWalkthrough,S(m.taskId,m.relativePath),m.relativePath){o.value=m.relativePath,s.textContent="加载中...",L.innerHTML='<div class="text-muted" style="padding:24px;text-align:center;">正在读取文档...</div>',Re("docViewerModal");try{let D=await e.readTaskTextFile(m.taskId,m.relativePath);if(!D?.file)throw new Error("文档元数据缺失");W=D.file,U=!1,o.value=D.file.relativePath,s.textContent=D.file.storagePath,x.value=D.content??"",z=D.file.relativePath,K=D.content??"",f.checked=m.defaultMarkAsPlan||D.file.role==="plan",h.checked=m.defaultMarkAsWalkthrough||D.file.role==="walkthrough",b=O?"preview":m.mode||"preview"}catch(D){!O&&m.mode==="edit"?(U=!0,x.value=m.initialTemplate==="walkthrough"?os:m.initialTemplate==="plan"?Xa:"",z=o.value.trim(),K=x.value,s.textContent="新建工单文档（保存后自动写入工单专属存储空间）",b="edit"):(L.innerHTML=`<div class="banner banner-err">读取文档失败：${a(D.message)}</div>`,b="preview")}}else U=!0,o.value=m.initialTemplate==="walkthrough"?"walkthrough.md":m.initialTemplate==="plan"?"plan.md":"docs/notes.md",x.value=m.initialTemplate==="walkthrough"?os:m.initialTemplate==="plan"?Xa:`# 文档标题

`,z=o.value.trim(),K=x.value,s.textContent="新建工单文档（支持相对路径子目录，如 docs/spec.md）",b=O?"preview":"edit",Re("docViewerModal");H()}catch(D){R(`打开文档失败：${D.message}`)}},q=()=>{Te("docViewerModal")};return We({id:"docViewerModal",onClose:q,hasUnsavedChanges:B,unsavedMessage:"文档存在未保存的编辑内容，已阻止误触关闭（Ctrl+S 可保存）"}),i&&(i.onchange=()=>{let m=i.value;if(!(!m||!M)){if(B()){R("当前文档有未保存修改，请先保存后再切换文件"),i.value=W?.relativePath||"";return}V({taskId:M,taskTitle:C,relativePath:m,mode:"preview",readOnly:O,onSaved:$})}}),r.onclick=()=>{b="preview",H()},l.onclick=()=>{O||(b="edit",H())},g.onclick=()=>{x.value.trim()&&!x.value.includes("## 一、核心结论")?d(`

${os}`):x.value.trim()||(x.value=os),h.checked=!0,o.value.trim()||(o.value="walkthrough.md")},u.onclick=()=>{c.value="",c.click()},c.onchange=()=>{let m=c.files?Array.from(c.files):[];m.length>0&&p(m)},Vt(x,m=>{p(m)}),x.addEventListener("paste",m=>{let D=pn(m.clipboardData);D.length>0&&(m.preventDefault(),p(D))}),x.addEventListener("keydown",m=>{(m.ctrlKey||m.metaKey)&&m.key.toLowerCase()==="s"&&(m.preventDefault(),!O&&b==="edit"&&k())}),E.onclick=()=>{k()},I.onclick=()=>{let m=W?.storagePath||o.value.trim();m&&Ne(m,"已复制文档路径")},w.onclick=()=>{let m=W?.relativePath||o.value.trim();!m||!M||e.downloadTaskFile(M,m).catch(D=>R(`下载失败：${D.message}`))},A.onclick=q,{openDocument:V,close:q}}function to(e){if(!e||e.type!=="object"||!e.properties)return{};let t={};for(let[n,s]of Object.entries(e.properties))s.default!==void 0?t[n]=structuredClone(s.default):s.type==="object"?t[n]=to(s):s.type==="boolean"?t[n]=!1:s.type==="array"&&(t[n]=[]);return t}function ur(e,t){let n=e;for(let s of t){if(!n||typeof n!="object")return;n=n[s]}return n}function Hn(e,t,n){let s=e;for(let i=0;i<t.length-1;i++){let r=t[i];(!s[r]||typeof s[r]!="object"||Array.isArray(s[r]))&&(s[r]={}),s=s[r]}let o=t[t.length-1];n===void 0?delete s[o]:s[o]=n}function eo(e,t){let n=e.replace(/[^A-Za-z0-9._-]/g,"_").slice(0,24),s=t.replace(/[^A-Za-z0-9._-]/g,"_").slice(0,16),o=Date.now().toString(36);return`ui_${n}_${s}_${o}`}function no(e,t,n=[]){let s=e.properties||{},o=new Set(e.required||[]),i=Object.entries(s);return i.length===0?'<div class="text-muted" style="font-size:12px;">该命令无需额外参数。</div>':i.map(([r,l])=>{let g=[...n,r],u=g.join("."),c=o.has(r),f=l.title||r,h=c?' <span style="color:var(--danger);">*</span>':"",v=ur(t,g),L=l.description?`<span class="text-faint" style="font-size:11px;">${a(l.description)}</span>`:"";if(l.type==="object"&&l.properties)return`
        <fieldset style="border:1px solid var(--border);border-radius:8px;padding:10px;margin:0;display:flex;flex-direction:column;gap:8px;">
          <legend style="font-size:12px;font-weight:600;padding:0 6px;">${a(f)}${h}</legend>
          ${L}
          ${no(l,t,g)}
        </fieldset>`;if(l.type==="boolean"){let x=!!(v??l.default??!1);return`
        <label class="checkbox-inline" style="font-size:12.5px;align-items:flex-start;">
          <input type="checkbox" data-ext-field="${a(u)}" data-ext-type="boolean" ${x?"checked":""} />
          <span><strong>${a(f)}</strong>${h}${l.description?` — <span class="text-muted">${a(l.description)}</span>`:""}</span>
        </label>`}if(Array.isArray(l.enum)&&l.enum.length>0){let x=v!==void 0?String(v):l.default!==void 0?String(l.default):"",E=l.enum.map(I=>{let w=String(I);return`<option value="${a(w)}" ${w===x?"selected":""}>${a(w)}</option>`}).join("");return`
        <label class="field">
          <span>${a(f)}${h} <code class="text-faint" style="font-size:10.5px;">(${a(l.type)})</code></span>
          <select data-ext-field="${a(u)}" data-ext-type="${a(l.type)}">
            ${!c&&l.default===void 0?'<option value="">— 未指定 —</option>':""}
            ${E}
          </select>
          ${L}
        </label>`}if(l.type==="integer"||l.type==="number"){let x=v!=null?String(v):"",E=[];l.minimum!==void 0&&E.push(`min=${l.minimum}`),l.maximum!==void 0&&E.push(`max=${l.maximum}`);let I=E.length>0?` [${E.join(", ")}]`:"";return`
        <label class="field">
          <span>${a(f)}${h} <code class="text-faint" style="font-size:10.5px;">${a(l.type)}${a(I)}</code></span>
          <input
            type="number"
            data-ext-field="${a(u)}"
            data-ext-type="${a(l.type)}"
            value="${a(x)}"
            ${l.minimum!==void 0?`min="${l.minimum}"`:""}
            ${l.maximum!==void 0?`max="${l.maximum}"`:""}
            step="${l.type==="integer"?"1":"any"}"
            placeholder="${l.default!==void 0?`默认 ${a(String(l.default))}`:""}"
          />
          ${L}
        </label>`}if(l.type==="array"){let x=Array.isArray(v)?v.map(String).join(`
`):"",E=l.items?.type||"string";return`
        <label class="field">
          <span>${a(f)}${h} <code class="text-faint" style="font-size:10.5px;">array&lt;${a(E)}&gt; (每行一项)</code></span>
          <textarea rows="3" data-ext-field="${a(u)}" data-ext-type="array" data-ext-item-type="${a(E)}" placeholder="每行输入一项">${a(x)}</textarea>
          ${L}
        </label>`}let N=v!=null?String(v):"";return`
      <label class="field">
        <span>${a(f)}${h} <code class="text-faint" style="font-size:10.5px;">string</code></span>
        <input
          type="text"
          data-ext-field="${a(u)}"
          data-ext-type="string"
          value="${a(N)}"
          ${l.minLength!==void 0?`minlength="${l.minLength}"`:""}
          ${l.maxLength!==void 0?`maxlength="${l.maxLength}"`:""}
          placeholder="${l.default!==void 0?`默认 ${a(String(l.default))}`:""}"
        />
        ${L}
      </label>`}).join("")}function so(e){let t=document.getElementById("extensionPanelBody"),n=document.getElementById("extTabRunBtn"),s=document.getElementById("extTabJobsBtn"),o=document.getElementById("extRefreshBtn"),i=document.getElementById("closeExtensionModalBtn"),r="run",l=null,g=null,u=[],c="",f="",h={},v="",L="",N="",x=null,E=null,I=null,w=null,A=null,M=()=>g?.extensions.find($=>$.ref===c)??g?.extensions[0]??null,C=$=>$?.commands.find(B=>B.name===f)??$?.commands[0]??null,W=$=>{let B=M();if(!B){c="",f="";return}c=B.ref;let S=C(B);if(!S){f="";return}f=S.name,$&&(h=to(S.inputSchema),x=null,E=null,I=null,N=eo(B.id,S.name))},b=async()=>{w="正在发现已启用扩展...",A=null,O();try{let[$,B]=await Promise.all([e.listExtensions(!1),l?.activeRepositoryId?e.listExtensionJobs({limit:30}).catch(()=>({protocol:"agentboard.extensions/1",count:0,jobs:[]})):Promise.resolve({protocol:"agentboard.extensions/1",count:0,jobs:[]})]);g=$,u=B.jobs||[];let S=!!(c&&g.extensions.some(T=>T.ref===c));W(!S)}catch($){A=$.message||"加载扩展清单失败"}finally{w=null,O()}},O=()=>{if(n.classList.toggle("active",r==="run"),s.classList.toggle("active",r==="jobs"),w&&!g){t.innerHTML=`<div class="empty-col" style="padding:28px;">${a(w)}</div>`;return}if(r==="jobs"){K();return}U()},U=()=>{let $=g?.extensions??[],B=M(),S=C(B),T=l?.snapshot?.tasks??[],y=g?.issues&&g.issues.length>0?`<div class="banner banner-warn" style="margin-bottom:10px;font-size:12px;">
          <strong>发现 ${g.issues.length} 个被拒绝/无效扩展清单：</strong>
          ${g.issues.map(k=>`<div><code>[${a(k.code)}]</code> ${a(k.message)}</div>`).join("")}
        </div>`:"",H=A?`<div class="banner banner-danger" style="margin-bottom:10px;font-size:12px;">${a(A)}</div>`:"",d=$.map(k=>`
      <button type="button" class="wf-lib-item ${k.ref===B?.ref?"active":""}" data-select-ext="${a(k.ref)}">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
          <strong style="font-size:12.5px;">${a(k.name)}</strong>
          <span class="tag-pill" style="font-size:10px;">${a(k.layer)}</span>
        </div>
        <div class="text-faint mono" style="font-size:10.5px;">${a(k.ref)} · v${a(k.version)}</div>
        <div class="text-muted" style="font-size:11px;margin-top:2px;">${a(k.kind)}</div>
      </button>
    `).join(""),p='<div class="empty-col" style="padding:24px;">未发现可用扩展。</div>';if(B&&S){let k=B.permissions.map(_=>`<span class="tag-pill" style="font-size:11px;">${a(_)}</span>`).join(" "),V=B.commands.map(_=>`<option value="${a(_.name)}" ${_.name===S.name?"selected":""}>${a(_.title||_.name)} (${a(_.name)})</option>`).join(""),q=T.slice(0,80).map(_=>`<option value="${_.id}" data-rev="${_.revision??1}" ${String(_.id)===v?"selected":""}>#${_.id} [r${_.revision??1}] ${a(_.title)}</option>`).join(""),m=x?`<div id="extPlanPreviewCard" style="border:1px solid var(--border);border-radius:8px;padding:10px;background:var(--surface-1);display:flex;flex-direction:column;gap:6px;">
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
                <input id="extRunKeyInput" type="text" value="${a(N)}" placeholder="例如 ui_audit_1" />
              </label>
              <button type="button" id="extExecuteRunBtn" class="btn btn-primary btn-sm" ${w?"disabled":""}>Step 2 执行计划 (Run)</button>
            </div>
          </div>`:"",D=E?`<div style="border:1px solid var(--border);border-radius:8px;padding:10px;background:var(--surface-1);display:flex;flex-direction:column;gap:6px;">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
              <strong style="font-size:12.5px;">执行结果：<code>${a(E.status)}</code> ${E.replayed?"(Replayed)":""}</strong>
              <button type="button" id="extVerifyJobBtn" class="btn btn-sm" ${w?"disabled":""}>Step 3 独立回读核验 (Verify)</button>
            </div>
            <div class="text-muted" style="font-size:12px;">${a(E.summary)}</div>
            <div class="text-faint mono" style="font-size:11px;">状态轨迹：${a((E.statusHistory||[]).join(" → "))}</div>
            ${E.artifacts.length>0?`
              <div style="font-size:11.5px;">
                <strong>产物清单（${E.artifacts.length}）：</strong>
                ${E.artifacts.map(_=>`
                  <div class="mono text-faint" style="font-size:10.5px;margin-top:2px;word-break:break-all;">
                    • ${a(_.relativePath||_.path)} (${_.size} B | sha256:${a(_.sha256.slice(0,16))}...)
                  </div>
                `).join("")}
              </div>`:""}
          </div>`:"",P=I?`<div class="banner ${I.verified?"banner-ok":"banner-danger"}" style="font-size:12px;display:flex;flex-direction:column;gap:4px;">
            <strong>核验结果：verified = ${I.verified?"true ✓":"false ✕"}（${a(I.status)}）</strong>
            <div>${a(I.summary)}</div>
            ${I.artifacts.map(_=>`
              <div class="mono" style="font-size:10.5px;">
                ${_.verified?"✓":"✕"} ${a(_.relativePath||_.path)} | size=${_.actualSize??"missing"}/${_.expectedSize} | sha256=${a((_.actualSha256||"missing").slice(0,12))}...${_.mismatchReason?` [${a(_.mismatchReason)}]`:""}
              </div>
            `).join("")}
          </div>`:"";p=`
        <div class="stack-sm">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;flex-wrap:wrap;">
            <div>
              <h3 style="margin:0;font-size:14px;">${a(B.name)} <span class="text-faint mono" style="font-size:11px;">v${a(B.version)}</span></h3>
              <div class="text-muted" style="font-size:12px;margin-top:2px;">${a(B.description||"")}</div>
            </div>
            <span class="tag-pill mono" style="font-size:10.5px;" title="Manifest SHA-256">sha256:${a(B.manifestSha256.slice(0,12))}</span>
          </div>

          <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;font-size:11.5px;">
            <span class="text-muted">最小权限声明：</span>
            ${k}
          </div>

          <div class="field-row">
            <label class="field" style="flex:1.4;">
              <span>选择扩展命令</span>
              <select id="extCommandSelect">${V}</select>
            </label>
            <label class="field" style="flex:1.4;">
              <span>绑定工单${S.requiresTask?" *":"（可选）"}</span>
              <select id="extTaskSelect">
                <option value="">— 不绑定工单 —</option>
                ${q}
              </select>
            </label>
            <label class="field" style="flex:0.7;">
              <span>ifRevision</span>
              <input id="extIfRevisionInput" type="number" min="1" value="${a(L)}" placeholder="自动" />
            </label>
          </div>

          <div style="border:1px solid var(--border);border-radius:8px;padding:10px;display:flex;flex-direction:column;gap:8px;">
            <div style="font-size:12px;font-weight:600;">封闭 Schema 自动表单（additionalProperties: false）</div>
            <div id="extSchemaFormHost" class="stack-sm">
              ${no(S.inputSchema,h)}
            </div>
            <div class="action-bar" style="justify-content:flex-end;margin-top:4px;">
              <button type="button" id="extGeneratePlanBtn" class="btn btn-primary btn-sm" ${w?"disabled":""}>
                ${w?a(w):"Step 1 预检生成计划 (Plan)"}
              </button>
            </div>
          </div>

          ${m}
          ${D}
          ${P}
        </div>`}t.innerHTML=`
      ${y}
      ${H}
      <div class="wf-lib-split">
        <div class="wf-lib-sidebar">
          <div class="wf-lib-list">${d||'<div class="empty-col">暂无扩展</div>'}</div>
        </div>
        <div class="wf-lib-inspector">${p}</div>
      </div>`,z(B,S)},z=($,B)=>{t.querySelectorAll("[data-select-ext]").forEach(m=>{m.onclick=()=>{c=m.dataset.selectExt||"",f="",A=null,W(!0),O()}});let S=document.getElementById("extCommandSelect");S&&(S.onchange=()=>{f=S.value,A=null,W(!0),O()});let T=()=>{if(!x)return;x=null;let m=document.getElementById("extPlanPreviewCard");m&&m.remove();let D=document.getElementById("extExecuteRunBtn");D&&(D.disabled=!0)},y=document.getElementById("extTaskSelect"),H=document.getElementById("extIfRevisionInput");y&&(y.onchange=()=>{v=y.value;let m=y.selectedOptions[0];v&&m?.dataset.rev?(L=m.dataset.rev,H&&(H.value=L)):(L="",H&&(H.value="")),T()}),H&&(H.oninput=()=>{L=H.value.trim(),T()}),t.querySelectorAll("[data-ext-field]").forEach(m=>{let D=(m.dataset.extField||"").split(".").filter(Boolean),P=m.dataset.extType||"string",_=m.dataset.extItemType||"string",ee=()=>{if(P==="boolean")Hn(h,D,m.checked);else if(P==="integer"){let se=m.value.trim();Hn(h,D,se===""?void 0:parseInt(se,10))}else if(P==="number"){let se=m.value.trim();Hn(h,D,se===""?void 0:Number(se))}else if(P==="array"){let F=m.value.split(/\r?\n/).map(X=>X.trim()).filter(Boolean).map(X=>_==="integer"?parseInt(X,10):_==="number"?Number(X):_==="boolean"?X==="true":X);Hn(h,D,F)}else{let se=m.value;Hn(h,D,se===""?void 0:se)}T()};m.onchange=ee,(m.tagName==="INPUT"||m.tagName==="TEXTAREA")&&(m.oninput=ee)});let d=document.getElementById("extGeneratePlanBtn");d&&$&&B&&(d.onclick=()=>{(async()=>{w="正在预检并签发计划...",A=null,O();try{let m=v?parseInt(v,10):void 0,D=L?parseInt(L,10):void 0;x=await e.planExtension({extensionRef:$.ref,command:B.name,input:h,taskId:Number.isFinite(m)?m:void 0,ifRevision:Number.isFinite(D)?D:void 0}),E=null,I=null,N=eo($.id,B.name),R("扩展执行计划预检通过")}catch(m){A=m.message||"预检计划失败"}finally{w=null,O()}})()});let p=document.getElementById("extCopyPlanIdBtn");p&&x&&(p.onclick=()=>{Ne(x.planId,"planId")});let k=document.getElementById("extRunKeyInput");k&&(k.oninput=()=>{N=k.value.trim()});let V=document.getElementById("extExecuteRunBtn");V&&x&&(V.onclick=()=>{let m=x;if(!m){A="输入参数已变更，请先重新执行 Step 1 预检生成计划。",O();return}(async()=>{let D=N.trim();if(!D){A="请提供合法的幂等执行键 (key)。",O();return}w="正在执行扩展计划...",A=null,O();try{E=await e.runExtension({planId:m.planId,key:D}),I=null;let P=await e.listExtensionJobs({limit:30}).catch(()=>null);P&&(u=P.jobs||[]),R(`扩展作业已完成（${E.status}）`)}catch(P){A=P.message||"执行扩展计划失败"}finally{w=null,O()}})()});let q=document.getElementById("extVerifyJobBtn");q&&E&&(q.onclick=()=>{(async()=>{w="正在独立回读核验产物...",A=null,O();try{I=await e.verifyExtension({jobId:E.jobId}),R(I.verified?"产物独立回读核验通过":"产物核验失败：发现内容篡改或缺失")}catch(m){A=m.message||"产物核验失败"}finally{w=null,O()}})()})},K=()=>{let $=A?`<div class="banner banner-danger" style="margin-bottom:10px;font-size:12px;">${a(A)}</div>`:"";if(u.length===0){t.innerHTML=`${$}<div class="empty-col" style="padding:24px;">暂无扩展作业历史记录。</div>`;return}t.innerHTML=`
      ${$}
      <div class="stack-sm">
        ${u.map(B=>`
          <div style="border:1px solid var(--border);border-radius:8px;padding:10px;display:flex;flex-direction:column;gap:4px;">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
              <div>
                <strong>${a(B.extensionRef)} / ${a(B.command)}</strong>
                <span class="tag-pill" style="margin-left:6px;font-size:10.5px;">${a(B.status)}</span>
                <span class="text-faint mono" style="margin-left:6px;font-size:10.5px;">verified=${String(B.verified)}</span>
              </div>
              <button type="button" class="btn btn-xs" data-verify-job="${a(B.jobId)}">重新核验</button>
            </div>
            <div class="text-muted" style="font-size:11.5px;">${a(B.summary)}</div>
            <div class="text-faint mono" style="font-size:10.5px;">jobId=${a(B.jobId)} | key=${a(B.idempotencyKey)} | artifacts=${B.artifacts.length}</div>
          </div>
        `).join("")}
      </div>`,t.querySelectorAll("[data-verify-job]").forEach(B=>{B.onclick=()=>{let S=B.dataset.verifyJob||"";(async()=>{try{let T=await e.verifyExtension({jobId:S});I=T,R(`${S}: ${T.verified?"核验通过 ✓":"核验失败 ✕"}`),await b()}catch(T){R(`核验失败：${T.message}`)}})()}})};return n.onclick=()=>{r="run",O()},s.onclick=()=>{r="jobs",O()},o.onclick=()=>{b()},i.onclick=()=>Te("extensionModal"),We({id:"extensionModal"}),{async open($){l=$,r="run",Re("extensionModal"),await b()},reset(){g=null,u=[],c="",f="",h={},x=null,E=null,I=null,A=null},close(){Te("extensionModal")}}}var ro="agentboard.followAgent.enabled",pr=2400,mr=9e3,fr=12,gr=new Set(["agent","cli","workflow"]),hr=new Set(["Shift","Control","Alt","Meta","CapsLock","NumLock","ScrollLock","AltGraph"]);function vr(){try{return window.localStorage.getItem(ro)==="1"}catch{return!1}}function ao(e){try{window.localStorage.setItem(ro,e?"1":"0")}catch{}}function Cs(e){return e instanceof Element?!!(e.closest("[data-follow-control]")||e.closest("#followAgentBtn")||e.closest("#followAgentPopover")||e.closest("#followAgentBanner")):!1}function oo(e){switch(e){case"agent":return"Agent";case"cli":return"CLI";case"workflow":return"Workflow";case"human":return"人工";default:return"系统"}}function yr(e){switch(e){case"plan":return"方案";case"scope":return"范围";case"review":return"评审";case"test":return"测试";case"workflow_step":return"工作流";case"file":return"文件";case"checkpoint":return"检查点";default:return"工单"}}function io(e){switch(e){case"Following":return{label:"跟随中",dotClass:"is-following"};case"Waiting":return{label:"待命跟随",dotClass:"is-following"};case"Paused":return{label:"已暂停",dotClass:"is-paused"};case"Connected":return{label:"跟随关",dotClass:"is-connected"};case"Connecting":return{label:"连接中",dotClass:"is-connecting"};case"Reconnecting":return{label:"重连中",dotClass:"is-reconnecting"};case"Disconnected":default:return{label:"已断开",dotClass:"is-disconnected"}}}function lo(e){let t=document.getElementById("followAgentBtn"),n=document.getElementById("followAgentDot"),s=document.getElementById("followAgentText"),o=document.getElementById("followAgentPopover"),i=document.getElementById("followAgentBanner"),r=vr(),l=!1,g="",u="Connecting",c="",f=0,h=0,v=null,L=[],N,x,E=null,I=()=>u==="Connecting"?"Connecting":u==="Reconnecting"?"Reconnecting":u==="Disconnected"?"Disconnected":r?l?"Paused":v?"Following":"Waiting":"Connected",w=()=>{if(!t||!n||!s)return;let S=I(),{label:T,dotClass:y}=io(S);t.dataset.followState=S,t.classList.toggle("is-follow-active",S==="Following"||S==="Waiting"),t.classList.toggle("is-follow-paused",S==="Paused"),n.className=`live-dot follow-dot ${y}`,s.textContent=T,t.title=`跟随智能体 (${S}) · 仓库修订 r${f} · SSE #${h}`},A=()=>{x!==void 0&&(window.clearTimeout(x),x=void 0)},M=()=>{A(),E=null,i&&(i.classList.add("hidden"),i.innerHTML="")},C=(S,T=!1)=>{if(!i)return;E=S,A();let y=S.taskId?`#${S.taskId}`:"看板",H=S.revision?` · r${S.revision}`:"",d=oo(S.actorKind),p=yr(S.targetType);i.innerHTML=`
      <div class="follow-banner-main">
        <div class="follow-banner-head">
          <span class="tag tag-branch">${a(d)} · ${a(p)}</span>
          <strong class="mono">${a(y)}${a(H)}</strong>
          <span class="text-faint">${a(Gn(S.atUtc))}</span>
          ${T?'<span class="tag tag-warn">已暂停跟随（人工操作中）</span>':""}
        </div>
        <div class="follow-banner-summary">${a(S.summary||S.eventKind)}</div>
      </div>
      <div class="follow-banner-actions">
        ${T?'<button type="button" class="btn btn-primary btn-xs" id="followBannerResumeBtn" data-follow-control="1">继续跟随</button>':""}
        ${S.taskId?`<button type="button" class="btn btn-xs" id="followBannerLocateBtn" data-follow-control="1">${fe("eye",12)}<span>定位</span></button>`:""}
        ${S.taskId?'<button type="button" class="btn btn-xs" id="followBannerDetailBtn" data-follow-control="1">查看详情</button>':""}
        ${S.taskId?'<button type="button" class="btn btn-warn btn-xs" id="followBannerRollbackBtn" data-follow-control="1">回滚检查点</button>':""}
        <button type="button" class="btn btn-ghost btn-xs" id="followBannerCloseBtn" data-follow-control="1" title="关闭提示">✕</button>
      </div>
    `,i.classList.remove("hidden"),i.querySelector("#followBannerResumeBtn")?.addEventListener("click",k=>{k.stopPropagation(),U()}),i.querySelector("#followBannerLocateBtn")?.addEventListener("click",k=>{k.stopPropagation(),S.taskId&&(e.onLocateTask(S.taskId,S.targetType),W(S.taskId))}),i.querySelector("#followBannerDetailBtn")?.addEventListener("click",k=>{k.stopPropagation(),S.taskId&&e.onOpenTaskDetail(S.taskId)}),i.querySelector("#followBannerRollbackBtn")?.addEventListener("click",k=>{k.stopPropagation(),S.taskId&&e.onRollbackCheckpoint(S.taskId)}),i.querySelector("#followBannerCloseBtn")?.addEventListener("click",k=>{k.stopPropagation(),M()}),x=window.setTimeout(()=>{M()},mr)},W=S=>{N!==void 0&&(window.clearTimeout(N),N=void 0),document.querySelectorAll("[data-agent-flash]").forEach(y=>{delete y.dataset.agentFlash});let T=()=>{let y=document.querySelector(`.task-row-card[data-task-id="${S}"]`);y&&(y.dataset.agentFlash="true");let H=document.getElementById("detailId"),d=document.getElementById("detailDrawer");if(d&&!d.classList.contains("hidden")&&H?.textContent===`#${S}`){let p=d.querySelector(".modal-detail-card");p&&(p.dataset.agentFlash="true")}};window.requestAnimationFrame(()=>{T(),window.setTimeout(T,160)}),N=window.setTimeout(()=>{document.querySelectorAll("[data-agent-flash]").forEach(y=>{delete y.dataset.agentFlash}),N=void 0},pr)},b=()=>{if(!o)return;let S=I(),{label:T,dotClass:y}=io(S),H=v?Gn(v.atUtc):"暂无",d=v?`${v.taskId?`#${v.taskId} `:""}${v.summary||v.eventKind}`:"等待 Agent / CLI / Workflow 活动事件…",p=L.length>0?L.slice(0,6).map(k=>`
          <button type="button" class="follow-event-row" data-follow-jump="${k.taskId??""}" data-follow-control="1">
            <div class="follow-event-top">
              <span class="tag">${a(oo(k.actorKind))}</span>
              <span class="mono">${k.taskId?`#${k.taskId}`:"全局"}${k.revision?` · r${k.revision}`:""}</span>
              <span class="text-faint" style="margin-left:auto;">${a(Gn(k.atUtc))}</span>
            </div>
            <div class="follow-event-summary">${a(k.summary||k.eventKind)}</div>
          </button>
        `).join(""):'<div class="text-muted" style="font-size:11.5px;padding:6px 2px;">尚无结构化活动记录</div>';o.innerHTML=`
      <div class="follow-pop-head" data-follow-control="1">
        <div style="display:flex;align-items:center;gap:7px;">
          <i class="live-dot follow-dot ${y}"></i>
          <strong>Follow Agent · ${a(T)}</strong>
          <span class="tag mono">${a(S)}</span>
        </div>
        <button type="button" class="btn btn-xs ${r?"btn-primary":""}" id="followPopToggleBtn" data-follow-control="1">
          ${r?"关闭跟随":"开启跟随"}
        </button>
      </div>
      ${l&&r?`
        <div class="banner banner-warn" style="margin:6px 0;padding:7px 9px;font-size:11.5px;" data-follow-control="1">
          <div>检测到人工操作${g?`（${a(g)}）`:""}，已自动暂停镜头跟随（后台仍实时同步）。</div>
          <div style="margin-top:6px;">
            <button type="button" class="btn btn-primary btn-xs" id="followPopResumeBtn" data-follow-control="1">▶ 继续跟随</button>
          </div>
        </div>
      `:""}
      <div class="follow-pop-meta" data-follow-control="1">
        <div class="kv-k">当前仓库</div><div class="mono">${a(c||"-")} · 修订合计 r${f}</div>
        <div class="kv-k">事件游标</div><div class="mono">SSE seq #${h}</div>
        <div class="kv-k">最近提交</div><div>${a(H)} · <span class="text-muted">${a(d)}</span></div>
      </div>
      <div class="action-bar" style="justify-content:space-between;margin:8px 0 6px;" data-follow-control="1">
        <span class="text-faint" style="font-size:11px;">人工点击/滚轮/按键即自动暂停，绝不抢焦点</span>
        <button type="button" class="btn btn-xs" id="followPopReconnectBtn" data-follow-control="1">${fe("refresh",11)}<span>重连</span></button>
      </div>
      <div class="follow-event-list" data-follow-control="1">
        ${p}
      </div>
    `,o.querySelector("#followPopToggleBtn")?.addEventListener("click",k=>{k.stopPropagation(),z(!r)}),o.querySelector("#followPopResumeBtn")?.addEventListener("click",k=>{k.stopPropagation(),U()}),o.querySelector("#followPopReconnectBtn")?.addEventListener("click",k=>{k.stopPropagation(),e.onReconnect(),R("正在重新连接实时事件流...")}),o.querySelectorAll("[data-follow-jump]").forEach(k=>{k.addEventListener("click",V=>{V.stopPropagation();let q=Number(k.dataset.followJump);Number.isFinite(q)&&q>0&&(e.onLocateTask(q),W(q),e.onOpenTaskDetail(q))})})},O=(S="")=>{!r||l||(l=!0,g=S,w(),o&&!o.classList.contains("hidden")&&b(),E&&i&&!i.classList.contains("hidden")&&C(E,!0))},U=()=>{r=!0,l=!1,g="",ao(!0),w(),o&&!o.classList.contains("hidden")&&b(),v?.taskId?(e.onLocateTask(v.taskId,v.targetType),W(v.taskId),C(v,!1)):R("已恢复 Follow Agent 实时跟随")},z=S=>{r=S,l=!1,g="",ao(r),r||M(),w(),o&&!o.classList.contains("hidden")&&b(),R(r?"已开启「跟随智能体」模式（人工操作自动暂停）":"已关闭「跟随智能体」模式")},K=S=>{!r||l||Cs(S.target)||O("指针交互")},$=S=>{!r||l||Cs(S.target)||O("滚轮浏览")},B=S=>{!r||l||hr.has(S.key)||Cs(S.target)||O("键盘输入")};return window.addEventListener("pointerdown",K,{capture:!0,passive:!0}),window.addEventListener("wheel",$,{capture:!0,passive:!0}),window.addEventListener("keydown",B,{capture:!0,passive:!0}),w(),{getState:I,isEnabled:()=>r,setEnabled:z,resume:U,pause:O,setConnectionState(S){u=S,w(),o&&!o.classList.contains("hidden")&&b()},setRepoMeta(S){S.repoName!==void 0&&(c=S.repoName),typeof S.boardRevision=="number"&&(f=S.boardRevision),typeof S.latestSeq=="number"&&S.latestSeq>h&&(h=S.latestSeq),w(),o&&!o.classList.contains("hidden")&&b()},handleActivity(S){typeof S.seq=="number"&&S.seq>h&&(h=S.seq),L=[S,...L.filter(y=>y.seq!==S.seq)].slice(0,fr);let T=gr.has((S.actorKind||"").toLowerCase());T&&(v=S),w(),o&&!o.classList.contains("hidden")&&b(),!(!r||!T)&&(l||(S.taskId&&(e.onLocateTask(S.taskId,S.targetType),W(S.taskId)),C(S,!1)))},handleResyncRequired(S){typeof S.latestSeq=="number"&&S.latestSeq>h&&(h=S.latestSeq),w(),o&&!o.classList.contains("hidden")&&b()},renderPopover:b,destroy(){window.removeEventListener("pointerdown",K,{capture:!0}),window.removeEventListener("wheel",$,{capture:!0}),window.removeEventListener("keydown",B,{capture:!0}),A(),N!==void 0&&window.clearTimeout(N)}}}var po="agentboard.theme",Ls=new Set,Kt=br(),co=null,uo=!1;function br(){try{let e=window.localStorage.getItem(po);if(e==="light"||e==="dark"||e==="system")return e}catch{}return"system"}function wr(e){try{window.localStorage.setItem(po,e)}catch{}}function mo(){return Kt}function Rs(){return Kt==="light"||Kt==="dark"?Kt:co||(typeof window<"u"&&typeof window.matchMedia=="function"?window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light":"dark")}function As(){let e=Rs(),t=document.documentElement;t.dataset.theme=e,t.dataset.themePref=Kt,t.style.colorScheme=e;for(let n of Ls)n(e,Kt);return e}function fo(){if(!uo&&(uo=!0,As(),typeof window<"u"&&typeof window.matchMedia=="function")){let e=window.matchMedia("(prefers-color-scheme: dark)"),t=()=>{Kt==="system"&&As()};typeof e.addEventListener=="function"?e.addEventListener("change",t):typeof e.addListener=="function"&&e.addListener(t)}}function go(e){return Kt=e,wr(e),As()}function ho(e){return Ls.add(e),()=>Ls.delete(e)}function Ds(e,t){return e==="system"?`跟随系统（当前：${t==="light"?"米色茶韵":"工业深灰"}）`:e==="light"?"明亮 · 米色茶韵":"暗色 · 工业灰"}function vo(e,t,n=!1){return!e||e.length===0?'<div class="text-muted" style="font-size:11px;">暂未检测到已注册运行环境。</div>':`<div style="margin-top:6px;display:flex;flex-direction:column;gap:5px;">${[...e].sort((i,r)=>{let l=i.name===t?1:0,g=r.name===t?1:0;if(l!==g)return g-l;let u=i.isAvailable?1:0,c=r.isAvailable?1:0;return u!==c?c-u:i.name.localeCompare(r.name)}).map(i=>{let r=i.displayName?.trim()||i.name,l=!!(t&&i.name===t),g=!!i.capabilities?.supportsLiveProbe,u=!!i.capabilities?.supportsDynamicModelSync,c=!!i.capabilities?.supportsConnectionConfig,f=i.transportKind?`<span class="tag" style="font-size:10px;" title="传输方式">${a(i.transportKind)}</span>`:"",h=l?'<span class="tag" style="font-size:10px;border-color:var(--accent);color:var(--accent);">默认</span>':"",v=g||u||c?`<div style="display:flex;gap:4px;flex-shrink:0;flex-wrap:wrap;justify-content:flex-end;">
           ${g?`<button type="button" class="btn btn-xs res-adapter-probe-btn" data-adapter-probe="${a(i.name)}" title="探活检查 ${a(r)} 连接状态">探活</button>`:""}
           ${u?`<button type="button" class="btn btn-xs res-adapter-refresh-models-btn" data-adapter-refresh-models="${a(i.name)}" title="刷新并同步 ${a(r)} 可用模型列表">刷新模型</button>`:""}
           ${c?`<button type="button" class="btn btn-xs" id="resToggleConnectBtn" title="配置 ${a(r)} 连接">${n?"收起配置":"连接配置"}</button>`:""}
         </div>`:"";return`
      <div style="padding:6px 8px;border:1px solid var(--border-subtle);border-radius:6px;background:var(--surface-2);">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
          <div style="display:flex;align-items:center;gap:5px;min-width:0;flex-wrap:wrap;">
            <span class="tag ${i.isAvailable?"tag-hash":"tag-warn"}" title="${a(i.statusSummary)}">
              ${a(r)}: ${i.isAvailable?"就绪":"未连"}
            </span>
            ${h}
            ${f}
          </div>
          ${v}
        </div>
        ${i.statusSummary?`<div class="text-muted" style="font-size:10.5px;line-height:1.35;margin-top:4px;word-break:break-word;">${a(i.statusSummary)}</div>`:""}
      </div>
    `}).join("")}</div>`}function yo(e,t){e.querySelectorAll(".res-adapter-probe-btn").forEach(n=>{n.onclick=()=>{let s=n.dataset.adapterProbe||"";!s||!t.onProbeAdapter||(n.disabled=!0,n.textContent="探活中...",t.onProbeAdapter(s).finally(()=>{n.disabled=!1,n.textContent="探活"}))}}),e.querySelectorAll(".res-adapter-refresh-models-btn").forEach(n=>{n.onclick=()=>{let s=n.dataset.adapterRefreshModels||"";!s||!t.onRefreshAdapterModels||(n.disabled=!0,n.textContent="刷新中...",t.onRefreshAdapterModels(s).finally(()=>{n.disabled=!1,n.textContent="刷新模型"}))}})}function kr(e){let t=e.config?.antigravitySyncScriptPath?.trim();if(t)return t;let n=e.snapshot?.repositoryRoot?.trim()??"";if(!n)return"SyncAntigravity.ps1";let s=n.includes("\\")?"\\":"/";return`${n.replace(/[\\/]+$/,"")}${s}Tools${s}AgentBoard${s}SyncAntigravity.ps1`}function $r(e){return`pwsh -File "${e}"`}function Sr(e){return`请帮我重新连接 AgentBoard：在当前 Antigravity 会话终端中执行同步脚本 "${e}"（例如 pwsh -File "${e}"，若本机未安装 pwsh 可改用 powershell -File "${e}"），完成后探活确认连接成功。`}function bo(e,t,n="auto"){let s=t.getBoundingClientRect(),o=window.innerWidth,i=window.innerHeight,r=10;e.style.left="0px",e.style.right="auto";let l=e.offsetWidth||320,g=e.offsetHeight||0,c=n==="left"||n==="auto"&&s.left+s.width/2<o/2?s.left:s.right-l,f=Math.max(r,o-l-r),h=Math.max(r,Math.min(c,f));e.style.left=`${Math.round(h)}px`,e.style.right="auto";let v=s.bottom+6,L=v;if(g>0&&v+g>i-r&&s.top-g-6>=r)L=s.top-g-6;else{let N=g>0?Math.min(g,i-r*2):Math.min(200,i-r*2),x=Math.max(r,i-N-r);L=Math.max(r,Math.min(v,x))}e.style.top=`${Math.round(L)}px`}function Hs(e,t,n){let s=t.mergeQueue,o=t.testQueue,i=s?.active,r=s?.queued||[],l=o?.running||[],g=o?.queued||[],u=o?.maxConcurrentTestRuns??t.snapshot?.maxConcurrentTestRuns??1,c=!!(t.snapshot?.queuesPaused||s?.queuesPaused||o?.queuesPaused),f=!!t.snapshot?.hibernateActive,h=i?l.find(b=>b.taskId===i.taskId&&b.kind==="MergeVerify"):void 0,v=i?`<div class="queue-entry" data-pop-task="${i.taskId}">
         <div class="queue-entry-head">
           <span><span class="task-key task-key-sm">#${i.taskId}</span> <strong>${a(i.taskTitle)}</strong></span>
         </div>
         ${as(i,void 0,h)}
       </div>`:'<div class="empty-col" style="padding:10px;">当前没有正在合入的工单</div>',L=r.length>0?r.map(b=>`
        <div class="queue-entry" data-pop-task="${b.taskId}">
          <div class="queue-entry-head">
            <span><strong>#${b.queuePosition}</strong> <span class="task-key task-key-sm">#${b.taskId}</span> ${a(b.taskTitle)}</span>
          </div>
          <div class="card-meta">
            ${b.blockedByMergeLock?'<span class="tag tag-warn">🔒 等冲突单解锁</span>':""}
            ${b.likelyReusableVerification?'<span class="tag tag-hash">⚡ 可复用验证</span>':""}
            ${b.estimatedWaitMs?`<span class="text-muted">预计等 ~${Ge(b.estimatedWaitMs)}</span>`:""}
            <span class="tag tag-prio">P${b.priority}</span>
          </div>
        </div>
      `).join(""):"",N=l.length>0?l.map(b=>`
        <div class="queue-entry" data-pop-task="${b.taskId}">
          <div class="queue-entry-head">
            <span><span class="task-key task-key-sm">#${b.taskId}</span> <strong>${a(b.taskTitle)}</strong></span>
          </div>
          ${Dn(b,"Running",!1)}
        </div>
      `).join(""):'<div class="empty-col" style="padding:10px;">当前无运行中的托管测试</div>',x=g.length>0?g.map(b=>`
        <div class="queue-entry" data-pop-task="${b.taskId}">
          <div class="queue-entry-head">
            <span><strong>第 ${b.queuePosition} 位</strong> <span class="task-key task-key-sm">#${b.taskId}</span> ${a(b.taskTitle)}</span>
            <span class="test-progress-meta">${b.estimatedRemainingMs?`约等 ~${Ge(b.estimatedRemainingMs)}`:a(b.verifyPreset)}</span>
          </div>
        </div>
      `).join(""):"",E=c&&!f?`<div class="banner banner-warn" style="margin-bottom:10px;display:flex;justify-content:space-between;align-items:center;gap:8px;">
         <span>⏸ 合并与测试队列已暂停，排队中的合并与托管测试暂不拉取执行</span>
         <button type="button" class="btn btn-sm btn-primary" id="popResumeQueuesBtn">▶ 恢复队列</button>
       </div>`:"",I=s?.mergeLockTaskId?`<div class="banner banner-warn" style="margin-bottom:10px;display:flex;justify-content:space-between;align-items:center;gap:8px;">
         <span>🔒 工单 <strong>#${s.mergeLockTaskId}</strong> 正在修复合并冲突，已暂停拉取其他工单合入</span>
         <button type="button" class="btn btn-sm" id="popUnlockMergeBtn">手动解锁</button>
       </div>`:"",w=(o?.diagnostics||[]).filter(b=>b.severity==="Warning"||b.severity==="Error"),A=w.length>0?`<div class="banner banner-warn" style="margin-bottom:10px;display:flex;justify-content:space-between;align-items:center;gap:8px;">
         <span>⚠ 检测到 ${w.length} 项测试效能告警：${a(w[0].title)}</span>
         ${n.onOpenTestProfilerModal?'<button type="button" class="btn btn-xs" id="popBannerProfilerBtn">查看画像</button>':""}
       </div>`:"";e.innerHTML=`
    <div class="section-head" style="margin-bottom:10px;">
      <h3 style="margin:0;font-size:13px;color:var(--text);">🔀 合并与测试队列实况</h3>
      <div class="action-bar" style="gap:6px;">
        <span class="text-muted">共享并发上限 ${l.length}/${u}</span>
        <button type="button" class="btn btn-xs ${c?"btn-primary":""}" id="popToggleQueuesPausedBtn" ${f?"disabled":""}>${c?"▶ 恢复队列":"⏸ 暂停队列"}</button>
        ${n.onOpenTestProfilerModal?'<button type="button" class="btn btn-xs" id="popOpenProfilerBtn">🧪 测试画像</button>':""}
      </div>
    </div>
    ${E}
    ${I}
    ${A}
    <div class="queue-grid">
      <div class="queue-col">
        <div class="queue-col-head">
          <span>串行合并流水线</span>
          <span class="column-count">${(i?1:0)+r.length}</span>
        </div>
        ${v}
        ${L?`<div class="text-muted" style="margin-top:4px;">等待顺位（${r.length}）</div>${L}`:""}
      </div>
      <div class="queue-col">
        <div class="queue-col-head">
          <span>托管测试并发槽</span>
          <span class="column-count">${l.length}/${u} · 队 ${g.length}</span>
        </div>
        ${N}
        ${x?`<div class="text-muted" style="margin-top:4px;">排队名单（${g.length}）</div>${x}`:""}
      </div>
    </div>
  `,e.querySelectorAll("[data-pop-task]").forEach(b=>{b.onclick=()=>{e.classList.add("hidden"),n.onSelectTask(Number(b.dataset.popTask))}});let M=e.querySelector("#popToggleQueuesPausedBtn");M&&!f&&(M.onclick=()=>{n.onUpdateRuntime(void 0,void 0,void 0,void 0,void 0,!c)});let C=e.querySelector("#popResumeQueuesBtn");C&&(C.onclick=()=>{n.onUpdateRuntime(void 0,void 0,void 0,void 0,void 0,!1)});let W=e.querySelector("#popUnlockMergeBtn");if(W&&s?.mergeLockTaskId){let b=s.mergeLockTaskId;W.onclick=()=>{(async()=>await Fe(`确定手动解除工单 #${b} 的合并独占锁吗？`,"解除合并独占锁","确认解除")&&n.onUpdateRuntime(void 0,void 0,void 0,void 0,!0))()}}for(let b of["popOpenProfilerBtn","popBannerProfilerBtn"]){let O=e.querySelector(`#${b}`);O&&n.onOpenTestProfilerModal&&(O.onclick=()=>{e.classList.add("hidden"),n.onOpenTestProfilerModal?.()})}}function is(e,t,n){let s=document.activeElement;if(s&&e.contains(s)&&s.closest("#resAntigravityForm"))return;let{snapshot:o,adapters:i,testQueue:r}=t,l=t.hasActiveRepository!==!1&&!!o,g=o?.maxConcurrency??8,u=r?.maxConcurrentTestRuns??o?.maxConcurrentTestRuns??1,c=Math.max(1,o?.totalLogicalProcessors??16),f=o?.testMaxCpuCores??0,h=f>0&&f<c?`${f}/${c}`:`不限(${c})`,v=(i||[]).find(y=>y.name==="antigravity"),L=e.dataset.antigravityConnectOpen==="1",N=kr(t),x=$r(N),E=Sr(N),I=t.userConfig?.effectiveDefaultAdapter||t.config?.defaultAdapter||"",w=vo(i,I,L),A=l&&o?`
      <div class="resource-row">
        <div>
          <div style="font-size:12px;font-weight:600;">AI 会话运行槽上限</div>
          <div class="text-muted">当前占槽 ${o.activeSlotCount} 个</div>
        </div>
        <div class="stepper">
          <button type="button" class="btn btn-sm" id="resDecConc">-</button>
          <span class="stepper-val">${g}</span>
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
          <span class="stepper-val">${h}</span>
          <button type="button" class="btn btn-sm" id="resIncCores">+</button>
        </div>
      </div>
    `:'<div class="text-muted" style="font-size:11.5px;padding:4px 0 8px;">当前未选择 Git 仓库，添加或新建仓库后可调节该仓库的运行槽与验证并发。</div>';e.innerHTML=`
    <div class="section-head" style="margin-bottom:8px;">
      <h3 style="margin:0;font-size:13px;color:var(--text);">⚙ 并发与运行环境</h3>
      <span class="text-muted">${l&&o?`${a(o.repositoryName)} (${a(o.baseBranch)})`:"无仓库模式"}</span>
    </div>
    ${A}
    ${xr(t)}
    <div style="margin-top:8px;padding-top:8px;border-top:1px solid var(--border-subtle);">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:6px;">
        <span class="text-muted">执行环境（Harness）</span>
        ${I?`<span class="text-muted" style="font-size:11px;">默认：${a(I)}</span>`:""}
      </div>
      ${w}
      ${v?`
      <div id="resAntigravityForm" class="${L?"":"hidden"}" style="margin-top:8px;padding:8px;border:1px solid var(--border-subtle);border-radius:6px;background:var(--surface-2);">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:6px;flex-wrap:wrap;">
          <span style="font-size:11px;font-weight:600;">Antigravity 连接配置（可选）</span>
          <div style="display:flex;gap:4px;">
            <button type="button" class="btn btn-xs" id="resCopyChatPromptBtn" title="${a(E)}">复制对话指令</button>
            <button type="button" class="btn btn-xs" id="resCopySyncCmdBtn" title="${a(x)}">复制脚本命令</button>
          </div>
        </div>
        <div class="text-muted" style="font-size:11px;margin-bottom:6px;line-height:1.45;">
          仅当使用 Antigravity 时需要配置：可复制对话指令到 Antigravity 对话中同步，或手动填入地址与令牌：
        </div>
        <div style="font-size:10px;padding:4px 6px;margin-bottom:6px;border-radius:4px;background:var(--surface-inset);border:1px solid var(--border-subtle);word-break:break-all;user-select:all;font-family:var(--font-mono, monospace);" title="同步脚本绝对路径">
          ${a(N)}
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
  `;let M=e.querySelector("#resDecConc");M&&(M.onclick=()=>{n.onUpdateRuntime(void 0,Math.max(1,g-1))});let C=e.querySelector("#resIncConc");C&&(C.onclick=()=>{n.onUpdateRuntime(void 0,Math.min(32,g+1))});let W=e.querySelector("#resDecTest");W&&(W.onclick=()=>{n.onUpdateRuntime(void 0,void 0,Math.max(1,u-1))});let b=e.querySelector("#resIncTest");b&&(b.onclick=()=>{n.onUpdateRuntime(void 0,void 0,Math.min(16,u+1))});let O=e.querySelector("#resDecCores");O&&(O.onclick=()=>{if(c<=1)return;let y=f<=0||f>=c?c-1:Math.max(1,f-1);n.onUpdateRuntime(void 0,void 0,void 0,y)});let U=e.querySelector("#resIncCores");U&&(U.onclick=()=>{if(f<=0||f>=c)return;let y=f+1>=c?0:f+1;n.onUpdateRuntime(void 0,void 0,void 0,y)}),e.querySelector("#resOpenPerfPlanBtn")?.addEventListener("click",()=>{n.onOpenPerformancePlanModal?.()}),e.querySelectorAll(".res-quick-preset-btn").forEach(y=>{y.onclick=()=>{let H=y.dataset.presetId||"";!H||!n.onApplyPerformancePreset||(y.disabled=!0,n.onApplyPerformancePreset(H).finally(()=>{y.disabled=!1}))}});let z=e.querySelector("#resProbeAntigravityBtn");z&&(z.onclick=()=>{n.onProbeAntigravity&&(z.disabled=!0,z.textContent="检测中...",n.onProbeAntigravity().finally(()=>{z.disabled=!1,z.textContent="重连检测"}))});let K=e.querySelector("#resToggleConnectBtn"),$=e.querySelector("#resAntigravityForm");K&&$&&(K.onclick=()=>{let y=$.classList.contains("hidden");e.dataset.antigravityConnectOpen=y?"1":"0",$.classList.toggle("hidden",!y),K.textContent=y?"收起配置":"连接配置"});let B=e.querySelector("#resCopyChatPromptBtn");B&&(B.onclick=()=>{navigator.clipboard?.writeText(E).then(()=>{n.onShowToast?.("已复制对话指令（含绝对路径），请粘贴发送到任意 Antigravity 对话执行")}).catch(()=>{n.onShowToast?.(`请复制发送到 Antigravity 对话：${E}`)})});let S=e.querySelector("#resCopySyncCmdBtn");S&&(S.onclick=()=>{navigator.clipboard?.writeText(x).then(()=>{n.onShowToast?.("已复制脚本命令（含绝对路径），需在具备 Antigravity 环境变量的会话终端执行")}).catch(()=>{n.onShowToast?.(`请手动执行：${x}`)})});let T=e.querySelector("#resAgSubmitBtn");T&&(T.onclick=()=>{if(!n.onConnectAntigravity)return;let y=e.querySelector("#resAgAddress")?.value.trim()??"",H=e.querySelector("#resAgToken")?.value.trim()??"",d=e.querySelector("#resAgProjectId")?.value.trim()??"";if(!y||!H){n.onShowToast?.("请填写服务地址和 CSRF 令牌");return}T.disabled=!0,T.textContent="连接中...",n.onConnectAntigravity({lsAddress:y,csrfToken:H,projectId:d||void 0}).then(p=>{p?.connected&&(e.dataset.antigravityConnectOpen="0")}).finally(()=>{T.disabled=!1,T.textContent="连接"})}),yo(e,n)}function xr(e){let t=e.performancePlan;if(!t)return"";let n=t.currentMaxCpuPerformancePercent!==null&&t.currentMaxCpuPerformancePercent!==void 0?`${t.currentMaxCpuPerformancePercent}%`:t.cpuControlSupported?"未知":"不支持",s=t.nextTrigger?`下次：${t.nextTrigger.displayText} → ${t.nextTrigger.presetName}`:t.enabled?"暂无待触发规则":"自动计划已停用",o=(t.presets||[]).slice(0,6).map(i=>`<button type="button" class="btn btn-xs ${t.activePresetId===i.id?"btn-primary":""} res-quick-preset-btn" data-preset-id="${a(i.id)}" title="${a(i.description||i.name)}">${a(i.name)}</button>`).join("");return`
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
  `}var wo=!1,Ce=null;function Wn(){return{modal:document.getElementById("pathPickerModal"),titleEl:document.getElementById("pathPickerTitle"),quickBarEl:document.getElementById("pathPickerQuickBar"),breadcrumbsEl:document.getElementById("pathPickerBreadcrumbs"),addressInput:document.getElementById("pathPickerAddressInput"),goBtn:document.getElementById("pathPickerGoBtn"),upBtn:document.getElementById("pathPickerUpBtn"),rootsBtn:document.getElementById("pathPickerRootsBtn"),refreshBtn:document.getElementById("pathPickerRefreshBtn"),hiddenCb:document.getElementById("pathPickerHiddenCb"),filterInput:document.getElementById("pathPickerFilterInput"),newFolderToggleBtn:document.getElementById("pathPickerNewFolderToggleBtn"),newFolderWrap:document.getElementById("pathPickerNewFolderWrap"),newFolderInput:document.getElementById("pathPickerNewFolderInput"),newFolderCreateBtn:document.getElementById("pathPickerNewFolderCreateBtn"),newFolderCancelBtn:document.getElementById("pathPickerNewFolderCancelBtn"),listEl:document.getElementById("pathPickerList"),noticeEl:document.getElementById("pathPickerNotice"),selectedPreviewEl:document.getElementById("pathPickerSelectedPreview"),confirmBtn:document.getElementById("pathPickerConfirmBtn"),cancelBtn:document.getElementById("pathPickerCancelBtn"),closeBtn:document.getElementById("closePathPickerBtn")}}function rs(e){if(!Ce)return;let t=Ce.resolve;Ce=null,Te("pathPickerModal"),t(e)}async function Mt(e){if(!Ce)return;let t=Wn();t.listEl.innerHTML='<div class="empty-col" style="padding:24px;">正在读取目录...</div>',t.noticeEl.classList.add("hidden");try{let n=await Ce.transport.browseFileSystem({path:e,mode:Ce.mode,includeHidden:Ce.includeHidden});if(!Ce)return;Ce.lastResult=n,Ce.currentPath=n.currentPath||"",Ce.mode==="directory"&&(Ce.selectedPath=n.currentPath||""),n.requestedPathMissing&&(t.noticeEl.textContent=n.currentPath?`原路径不存在，已自动定位到最近上级目录：${n.currentPath}`:"原路径不存在，已切换至磁盘根目录列表。",t.noticeEl.classList.remove("hidden")),Fs()}catch(n){t.listEl.innerHTML=`<div class="banner banner-err">读取目录失败：${a(n.message)}</div>`}}function Fs(){if(!Ce||!Ce.lastResult)return;let e=Wn(),t=Ce.lastResult;e.addressInput.value=t.currentPath||"",e.upBtn.disabled=t.isRootList&&!t.parentPath,e.newFolderToggleBtn.classList.toggle("hidden",!Ce.allowCreateFolder||!t.currentPath),t.currentPath||e.newFolderWrap.classList.add("hidden"),e.quickBarEl.innerHTML=(t.quickAccess||[]).map(i=>{let r=i.kind==="home"?"home":i.kind==="drive"?"hard-drive":i.kind==="repo"?"git-branch":"folder";return`<button type="button" class="path-quick-chip ${t.currentPath&&t.currentPath.toLowerCase()===i.fullPath.toLowerCase()?"is-active":""}" data-pp-jump="${a(i.fullPath)}" title="${a(i.fullPath)}">${fe(r,12)}<span>${a(i.label)}</span></button>`}).join(""),e.quickBarEl.querySelectorAll("[data-pp-jump]").forEach(i=>{i.onclick=()=>{Mt(i.dataset.ppJump||"")}});let n=[`<button type="button" class="path-crumb-btn ${t.isRootList?"is-active":""}" data-pp-crumb="__roots__" title="磁盘与根目录">${fe("hard-drive",12)}<span>根目录</span></button>`,...(t.breadcrumbs||[]).map((i,r,l)=>`<span class="path-crumb-sep">/</span><button type="button" class="path-crumb-btn ${r===l.length-1?"is-active":""}" data-pp-crumb="${a(i.fullPath)}" title="${a(i.fullPath)}">${a(i.label)}</button>`)].join("");e.breadcrumbsEl.innerHTML=n,e.breadcrumbsEl.querySelectorAll("[data-pp-crumb]").forEach(i=>{i.onclick=()=>{let r=i.dataset.ppCrumb||"";Mt(r==="__roots__"?"__roots__":r)}});let s=Ce.filterText.trim().toLowerCase(),o=(t.entries||[]).filter(i=>!s||i.name.toLowerCase().includes(s));o.length===0?e.listEl.innerHTML=`<div class="empty-col" style="padding:20px;">${s?"当前筛选无匹配目录或文件":"该目录下没有子文件夹"}</div>`:(e.listEl.innerHTML=o.map(i=>{let r=!!(Ce?.selectedPath&&Ce.selectedPath.toLowerCase()===i.fullPath.toLowerCase()),l=i.isDirectory?i.isGitRepository?"git-branch":"folder":"file-text",g=i.isGitRepository?'<span class="tag tag-hash">Git 仓库</span>':"",u=!i.isDirectory&&typeof i.sizeBytes=="number"?`<span class="text-faint mono">${i.sizeBytes<1024?`${i.sizeBytes} B`:`${(i.sizeBytes/1024).toFixed(1)} KB`}</span>`:"",c=i.isDirectory||Ce?.mode==="all"?`<button type="button" class="btn btn-xs ${r?"btn-primary":""}" data-pp-select="${a(i.fullPath)}">选中</button>`:"",f=i.isDirectory?'<span class="text-faint" style="font-size:10.5px;">进入</span>':"";return`
          <div class="path-entry-row ${r?"is-selected":""}" data-pp-row="${a(i.fullPath)}" data-pp-dir="${i.isDirectory?"1":"0"}">
            <div class="path-entry-main">
              <span class="path-entry-icon ${i.isGitRepository?"is-git":""}">${fe(l,15)}</span>
              <span class="path-entry-name" title="${a(i.fullPath)}">${a(i.name)}</span>
              ${g}
            </div>
            <div class="path-entry-actions">
              ${u}
              ${f}
              ${c}
            </div>
          </div>
        `}).join(""),t.truncated&&e.listEl.insertAdjacentHTML("beforeend",'<div class="text-faint" style="padding:6px 10px;">目录内容超过 500 项，可使用上方过滤框快速定位。</div>'),e.listEl.querySelectorAll("[data-pp-row]").forEach(i=>{let r=i.dataset.ppRow||"",l=i.dataset.ppDir==="1";i.onclick=()=>{Ce&&(l?Mt(r):(Ce.selectedPath=r,Ws(),Fs()))},i.ondblclick=()=>{Ce&&(!l||Ce.mode==="directory")&&rs(r)}}),e.listEl.querySelectorAll("[data-pp-select]").forEach(i=>{i.onclick=r=>{r.stopPropagation(),Ce&&(Ce.selectedPath=i.dataset.ppSelect||"",Ws(),e.listEl.querySelectorAll("[data-pp-row]").forEach(l=>{let g=(l.dataset.ppRow||"").toLowerCase()===Ce?.selectedPath.toLowerCase();l.classList.toggle("is-selected",g)}))}})),Ws()}function Ws(){if(!Ce)return;let e=Wn(),t=Ce.selectedPath||Ce.currentPath||"";e.selectedPreviewEl.textContent=t||"请进入或选择一个目录",e.confirmBtn.disabled=!t}function Tr(){if(wo)return;wo=!0;let e=Wn();We({id:"pathPickerModal",onClose:()=>{if(Ce){let n=Ce.resolve;Ce=null,n(null)}}}),e.closeBtn.onclick=()=>rs(null),e.cancelBtn.onclick=()=>rs(null),e.confirmBtn.onclick=()=>{let n=Ce?.selectedPath||Ce?.currentPath||"";n&&rs(n)},e.goBtn.onclick=()=>{Mt(e.addressInput.value.trim()||"__roots__")},e.addressInput.addEventListener("keydown",n=>{n.key==="Enter"&&(n.preventDefault(),Mt(e.addressInput.value.trim()||"__roots__"))}),e.upBtn.onclick=()=>{Ce?.lastResult&&Mt(Ce.lastResult.parentPath||"__roots__")},e.rootsBtn.onclick=()=>{Mt("__roots__")},e.refreshBtn.onclick=()=>{Ce&&Mt(Ce.currentPath||"__roots__")},e.hiddenCb.onchange=()=>{Ce&&(Ce.includeHidden=e.hiddenCb.checked,Mt(Ce.currentPath||"__roots__"))},e.filterInput.oninput=()=>{Ce&&(Ce.filterText=e.filterInput.value,Fs())},e.newFolderToggleBtn.onclick=()=>{let n=e.newFolderWrap.classList.contains("hidden");e.newFolderWrap.classList.toggle("hidden",!n),n&&(e.newFolderInput.value="",e.newFolderInput.focus())},e.newFolderCancelBtn.onclick=()=>{e.newFolderWrap.classList.add("hidden")};let t=async()=>{if(!Ce||!Ce.currentPath)return;let n=e.newFolderInput.value.trim();if(!n){R("请输入新文件夹名称"),e.newFolderInput.focus();return}e.newFolderCreateBtn.disabled=!0;try{let s=await Ce.transport.createDirectory(Ce.currentPath,n);e.newFolderWrap.classList.add("hidden"),R(`已创建目录：${s.name}`),await Mt(s.fullPath)}catch(s){R(`创建目录失败：${s.message}`)}finally{e.newFolderCreateBtn.disabled=!1}};e.newFolderCreateBtn.onclick=()=>{t()},e.newFolderInput.addEventListener("keydown",n=>{n.key==="Enter"&&(n.preventDefault(),t())})}function Mr(e,t={}){Tr(),Ce&&(Ce.resolve(null),Ce=null);let n=Wn();return n.titleEl.textContent=t.title||"选择本地目录路径",n.filterInput.value="",n.hiddenCb.checked=!1,n.newFolderWrap.classList.add("hidden"),new Promise(s=>{Ce={transport:e,mode:t.mode||"directory",allowCreateFolder:!!t.allowCreateFolder,currentPath:t.initialPath?.trim()||"",selectedPath:t.initialPath?.trim()||"",includeHidden:!1,filterText:"",lastResult:null,resolve:s},Re("pathPickerModal",{focusSelector:"#pathPickerAddressInput"}),Mt(t.initialPath?.trim()||void 0)})}function Fn(e,t,n={}){if(!e||e.dataset.pathPickerWired==="1")return;e.dataset.pathPickerWired="1";let s=document.createElement("div");s.className="path-input-group";let o=e.parentElement;o&&(o.insertBefore(s,e),s.appendChild(e));let i=document.createElement("button");i.type="button",i.className="btn btn-sm path-browse-btn",i.title=n.title||"浏览并选择路径",i.innerHTML=`${fe("folder",13)}<span>选择路径</span>`,i.onclick=()=>{Mr(t,{...n,initialPath:e.value.trim()||n.initialPath}).then(r=>{r&&(e.value=r,e.dispatchEvent(new Event("input",{bubbles:!0})),e.dispatchEvent(new Event("change",{bubbles:!0})))})},s.appendChild(i)}function Ir(e){return e.split(/[\r\n,，]+/).map(t=>t.trim()).filter(Boolean)}function ko(e){return e==="Svn"?'<span class="tag">SVN</span>':e==="Directory"?'<span class="tag">目录</span>':""}function $o(e){if(e.effectiveIsolationMode==="InPlaceBackup"){let t=e.isolationModeReason||"仓库体量较大，已切换为原地受影响文件备份模式（串行执行与测试）";return`<span class="tag tag-warn" title="${a(t)}">原地备份</span>`}return""}function ls(e,t,n){let s=t.repositories||[],o=t.activeRepositoryId||null,i=s.length===0?'<div class="text-muted" style="padding:10px 4px;font-size:12px;">尚未登记任何 Git 仓库。可点击下方按钮添加已有仓库或新建一个仓库。</div>':s.map(r=>{let l=!!(o&&r.id===o),g=r.exists?r.loadError?'<span class="tag tag-warn">加载异常</span>':r.runningTaskCount>0||r.mergeQueuedCount>0?`<span class="tag tag-hash">运行 ${r.runningTaskCount}${r.mergeQueuedCount>0?` · 合并 ${r.mergeQueuedCount}`:""}</span>`:`<span class="tag">活跃 ${r.activeTaskCount}</span>`:'<span class="tag tag-warn">目录缺失</span>';return`
        <button type="button" class="repo-switcher-item ${l?"is-active":""}" data-switch-repo="${a(r.id)}" title="${a(r.path)}">
          <div class="repo-switcher-item-top">
            <span class="repo-switcher-name">${l?"✓ ":""}${a(r.name)} <span class="text-muted" style="font-weight:400;">· ${a(r.baseBranch||"main")}</span></span>
            <div style="display:flex;gap:4px;align-items:center;flex-shrink:0;">
              ${ko(r.vcsKind)}
              ${$o(r)}
              ${(r.defaultAllowedScopes?.length??0)>0?`<span class="tag" title="默认允许范围：${a(r.defaultAllowedScopes.join(", "))}">限范围</span>`:""}
              ${r.requireWalkthroughByDefault?'<span class="tag tag-warn" title="该仓库已开启强制 Walkthrough">需WT</span>':""}
              ${r.requireParentAuditRound===!1?'<span class="tag" title="该仓库已关闭父单独立审计轮次">免审计</span>':""}
              ${g}
            </div>
          </div>
          <div class="repo-switcher-path mono">${a(r.path)}</div>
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
  `,e.querySelectorAll("[data-switch-repo]").forEach(r=>{r.onclick=()=>{let l=r.dataset.switchRepo||"";if(!l||l===o){e.classList.add("hidden");return}r.disabled=!0,n.onSwitchRepo(l).finally(()=>{e.classList.add("hidden")})}}),e.querySelector("#popAddRepoBtn").onclick=()=>{e.classList.add("hidden"),n.onOpenManager("repos")},e.querySelector("#popOpenUserConfigBtn").onclick=()=>{e.classList.add("hidden"),n.onOpenManager("user")}}function So(e,t,n,s){let o=t.adapters||[],i=t.userConfig,r=i?.defaultAdapter||"auto",l=i?.effectiveDefaultAdapter||t.config?.defaultAdapter||"",g=[`<option value="auto"${r==="auto"?" selected":""}>自动选择可用运行环境${l?`（当前：${a(l)}）`:""}</option>`,...o.map(x=>{let E=x.displayName||x.name,I=x.isAvailable?"就绪":"未连";return`<option value="${a(x.name)}"${r===x.name?" selected":""}>${a(E)} (${I})</option>`})].join(""),u=o.map(x=>`
    <span class="tag ${x.isAvailable?"tag-hash":""}" title="${a(x.statusSummary)}">
      ${a(x.displayName||x.name)}: ${x.isAvailable?"就绪":"未连"}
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
            <select id="emptyPrefAdapter">${g}</select>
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
  `,Fn(e.querySelector("#emptyAddRepoPath"),n,{title:"选择本地 Git 仓库目录",mode:"directory",allowCreateFolder:!1}),Fn(e.querySelector("#emptyCreateRepoPath"),n,{title:"选择或新建仓库目录",mode:"directory",allowCreateFolder:!0});let c=e.querySelector("#emptyAddRepoForm");c.onsubmit=x=>{x.preventDefault();let E=e.querySelector("#emptyAddRepoBtn"),I=e.querySelector("#emptyAddRepoPath").value.trim(),w=e.querySelector("#emptyAddRepoName").value.trim(),A=e.querySelector("#emptyAddRepoBranch").value.trim(),M=e.querySelector("#emptyAddInitGit").checked;I&&(E.disabled=!0,E.textContent="添加中...",n.addOrCreateRepository({path:I,name:w||void 0,baseBranch:A||void 0,createDirectory:!1,initializeGit:M,createInitialCommit:!0,activate:!0}).then(async C=>{R(`已添加仓库：${C.repository.name}`),await s.onRepositoryChanged()}).catch(C=>{R(`添加仓库失败：${C.message}`)}).finally(()=>{E.disabled=!1,E.textContent="添加并进入看板"}))};let f=e.querySelector("#emptyCreateRepoForm");f.onsubmit=x=>{x.preventDefault();let E=e.querySelector("#emptyCreateRepoBtn"),I=e.querySelector("#emptyCreateRepoPath").value.trim(),w=e.querySelector("#emptyCreateRepoName").value.trim(),A=e.querySelector("#emptyCreateRepoBranch").value.trim()||"main",M=e.querySelector("#emptyCreateInitCommit").checked;I&&(E.disabled=!0,E.textContent="创建中...",n.addOrCreateRepository({path:I,name:w||void 0,baseBranch:A,createDirectory:!0,initializeGit:!0,createInitialCommit:M,activate:!0}).then(async C=>{R(`已新建并切换到仓库：${C.repository.name}`),await s.onRepositoryChanged()}).catch(C=>{R(`新建仓库失败：${C.message}`)}).finally(()=>{E.disabled=!1,E.textContent="新建并进入看板"}))};let h=e.querySelector("#emptyUserPrefForm"),v=e.querySelector("#emptyPrefAdapter"),L=e.querySelector("#emptyPrefModelHost"),N=ft(L,{transport:n,boardState:t,adapterName:v.value,value:i?.defaultModel||"",allowEmpty:!0,emptyLabel:"（留空 / 按环境默认模型）",includeTierOptions:!0,allowCustom:!0});v.onchange=()=>{N.setState({adapterName:v.value})},h.onsubmit=x=>{x.preventDefault();let E=v.value,I=N.getValue();n.updateUserConfig({defaultAdapter:E,defaultModel:I}).then(async()=>{R("已保存逐用户默认执行环境配置"),await s.onUserConfigUpdated()}).catch(w=>{R(`保存失败：${w.message}`)})},e.querySelector("#emptyOpenSessionLocalBtn")?.addEventListener("click",()=>{s.onOpenSessionLocal?.()}),e.querySelector("#emptyOpenWorkflowLibBtn")?.addEventListener("click",()=>{s.onOpenWorkflowLibrary?.()})}function xo(e,t){let n=document.getElementById("repoManagerBody"),s=document.getElementById("repoMgrTabReposBtn"),o=document.getElementById("repoMgrTabUserBtn"),i="repos",r=null,l=[],g=null,u=null,c=[],f=()=>{for(let E of c)E.destroy();c=[]},h=()=>{f(),Te("repoManagerModal")};We({id:"repoManagerModal",onClose:h}),document.getElementById("closeRepoManagerBtn").onclick=h,s.onclick=()=>{i="repos";try{L()}catch(E){R(`渲染仓库配置面板失败：${E.message}`)}},o.onclick=()=>{i="user";try{L()}catch(E){R(`渲染仓库配置面板失败：${E.message}`)}};async function v(E){r=E;try{let I=await e.listRepositories();l=I.repositories||[],g=I.activeRepositoryId||null,u=I.userConfig||E?.userConfig||null}catch{l=E?.repositories||[],g=E?.activeRepositoryId||null,u=E?.userConfig||null}try{L()}catch(I){R(`渲染仓库配置面板失败：${I.message}`)}}function L(){s.classList.toggle("active",i==="repos"),o.classList.toggle("active",i==="user"),i==="repos"?N():x()}function N(){f();let E=r?.adapters||[],I=l.length===0?'<div class="text-muted" style="padding:12px 0;">当前尚未登记任何 Git 仓库，请在下方添加已有目录或新建仓库。</div>':l.map(M=>{let C=!!(g&&M.id===g),W=M.configuredDefaultAdapter||"",b=[`<option value=""${W?"":" selected"}>跟随用户默认${u?.effectiveDefaultAdapter?`（${a(u.effectiveDefaultAdapter)}）`:""}</option>`,...E.map(K=>{let $=K.displayName||K.name;return`<option value="${a(K.name)}"${W.toLowerCase()===K.name.toLowerCase()?" selected":""}>${a($)}（${K.isAvailable?"就绪":"未连"}）</option>`})].join(""),O=!!(M.configuredDefaultAdapter||M.configuredDefaultModel),U=M.effectiveDefaultAdapter||u?.effectiveDefaultAdapter||"-",z=M.effectiveDefaultModel||u?.effectiveDefaultModel||"-";return`
          <div class="repo-mgr-row ${C?"is-active":""}">
            <div style="min-width:0;flex:1;">
              <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                <strong>${a(M.name)}</strong>
                <span class="tag">${a(M.baseBranch||"main")}</span>
                ${ko(M.vcsKind)}
                ${$o(M)}
                ${O?`<span class="tag tag-plan" title="仓库级模型覆写：${a(U)} / ${a(z)}">仓级模型</span>`:""}
                ${C?'<span class="tag tag-hash">当前活跃</span>':""}
                ${M.exists?"":'<span class="tag tag-warn">目录不存在</span>'}
                ${M.loadError?`<span class="tag tag-warn" title="${a(M.loadError)}">异常</span>`:""}
                <span class="text-muted" style="font-size:11px;">活跃 ${M.activeTaskCount} · 运行 ${M.runningTaskCount}</span>
              </div>
              <div class="text-muted mono" style="font-size:11px;margin-top:3px;word-break:break-all;">代码目录：${a(M.path)}</div>
              <div class="text-muted mono" style="font-size:10.5px;margin-top:2px;word-break:break-all;">隔离数据：${a(M.dataDirectory)}</div>
              <div class="field-row" style="margin-top:8px;gap:8px;align-items:end;flex-wrap:wrap;">
                <label class="field" style="flex:1;min-width:140px;font-size:11.5px;">
                  <span>仓库默认执行环境</span>
                  <select data-mgr-default-adapter="${a(M.id)}">${b}</select>
                </label>
                <div class="field" style="flex:1.45;min-width:190px;font-size:11.5px;">
                  <span>仓库默认模型（可选，支持 Pro / Flash / Lite）</span>
                  <div data-mgr-default-model-host="${a(M.id)}"></div>
                </div>
                <div class="action-bar" style="flex-shrink:0;padding-bottom:1px;">
                  <button type="button" class="btn btn-sm" data-mgr-save-model="${a(M.id)}" title="保存此仓库默认模型并自动同步未开始工单">保存模型</button>
                  ${O?`<button type="button" class="btn btn-ghost btn-sm" data-mgr-reset-model="${a(M.id)}" title="清除仓库级模型覆写，恢复跟随用户默认">恢复默认</button>`:""}
                </div>
              </div>
              <div class="text-muted" style="font-size:10.5px;margin-top:2px;">当前生效默认：<code>${a(U)}</code> / <code>${a(z)}</code>（修改后将自动同步本仓使用默认项的未开始工单）</div>
              <label class="checkbox-inline" style="margin-top:6px;font-size:11.5px;">
                <input type="checkbox" data-mgr-wt-toggle="${a(M.id)}" ${M.requireWalkthroughByDefault?"checked":""} />
                <span>强制要求 Walkthrough（关闭工单前必交总结文档，默认关闭）</span>
              </label>
              <label class="checkbox-inline" style="margin-top:4px;font-size:11.5px;">
                <input type="checkbox" data-mgr-audit-toggle="${a(M.id)}" ${M.requireParentAuditRound!==!1?"checked":""} />
                <span>父单收尾前启用独立审计轮次（须派独立子代理循环审查完整改动、清理技术债与程序边界直到共识，默认开启）</span>
              </label>
              <div class="field-row" style="margin-top:6px;gap:8px;align-items:end;flex-wrap:wrap;">
                <label class="field" style="flex:1;min-width:140px;font-size:11.5px;">
                  <span>最低审阅策略（ReviewPolicy）</span>
                  <select data-mgr-review-policy="${a(M.id)}">
                    <option value="Agent"${(M.reviewPolicy||"Agent")==="Agent"?" selected":""}>Agent（仅需 AI 审阅 · 默认）</option>
                    <option value="None"${M.reviewPolicy==="None"?" selected":""}>None（无需审阅）</option>
                    <option value="RequiredHuman"${M.reviewPolicy==="RequiredHuman"?" selected":""}>RequiredHuman（必须人工审阅）</option>
                  </select>
                </label>
                <label class="field" style="flex:1;min-width:150px;font-size:11.5px;">
                  <span>范围校验模式</span>
                  <select data-mgr-scope-mode="${a(M.id)}">
                    <option value="EnforceWhenDeclared"${(M.scopeEnforcement||"EnforceWhenDeclared")==="EnforceWhenDeclared"?" selected":""}>EnforceWhenDeclared（声明即强制 · 默认）</option>
                    <option value="RequireScope"${M.scopeEnforcement==="RequireScope"?" selected":""}>RequireScope（全员必须声明范围）</option>
                    <option value="WarnOnly"${M.scopeEnforcement==="WarnOnly"?" selected":""}>WarnOnly（仅警告不阻断）</option>
                    <option value="Off"${M.scopeEnforcement==="Off"?" selected":""}>Off（关闭范围校验）</option>
                  </select>
                </label>
                <label class="field" style="flex:1;min-width:155px;font-size:11.5px;">
                  <span>工作区隔离策略</span>
                  <select data-mgr-isolation-mode="${a(M.id)}">
                    <option value="Auto"${(M.workspaceIsolationMode||"Auto")==="Auto"?" selected":""}>Auto（按体积自动选择 · 默认）</option>
                    <option value="Isolated"${M.workspaceIsolationMode==="Isolated"?" selected":""}>Isolated（强制完整隔离）</option>
                    <option value="InPlaceBackup"${M.workspaceIsolationMode==="InPlaceBackup"?" selected":""}>InPlaceBackup（原地备份 · 串行）</option>
                  </select>
                </label>
              </div>
              <label class="checkbox-inline" style="margin-top:4px;font-size:11.5px;">
                <input type="checkbox" data-mgr-self-expand="${a(M.id)}" ${M.allowAgentSelfExpandScope?"checked":""} />
                <span>允许子代理/MCP 自批扩范围（AllowAgentSelfExpandScope，默认关闭）</span>
              </label>
              <div style="display:flex;gap:6px;align-items:end;margin-top:6px;">
                <label class="field" style="flex:1;font-size:11.5px;">
                  <span>默认允许修改范围（defaultAllowedScopes，留空即不限制；目录请带 /** 或末尾 /）</span>
                  <input type="text" class="mono" data-mgr-scopes-input="${a(M.id)}" value="${a((M.defaultAllowedScopes||[]).join(", "))}" placeholder="留空不设限制；例如 Src/**, Docs/, docs/*.md（逗号分隔）" />
                </label>
                <button type="button" class="btn btn-sm" data-mgr-save-scopes="${a(M.id)}">保存范围</button>
              </div>
            </div>
            <div style="display:flex;gap:6px;flex-shrink:0;align-items:center;">
              ${C?"":`<button type="button" class="btn btn-sm btn-primary" data-mgr-switch="${a(M.id)}">切换</button>`}
              <button type="button" class="btn btn-sm btn-danger" data-mgr-remove="${a(M.id)}" data-mgr-name="${a(M.name)}">移除</button>
            </div>
          </div>
        `}).join("");n.innerHTML=`
      <div class="stack-sm">
        <div class="section-head">
          <h3 style="margin:0;font-size:13px;">已登记仓库列表（各仓库数据库、附件与 Worktree 严格隔离）</h3>
          <span class="text-muted">${l.length} 个仓库</span>
        </div>
        <div class="repo-mgr-list">${I}</div>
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
    `;for(let M of l){let C=n.querySelector(`[data-mgr-default-adapter="${CSS.escape(M.id)}"]`),W=n.querySelector(`[data-mgr-default-model-host="${CSS.escape(M.id)}"]`),b=n.querySelector(`[data-mgr-save-model="${CSS.escape(M.id)}"]`),O=n.querySelector(`[data-mgr-reset-model="${CSS.escape(M.id)}"]`);if(!C||!W||!b)continue;let U=ft(W,{transport:e,boardState:r,adapterName:C.value||"auto",value:M.configuredDefaultModel||"",allowEmpty:!0,emptyLabel:"（跟随用户默认）",includeTierOptions:!0,allowCustom:!0});c.push(U),C.onchange=()=>{U.setState({adapterName:C.value||"auto"})},b.onclick=()=>{b.disabled=!0,b.textContent="保存中...",e.updateRepositorySettings(M.id,{defaultAdapter:C.value,defaultModel:U.getValue()}).then(async z=>{l=z.repositories||l;let K=z.syncedTaskCount??0,$=K>0?`（已同步更新 ${K} 个未开始工单）`:"";R(`已保存「${z.repository.name}」默认模型配置${$}`),await t.onUserConfigUpdated(),N()}).catch(z=>{R(`保存仓库模型配置失败：${z.message}`)}).finally(()=>{b.disabled=!1,b.textContent="保存模型"})},O&&(O.onclick=()=>{O.disabled=!0,e.updateRepositorySettings(M.id,{defaultAdapter:"",defaultModel:""}).then(async z=>{l=z.repositories||l;let K=z.syncedTaskCount??0,$=K>0?`（已同步更新 ${K} 个未开始工单）`:"";R(`已恢复「${z.repository.name}」跟随用户默认模型${$}`),await t.onUserConfigUpdated(),N()}).catch(z=>{R(`恢复默认失败：${z.message}`)}).finally(()=>{O.disabled=!1})})}n.querySelectorAll("[data-mgr-wt-toggle]").forEach(M=>{M.onchange=()=>{let C=M.dataset.mgrWtToggle||"";if(!C)return;let W=M.checked;M.disabled=!0,e.updateRepositorySettings(C,{requireWalkthrough:W}).then(async b=>{l=b.repositories||l,R(`已为仓库「${b.repository.name}」${W?"开启":"关闭"}默认 Walkthrough 要求`),await t.onUserConfigUpdated()}).catch(b=>{M.checked=!W,R(`更新仓库 Walkthrough 开关失败：${b.message}`)}).finally(()=>{M.disabled=!1})}}),n.querySelectorAll("[data-mgr-audit-toggle]").forEach(M=>{M.onchange=()=>{let C=M.dataset.mgrAuditToggle||"";if(!C)return;let W=M.checked;M.disabled=!0,e.updateRepositorySettings(C,{requireParentAuditRound:W}).then(async b=>{l=b.repositories||l,R(`已为仓库「${b.repository.name}」${W?"开启":"关闭"}父单收尾前独立审计轮次`),await t.onUserConfigUpdated()}).catch(b=>{M.checked=!W,R(`更新父单独立审计开关失败：${b.message}`)}).finally(()=>{M.disabled=!1})}}),n.querySelectorAll("[data-mgr-review-policy]").forEach(M=>{let C=M.dataset.mgrReviewPolicy||"",W=M.value;M.dataset.prev=W,M.onchange=()=>{if(!C)return;let b=M.value,O=M.dataset.prev||"Agent";M.disabled=!0,e.updateRepositorySettings(C,{reviewPolicy:b}).then(async U=>{l=U.repositories||l,M.dataset.prev=b,R(`已将「${U.repository.name}」最低审阅策略设为 ${b}`),await t.onUserConfigUpdated()}).catch(U=>{M.value=O,R(`更新审阅策略失败：${U.message}`)}).finally(()=>{M.disabled=!1})}}),n.querySelectorAll("[data-mgr-scope-mode]").forEach(M=>{let C=M.dataset.mgrScopeMode||"",W=M.value;M.dataset.prev=W,M.onchange=()=>{if(!C)return;let b=M.value,O=M.dataset.prev||"EnforceWhenDeclared";M.disabled=!0,e.updateRepositorySettings(C,{scopeEnforcement:b}).then(async U=>{l=U.repositories||l,M.dataset.prev=b,R(`已将「${U.repository.name}」范围校验模式设为 ${b}`),await t.onUserConfigUpdated()}).catch(U=>{M.value=O,R(`更新范围校验模式失败：${U.message}`)}).finally(()=>{M.disabled=!1})}}),n.querySelectorAll("[data-mgr-isolation-mode]").forEach(M=>{let C=M.dataset.mgrIsolationMode||"",W=M.value;M.dataset.prev=W,M.onchange=()=>{if(!C)return;let b=M.value,O=M.dataset.prev||"Auto";M.disabled=!0,e.updateRepositorySettings(C,{workspaceIsolationMode:b}).then(async U=>{l=U.repositories||l,M.dataset.prev=b,R(`已将「${U.repository.name}」隔离策略设为 ${b}`),await t.onUserConfigUpdated(),await v(r)}).catch(U=>{M.value=O,R(`更新隔离策略失败：${U.message}`)}).finally(()=>{M.disabled=!1})}}),n.querySelectorAll("[data-mgr-self-expand]").forEach(M=>{M.onchange=()=>{let C=M.dataset.mgrSelfExpand||"";if(!C)return;let W=M.checked;M.disabled=!0,e.updateRepositorySettings(C,{allowAgentSelfExpandScope:W}).then(async b=>{l=b.repositories||l,R(`已为「${b.repository.name}」${W?"允许":"禁止"}代理自批扩范围`),await t.onUserConfigUpdated()}).catch(b=>{M.checked=!W,R(`更新自批扩范围开关失败：${b.message}`)}).finally(()=>{M.disabled=!1})}}),n.querySelectorAll("[data-mgr-save-scopes]").forEach(M=>{let C=M.dataset.mgrSaveScopes||"",W=n.querySelector(`[data-mgr-scopes-input="${CSS.escape(C)}"]`),b=()=>{if(!C||!W)return;let O=Ir(W.value);M.disabled=!0,M.textContent="保存中...",e.updateRepositorySettings(C,{defaultAllowedScopes:O}).then(async U=>{l=U.repositories||l;let z=U.repository.defaultAllowedScopes||[];W.value=z.join(", "),R(z.length>0?`已保存「${U.repository.name}」默认允许范围（${z.length} 条）`:`已清空「${U.repository.name}」默认修改范围限制`),await t.onUserConfigUpdated()}).catch(U=>{R(`保存默认范围失败：${U.message}`)}).finally(()=>{M.disabled=!1,M.textContent="保存范围"})};M.onclick=b,W&&(W.onkeydown=O=>{O.key==="Enter"&&(O.preventDefault(),b())})}),n.querySelectorAll("[data-mgr-switch]").forEach(M=>{M.onclick=()=>{let C=M.dataset.mgrSwitch||"";C&&(M.disabled=!0,e.switchRepository(C).then(async W=>{R(`已切换仓库：${W.repository.name}`),h(),await t.onRepositoryChanged()}).catch(W=>{R(`切换失败：${W.message}`),M.disabled=!1}))}}),n.querySelectorAll("[data-mgr-remove]").forEach(M=>{M.onclick=()=>{let C=M.dataset.mgrRemove||"",W=M.dataset.mgrName||C;C&&(async()=>{if(await Fe(`确定将仓库「${W}」从 AgentBoard 看板列表中移除吗？（不会删除磁盘上的代码目录和历史数据库，后续可随时重新添加）`,"移除仓库登记","确认移除",!0))try{await e.removeRepository(C,!1),R(`已移除仓库登记：${W}`),await t.onRepositoryChanged(),await v(r)}catch(O){let U=O.message;if(U.includes("force=true"))try{if(!await Fe(`${U}

是否强制从看板列表移除？`,"强制移除仓库","强制移除",!0))return;await e.removeRepository(C,!0),R(`已强制移除仓库登记：${W}`),await t.onRepositoryChanged(),await v(r)}catch(z){R(`强制移除失败：${z.message}`)}else R(`移除失败：${U}`)}})()}});let w=n.querySelector("#mgrRepoPath");Fn(w,e,{title:"选择或新建仓库目录",mode:"directory",allowCreateFolder:!0});let A=n.querySelector("#mgrAddRepoForm");A.onsubmit=M=>{M.preventDefault();let C=n.querySelector("#mgrAddRepoSubmitBtn"),W=n.querySelector("#mgrRepoPath").value.trim(),b=n.querySelector("#mgrRepoName").value.trim(),O=n.querySelector("#mgrRepoBranch").value.trim(),U=n.querySelector("#mgrVcsKind")?.value||"Auto",z=n.querySelector("#mgrIsolationMode")?.value||"Auto",K=n.querySelector("#mgrCreateDir").checked,$=n.querySelector("#mgrInitGit").checked||K&&(U==="Auto"||U==="Git"),B=n.querySelector("#mgrInitCommit").checked;W&&(C.disabled=!0,C.textContent="处理中...",e.addOrCreateRepository({path:W,name:b||void 0,baseBranch:O||void 0,vcsKind:U,workspaceIsolationMode:z,createDirectory:K,initializeGit:$,createInitialCommit:B,activate:!0}).then(async S=>{R(`已登记并切换到仓库：${S.repository.name}`),h(),await t.onRepositoryChanged()}).catch(S=>{R(`登记仓库失败：${S.message}`)}).finally(()=>{C.disabled=!1,C.textContent="+ 登记并切换"}))}}function x(){f();let E=u,I=r?.adapters||[],w=E?.defaultAdapter||"auto",A=E?.effectiveDefaultAdapter||r?.config?.defaultAdapter||"",M=[`<option value="auto"${w==="auto"?" selected":""}>自动选择可用运行环境${A?`（当前生效：${a(A)}）`:""}</option>`,...I.map($=>{let B=$.displayName||$.name;return`<option value="${a($.name)}"${w===$.name?" selected":""}>${a(B)}（${$.isAvailable?"就绪":"未连"}）</option>`})].join(""),C=$=>[`<option value=""${!$||$==="auto"?" selected":""}>跟随默认执行环境${A?`（${a(A)}）`:""}</option>`,...I.map(B=>{let S=B.displayName||B.name;return`<option value="${a(B.name)}"${$.toLowerCase()===B.name.toLowerCase()?" selected":""}>${a(S)}（${B.isAvailable?"就绪":"未连"}）</option>`})].join(""),W=un.map($=>{let S=E?.modelTiers?.[$.key]?.adapterName||"";return`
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
              <select id="ucTierAdapter_${$.key}">${C(S)}</select>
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
          <div class="text-muted mono" style="font-size:11px;margin-top:4px;word-break:break-all;">配置目录：${a(E?.userHomeDirectory||"~/.agentboard")}</div>
          <div class="text-muted mono" style="font-size:11px;word-break:break-all;">配置文件：${a(E?.configFilePath||"~/.agentboard/user-config.json")}</div>
        </div>

        <div class="tier-config-section">
          <div class="section-head" style="margin-bottom:6px;">
            <h3 style="margin:0;font-size:13px;">${fe("bot",14)}<span>用户级模型档位映射（Pro / Flash / Lite）</span></h3>
          </div>
          <div class="text-muted" style="font-size:11.5px;margin-bottom:8px;">
            为 Pro / Flash / Lite 分别绑定实际的运行环境（Harness）与模型。工单、标签、定时任务或 Agent 拆单使用对应档位时会自动路由至此配置。
          </div>
          <div class="stack-sm">${W}</div>
        </div>

        <div class="field-row">
          <label class="field" style="flex:1;">
            <span>默认执行环境（Harness）</span>
            <select id="ucDefaultAdapter">${M}</select>
          </label>
          <div class="field" style="flex:1.45;">
            <span>默认模型（可选，支持选 Pro / Flash / Lite）</span>
            <div id="ucDefaultModelHost"></div>
          </div>
        </div>
        <span class="text-muted" style="font-size:11px;margin-top:-4px;">仅对未在项目 .agentboard.json 中写死 defaultAdapter 的仓库生效；选「自动」会优先选用本机已连接/可用的 Harness。</span>

        <label class="field">
          <span>默认 Worktree 根目录（可选）</span>
          <input id="ucDefaultWorktreeRoot" type="text" value="${a(E?.defaultWorktreeRoot||"")}" placeholder="留空按项目默认 ../.agentboard-worktrees" />
        </label>
        <div class="field-row">
          <label class="field">
            <span>默认监听主机（重启服务生效）</span>
            <input id="ucServerHost" type="text" value="${a(E?.serverHost||"127.0.0.1")}" />
          </label>
          <label class="field">
            <span>默认监听端口（重启服务生效）</span>
            <input id="ucServerPort" type="number" min="1024" max="65535" value="${E?.serverPort||18490}" />
          </label>
        </div>
        <label class="field">
          <span>自定义更新源 URL（可选，预编译包模式生效）</span>
          <input id="ucUpdateFeedUrl" type="text" class="mono" value="${a(E?.updateFeedUrl||"")}" placeholder="留空默认使用 GitHub Releases，可填自定义 manifest.json 或镜像前缀" />
          <span class="text-muted mono" style="font-size:11px;word-break:break-all;">当前实际生效地址：${a(E?.effectiveUpdateFeedUrl||"默认 GitHub Releases")}</span>
        </label>
        <div class="field" style="margin-top:4px;">
          <span>桌面系统通知（本机偏好）</span>
          <label class="checkbox-inline" style="margin-top:4px;font-size:12px;color:var(--text);">
            <input id="ucNotifyHumanAction" type="checkbox" ${E?.notifyOnHumanActionReady!==!1?"checked":""} />
            <span>当【人工参与】工单前置完成、进入待人工处理状态时发送系统桌面通知（默认开启）</span>
          </label>
        </div>
        <div class="action-bar" style="justify-content:flex-end;margin-top:8px;">
          <button type="submit" id="ucSaveBtn" class="btn btn-primary btn-sm">保存用户配置</button>
        </div>
      </form>
    `;let b=n.querySelector("#ucDefaultAdapter"),O=ft(n.querySelector("#ucDefaultModelHost"),{transport:e,boardState:r,adapterName:b.value,value:E?.defaultModel||"",allowEmpty:!0,emptyLabel:"（留空 / 使用各环境默认模型）",includeTierOptions:!0,allowCustom:!0});c.push(O);let U={};for(let $ of un){let B=n.querySelector(`#ucTierAdapter_${$.key}`),S=n.querySelector(`#ucTierModelHost_${$.key}`),T=E?.modelTiers?.[$.key],y=B.value||b.value||"auto",H=ft(S,{transport:e,boardState:r,adapterName:y,value:T?.model||"",allowEmpty:!0,emptyLabel:`（留空 / 跟随 ${$.label} 环境默认）`,includeTierOptions:!1,allowCustom:!0});c.push(H),U[$.key]={adapterSelect:B,modelSelector:H},B.onchange=()=>{let p=B.value||b.value||"auto",k=p==="auto"?E?.effectiveDefaultAdapter||r?.config?.defaultAdapter||"":p,V=r?.modelsByAdapter?.[k]||[],q=H.getValue(),m=!q||V.some(D=>D.modelId.toLowerCase()===q.toLowerCase());H.setState({adapterName:p,value:m?q:V[0]?.modelId||""})};let d=n.querySelector(`[data-clear-tier="${$.key}"]`);d&&(d.onclick=()=>{B.value="",H.setState({adapterName:b.value||"auto",value:""})})}b.onchange=()=>{O.setState({adapterName:b.value});for(let $ of un){let B=U[$.key];B.adapterSelect.value||B.modelSelector.setState({adapterName:b.value||"auto"})}};let z=n.querySelector("#ucDefaultWorktreeRoot");Fn(z,e,{title:"选择默认 Worktree 根目录",mode:"directory",allowCreateFolder:!0});let K=n.querySelector("#userConfigForm");K.onsubmit=$=>{$.preventDefault();let B=n.querySelector("#ucSaveBtn"),S=b.value,T=O.getValue(),y=n.querySelector("#ucDefaultWorktreeRoot").value.trim(),H=n.querySelector("#ucServerHost").value.trim(),d=Number(n.querySelector("#ucServerPort").value)||18490,p=n.querySelector("#ucUpdateFeedUrl").value,k=n.querySelector("#ucNotifyHumanAction").checked,V={pro:{adapterName:U.pro.adapterSelect.value,model:U.pro.modelSelector.getValue()},flash:{adapterName:U.flash.adapterSelect.value,model:U.flash.modelSelector.getValue()},lite:{adapterName:U.lite.adapterSelect.value,model:U.lite.modelSelector.getValue()}};B.disabled=!0,e.updateUserConfig({defaultAdapter:S,defaultModel:T,modelTiers:V,defaultWorktreeRoot:y,serverHost:H,serverPort:d,updateFeedUrl:p.trim(),notifyOnHumanActionReady:k}).then(async q=>{u=q,r&&(r.userConfig=q);let m=q.syncedTaskCount??0,D=m>0?`（已同步更新 ${m} 个未开始工单）`:"";R(`逐用户配置与模型档位已保存${D}`),await t.onUserConfigUpdated(),x()}).catch(q=>{R(`保存失败：${q.message}`)}).finally(()=>{B.disabled=!1})}}return{open(E,I="repos"){i=I,Re("repoManagerModal"),v(E)},close:h}}function To(e){let t=null,n=!1,s,o=document.getElementById("systemAlertBar"),i=document.getElementById("repoPopover"),r=document.getElementById("followAgentPopover"),l=document.getElementById("queuePopover"),g=document.getElementById("resourcePopover"),u=document.getElementById("toolsMenuPopover"),c=document.getElementById("filterPopover"),f=document.getElementById("repoBadge"),h=document.getElementById("followAgentBtn"),v=document.querySelector(".view-switch"),L=document.getElementById("queuePillBtn"),N=document.getElementById("resourcePillBtn"),x=document.getElementById("toolsMenuBtn"),E=document.getElementById("moreFilterBtn"),I=document.getElementById("refreshBtn"),w=document.getElementById("createBtn"),A=document.querySelector(".filterbar"),M=document.getElementById("filterTimePreset"),C=document.getElementById("customTimeWrap"),W=document.getElementById("filterCustomFrom"),b=document.getElementById("filterCustomTo"),O=document.getElementById("filterTerminalOnly"),U=document.getElementById("filterTagSelect"),z=document.getElementById("filterIncludeChildTags"),K=document.getElementById("filterSearch"),$=document.getElementById("filterCountBadge"),B=document.getElementById("clearFilterBtn"),S=document.getElementById("activeFilterCount"),T=document.getElementById("archiveBoxBtn"),y=()=>{I.innerHTML=`${fe("refresh",13)}<span>刷新</span>`,w.innerHTML=`${fe("plus",13)}<span>新建</span>`,u.querySelectorAll("[data-menu-icon]").forEach(D=>{let P=D.dataset.menuIcon;if(P){let _=D.textContent||"";D.innerHTML=`${fe(P,14)}<span>${a(_)}</span>`}});let m={system:"monitor",light:"sun",dark:"moon"};u.querySelectorAll("[data-theme-pref]").forEach(D=>{let P=D.dataset.themePref,_=D.textContent||"";D.innerHTML=`${fe(m[P],12)}<span>${a(_)}</span>`})},H=()=>{let m=mo(),D=Rs();u.querySelectorAll("[data-theme-pref]").forEach(P=>{P.classList.toggle("active",P.dataset.themePref===m)}),x.title=`外观主题（${Ds(m,D)}）、调度管理、仓库与维护`};y(),H(),ho(()=>{H(),e.onTimelineThemeChanged()}),u.querySelectorAll("[data-theme-pref]").forEach(m=>{m.onclick=()=>{let D=m.dataset.themePref,P=go(D);R(`已切换主题：${Ds(D,P)}`)}});let d=m=>{for(let D of[i,r,l,g,u,c])D!==m&&D.classList.add("hidden")},p=(m,D,P,_="auto")=>{let ee=m.classList.contains("hidden");if(d(m),!ee){m.classList.add("hidden");return}P&&P(),m.classList.remove("hidden"),bo(m,D,_)};f.onclick=m=>{m.stopPropagation(),p(i,f,()=>{let D=e.getBoardState();D&&ls(i,D,e.repoSwitcherCallbacks)},"left")},h.onclick=m=>{m.stopPropagation(),p(r,h,()=>{e.onRenderFollowAgentPopover()},"right")},L.onclick=m=>{m.stopPropagation();let D=e.getBoardState();if(!Ye(D)){e.onOpenRepoManager(D,"repos");return}p(l,L,()=>{let P=e.getBoardState();P&&Hs(l,P,e.popoverCallbacks)},"right")},N.onclick=m=>{m.stopPropagation(),p(g,N,()=>{let D=e.getBoardState();D&&is(g,D,e.popoverCallbacks)},"right")},x.onclick=m=>{m.stopPropagation(),p(u,x,void 0,"right")},E.onclick=m=>{m.stopPropagation(),p(c,E,void 0,"left")},window.addEventListener("resize",()=>d()),document.addEventListener("click",m=>{let D=m.target;!i.contains(D)&&!r.contains(D)&&!l.contains(D)&&!g.contains(D)&&!u.contains(D)&&!c.contains(D)&&d()});let{filterState:k}=e;M.onchange=()=>{k.timePreset=M.value,C.classList.toggle("hidden",k.timePreset!=="custom"),e.onRefreshAll(!1,!0)},W.onchange=()=>{k.customFrom=W.value,e.onRefreshAll(!1,!0)},b.onchange=()=>{k.customTo=b.value,e.onRefreshAll(!1,!0)},O.onchange=()=>{k.filterTerminalOnly=O.checked,e.onRefreshAll(!1,!0)},U.onchange=()=>{k.selectedTagId=U.value?Number(U.value):null,e.onRefreshAll(!1,!0)},z.onchange=()=>{k.includeChildTags=z.checked,e.onRefreshAll(!1,!0)},K.oninput=()=>{k.search=K.value,window.clearTimeout(s),s=window.setTimeout(()=>{e.onRefreshAll(!0,!0)},250)},B.onclick=()=>{k.timePreset="all",k.customFrom="",k.customTo="",k.filterTerminalOnly=!0,k.search="",k.selectedTagId=null,k.includeChildTags=!0,M.value="all",C.classList.add("hidden"),W.value="",b.value="",O.checked=!0,U.value="",z.checked=!0,K.value="",e.onRefreshAll(!1,!0)};function V(m){if(e.isUpdateReconnecting()){o.classList.add("is-reconnecting"),o.classList.remove("hidden"),o.innerHTML=`
        <div class="alert-strip-items">
          <span class="alert-chip alert-chip-info" style="cursor:default;">
            ${fe("refresh",12)}<span>${a(e.getUpdateReconnectMessage()||"新版服务正在重启，预计 2~10 秒自动重连...")}</span>
          </span>
        </div>
        <button type="button" class="btn btn-xs" id="alertOpenUpdateModalBtn">查看更新进度</button>
      `;let ae=o.querySelector("#alertOpenUpdateModalBtn");ae&&(ae.onclick=()=>e.onOpenUpdateModal());return}let D=e.getSystemLifecycleMode();if(D==="restarting"){o.classList.add("is-reconnecting"),o.classList.remove("hidden"),o.innerHTML=`
        <div class="alert-strip-items">
          <span class="alert-chip alert-chip-info" style="cursor:default;">
            ${fe("refresh",12)}<span>${a(e.getSystemLifecycleMessage()||"AgentBoard 服务正在重启，预计 2~10 秒自动重连...")}</span>
          </span>
        </div>
        <button type="button" class="btn btn-xs" id="alertOpenSystemModalBtn">查看系统状态</button>
      `;let ae=o.querySelector("#alertOpenSystemModalBtn");ae&&(ae.onclick=()=>e.onOpenSystemModal());return}if(D==="stopped"){o.classList.remove("is-reconnecting"),o.classList.remove("hidden"),o.innerHTML=`
        <div class="alert-strip-items">
          <span class="alert-chip alert-chip-warn" style="cursor:default;">
            ${fe("power",12)}<span>${a(e.getSystemLifecycleMessage()||"AgentBoard 后台服务已关闭，自动同步已暂停。")}</span>
          </span>
        </div>
        <div class="action-bar">
          <button type="button" class="btn btn-xs" id="alertOpenSystemModalBtn">系统控制</button>
          <button type="button" class="btn btn-primary btn-xs" id="alertReconnectSystemBtn">重新连接</button>
        </div>
      `;let ae=o.querySelector("#alertOpenSystemModalBtn");ae&&(ae.onclick=()=>e.onOpenSystemModal());let pe=o.querySelector("#alertReconnectSystemBtn");pe&&(pe.onclick=()=>{e.onReconnectSystem()});return}o.classList.remove("is-reconnecting");let P=e.getBoardState();if(!P||!Ye(P)){o.classList.add("hidden"),o.innerHTML="";return}let{snapshot:_}=P,ee=[];!!(_.queuesPaused||P.mergeQueue?.queuesPaused||P.testQueue?.queuesPaused)&&!_.hibernateActive&&ee.push(`
        <button type="button" class="alert-chip alert-chip-warn" id="alertResumeQueuesBtn" title="点击立即恢复当前仓库的合并与测试队列">
          ${fe("pause",12)}<span>合并与测试队列已暂停（点击恢复）</span>
        </button>
      `),_.mergeLockTaskId&&ee.push(`
        <button type="button" class="alert-chip alert-chip-warn" data-alert-unlock-lock="${_.mergeLockTaskId}" title="点击查看或手动解除合并独占锁">
          ${fe("lock",12)}<span>合并独占中 #${_.mergeLockTaskId}（点击解锁）</span>
        </button>
      `);for(let ae of m)ee.push(`
        <button type="button" class="alert-chip" data-alert-schedule-task="${ae.lastTaskId||0}" title="${a(ae.overlapWarningMessage||"")}">
          ${fe("alert",12)}<span>定时「${a(ae.name)}」阻塞（跳 ${ae.skippedCount} 次）</span>
        </button>
      `);let F=_.staleSessionTaskIds||[];if(F.length>0&&ee.push(`
        <button type="button" class="alert-chip" data-alert-jump-task="${F[0]}" title="关联会话持续空闲，疑似等待人工确认">
          ${fe("alert",12)}<span>${F.length} 个会话空闲疑卡住（#${F.slice(0,3).join(", #")}${F.length>3?"…":""}）</span>
        </button>
      `),ee.length===0){o.classList.add("hidden"),o.innerHTML="";return}o.classList.remove("hidden"),o.innerHTML=`
      <div class="alert-strip-items">${ee.join("")}</div>
      ${m.length>0?'<button type="button" class="btn btn-xs" id="alertOpenScheduleBtn">管理定时任务</button>':""}
    `;let X=o.querySelector("#alertResumeQueuesBtn");X&&(X.onclick=()=>{e.popoverCallbacks.onUpdateRuntime(void 0,void 0,void 0,void 0,void 0,!1)}),o.querySelectorAll("[data-alert-unlock-lock]").forEach(ae=>{ae.onclick=()=>{let pe=Number(ae.dataset.alertUnlockLock);(async()=>await Fe(`确定手动解除工单 #${pe} 的合并独占锁，放行其他排队工单合入吗？`,"解除合并独占锁","确认解除")&&e.popoverCallbacks.onUpdateRuntime(void 0,void 0,void 0,void 0,!0))()}}),o.querySelectorAll("[data-alert-schedule-task]").forEach(ae=>{ae.onclick=()=>{let pe=Number(ae.dataset.alertScheduleTask);if(pe>0)e.onOpenDetail(pe);else{let G=e.getBoardState();G&&e.onOpenScheduleModal(G)}}}),o.querySelectorAll("[data-alert-jump-task]").forEach(ae=>{ae.onclick=()=>{e.onOpenDetail(Number(ae.dataset.alertJumpTask))}});let te=o.querySelector("#alertOpenScheduleBtn");te&&(te.onclick=()=>{let ae=e.getBoardState();ae&&e.onOpenScheduleModal(ae)})}function q(){let m=e.getBoardState();if(!m)return;let D=e.getActiveView(),P=m.repositories||[],_=document.getElementById("menuRepoMgrMeta");_&&(_.textContent=P.length>0?`${P.length} 仓库`:"未添加");let ee=document.getElementById("menuPerfPlanMeta");if(ee){let ge=m.performancePlan;ge?ge.enabled?ge.nextTrigger?ee.textContent=`下次 ${ge.nextTrigger.displayText}`:ee.textContent=(ge.presets||[]).length>0?`${ge.presets.length} 预设`:"":ee.textContent="已停用":ee.textContent=""}if(!Ye(m)){f.textContent=P.length>0?`选择仓库 (${P.length}) ▾`:"+ 添加 / 新建仓库 ▾",v.classList.remove("hidden"),A.classList.add("hidden"),document.getElementById("viewBoardBtn").classList.toggle("active",D==="board"),document.getElementById("viewTimelineBtn").classList.toggle("active",D==="timeline"),document.getElementById("viewWorkflowsBtn").classList.toggle("active",D==="workflows"),e.isUpdateReconnecting()||e.getSystemLifecycleMode()!=="normal"?V([]):o.classList.add("hidden"),document.getElementById("slotLiveDot").className="live-dot";let ge=(m.adapters||[]).filter(Le=>Le.isAvailable).length;document.getElementById("resourcePillText").textContent=`运行环境 ${ge}/${(m.adapters||[]).length}`,document.getElementById("queueLiveDot").className="live-dot",document.getElementById("queuePillText").textContent="无仓库",L.classList.remove("is-active","is-test-running","is-warn"),document.getElementById("pauseDispatchBtn").classList.add("hidden"),document.getElementById("createBtn").classList.add("hidden"),document.getElementById("menuScheduleMeta").textContent="",document.getElementById("toolsAlertBadge").classList.add("hidden"),T.textContent="已归档 (0)",T.classList.add("hidden"),e.onRenderHibernateControlsAndBanner(),g.classList.contains("hidden")||is(g,m,e.popoverCallbacks),i.classList.contains("hidden")||ls(i,m,e.repoSwitcherCallbacks);return}v.classList.remove("hidden"),A.classList.toggle("hidden",D==="workflows"),document.getElementById("createBtn").classList.remove("hidden");let{snapshot:se,testQueue:F,mergeQueue:X}=m;f.textContent=`${se.repositoryName} · ${se.baseBranch} ▾`;let te=Math.max(1,se.totalLogicalProcessors??16),ae=se.testMaxCpuCores??0,pe=ae>0&&ae<te?`${ae}核`:"满核",G=document.getElementById("slotLiveDot");G.className=se.dispatchPaused?"live-dot is-warn":se.activeSlotCount>0?"live-dot is-run":"live-dot";let Q=m.performancePlan?.currentMaxCpuPerformancePercent,re=Q!=null&&Q<100?` · CPU ${Q}%`:"";document.getElementById("resourcePillText").textContent=`槽位 ${se.activeSlotCount}/${se.maxConcurrency} · ${pe}${re}`;let Y=m.performancePlan?.recentEvents?.[0];n?Y&&Y.eventId!==t&&(t=Y.eventId,Y.triggerSource==="schedule"&&R(`性能计划已自动触发「${Y.presetName}」：${Y.summary}`)):(n=!0,t=Y?.eventId||null);let ie=X?.active,Z=X?.queued?.length??0,ue=F?.running||[],oe=F?.queued?.length??0,de=document.getElementById("queueLiveDot"),ke=document.getElementById("queuePillText");L.classList.remove("is-active","is-test-running","is-warn");let we=!!(se.queuesPaused||X?.queuesPaused||F?.queuesPaused);if(ie){L.classList.add("is-active"),de.className="live-dot is-merge";let ge=Z+oe;ke.textContent=`合入 #${ie.taskId} ${ie.stageLabel}${ge>0?` (+${ge})`:""}`}else if(ue.length>0){L.classList.add("is-test-running"),de.className="live-dot is-test";let ge=ue[0],Le=(ge.totalStepCount||0)>0?` ${Math.min(ge.currentStepIndex||(ge.completedStepCount||0)+1,ge.totalStepCount)}/${ge.totalStepCount}`:"",je=ge.estimatedRemainingMs?` ~${Ge(ge.estimatedRemainingMs)}`:"",at=Math.max(0,ue.length-1)+oe+Z;ke.textContent=`测试 #${ge.taskId}${Le}${je}${at>0?` (+${at})`:""}`}else if(we&&!se.hibernateActive){L.classList.add("is-warn"),de.className="live-dot is-warn";let ge=Z+oe;ke.textContent=ge>0?`队列已暂停 (${ge})`:"队列已暂停"}else Z>0||oe>0?(L.classList.add("is-warn"),de.className="live-dot is-warn",ke.textContent=`队列等待 ${Z+oe}`):(de.className="live-dot",ke.textContent="验证空闲");e.onRenderHibernateControlsAndBanner();let he=se.scheduledTasks||[],Se=he.filter(ge=>ge.hasOverlapWarning),Ie=he.filter(ge=>ge.enabled).length;document.getElementById("menuScheduleMeta").textContent=Se.length>0?`⚠ ${Se.length} 告警`:Ie>0?`${Ie} 启用`:"";let He=document.getElementById("toolsAlertBadge");Se.length>0?(He.textContent=String(Se.length),He.classList.remove("hidden")):He.classList.add("hidden");let Ke=se.archivedTaskCount??0;T.textContent=`已归档 (${Ke})`,T.classList.toggle("hidden",D!=="board");let Pe=Tt(se.tags||[]),pt=k.selectedTagId!==null?String(k.selectedTagId):"";U.innerHTML=['<option value="">全部标签</option>',...Pe.map(ge=>`<option value="${ge.tag.id}">${"　".repeat(ge.depth)}${a(ge.tag.name)}</option>`)].join(""),U.value=pt;let $e=0;k.timePreset!=="all"&&$e++,k.filterTerminalOnly||$e++,k.includeChildTags||$e++,S.textContent=String($e),S.classList.toggle("hidden",$e===0);let Ae=$e>0||!!k.search.trim()||k.selectedTagId!==null;B.classList.toggle("hidden",!Ae);let j=Array.isArray(se.tasks)?se.tasks:[],ne=se.activeTotalTaskCount??j.filter(ge=>!ge.isArchived).length,ve=j.filter(ge=>!ge.isArchived).length;$.textContent=ve===ne?`活跃 ${ne} 条`:`显示 ${ve} / ${ne} 条`,document.getElementById("viewBoardBtn").classList.toggle("active",D==="board"),document.getElementById("viewTimelineBtn").classList.toggle("active",D==="timeline"),document.getElementById("viewWorkflowsBtn").classList.toggle("active",D==="workflows"),V(Se),e.onRenderBatchActionBar(),l.classList.contains("hidden")||Hs(l,m,e.popoverCallbacks),g.classList.contains("hidden")||is(g,m,e.popoverCallbacks),i.classList.contains("hidden")||ls(i,m,e.repoSwitcherCallbacks)}return{closeAllPopovers:d,renderHeaderAndPopovers:q,renderSystemAlertBar:V,resetFilterInputs(){U.value="",K.value=""},hideCustomTimeWrap(){M.value="all",C.classList.add("hidden")},focusSearch(){K.focus(),K.select()}}}function Mo(e,t){let n=null,s=null,o=null,i=!1,r=document.getElementById("hibernateBanner"),l=document.getElementById("hibernateBtn"),g=document.getElementById("pauseDispatchBtn"),u=document.getElementById("hibernateReportBody"),c=document.getElementById("closeHibernateReportBtn");function f(){return s||n?.lastSuspendReport||null}function h(){let w=t.getBoardState(),A=Ye(w)?w.snapshot:null,M=!!A?.hibernateActive,C=A?.userPausedTaskCount??0,W=!!n?.hibernateActive,b=n?.userPausedTaskCount??0,O=M||W,U=Math.max(C,b),z=O?f():null,K=O?n?.manualStopRequired!==void 0?n.manualStopRequired:z?.manualStopRequired||[]:[],$=O?n?.pendingMerges!==void 0?n.pendingMerges:z?.pendingMerges||[]:[],B=O&&z?z.errors||[]:[],S=n?n.activeMergeCount:A?.activeMergeTaskId?1:0,T=n?n.activeTestCount:w?.testQueue?.running?.length??0,y=n?n.runningTaskCount:(A?.tasks||[]).filter(p=>!p.isArchived&&p.executionMode!=="ExternalSession"&&(p.status==="Running"||p.status==="Planning")).length,H=[];K.length>0&&H.push(`${K.length} 个会话需人工停止`),($.length>0||S>0)&&H.push(`${Math.max($.length,S)} 个原子合并进行中`),T>0&&H.push(`${T} 个测试仍在运行`),O&&y>0&&H.push(`${y} 个运行中工单未挂起`);let d=O&&H.length===0&&(n?n.safeToShutdown:!0);return{activeRepo:A,isHibernated:O,userPausedCount:U,report:z,manualStops:K,pendingMerges:$,errors:B,activeMerges:S,activeTests:T,runningTasks:y,unsafeReasons:H,safeToShutdown:d,hibernatedRepoCount:n?.hibernatedRepoCount??(M?1:0),totalRepoCount:n?.totalRepoCount??(w?.repositories?.length||(A?1:0))}}function v(){let w=h(),M=w.totalRepoCount>0||!!w.activeRepo||w.isHibernated||w.userPausedCount>0;if(l.classList.toggle("hidden",!M),l.disabled=o!==null,o==="suspend"?(l.innerHTML=`${fe("moon",12)}<span>休眠中…</span>`,l.className="btn btn-hibernate-active btn-sm"):o==="resume"?(l.innerHTML=`${fe("play",12)}<span>恢复中…</span>`,l.className="btn btn-hibernate-active btn-sm"):w.isHibernated||w.userPausedCount>0?(l.innerHTML=`${fe("play",12)}<span>恢复全部</span>`,l.className="btn btn-hibernate-active btn-sm",l.title=`一键恢复全部已休眠仓库与 ${w.userPausedCount} 个已挂起会话`):(l.innerHTML=`${fe("moon",12)}<span>休眠</span>`,l.className="btn btn-sm",l.title="一键休眠全部仓库与运行中 AI 会话（保留工作区，支持关机续跑）"),!w.activeRepo||w.activeRepo.hibernateActive?g.classList.add("hidden"):(g.classList.remove("hidden"),g.disabled=o!==null,g.innerHTML=w.activeRepo.dispatchPaused?`${fe("play",12)}<span>恢复派发</span>`:`${fe("pause",12)}<span>仅停派发</span>`,g.className=w.activeRepo.dispatchPaused?"btn btn-warn btn-sm":"btn btn-ghost btn-sm",g.title=w.activeRepo.dispatchPaused?"恢复当前仓库自动派发新任务":"仅暂停当前仓库自动派发新任务（不中断正在运行的会话）"),!(w.isHibernated||w.userPausedCount>0||w.manualStops.length>0||w.pendingMerges.length>0)){r.classList.add("hidden"),r.innerHTML="";return}let W=w.manualStops.length+w.pendingMerges.length+w.errors.length;r.classList.remove("hidden"),r.classList.toggle("is-unsafe",w.isHibernated&&!w.safeToShutdown);let b=w.totalRepoCount>1?`（${w.hibernatedRepoCount}/${w.totalRepoCount} 仓库已冻结）`:"",O=w.isHibernated?w.safeToShutdown?'<span class="hibernate-safe-pill is-safe">✓ 可安全关机（工作区与进度已完整保留）</span>':`<span class="hibernate-safe-pill is-unsafe">⚠ 暂不可关机：${a(w.unsafeReasons.join("；")||"请刷新确认")}</span>`:'<span class="hibernate-safe-pill is-safe">将按并发槽上限自动续跑</span>',U=w.isHibernated?`💤 全局休眠中${b}`:"💤 存在待续跑的休眠会话";r.innerHTML=`
      <div class="hibernate-banner-info">
        <span class="hibernate-banner-title">${a(U)}</span>
        <span>已挂起 <strong>${w.userPausedCount}</strong> 个会话</span>
        ${O}
      </div>
      <div class="hibernate-banner-actions">
        ${W>0?`<button type="button" id="hibernateBannerDetailBtn" class="btn btn-warn btn-xs">查看待处理清单 (${W})</button>`:w.report||n?'<button type="button" id="hibernateBannerDetailBtn" class="btn btn-xs">休眠详情</button>':""}
        <button type="button" id="hibernateBannerRefreshBtn" class="btn btn-ghost btn-xs" title="重新检测休眠与关机安全状态">刷新状态</button>
        <button type="button" id="hibernateBannerResumeBtn" class="btn btn-primary btn-xs" ${o!==null?"disabled":""}>▶ 一键恢复全部</button>
      </div>
    `;let z=r.querySelector("#hibernateBannerDetailBtn");z&&(z.onclick=()=>N());let K=r.querySelector("#hibernateBannerRefreshBtn");K&&(K.onclick=()=>{x(!1)});let $=r.querySelector("#hibernateBannerResumeBtn");$&&($.onclick=()=>{I()})}function L(){let w=h(),A=w.report,M=n,C=document.getElementById("hibernateReportSub");C&&(C.textContent=w.isHibernated?w.safeToShutdown?"全部仓库与运行中会话已安全挂起，工作区/分支/备份已完整保留，可安全关机":"存在需人工确认或正在排空的事项，处理完毕后再关机":"休眠状态总览与最近一次休眠报告");let W=`
      <div class="hibernate-report-section" style="display:flex;gap:12px;flex-wrap:wrap;align-items:center;justify-content:space-between;">
        <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
          <span class="tag">冻结仓库：${M?`${M.hibernatedRepoCount}/${M.totalRepoCount}`:A?.pausedRepoCount??w.hibernatedRepoCount}</span>
          <span class="tag tag-paused">已挂起会话：${w.userPausedCount}</span>
          ${A?`<span class="tag">已中止测试：${A.cancelledTestRunCount}</span>`:""}
          ${A?`<span class="tag">已排空合并：${A.drainedMergeCount}</span>`:""}
        </div>
        <span class="hibernate-safe-pill ${w.safeToShutdown?"is-safe":"is-unsafe"}">
          ${w.safeToShutdown?"✓ 可安全关机":"⚠ 暂不可关机"}
        </span>
      </div>
    `,b=w.manualStops.length>0?`
        <div class="hibernate-report-section is-warn">
          <div style="font-weight:700;color:var(--warn);margin-bottom:6px;">⚠ 需人工手动停止的会话（${w.manualStops.length}）</div>
          <div class="text-muted" style="font-size:11.5px;margin-bottom:8px;">
            以下运行环境不支持远程无归档中断推理。为避免误归档，AgentBoard 已切入休眠并锁定队列，请在对应客户端中手动停止生成后再关机：
          </div>
          ${w.manualStops.map(y=>`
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
      `:"",O=w.pendingMerges.length>0?`
        <div class="hibernate-report-section is-err">
          <div style="font-weight:700;color:var(--err);margin-bottom:6px;">⛔ 仍在执行中的原子合并（${w.pendingMerges.length}）</div>
          <div class="text-muted" style="font-size:11.5px;margin-bottom:8px;">
            为防止破坏主分支或主目录完整性，未强行终止以下合并操作。请等待其完成后点击「重新检测状态」：
          </div>
          ${w.pendingMerges.map(y=>`
            <div class="hibernate-report-item">
              <div style="min-width:0;flex:1;">
                <div><strong>#${y.taskId} ${a(y.title||"合并中工单")}</strong> <span class="tag">${a(y.repoName)}</span></div>
                <div class="text-muted" style="font-size:11.5px;margin-top:2px;">${a(y.message)}</div>
              </div>
            </div>
          `).join("")}
        </div>
      `:"",U=w.errors.length>0?`
        <div class="hibernate-report-section is-err">
          <div style="font-weight:700;color:var(--err);margin-bottom:6px;">⚠ 休眠过程异常（${w.errors.length}）</div>
          ${w.errors.map(y=>`<div style="font-size:12px;margin-bottom:4px;">• ${a(y)}</div>`).join("")}
        </div>
      `:"",z=A?.suspendedTasks||[],K=z.length>0?`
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
      `:"",$=!b&&!O&&!U&&!K?'<div class="hibernate-report-section"><div class="text-muted" style="font-size:12px;">当前无待处理的异常或人工停止项。工作区、分支与备份已完整保留。</div></div>':"";u.innerHTML=`
      ${W}
      ${b}
      ${O}
      ${U}
      ${K}
      ${$}
      <div class="action-bar" style="justify-content:flex-end;margin-top:12px;">
        <button type="button" id="hibModalRefreshBtn" class="btn btn-sm">刷新检测状态</button>
        ${w.isHibernated||w.userPausedCount>0?`<button type="button" id="hibModalResumeBtn" class="btn btn-primary btn-sm" ${o!==null?"disabled":""}>▶ 一键恢复全部</button>`:""}
        <button type="button" id="hibModalCloseBtn" class="btn btn-sm">关闭</button>
      </div>
    `,u.querySelectorAll(".hib-copy-sid-btn").forEach(y=>{y.onclick=()=>{let H=y.dataset.sid||"";H&&Ne(H,"已复制会话 ID")}});let B=u.querySelector("#hibModalRefreshBtn");B&&(B.onclick=()=>{x(!1).then(()=>L())});let S=u.querySelector("#hibModalResumeBtn");S&&(S.onclick=()=>{Te("hibernateReportModal"),I()});let T=u.querySelector("#hibModalCloseBtn");T&&(T.onclick=()=>Te("hibernateReportModal"))}function N(){L(),Re("hibernateReportModal")}We({id:"hibernateReportModal",onClose:()=>Te("hibernateReportModal")}),c.onclick=()=>Te("hibernateReportModal");async function x(w=!0){if(i)return n;i=!0;try{let A=await e.getHibernateStatus({scope:"all"});if(n=A,s=A.hibernateActive?A.lastSuspendReport??null:null,v(),!w){let M=h();R(A.hibernateActive?M.safeToShutdown?`休眠状态已刷新：已挂起 ${A.userPausedTaskCount} 个会话，当前可安全关机`:`休眠状态已刷新：暂不可关机（${M.unsafeReasons.join("；")||"仍有待处理事项"}）`:"休眠状态已刷新：当前处于正常运行状态")}return A}catch(A){return w||R(`查询休眠状态失败：${A.message}`,{isError:!0}),null}finally{i=!1}}async function E(){if(!(o||!await Fe("将冻结全部仓库派发与队列、等待在途原子合并安全落盘、中止运行中托管测试并挂起所有运行中的托管 AI 会话（工作区、分支与备份完整保留，支持电脑关机后恢复续跑）。确定立即一键休眠吗？","💤 全局一键休眠","确认休眠全部",!1))){o="suspend",v();try{let A=await e.hibernateAll({scope:"all",reason:"用户点击顶栏一键休眠"});if(s=A,await Promise.all([x(!0),t.onRefreshAll(!1,!0)]),(A.manualStopRequired?.length??0)>0||(A.pendingMerges?.length??0)>0||(A.errors?.length??0)>0||!A.safeToShutdown)R(`已休眠 ${A.suspendedTaskCount} 个会话，存在 ${(A.manualStopRequired?.length??0)+(A.pendingMerges?.length??0)} 项待处理提醒`,{isError:!1,durationMs:5e3}),N();else{let C=A.cancelledTestRunCount>0?`、中止 ${A.cancelledTestRunCount} 个测试`:"",W=A.drainedMergeCount>0?`、排空 ${A.drainedMergeCount} 个合并`:"";R(`💤 已全局休眠：挂起 ${A.suspendedTaskCount} 个会话${C}${W}，当前可安全关机`,{durationMs:5e3})}}catch(A){R(`全局休眠失败：${A.message}`,{isError:!0})}finally{o=null,v()}}}async function I(){if(!o){o="resume",v();try{let w=await e.resumeAll({scope:"all",reason:"用户点击顶栏一键恢复"});s=null,await Promise.all([x(!0),t.onRefreshAll(!1,!0)]);let A=[];w.resumedInPlaceCount>0&&A.push(`原地续跑 ${w.resumedInPlaceCount}`),w.resumedFreshSessionCount>0&&A.push(`新会话续跑 ${w.resumedFreshSessionCount}`),w.deferredByConcurrencyCount>0&&A.push(`并发延后 ${w.deferredByConcurrencyCount}`);let M=A.length>0?`（${A.join("、")}）`:"";w.errors?.length>0?R(`已恢复 ${w.resumedRepoCount} 个仓库${M}，但有 ${w.errors.length} 项错误：${w.errors[0]}`,{isError:!0,durationMs:6e3}):R(`▶ 已恢复 ${w.resumedRepoCount} 个仓库${M}`,{durationMs:4500})}catch(w){R(`恢复休眠失败：${w.message}`,{isError:!0})}finally{o=null,v()}}}return l.onclick=()=>{let w=h();w.isHibernated||w.userPausedCount>0?I():E()},g.onclick=()=>{let w=t.getBoardState();if(!Ye(w))return;let A=!w.snapshot.dispatchPaused;t.onToggleDispatchPaused(A).then(()=>{R(A?"已暂停自动派发新任务（不中断现有会话）":"已恢复自动派发")}).catch(M=>{R(`更新派发状态失败：${M.message}`)})},{renderControlsAndBanner:v,syncStatus:x,isTrackingActive:()=>!!n?.hibernateActive||(n?.userPausedTaskCount??0)>0}}var Io=null;function Bo(){Io===null&&(Io=window.setInterval(tn,1e3))}function tn(){let e=Date.now();document.querySelectorAll("[data-live-since]").forEach(t=>{let n=t.dataset.liveSince;if(!n)return;let s=new Date(n).getTime();if(!Number.isFinite(s))return;let o=Math.max(0,(e-s)/1e3),i=t.dataset.livePrefix||"",r=t.dataset.liveSuffix||"",l=Number(t.dataset.liveEstMs||0);if(l>0){let g=l/1e3,u=Math.max(0,g-o);o>g*1.5?(t.classList.add("is-overtime"),t.textContent=`${i}${ze(o)} · 高于平时(~${ze(g)})${r}`):u>=2?(t.classList.remove("is-overtime"),t.textContent=`${i}${ze(o)} · 约剩 ${ze(u)}${r}`):(t.classList.remove("is-overtime"),t.textContent=`${i}${ze(o)} · 即将完成${r}`)}else t.textContent=`${i}${ze(o)}${r}`}),document.querySelectorAll("[data-live-bar-since]").forEach(t=>{let n=t.dataset.liveBarSince,s=Number(t.dataset.liveBarEstMs||0),o=Number(t.dataset.liveBarBasePct||0),i=Number(t.dataset.liveBarSpanPct||0);if(!n||s<=0||i<=0)return;let r=new Date(n).getTime();if(!Number.isFinite(r))return;let l=Math.min(.95,Math.max(.08,(e-r)/s)),g=Math.min(97,Math.max(4,Math.round(o+i*l)));t.style.width=`${g}%`})}function Eo(e){let t=document.getElementById("logViewerModal"),n=document.getElementById("logTabLiveBtn"),s=document.getElementById("logTabFilesBtn"),o=document.getElementById("logLivePanel"),i=document.getElementById("logFilesPanel"),r=document.getElementById("logLevelSelect"),l=document.getElementById("logTaskIdInput"),g=document.getElementById("logSearchInput"),u=document.getElementById("logAutoRefreshCb"),c=document.getElementById("logRefreshLiveBtn"),f=document.getElementById("logLiveMeta"),h=document.getElementById("logLiveList"),v=document.getElementById("logFileKindSelect"),L=document.getElementById("logFileSelect"),N=document.getElementById("logTailLinesSelect"),x=document.getElementById("logRefreshFileBtn"),E=document.getElementById("logCopyPathBtn"),I=document.getElementById("logFileMeta"),w=document.getElementById("logFileContent"),A=document.getElementById("closeLogViewerBtn"),M="live",C=null,W=[],b="",O=()=>{C!==null&&(window.clearInterval(C),C=null)},U=()=>{O(),!t.classList.contains("hidden")&&M==="live"&&u.checked&&(C=window.setInterval(()=>{$()},3e3))},z=d=>{M=d,n.classList.toggle("active",d==="live"),s.classList.toggle("active",d==="files"),o.classList.toggle("hidden",d!=="live"),i.classList.toggle("hidden",d!=="files"),U()},K=d=>{if(d.length===0){h.innerHTML='<div class="text-muted" style="padding:18px;text-align:center;">当前筛选条件下暂无运行日志</div>';return}let p=[...d].reverse();h.innerHTML=p.map(k=>{let V=(k.level||"Information").toLowerCase(),q=V==="error"||V==="critical"?"log-lvl-err":V==="warning"?"log-lvl-warn":V==="debug"||V==="trace"?"log-lvl-dbg":"log-lvl-inf",m=(k.category||"").split(".").slice(-2).join(".");return`
        <div class="log-entry-row ${q}">
          <div class="log-entry-head">
            <span class="mono text-faint">${a(De(k.timestampUtc))}</span>
            <span class="log-lvl-pill">${a(k.level)}</span>
            <span class="mono text-muted" title="${a(k.category)}">${a(m)}</span>
            ${k.taskId?`<span class="tag tag-parent">#${k.taskId}</span>`:""}
          </div>
          <div class="log-entry-msg">${a(k.message)}</div>
          ${k.exception?`<details class="log-exc-details"><summary>异常堆栈</summary><pre class="log-exc-pre">${a(k.exception)}</pre></details>`:""}
        </div>
      `}).join("")},$=async()=>{try{let d=l.value.trim().replace(/^#/,""),p=d&&/^\d+$/.test(d)?Number(d):void 0,k=await e.queryLogs({level:r.value||void 0,search:g.value.trim()||void 0,taskId:p,limit:300});f.textContent=`共 ${k.count} 条 · 服务端日志目录：${k.logsDirectory}`,K(k.entries||[])}catch(d){f.textContent=`读取日志失败：${d.message}`}},B=async(d,p)=>{try{let k=v.value||"all",V=await e.listLogFiles(k);if(W=V.files||[],W.length===0){L.innerHTML='<option value="">（暂无日志文件）</option>',I.textContent=`服务端目录：${V.logsDirectory} · 测试日志目录：${V.testLogsDirectory}`,w.textContent="暂无可查看的日志文件。";return}if(L.innerHTML=W.map(q=>{let m=(q.sizeBytes/1024).toFixed(1),D=q.kind==="test"?"[测试]":"[服务]",P=`${q.kind}::${q.fileName}`;return`<option value="${a(P)}">${a(D)} ${a(q.fileName)} (${m} KB)</option>`}).join(""),d&&p){let q=`${d}::${p}`,m=W.find(D=>`${D.kind}::${D.fileName}`.toLowerCase()===q.toLowerCase());m&&(L.value=`${m.kind}::${m.fileName}`)}await S()}catch(k){I.textContent=`加载日志文件列表失败：${k.message}`}},S=async()=>{let d=L.value;if(!d||!d.includes("::"))return;let[p,k]=d.split("::"),V=Number(N.value)||400;w.textContent="正在读取日志...";try{let q=await e.readLogFileTail(p==="test"?"test":"server",k,V);b=q.file.fullPath,I.textContent=`${q.file.fullPath} · 共 ${q.totalLines} 行${q.truncated?`（仅展示最后 ${V} 行）`:""}`,w.textContent=q.content||"（日志文件为空）",w.scrollTop=w.scrollHeight}catch(q){w.textContent=`读取日志文件失败：${q.message}`}},T=async d=>{l.value=d?String(d):"",Re("logViewerModal"),z("live"),await $()},y=async(d,p)=>{v.value=d,Re("logViewerModal"),z("files"),await B(d,p)},H=()=>{O(),Te("logViewerModal")};return We({id:"logViewerModal",onClose:H}),n.onclick=()=>{z("live"),$()},s.onclick=()=>{z("files"),B()},r.onchange=()=>{$()},c.onclick=()=>{$()},u.onchange=U,g.addEventListener("keydown",d=>{d.key==="Enter"&&$()}),l.addEventListener("keydown",d=>{d.key==="Enter"&&$()}),v.onchange=()=>{B()},L.onchange=()=>{S()},N.onchange=()=>{S()},x.onclick=()=>{S()},E.onclick=()=>{b?Ne(b,"已复制日志路径"):R("当前没有选中的日志文件")},A.onclick=H,{openLiveLogs:T,openLogFile:y,close:H}}function Po(e,t,n){let s=document.getElementById("maintModal"),o=document.getElementById("maintModelAdapter"),i=document.getElementById("maintRefreshModelsBtn"),r=document.getElementById("maintOpenTierConfigBtn"),l=document.getElementById("maintModelList"),g=document.getElementById("maintModelForm"),u=document.getElementById("maintModelId"),c=document.getElementById("maintModelName"),f=document.getElementById("maintModelDesc"),h=document.getElementById("maintWorktreeList"),v=document.getElementById("scanWorktreesBtn"),L=document.getElementById("cleanAllWorktreesBtn"),N=document.getElementById("cleanDeleteBranches"),x=null,E=[],I=()=>{if(!x)return;let M=o.value||et(x),C=x.adapters?.find(b=>b.name===M);if(i){let b=!!C?.capabilities?.supportsDynamicModelSync;i.classList.toggle("hidden",!b)}let W=x.modelsByAdapter?.[M]||[];l.innerHTML=W.length>0?W.map(b=>`
          <div class="tag-tree-row">
            <div class="tag-tree-info">
              <strong>${a(b.displayName)}</strong>
              <span class="tag mono">${a(b.modelId)}</span>
              <span class="tag">${a(b.source)}</span>
              ${b.description?`<span class="task-id">${a(b.description)}</span>`:""}
            </div>
            ${b.isCustom?`<button type="button" class="btn btn-danger btn-sm" data-del-model="${a(b.modelId)}">删除</button>`:'<span class="task-id">内置/配置</span>'}
          </div>
        `).join(""):'<div class="task-id">暂无模型项</div>',l.querySelectorAll("[data-del-model]").forEach(b=>{b.onclick=()=>{let O=b.dataset.delModel;(async()=>{try{await e.deleteModel(M,O),R(`已移除自定义模型 ${O}`),await t()}catch(U){R(`删除失败：${U.message}`)}})()}})},w=()=>{if(E.length===0){h.innerHTML='<div class="task-id" style="padding:6px;">未发现残留的已终结或无主 Worktree。</div>';return}h.innerHTML=E.map((M,C)=>`
      <div class="tag-tree-row">
        <div>
          <div class="mono" style="font-size:11px;">${a(M.worktreePath)}</div>
          <div class="task-id">${a(M.branchName||"(无分支)")} · ${a(M.reason)}</div>
        </div>
        <button type="button" class="btn btn-danger btn-sm" data-clean-idx="${C}">清理</button>
      </div>
    `).join(""),h.querySelectorAll("[data-clean-idx]").forEach(M=>{M.onclick=()=>{let C=E[Number(M.dataset.cleanIdx)];C&&(async()=>{try{let W=await e.cleanupOrphanWorktrees([C.worktreePath],N.checked);R(`已清理 ${W.cleaned} 个工作树`),await A()}catch(W){R(`清理失败：${W.message}`)}})()}})},A=async()=>{h.innerHTML='<div class="task-id" style="padding:6px;">正在扫描工作树目录...</div>';try{let M=await e.listOrphanWorktrees();E=Array.isArray(M)?M:[],w()}catch(M){h.innerHTML=`<div style="color:var(--err);padding:6px;">扫描失败：${a(M.message)}</div>`}};return We({id:"maintModal",onClose:()=>Te("maintModal")}),document.getElementById("closeMaintModalBtn").onclick=()=>Te("maintModal"),o.onchange=I,i&&(i.onclick=()=>{let M=o.value||et(x);M&&(i.disabled=!0,i.textContent="刷新中...",(async()=>{try{let C=await e.refreshAdapterModels(M);R(`已刷新 ${M} 模型列表（${(C.models||[]).length} 个）`),await t()}catch(C){R(`刷新模型失败：${C.message}`)}finally{i.disabled=!1,i.textContent="刷新模型"}})())}),r&&n&&(r.onclick=()=>{Te("maintModal"),n()}),v.onclick=()=>{A()},L.onclick=()=>{(async()=>{try{let M=await e.cleanupOrphanWorktrees([],N.checked);R(`共清理 ${M.cleaned} 个残留工作树`),await A()}catch(M){R(`批量清理失败：${M.message}`)}})()},g.addEventListener("submit",M=>{M.preventDefault(),(async()=>{try{let C=o.value||et(x);await e.saveModel(C,u.value.trim(),c.value.trim(),f.value.trim()),g.reset(),R("模型选项已保存"),await t()}catch(C){R(`保存失败：${C.message}`)}})()}),{open(M){x=M;let C=et(M);o.innerHTML=(M.adapters||[]).map(W=>`<option value="${a(W.name)}" ${W.name===C?"selected":""}>${a(W.displayName||W.name)}</option>`).join(""),I(),Re("maintModal"),A()},refresh(M){x=M,s.classList.contains("hidden")||I()}}}var Br=[{value:1,label:"周一"},{value:2,label:"周二"},{value:3,label:"周三"},{value:4,label:"周四"},{value:5,label:"周五"},{value:6,label:"周六"},{value:0,label:"周日"}],Dt=null,yn=!1,Ht=null,bn=!1;function Er(e){let t=Array.isArray(e)?e:[],n=[...new Set(t)].sort((r,l)=>r-l),s=n.join(",");if(s==="0,1,2,3,4,5,6")return"每天";if(s==="1,2,3,4,5")return"工作日 (周一至周五)";if(s==="0,6")return"周末 (周六、周日)";let o=[1,2,3,4,5,6,0],i={0:"周日",1:"周一",2:"周二",3:"周三",4:"周四",5:"周五",6:"周六"};return o.filter(r=>n.includes(r)).map(r=>i[r]).join("、")}function Pr(e){let t=[];return e.dispatchPaused===!0?t.push('<span class="tag tag-warn">⏸ 停止派发</span>'):e.dispatchPaused===!1&&t.push('<span class="tag tag-ok">▶ 恢复派发</span>'),e.suspendActiveSessions===!0?t.push('<span class="tag tag-paused">💤 连带休眠会话</span>'):e.suspendActiveSessions===!1&&t.push('<span class="tag tag-ok">▶ 恢复休眠会话</span>'),e.maxCpuPerformancePercent!==null&&e.maxCpuPerformancePercent!==void 0&&t.push(`<span class="tag">CPU ${e.maxCpuPerformancePercent}%</span>`),e.testMaxCpuCores!==null&&e.testMaxCpuCores!==void 0&&t.push(`<span class="tag">测试 ${e.testMaxCpuCores===0?"满核":`${e.testMaxCpuCores} 核`}</span>`),e.maxConcurrency!==null&&e.maxConcurrency!==void 0&&t.push(`<span class="tag">AI 槽位 ${e.maxConcurrency}</span>`),e.maxConcurrentTestRuns!==null&&e.maxConcurrentTestRuns!==void 0&&t.push(`<span class="tag">测试并发 ${e.maxConcurrentTestRuns}</span>`),t.join("")}function dt(e,t){let n=document.getElementById("perfPlanModalBody"),s=document.getElementById("perfPlanHeaderSub");if(!n)return;let o=e.currentMaxCpuPerformancePercent!==null&&e.currentMaxCpuPerformancePercent!==void 0?`${e.currentMaxCpuPerformancePercent}%`:e.cpuControlSupported?"未知":"当前系统不支持",i=e.nextTrigger?`下次自动触发：${e.nextTrigger.displayText} → ${e.nextTrigger.presetName}`:e.enabled?"暂无已启用的定时规则":"性能计划总开关已暂停";s&&(s.textContent=`当前最大 CPU 性能：${o} · ${i}`);let r=Array.isArray(e?.presets)?e.presets:[],l=Array.isArray(e?.rules)?e.rules:[],g=Array.isArray(e?.recentEvents)?e.recentEvents:[],u=Dt&&r.find($=>$.id===Dt)||null,c=Ht&&l.find($=>$.id===Ht)||null,f=r.length>0?r.map($=>{let B=e.activePresetId===$.id;return`
          <div class="maint-row" style="align-items:flex-start;padding:10px;border:1px solid ${B?"var(--accent)":"var(--border-subtle)"};border-radius:8px;margin-bottom:8px;background:var(--surface-2);">
            <div style="flex:1;min-width:0;">
              <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:4px;">
                <strong style="font-size:13px;">${a($.name)}</strong>
                ${B?'<span class="tag tag-ok">当前生效</span>':""}
              </div>
              ${$.description?`<div class="text-muted" style="font-size:12px;margin-bottom:6px;">${a($.description)}</div>`:""}
              <div class="card-meta">${Pr($)}</div>
            </div>
            <div class="action-bar" style="flex-shrink:0;gap:4px;">
              <button type="button" class="btn btn-primary btn-xs perf-apply-preset-btn" data-preset-id="${a($.id)}">▶ 立即应用</button>
              <button type="button" class="btn btn-xs perf-edit-preset-btn" data-preset-id="${a($.id)}">编辑</button>
              <button type="button" class="btn btn-danger btn-xs perf-del-preset-btn" data-preset-id="${a($.id)}">删除</button>
            </div>
          </div>
        `}).join(""):'<div class="empty-col" style="padding:14px;">尚未创建性能预设。可点击右上角「载入推荐作息模板」快速体验，或点击「+ 新增预设」。</div>',h=new Map(r.map($=>[$.id,$])),v=l.length>0?l.map($=>{let B=h.get($.presetId),S=$.timeOfDay==="00:00"?"00:00 (午夜/24:00)":$.timeOfDay;return`
          <div class="maint-row" style="align-items:center;padding:8px 10px;border:1px solid var(--border-subtle);border-radius:8px;margin-bottom:6px;opacity:${$.enabled?"1":"0.6"};">
            <div style="flex:1;min-width:0;">
              <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                <span class="mono" style="font-weight:700;font-size:13px;color:var(--accent);">${a(S)}</span>
                <span class="tag">${a(Er($.daysOfWeek))}</span>
                <strong style="font-size:12px;">→ ${a(B?B.name:$.presetId)}</strong>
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
        `}).join(""):'<div class="empty-col" style="padding:14px;">尚未配置定时计划规则。</div>',L=g.length>0?g.slice(0,10).map($=>`
        <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;padding:6px 0;border-bottom:1px solid var(--border-subtle);font-size:12px;">
          <div style="min-width:0;">
            <span class="tag ${$.triggerSource==="schedule"?"tag-branch":""}">${$.triggerSource==="schedule"?"定时触发":"手动应用"}</span>
            <strong>${a($.presetName)}</strong>
            <span class="text-muted"> · ${a($.summary)}</span>
            ${$.errorMessage?`<div style="color:var(--err);font-size:11px;margin-top:2px;">⚠ ${a($.errorMessage)}</div>`:""}
          </div>
          <span class="text-muted mono" style="flex-shrink:0;font-size:11px;">${De($.triggeredAtUtc)}</span>
        </div>
      `).join(""):'<div class="text-muted" style="font-size:12px;padding:6px 0;">暂无执行记录。</div>',N=u?.dispatchPaused===!0?"pause":u?.dispatchPaused===!1?"resume":"keep",x=u?.suspendActiveSessions===!0?"suspend":u?.suspendActiveSessions===!1?"resume":"keep",E=yn?`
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
            <option value="keep" ${N==="keep"?"selected":""}>保持当前状态不变</option>
            <option value="pause" ${N==="pause"?"selected":""}>⏸ 停止自动派发工单</option>
            <option value="resume" ${N==="resume"?"selected":""}>▶ 恢复自动派发工单</option>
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
  `:"",I=c?.daysOfWeek||[1,2,3,4,5],w=bn?`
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
            ${r.map($=>`<option value="${a($.id)}" ${c?.presetId===$.id?"selected":""}>${a($.name)}</option>`).join("")}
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
          ${Br.map($=>`
            <label class="checkbox-inline">
              <input type="checkbox" class="perf-rule-day-cb" value="${$.value}" ${I.includes($.value)?"checked":""} />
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
      ${f}
      ${E}
    </div>

    <div class="section">
      <div class="section-head">
        <h3>定时计划规则（按本地时间自动触发）</h3>
        <button type="button" id="perfAddRuleBtn" class="btn btn-primary btn-sm" ${r.length===0?'disabled title="请先创建至少一个性能预设"':""}>+ 新增定时规则</button>
      </div>
      ${v}
      ${w}
    </div>

    <div class="section">
      <div class="section-head">
        <h3>最近执行记录</h3>
      </div>
      ${L}
    </div>
  `;let A=n.querySelector("#perfPlanGlobalEnabled");A&&(A.onchange=()=>{t.onSetEnabled(A.checked).then($=>{t.onShowToast($.enabled?"已启用自动性能计划":"已暂停自动性能计划"),dt($,t)}).catch($=>t.onShowToast(`切换失败：${$.message}`))});let M=n.querySelector("#perfApplyTemplateBtn");M&&(M.onclick=async()=>{try{let $=r.length>0||l.length>0,B=!1;if($){if(!await t.onConfirm("载入推荐作息模板","将补充（不删除已有项）以下典型规则：工作日 20:00 暂停派发、每天 00:00 恢复派发并设 CPU 75% / 测试 8 核、工作日 09:00 满负荷 CPU 100% / 测试 12 核、周末 09:00 暂停派发。是否继续？","载入模板",!1))return;B=!1}let S=await t.onApplyTemplate(B);t.onShowToast("已载入推荐作息预设与定时规则，可按需微调"),dt(S,t)}catch($){t.onShowToast(`载入模板失败：${$.message}`)}});let C=n.querySelector("#perfAddPresetBtn");C&&(C.onclick=()=>{Dt=null,yn=!0,dt(e,t)});let W=n.querySelector("#perfCancelPresetFormBtn");W&&(W.onclick=()=>{Dt=null,yn=!1,dt(e,t)});let b=n.querySelector("#perfPresetForm");b&&(b.onsubmit=async $=>{$.preventDefault();let B=(n.querySelector("#perfPresetName")?.value||"").trim(),S=(n.querySelector("#perfPresetDesc")?.value||"").trim(),T=n.querySelector("#perfPresetDispatch")?.value||"keep",y=n.querySelector("#perfPresetSessions")?.value||"keep",H=(n.querySelector("#perfPresetCpu")?.value||"").trim(),d=(n.querySelector("#perfPresetCores")?.value||"").trim(),p=(n.querySelector("#perfPresetConc")?.value||"").trim(),k=(n.querySelector("#perfPresetTestConc")?.value||"").trim(),V={id:Dt||"",name:B,description:S,dispatchPaused:T==="pause"?!0:T==="resume"?!1:null,suspendActiveSessions:y==="suspend"?!0:y==="resume"?!1:null,maxCpuPerformancePercent:H!==""?Number(H):null,testMaxCpuCores:d!==""?Number(d):null,maxConcurrency:p!==""?Number(p):null,maxConcurrentTestRuns:k!==""?Number(k):null};try{let q=await t.onSavePreset(V);Dt=null,yn=!1,t.onShowToast(`已保存性能预设「${B}」`),dt(q,t)}catch(q){t.onShowToast(`保存预设失败：${q.message}`)}}),n.querySelectorAll(".perf-apply-preset-btn").forEach($=>{$.onclick=async()=>{let B=$.dataset.presetId||"";$.disabled=!0;try{let S=await t.onApplyPreset(B,!1);t.onShowToast(S.record.succeeded?`已应用预设「${S.record.presetName}」：${S.record.summary}`:`预设「${S.record.presetName}」部分失败：${S.record.errorMessage||S.record.summary}`),dt(S.snapshot,t)}catch(S){t.onShowToast(`应用预设失败：${S.message}`)}finally{$.disabled=!1}}}),n.querySelectorAll(".perf-edit-preset-btn").forEach($=>{$.onclick=()=>{Dt=$.dataset.presetId||null,yn=!0,dt(e,t)}}),n.querySelectorAll(".perf-del-preset-btn").forEach($=>{$.onclick=async()=>{try{let B=$.dataset.presetId||"",S=r.find(H=>H.id===B);if(!await t.onConfirm("删除性能预设",`确定要删除预设「${S?.name||B}」吗？`,"删除",!0))return;let y=await t.onDeletePreset(B);Dt===B&&(Dt=null,yn=!1),t.onShowToast("已删除性能预设"),dt(y,t)}catch(B){t.onShowToast(`删除失败：${B.message}`)}}});let O=n.querySelector("#perfAddRuleBtn");O&&(O.onclick=()=>{Ht=null,bn=!0,dt(e,t)});let U=n.querySelector("#perfCancelRuleFormBtn");U&&(U.onclick=()=>{Ht=null,bn=!1,dt(e,t)});let z=$=>{n.querySelectorAll(".perf-rule-day-cb").forEach(B=>{B.checked=$.includes(Number(B.value))})};n.querySelector("#perfDaysDailyBtn")?.addEventListener("click",()=>z([0,1,2,3,4,5,6])),n.querySelector("#perfDaysWorkdayBtn")?.addEventListener("click",()=>z([1,2,3,4,5])),n.querySelector("#perfDaysWeekendBtn")?.addEventListener("click",()=>z([0,6]));let K=n.querySelector("#perfRuleForm");K&&(K.onsubmit=async $=>{$.preventDefault();let B=(n.querySelector("#perfRuleTime")?.value||"").trim(),S=n.querySelector("#perfRulePreset")?.value||"",T=(n.querySelector("#perfRuleName")?.value||"").trim(),y=n.querySelector("#perfRuleNotify")?.checked??!0,H=Array.from(n.querySelectorAll(".perf-rule-day-cb")).filter(d=>d.checked).map(d=>Number(d.value));try{let d=await t.onSaveRule({id:Ht||"",name:T,enabled:c?.enabled??!0,presetId:S,daysOfWeek:H,timeOfDay:B,notifyOnTrigger:y});Ht=null,bn=!1,t.onShowToast("已保存定时计划规则"),dt(d,t)}catch(d){t.onShowToast(`保存规则失败：${d.message}`)}}),n.querySelectorAll(".perf-toggle-rule-btn").forEach($=>{$.onclick=async()=>{let B=$.dataset.ruleId||"",S=$.dataset.nextEnabled==="1";try{let T=await t.onToggleRule(B,S);t.onShowToast(S?"已启用定时规则":"已停用定时规则"),dt(T,t)}catch(T){t.onShowToast(`操作失败：${T.message}`)}}}),n.querySelectorAll(".perf-edit-rule-btn").forEach($=>{$.onclick=()=>{Ht=$.dataset.ruleId||null,bn=!0,dt(e,t)}}),n.querySelectorAll(".perf-del-rule-btn").forEach($=>{$.onclick=async()=>{let B=$.dataset.ruleId||"";if(await t.onConfirm("删除定时规则","确定要删除这条定时性能计划规则吗？","删除",!0))try{let T=await t.onDeleteRule(B);Ht===B&&(Ht=null,bn=!1),t.onShowToast("已删除定时规则"),dt(T,t)}catch(T){t.onShowToast(`删除失败：${T.message}`)}}})}function Co(e,t,n,s){let o=document.getElementById("scheduleModal"),i=document.getElementById("scheduleList"),r=document.getElementById("scheduleForm"),l=document.getElementById("scheduleFormTitle"),g=document.getElementById("schName"),u=document.getElementById("schKind"),c=document.getElementById("schIntervalWrap"),f=document.getElementById("schCronWrap"),h=document.getElementById("schIntervalMinutes"),v=document.getElementById("schCronExpr"),L=document.getElementById("schCronPreset"),N=document.getElementById("schPrecheckCommand"),x=document.getElementById("schPrecheckTimeout"),E=document.getElementById("schTitleTemplate"),I=document.getElementById("schDesc"),w=document.getElementById("schPriority"),A=document.getElementById("schMode"),M=document.getElementById("schWorkflowWrap"),C=document.getElementById("schWorkflowId"),W=document.getElementById("schWorkflowMeta"),b=document.getElementById("schWorkflowInputsHost"),O=document.getElementById("schAutoMerge"),U=document.getElementById("schTierShortcutHost"),z=document.getElementById("schAdapter"),K=document.getElementById("schModelSelectorHost"),$=document.getElementById("schPreset"),B=document.getElementById("schTagPicker"),S=document.getElementById("schEnabled"),T=document.getElementById("schPublish"),y=null,H=null,d=new Set,p=null,k=[],V=[],q={},m=0,D=()=>{let Q=u.value==="Cron";c.classList.toggle("hidden",Q),f.classList.toggle("hidden",!Q)},P=async(Q,re=!0)=>{try{let Y=A.value==="Workflow";if(M.classList.toggle("hidden",!Y),!Y){W.textContent="",b.classList.add("hidden"),b.innerHTML="";return}let ie=++m;q=re?{...q,...gt(b)}:{};let Z=Q!==void 0?Q||"":C.value;Z&&!Array.from(C.options).some(oe=>oe.value===Z)&&(C.innerHTML=`<option value="">— 请选择工作流模板 —</option><option value="${a(Z)}">${a(Z)}</option>`,C.value=Z);try{k=await Bt(e,y?.activeRepositoryId)}catch{k=[]}if(ie!==m)return;C.innerHTML=It(k,Z),C.value=Z;let ue=k.find(oe=>oe.canonicalRef===Z);if(W.textContent=ue?[ue.description,ue.hasCommandVerify?"含 command 验证":""].filter(Boolean).join(" · "):"",!Z){V=[],b.classList.add("hidden"),b.innerHTML="";return}b.classList.remove("hidden"),b.innerHTML='<div class="text-faint" style="font-size:11px;">正在加载工作流参数定义…</div>';try{V=await Et(e,Z)}catch{V=[]}if(ie!==m)return;b.innerHTML=Nt(V,q,!1,"sch")}catch{}},_=()=>{Ut(U,y,{adapterName:z.value,model:p?.getValue()||""},{onSelectTier:(Q,re)=>{if(z.value==="auto")ee("auto",Q);else if(re.isConfigured){let Y=(y?.adapters||[]).find(ie=>ie.name.toLowerCase()===re.adapterName.toLowerCase());Y&&(z.value=Y.name),ee(z.value,re.model)}else ee(z.value,Q),R(`${Q.toUpperCase()} 档位尚未自定义，可在「用户配置」中绑定实际 Harness 与模型`);_()},onOpenTierConfig:s})},ee=(Q,re)=>{if(!y)return;let Y=Q==="auto",ie=Y?et(y):Q,Z=y.modelsByAdapter?.[ie]||[],ue=re??(Y?"flash":y.config.defaultModel||Z[0]?.modelId||"pro");p?p.setState({boardState:y,adapterName:Q,value:ue,includeTierOptions:Y}):p=ft(K,{transport:e,boardState:y,adapterName:Q,value:ue,allowEmpty:!1,includeTierOptions:Y,allowCustom:!0,onChange:()=>_()}),_()},se=(Q,re,Y)=>{if(!y)return;let ie=et(y),Z=y.adapters||[],ue=[`<option value="auto">自动（跟随用户档位 / 默认环境：${a(ie)}）</option>`,...Z.map(we=>`<option value="${a(we.name)}">${a(we.displayName||we.name)} (${we.isAvailable?"就绪":"未连"})</option>`)];Q&&Q!=="auto"&&!Z.some(we=>we.name===Q)&&ue.push(`<option value="${a(Q)}">${a(Q)}</option>`),z.innerHTML=ue.join("");let oe=Q||ie;z.value=oe,ee(oe,re);let de=[...new Set(["default",...y.config?.verifyPresets||[],"skip"])];$.innerHTML=de.map(we=>`<option value="${a(we)}">${we==="default"?"默认验证":we==="skip"?"跳过验证":a(we)}</option>`).join(""),$.value=Y||"default";let ke=Tt(y.snapshot?.tags||[]);if(ke.length===0){B.innerHTML='<div class="empty-col">暂无标签</div>';return}B.innerHTML=ke.map(({tag:we,depth:he})=>`
      <label class="picker-row" style="padding-left:${he*14+4}px;">
        <input type="checkbox" data-sch-tag="${we.id}" ${d.has(we.id)?"checked":""} />
        <span class="color-dot" style="background:${a(we.color)};"></span>
        <span class="picker-text">${a(we.name)}</span>
      </label>
    `).join(""),B.querySelectorAll("[data-sch-tag]").forEach(we=>{we.onchange=()=>{let he=Number(we.dataset.schTag);we.checked?d.add(he):d.delete(he)}})},F=()=>{H=null,d=new Set,l.textContent="新建定时任务",r.reset(),u.value="Interval",h.value="60",v.value="0 9 * * *",L.value="",N.value="",x.value="0",w.value="50",A.value="AutoImplement",C.innerHTML='<option value="">— 请选择工作流模板 —</option>',C.value="",V=[],q={},O.value=y?.config.autoMergeByDefault===!1?"false":"true",S.checked=!0,T.checked=!0,D(),P("",!1),se()},X=Q=>{if(H=Q.id,d=new Set(Q.tagIds||[]),l.textContent=`编辑定时任务 #${Q.id}：${Q.name}`,g.value=Q.name,u.value=Q.scheduleKind,h.value=String(Q.intervalMinutes||60),v.value=Q.cronExpression||"0 9 * * *",L.value="",N.value=Q.precheckCommand||"",x.value=String(typeof Q.precheckTimeoutSeconds=="number"&&Q.precheckTimeoutSeconds>=0?Q.precheckTimeoutSeconds:0),E.value=Q.taskTitleTemplate,I.value=Q.taskDescription||"",w.value=String(Q.priority),!Array.from(A.options).some(Y=>Y.value===Q.executionMode)&&Q.executionMode){let Y=document.createElement("option");Y.value=Q.executionMode,Y.textContent=Q.executionMode,Y.hidden=!0,A.appendChild(Y)}A.value=Q.executionMode||"AutoImplement";let re=Q.workflowId||"";C.innerHTML=re?`<option value="">— 请选择工作流模板 —</option><option value="${a(re)}">${a(re)}</option>`:'<option value="">— 请选择工作流模板 —</option>',C.value=re,O.value=Q.autoMerge?"true":"false",S.checked=Q.enabled,T.checked=Q.publishImmediately,q=Q.workflowInputs?{...Q.workflowInputs}:{},D(),P(re,!0),se(Q.adapterName,Q.model,Q.verifyPreset)},te=Q=>{if(Q.scheduleKind==="Cron")return`Cron: ${Q.cronExpression||"-"}`;let re=Q.intervalMinutes;return re%1440===0?`每 ${re/1440} 天`:re%60===0?`每 ${re/60} 小时`:`每 ${re} 分钟`},ae=Q=>{let re=!!(Q.precheckCommand&&Q.precheckCommand.trim()),Y=Q.lastPrecheckOutcome&&Q.lastPrecheckOutcome!=="None";if(!re&&!Y&&(Q.healthySkipCount||0)<=0)return"";let ie=In(Q.lastPrecheckOutcome),Z=Q.precheckTimeoutSeconds>0?`${Q.precheckTimeoutSeconds}s`:"不限时",ue=Q.lastPrecheckAtUtc?`<span class="text-muted">最近检查：${a(De(Q.lastPrecheckAtUtc))}</span>`:"",oe=re?`<div class="schedule-precheck-cmd" title="${a(Q.precheckCommand)}">命令 (${Z})：${a(Q.precheckCommand)}</div>`:"",de=Q.lastPrecheckSummary?`<div class="schedule-precheck-summary" title="${a(Q.lastPrecheckSummary)}">${a(Q.lastPrecheckSummary)}</div>`:"";return`
      <div class="schedule-precheck-box ${ie.boxClass}">
        <div class="schedule-precheck-head">
          <span>
            <span class="tag ${ie.tagClass}">${a(ie.label)}</span>
            <span class="tag">健康跳过 ${Q.healthySkipCount||0} 次</span>
          </span>
          ${ue}
        </div>
        ${oe}
        ${de}
      </div>
    `},pe=()=>{if(!y)return;let Q=y.snapshot?.scheduledTasks||[];if(Q.length===0){i.innerHTML='<div class="empty-col" style="padding:14px;">暂无定时任务。可在右侧创建定时巡检、每日构建检查等自动建单规则。</div>';return}i.innerHTML=Q.map(Y=>{let ie=Y.lastTaskStatus?nt[Y.lastTaskStatus]||Y.lastTaskStatus:"已移除",Z=!!(Y.lastTaskId&&Y.lastTaskStatus&&!["Done","Cancelled"].includes(Y.lastTaskStatus)),ue=!!(Y.precheckCommand&&Y.precheckCommand.trim()),oe=In(Y.lastPrecheckOutcome),de=Y.lastTaskId?`<button type="button" class="link-chip" data-jump-sch-task="${Y.lastTaskId}">上次工单 #${Y.lastTaskId} [${a(ie)}]</button>`:'<span class="task-id">尚未触发建单</span>',ke=ae(Y),we=Y.hasOverlapWarning?`
          <div class="banner banner-err" style="margin-top:6px;">
            <div><strong>⚠ 上次工单未完成，已拦截创建</strong></div>
            <div style="margin-top:3px;">${a(Y.overlapWarningMessage||"检测到上次工单未完成，已跳过本次触发。")}</div>
            <div class="action-bar" style="margin-top:6px;">
              ${Y.lastTaskId?`<button type="button" class="btn btn-sm" data-jump-sch-task="${Y.lastTaskId}">查看阻塞工单 #${Y.lastTaskId}</button>`:""}
              <button type="button" class="btn btn-sm" data-clear-sch-warn="${Y.id}">消除警告</button>
            </div>
          </div>
        `:"",he=ue||Y.lastPrecheckOutcome&&Y.lastPrecheckOutcome!=="None"?`<span class="tag ${oe.tagClass}">${a(oe.label)}</span>`:"",Se=ue||(Y.healthySkipCount||0)>0?` · 健康跳过 ${Y.healthySkipCount||0} 次`:"";return`
        <div class="schedule-card ${Y.hasOverlapWarning||Y.lastPrecheckOutcome==="Failed"?"schedule-card-warn":""}">
          <div class="card-top">
            <div>
              <strong>${a(Y.name)}</strong>
              <span class="tag ${Y.enabled?"tag-hash":""}">${Y.enabled?"运行中":"已停用"}</span>
              <span class="tag tag-schedule">${a(te(Y))}</span>
              ${Y.executionMode==="Workflow"||Y.workflowId?`<span class="tag tag-wf">WF:${a(vt(Y.workflowId)||"Workflow")}</span>`:""}
              ${he}
              ${!ue&&Z?'<span class="tag tag-warn">上个工单进行中</span>':""}
            </div>
            <span class="task-id">#${Y.id} · 建单 ${Y.triggerCount} 次${Se}</span>
          </div>
          <div class="task-id" style="margin-bottom:5px;">
            默认标题：${a(Y.taskTitleTemplate)} · ${a(Y.model)} · P${Y.priority}
          </div>
          <div class="task-id" style="margin-bottom:6px;">
            下次触发：<strong>${Y.enabled?a(De(Y.nextRunAtUtc)):"已停用"}</strong>
            ${Y.lastTriggeredAtUtc?` · 上次建单：${a(De(Y.lastTriggeredAtUtc))}`:""}
          </div>
          ${ke}
          <div class="action-bar" style="justify-content:space-between;">
            <div>${de}</div>
            <div class="action-bar">
              <button type="button" class="btn btn-sm" data-toggle-sch="${Y.id}" data-next-enabled="${Y.enabled?"false":"true"}">${Y.enabled?"停用":"启用"}</button>
              <button type="button" class="btn btn-sm" data-trigger-sch="${Y.id}">${ue?"立即体检":"立即触发"}</button>
              <button type="button" class="btn btn-sm" data-edit-sch="${Y.id}">编辑</button>
              <button type="button" class="btn btn-danger btn-sm" data-del-sch="${Y.id}">删除</button>
            </div>
          </div>
          ${we}
        </div>
      `}).join("");let re=new Map(Q.map(Y=>[Y.id,Y]));i.querySelectorAll("[data-jump-sch-task]").forEach(Y=>{Y.onclick=()=>{Te("scheduleModal"),n(Number(Y.dataset.jumpSchTask))}}),i.querySelectorAll("[data-toggle-sch]").forEach(Y=>{Y.onclick=()=>{let ie=Number(Y.dataset.toggleSch),Z=Y.dataset.nextEnabled==="true";(async()=>{try{await e.toggleSchedule(ie,Z),R(Z?"定时任务已启用":"定时任务已停用"),await t()}catch(ue){R(`切换失败：${ue.message}`)}})()}}),i.querySelectorAll("[data-trigger-sch]").forEach(Y=>{Y.onclick=()=>{let ie=Number(Y.dataset.triggerSch),Z=Y.textContent||"立即触发";Y.disabled=!0,Y.textContent="执行中…",(async()=>{try{let ue=await e.triggerScheduleNow(ie);R(ue.message||(ue.created?"已触发创建工单":"检查完成")),await t()}catch(ue){R(`触发失败：${ue.message}`)}finally{Y.disabled=!1,Y.textContent=Z}})()}}),i.querySelectorAll("[data-clear-sch-warn]").forEach(Y=>{Y.onclick=()=>{let ie=Number(Y.dataset.clearSchWarn);(async()=>{try{await e.clearScheduleWarning(ie),R("警告标识已消除"),await t()}catch(Z){R(`消除失败：${Z.message}`)}})()}}),i.querySelectorAll("[data-edit-sch]").forEach(Y=>{Y.onclick=()=>{let ie=re.get(Number(Y.dataset.editSch));ie&&X(ie)}}),i.querySelectorAll("[data-del-sch]").forEach(Y=>{Y.onclick=()=>{let ie=Number(Y.dataset.delSch);(async()=>{try{await e.deleteSchedule(ie),R("定时任务已删除"),H===ie&&F(),await t()}catch(Z){R(`删除失败：${Z.message}`)}})()}})};u.onchange=D,A.onchange=()=>{P(void 0,!0)},C.onchange=()=>{q={},P(C.value,!1)},z.onchange=()=>{let Q=z.value,re=p?.getValue()||"",Y=Q==="auto"?et(y):Q,ie=y?.modelsByAdapter?.[Y]||[],Z=Q==="auto"||ie.some(ue=>ue.modelId.toLowerCase()===re.toLowerCase());ee(Q,Z?re:ie[0]?.modelId||re)},L.onchange=()=>{L.value&&(v.value=L.value)};let G=()=>{p?.destroy(),p=null,Te("scheduleModal")};return We({id:"scheduleModal",onClose:G}),document.getElementById("closeScheduleModalBtn").onclick=G,document.getElementById("resetScheduleFormBtn").onclick=()=>F(),r.addEventListener("submit",Q=>{Q.preventDefault(),(async()=>{try{if(A.value==="Workflow"&&!C.value){R("选择工作流编排模式时请选择工作流模板");return}let re;if(A.value==="Workflow"&&C.value){let oe={...q,...gt(b)};for(let de of V)if(de.required&&!(oe[de.name]??"").trim()){R(`请填写工作流必填参数：${de.name}`);return}re=qt(oe)}let Y=N.value.trim(),ie=Number(x.value),Z=Number.isFinite(ie)&&x.value.trim()!==""?Math.max(0,Math.round(ie)):0,ue={name:g.value.trim(),enabled:S.checked,scheduleKind:u.value,intervalMinutes:Number(h.value)||60,cronExpression:u.value==="Cron"?v.value.trim():null,taskTitleTemplate:E.value.trim(),taskDescription:I.value.trim(),priority:Number(w.value)||50,executionMode:A.value,workflowId:A.value==="Workflow"?C.value:null,clearWorkflowId:H!==null&&A.value!=="Workflow",...A.value==="Workflow"&&re?{workflowInputs:re}:{},clearWorkflowInputs:H!==null&&(A.value!=="Workflow"||!re),autoMerge:O.value==="true",adapterName:z.value,model:p?.getValue()||"pro",verifyPreset:$.value,tagIds:[...d],publishImmediately:T.checked,precheckCommand:Y||null,clearPrecheckCommand:H!==null&&!Y,precheckTimeoutSeconds:Z};H!==null?(await e.updateSchedule(H,ue),R("定时任务已更新")):(await e.createSchedule(ue),R("定时任务已创建")),F(),await t()}catch(re){R(`保存定时任务失败：${re.message}`)}})()}),{open(Q){y=Q,F(),pe(),Re("scheduleModal",{focusSelector:"#schName"})},refresh(Q){y=Q,o.classList.contains("hidden")||(p?.setState({boardState:Q}),_(),pe())}}}function Cr(e){return e.length===0?'<div class="text-faint" style="font-size:11px;">该工作流未声明额外 inputs 参数，可直接启动。</div>':`<div class="wf-inputs-grid">${e.map(n=>{let s=n.defaultValue??"",o=n.required?' <span style="color:var(--err);">*</span>':"",i=n.description?`<span class="text-faint" style="font-size:11px;">${a(n.description)}</span>`:"";return`
      <label class="field">
        <span>${a(n.name)}${o} <code class="text-faint">(${a(n.type||"string")})</code></span>
        <input type="text" data-wf-input="${a(n.name)}" value="${a(s)}" placeholder="${a(n.defaultValue??`输入 ${n.name}`)}" />
        ${i}
      </label>
    `}).join("")}</div>`}function Lo(e,t={}){let n=document.getElementById("sessionLocalModal"),s=document.getElementById("closeSessionLocalModalBtn"),o=document.getElementById("wfLocalRefreshBtn"),i=document.getElementById("wfLocalActiveOnly"),r=document.getElementById("wfLocalToggleLaunchBtn"),l=document.getElementById("wfLocalLaunchWrap"),g=document.getElementById("wfLocalLaunchForm"),u=document.getElementById("wfLocalLaunchWfId"),c=document.getElementById("wfLocalLaunchMeta"),f=document.getElementById("wfLocalLaunchInputsHost"),h=document.getElementById("wfLocalLaunchSubmitBtn"),v=document.getElementById("wfLocalRunList"),L=document.getElementById("wfLocalDetailHost"),N=[],x=null,E=null,I=new Map,w=new Map,A=new Map,M=new Map,C=new Map,W=new Map,b=[],O=[],U=0,z=null,K="graph",$=()=>{z&&(z.destroy(),z=null)},B=(q,m)=>`${q}:${m?.run?.currentExecutionId||m?.run?.currentStepId||""}`,S=q=>{let m=`${q}:`;for(let D of[...I.keys()])(D===q||D.startsWith(m))&&I.delete(D);for(let D of[...w.keys()])(D===q||D.startsWith(m))&&w.delete(D)},T=q=>{let m=q.filter(P=>!P.isTerminal).length,D=q.filter(P=>P.waitingApproval||P.status==="WaitingApproval").length;t.onCountsChanged?.(m,D)},y=async q=>{let m=++U,D=q!==void 0?q:u.value;try{b=await Bt(e,null)}catch{b=[]}if(m!==U)return;let P=b.filter(ee=>(!ee.kind||ee.kind==="Workflow")&&!ee.hasCommandVerify);u.innerHTML=It(P,D,"— 选择可轻量运行的工作流 —"),u.value=D;let _=P.find(ee=>ee.canonicalRef===D);if(c.textContent=_?.description||"",!D){O=[],f.innerHTML="",f.classList.add("hidden");return}f.classList.remove("hidden"),f.innerHTML='<div class="text-faint" style="font-size:11px;">正在加载参数定义…</div>';try{O=await Et(e,D)}catch{O=[]}m===U&&(f.innerHTML=Cr(O))},H=()=>{let q=i.checked?N.filter(m=>!m.isTerminal):N;if(q.length===0){v.innerHTML=`<div class="empty-col" style="padding:14px;">${i.checked?"暂无进行中的轻量流程（可取消勾选“仅看活跃”查看历史记录，或点击“+ 启动轻量流程”）。":"暂无 session_local 轻量流程记录。无需关联 Git 仓库即可随时启动。"}</div>`;return}v.innerHTML=q.map(m=>{let D=Qt(m.status),P=x===m.runId,_=m.waitingApproval||m.status==="WaitingApproval";return`
        <button type="button" class="wf-lib-item ${P?"is-selected":""}${_?" is-approval-item":""}" data-local-run="${a(m.runId)}">
          <div class="wf-lib-item-top">
            <strong class="wf-lib-item-name">${a(m.workflowName||vt(m.workflowId))}</strong>
            <span class="tag ${D.cls}">${a(D.label)}</span>
          </div>
          <div class="wf-lib-item-ref mono">${a(m.runId)}</div>
          <div class="wf-lib-item-badges">
            <span class="tag">步数 ${m.totalStepsExecuted}</span>
            ${m.currentStepId?`<span class="tag tag-plan">当前: ${a(m.currentStepId)}</span>`:""}
            <span class="text-faint" style="font-size:10.5px;">${a(De(m.updatedAtUtc))}</span>
          </div>
        </button>
      `}).join(""),v.querySelectorAll("[data-local-run]").forEach(m=>{m.onclick=()=>{let D=m.dataset.localRun;D&&p(D)}})},d=()=>{let q=document.getElementById("wfLocalApprovalNote");if(q&&x&&A.set(x,q.value),!E?.run){L.dataset.wfLocalSig!=="__empty__"&&($(),L.dataset.wfLocalSig="__empty__",L.innerHTML='<div class="empty-col" style="padding:20px;">选择左侧一条轻量工作流运行以查看步骤进度、提示词或执行人工审批。</div>');return}let{run:m,currentPrompt:D}=E,P=Array.isArray(E.executions)?E.executions:[],_=m.waitingApproval||m.status==="WaitingApproval",ee=B(m.runId,E),se=E.pendingApproval||I.get(ee)||null,F=w.get(ee),X=M.get(m.runId),te=C.get(m.runId),ae=W.get(m.workflowId),pe=Qt(m.status),G=E.maxTotalSteps||ae?.preview?.maxTotalSteps||50,Q=JSON.stringify({runId:m.runId,status:m.status,isTerminal:m.isTerminal,waitingApproval:_,currentStepId:m.currentStepId,currentExecutionId:m.currentExecutionId,totalStepsExecuted:m.totalStepsExecuted,maxSteps:G,lastError:m.lastError,outcomeSummary:m.outcomeSummary,execLen:P.length,lastExecStatus:P[P.length-1]?.status,lastExecEnded:P[P.length-1]?.endedAtUtc,loopDomains:m.loopDomainIterations,hasPreview:!!ae?.preview?.nodes?.length,approvalStep:se?.stepId,approvalNonce:se?.approvalNonce||"",requireNoteOnReject:!!se?.requireNoteOnReject,approvalErr:F,analyticsRounds:X?.rounds?.length??-1,analyticsTokens:X?`${X.totalInputTokens}:${X.totalOutputTokens}:${X.totalCachedTokens}:${X.totalEstimatedCostUsd}`:"",analyticsErr:te||"",promptStep:D?.stepId,promptText:D?.fullPrompt||D?.prompt||"",viewMode:K});if(L.dataset.wfLocalSig===Q)return;$(),L.dataset.wfLocalSig=Q;let re="";if(_){let he=se?.approvalNonce||"",Se=se?.prompt||D?.prompt||"工作流暂停在人工审批关卡，请审阅当前阶段输出后批准或驳回。",Ie=A.get(m.runId)||"";re=`
        <div class="wf-approval-card">
          <div class="wf-approval-head">
            <span class="wf-approval-title">⚠ 人工审批关卡 (${a(se?.stepId||m.currentStepId||"approval")})</span>
            ${se?.requireNoteOnReject?'<span class="tag tag-warn">驳回必填说明</span>':""}
          </div>
          <div class="wf-approval-prompt">${a(Se)}</div>
          <textarea id="wfLocalApprovalNote" rows="2" placeholder="${se?.requireNoteOnReject?"填写审批备注（驳回时必须填写原因）...":"填写审批备注或驳回原因..."}">${a(Ie)}</textarea>
          <div class="action-bar" style="justify-content:space-between;align-items:center;">
            <span class="text-faint" style="font-size:11px;">
              ${he?"审批凭证 (approvalNonce) 已就绪":F?`获取审批凭证失败：${a(F)}`:"正在安全通道获取审批凭证…"}
            </span>
            <div class="action-bar">
              ${he?"":'<button type="button" class="btn btn-sm" id="wfLocalRefreshNonceBtn">刷新审批凭证</button>'}
              <button type="button" class="btn btn-danger btn-sm" id="wfLocalRejectBtn" ${he?"":"disabled"}>✕ 驳回</button>
              <button type="button" class="btn btn-success btn-sm" id="wfLocalApproveBtn" ${he?"":"disabled"}>✓ 批准并继续</button>
            </div>
          </div>
        </div>
      `}let Y=new Map(P.map(he=>[he.stepId,he])),ie=ae?.preview?.nodes?.length?ae.preview.nodes.map(he=>({id:he.id,label:he.label||he.id,kind:he.kind,parallelBranchIds:he.parallelBranchIds})):P.reduce((he,Se)=>(Se.stepId.includes("/")&&he.some(Ie=>Ie.id===Se.stepId.split("/")[0])||he.some(Ie=>Ie.id===Se.stepId)||he.push({id:Se.stepId,label:Se.stepId,kind:Se.stepKind}),he),[]),Z=ie.length>0?`<div class="wf-progress-strip">${ie.map((he,Se)=>{let Ie=Y.get(he.id),He=m.currentStepId===he.id,Ke=Ie?.status||"Pending";He&&_?Ke="WaitingApproval":He&&m.status==="WaitingVerify"&&(!Ie||Ie.status==="Pending"||Ie.status==="Running")?Ke="WaitingVerify":He&&m.status==="WaitingMerge"&&(!Ie||Ie.status==="Pending"||Ie.status==="Running")?Ke="WaitingMerge":He&&m.status==="Running"&&(!Ie||Ie.status==="Pending")&&(Ke="Running");let Pe=yt(Ke),pt=Ie&&(Ie.globalAttempt>1||Ie.loopIteration>0)?`<span class="wf-step-iter">#${Ie.globalAttempt}${Ie.loopIteration>0?`/L${Ie.loopIteration}`:""}</span>`:"",$e="";if(he.kind.toLowerCase()==="parallel"){let Ae=he.parallelBranchIds?.length?he.parallelBranchIds:[...new Set(P.filter(j=>j.stepId.startsWith(`${he.id}/`)).map(j=>j.stepId))];Ae.length>0&&($e=`<span class="wf-step-iter">⑂${Ae.filter(ne=>{let ve=Y.get(ne);return ve&&(ve.status==="Completed"||ve.status==="Done"||ve.status==="Skipped")}).length}/${Ae.length}</span>`)}return`
            ${Se>0?'<span class="wf-step-arrow">→</span>':""}
            <div class="wf-step-pill ${Pe.cls}${He?" is-current":""}">
              <span>${Pe.icon}</span>
              <span class="wf-step-name">${a(he.label)}</span>
              <span class="wf-step-kind">${a(he.kind)}</span>
              ${$e}
              ${pt}
            </div>
          `}).join("")}</div>`:'<div class="text-faint" style="font-size:11.5px;">暂无步骤节点数据</div>',oe=Object.entries(m.loopDomainIterations||{}).map(([he,Se])=>`<span class="tag tag-wf">🔁 ${a(he)}: ${Se}</span>`).join(" "),de=P.slice(-15).reverse().map(he=>{let Se=yt(he.status),Ie=he.error||he.summary||"";return`
        <div class="wf-exec-row">
          <span class="wf-exec-badge ${Se.cls}">${Se.icon} ${a(he.stepId)}</span>
          <span class="tag">${a(he.stepKind)}</span>
          <span class="tag">${he.loopIteration>0?`循环#${he.loopIteration}`:`第${he.globalAttempt}次`}</span>
          ${he.verdict?`<span class="tag">结论:${a(he.verdict)}</span>`:""}
          ${he.nextStepId?`<span class="tag">→ ${a(he.nextStepId)}</span>`:""}
          ${Ie?`<div class="wf-exec-note">${a(Ie)}</div>`:""}
        </div>
      `}).join(""),ke=!!ae?.preview?.nodes?.length,we=ke&&K==="graph";if(L.innerHTML=`
      <div class="wf-local-detail-head">
        <div>
          <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
            <strong>${a(m.workflowName||m.workflowId)}</strong>
            <span class="tag ${pe.cls}">${a(pe.label)}</span>
            <button type="button" class="btn btn-xs" id="wfLocalCopyIdBtn" title="复制 Run ID">${a(m.runId)}</button>
          </div>
          <div class="text-faint" style="font-size:11px;margin-top:3px;">
            模板: <code>${a(m.workflowId)}</code> · 步数 ${m.totalStepsExecuted}/${G}
            ${m.storageDirPath?` · 存储: <code class="mono">${a(m.storageDirPath)}</code>`:""}
          </div>
        </div>
        <div class="action-bar">
          ${t.onOpenLibrary?'<button type="button" class="btn btn-xs" id="wfLocalViewTplBtn">在工作流视图打开</button>':""}
          ${m.isTerminal?"":'<button type="button" class="btn btn-danger btn-xs" id="wfLocalCancelRunBtn">取消运行</button>'}
        </div>
      </div>

      ${m.lastError?`<div class="banner banner-err">${a(m.lastError)}</div>`:""}
      ${m.outcomeSummary?`<div class="banner banner-info">${a(m.outcomeSummary)}</div>`:""}
      ${re}

      <div class="section">
        <div class="section-head">
          <h3>步骤进度</h3>
          <div class="action-bar" style="gap:6px;">
            <div class="wf-loop-domains">${oe||'<span class="text-faint">无循环迭代</span>'}</div>
            ${ke?`<button type="button" class="btn btn-xs" id="wfLocalToggleGraphBtn">${we?"精简条":"图视图"}</button>`:""}
          </div>
        </div>
        ${we?'<div id="wfLocalGraphHost"></div>':Z}
      </div>

      ${D&&!m.isTerminal?`
        <div class="section">
          <div class="section-head">
            <h3>当前步骤提示词 (${a(D.stepId||"")})</h3>
            ${D.effectiveSessionMode?`<span class="tag">${a(D.effectiveSessionMode)}</span>`:""}
          </div>
          <pre class="wf-local-prompt-pre">${a(D.fullPrompt||D.prompt||"（当前步骤为服务端自动执行或等待中）")}</pre>
        </div>
      `:""}

      <div class="section">
        <div class="section-head">
          <h3>执行历史 (${P.length})</h3>
        </div>
        <div class="wf-exec-list">${de||'<div class="text-faint" style="font-size:11.5px;">暂无执行记录</div>'}</div>
      </div>

      ${Yn(X,{loading:!X&&!te,error:te,refreshBtnId:"wfLocalRefreshAnalyticsBtn",budgetExceededTriggered:m.budgetExceededTriggered})}
    `,document.getElementById("wfLocalToggleGraphBtn")?.addEventListener("click",()=>{K=K==="graph"?"strip":"graph",delete L.dataset.wfLocalSig,d()}),document.getElementById("wfLocalRefreshAnalyticsBtn")?.addEventListener("click",()=>{e.getWorkflowAnalytics({runId:m.runId,includeRounds:!0}).then(he=>{M.set(m.runId,he),C.delete(m.runId),x===m.runId&&(delete L.dataset.wfLocalSig,d())}).catch(he=>{C.set(m.runId,he.message),x===m.runId&&(delete L.dataset.wfLocalSig,d())})}),we&&ae?.preview){let he=document.getElementById("wfLocalGraphHost");he&&(z=vn(he,{mode:"runtime",direction:"LR",readOnly:!0}),z.render(en(ae.preview),{direction:"LR",readOnly:!0,fitIfFirst:!0,runtimeOverlay:{run:m,executions:P,currentPrompt:D,isApprovalWait:_}}))}if(document.getElementById("wfLocalCopyIdBtn")?.addEventListener("click",()=>{Ne(m.runId,"已复制 session_local Run ID")}),document.getElementById("wfLocalViewTplBtn")?.addEventListener("click",()=>{V(),t.onOpenLibrary?.(m.workflowId)}),document.getElementById("wfLocalCancelRunBtn")?.addEventListener("click",()=>{(async()=>{if(await Fe(`确定取消轻量流程 ${m.runId} 吗？`,"取消轻量流程","确认取消",!0))try{await e.cancelSessionLocalWorkflow(m.runId,"用户在轻量流程面板取消运行"),R(`已取消 ${m.runId}`),await k(m.runId)}catch(Se){R(`取消失败：${Se.message}`)}})()}),_){let he=document.getElementById("wfLocalApprovalNote");he&&(he.oninput=()=>A.set(m.runId,he.value)),document.getElementById("wfLocalRefreshNonceBtn")?.addEventListener("click",()=>{S(m.runId),delete L.dataset.wfLocalSig,p(m.runId)});let Se=async Ie=>{try{let He=E?.pendingApproval||I.get(B(m.runId,E)),Ke=He?.approvalNonce;if(!Ke){R("尚未获取到审批凭证 (approvalNonce)");return}let Pe=document.getElementById("wfLocalApprovalNote"),pt=Pe?.value.trim()||void 0;if(!Ie&&He?.requireNoteOnReject&&!pt){R("该审批步骤要求驳回时必须填写原因说明"),Pe?.focus();return}await e.resolveWorkflowApproval(m.runId,{approved:Ie,approvalNonce:Ke,note:pt}),A.delete(m.runId),S(m.runId),delete L.dataset.wfLocalSig,R(Ie?"已批准轻量流程继续执行":"已驳回轻量流程当前步骤"),await k(m.runId)}catch(He){R(`审批失败：${He.message}`),S(m.runId),delete L.dataset.wfLocalSig,await p(m.runId)}};document.getElementById("wfLocalApproveBtn")?.addEventListener("click",()=>{Se(!0)}),document.getElementById("wfLocalRejectBtn")?.addEventListener("click",()=>{Se(!1)})}},p=async q=>{try{x=q,H();let m=await e.getWorkflowRun(q);if(x!==q)return;if(!m?.run)throw new Error("工作流运行详情数据不完整");E=m;let D=m.run.waitingApproval||m.run.status==="WaitingApproval",P=B(q,m);if(!D)S(q);else if(m.pendingApproval?.approvalNonce)I.set(P,m.pendingApproval),w.delete(P);else if(!I.get(P)?.approvalNonce)try{let _=await e.getWorkflowApproval(q);x===q&&(I.set(P,_),w.delete(P))}catch(_){w.set(P,_.message)}if(m.run.workflowId&&!W.has(m.run.workflowId))try{let _=await e.validateWorkflow(m.run.workflowId);W.set(m.run.workflowId,_)}catch{}try{let _=await e.getWorkflowAnalytics({runId:q,includeRounds:!0});x===q&&(M.set(q,_),C.delete(q))}catch(_){x===q&&C.set(q,_.message)}x===q&&d()}catch(m){$(),delete L.dataset.wfLocalSig,L.innerHTML=`<div class="banner banner-err">读取运行详情失败：${a(m.message)}</div>`}},k=async q=>{try{N=(await e.listWorkflowRuns({carrier:"session_local",limit:50})).runs||[],T(N),H();let D=q||(x&&N.some(P=>P.runId===x)?x:null)||N.find(P=>!P.isTerminal)?.runId||N[0]?.runId||null;D?await p(D):(x=null,E=null,d())}catch(m){v.innerHTML=`<div class="banner banner-err">${a(m.message)}</div>`}},V=()=>{$(),Te("sessionLocalModal")};return We({id:"sessionLocalModal",onClose:V}),s.onclick=V,o.onclick=()=>{k()},i.onchange=H,r.onclick=()=>{let q=l.classList.contains("hidden");l.classList.toggle("hidden",!q),q&&y()},u.onchange=()=>{y(u.value)},g.addEventListener("submit",q=>{q.preventDefault(),(async()=>{let m=u.value;if(!m){R("请选择要启动的工作流模板");return}let D=gt(f);for(let P of O)if(P.required&&!(D[P.name]??"").trim()){R(`请填写必填参数：${P.name}`);return}h.disabled=!0,h.textContent="启动中…";try{let _=(await e.startSessionLocalWorkflow({workflowId:m,inputs:Object.keys(D).length>0?D:void 0})).run?.runId;l.classList.add("hidden"),R(_?`已启动轻量流程 ${_}`:"已启动轻量流程"),await k(_)}catch(P){R(`启动失败：${P.message}`)}finally{h.disabled=!1,h.textContent="启动 wfl_* 运行"}})()}),{async open(q){Re("sessionLocalModal");try{q?(l.classList.remove("hidden"),await y(q)):l.classList.add("hidden"),await k()}catch(m){R(`打开轻量流程面板失败：${m.message}`)}},async refreshBadge(){try{let q=await e.listWorkflowRuns({carrier:"session_local",activeOnly:!0,limit:30});T(Array.isArray(q?.runs)?q.runs:[])}catch{}},async refreshIfOpen(){try{n.classList.contains("hidden")?await this.refreshBadge():await k()}catch{}},resetCaches(){$(),W.clear(),I.clear(),w.clear(),A.clear(),M.clear(),C.clear(),x=null,E=null,N=[],delete L.dataset.wfLocalSig},close:V}}var Lr=600,Ar=18e4,nn=new Set(["Checking","Downloading","Verifying","Extracting","Pulling","Draining","Switching"]),Rr=new Set(["Downloading","Verifying","Extracting","Pulling","Draining"]);function st(e){let t=(e||"").trim();return t?/^v\d/i.test(t)?t:/^\d/.test(t)?`v${t}`:t:"dev"}function ds(e){if(e==null||!Number.isFinite(e)||e<0)return"-";if(e<1024)return`${Math.round(e)} B`;let t=e/1024;if(t<1024)return`${t.toFixed(1)} KB`;let n=t/1024;return n<1024?`${n.toFixed(1)} MB`:`${(n/1024).toFixed(2)} GB`}function Dr(e){return e==null||!Number.isFinite(e)||e<=0?"":`${ds(e)}/s`}function Hr(e,t){if(t||e.state==="Switching")return{title:e.stageMessage||"正在切换新版服务并自动重连...",meta:"切换中",percent:null,indeterminate:!0};switch(e.state){case"Checking":return{title:e.stageMessage||"正在检查更新...",meta:"检查中",percent:null,indeterminate:!0};case"Downloading":{let n=e.progressPercent!==null&&Number.isFinite(e.progressPercent)?Math.max(0,Math.min(100,e.progressPercent)):null,s=ds(e.downloadedBytes),o=e.totalBytes?` / ${ds(e.totalBytes)}`:"",i=Dr(e.bytesPerSecond);return{title:[n!==null?`下载中 ${Math.round(n)}%`:"下载中",`${s}${o}${i?` (${i})`:""}`].join(" · "),meta:n!==null?`${Math.round(n)}%`:s,percent:n,indeterminate:n===null}}case"Verifying":return{title:e.stageMessage||"校验 SHA256...",meta:"校验中",percent:null,indeterminate:!0};case"Extracting":return{title:e.stageMessage||"解压发行包...",meta:"解压中",percent:null,indeterminate:!0};case"Pulling":return{title:e.stageMessage||"拉取最新源码...",meta:"拉取中",percent:null,indeterminate:!0};case"Draining":return{title:e.stageMessage||"等待在途队列排空...",meta:"排空中",percent:null,indeterminate:!0};default:return{title:e.stageMessage||"处理中...",meta:"",percent:e.progressPercent,indeterminate:e.progressPercent===null}}}function Ao(e,t){let n=document.getElementById("updateModalBody"),s=document.getElementById("closeUpdateModalBtn"),o=null,i=!1,r=!1,l=!1,g=!1,u=!1,c=null,f=!1,h=null,v=null,L=!1,N=null,x=null,E,I=!1,w=!1,A=(d,p)=>{if(!d)return!1;if(p!==null&&d.finishedAtUtc){let k=Date.parse(d.finishedAtUtc);if(Number.isFinite(k)&&k<p-5e3)return!1}return!0},M=()=>{Te("updateModal")};We({id:"updateModal",onClose:M}),s.onclick=M;let C=(d,p)=>{L===d&&!p||(L=d,d&&N===null?N=Date.now():d||(N=null),t.onReconnectingChange(d,p))},W=()=>{E!==void 0&&(window.clearTimeout(E),E=void 0)},b=()=>{W(),E=window.setTimeout(()=>{z()},Lr)},O=d=>{o=d,c=null,t.onStatusLoaded?.(d)},U=d=>{let p=v,k=A(d.lastResult,p)?d.lastResult:null,V=k?d:{...d,lastResult:null};if(W(),f=!1,h=null,v=null,x=null,C(!1),O(V),H(),k&&(k.rolledBack||!k.succeeded)){let m=k.message||(k.rolledBack?`更新失败并已自动回滚至 ${st(k.fromVersion)}`:`更新未成功（${st(k.fromVersion)} → ${st(k.toVersion)}）`);R(m,{isError:!0,durationMs:12e3});return}let q=st(k?.toVersion||V.currentVersion);e.mode==="web"?(e.dismissUpdateResult().catch(()=>{}),R(`已热更新至 ${q}，正在加载最新界面...`),window.setTimeout(()=>{window.location.reload()},800)):(t.onUpdateCompleted?.(V),R(`已更新至 ${q}，重新打开看板面板可加载最新界面`,{durationMs:8e3}))};async function z(){if(!I){I=!0;try{let d=await e.getUpdateStatus();if(f&&h&&d.bootId&&d.bootId!==h){U(d);return}if(O(d),d.state==="Switching"){f=!0,h||(h=d.bootId),v===null&&(v=Date.now()),C(!0,"新版服务正在重启，预计 2~10 秒自动重连..."),H(),b();return}if(nn.has(d.state)){H(),b();return}W();let p=f;f=!1,h=null,v=null,C(!1),H(),p&&d.state==="Failed"&&d.errorMessage&&R(`更新失败：${d.errorMessage}`,{isError:!0})}catch{if(f||L||o?.state==="Switching"){if(L||C(!0,"新版服务正在重启，预计 2~10 秒自动重连..."),(N?Date.now()-N:0)>=Ar){W(),f=!1,C(!1),x="等待新版服务重连超时（180 秒）。请检查本地 AgentBoard 服务进程状态或查看运行日志。",H(),R(x,{isError:!0});return}H(),b()}else W()}finally{I=!1}}}function K(){W(),b()}async function $(){i=!0,c=null,xt("updateModal")&&H();try{let d=await e.getUpdateStatus();return O(d),nn.has(d.state)&&(d.state!=="Checking"&&(f=!0,h||(h=d.bootId),v===null&&(v=Date.now())),d.state==="Switching"&&C(!0,"新版服务正在重启，预计 2~10 秒自动重连..."),K()),d}catch(d){return c=d.message||"读取更新状态失败",null}finally{i=!1,xt("updateModal")&&H()}}async function B(){if(!(r||f||L)){r=!0,x=null,c=null,H();try{let d=await e.checkForUpdates();O(d),d.state==="Failed"&&d.errorMessage?R(`检查更新失败：${d.errorMessage}`,{isError:!0}):d.lastCheck&&(d.lastCheck.hasUpdate?R(`发现新版本 ${st(d.lastCheck.latestVersion)}`):R("当前已是最新版本"))}catch(d){let p=d.message||"检查更新失败";c=p,R(`检查更新失败：${p}`,{isError:!0})}finally{r=!1,H()}}}async function S(){if(!o||!o.lastCheck?.canApply||f||L)return;let d=o.activeMergeCount>0||o.activeTestCount>0;if(!(u&&d&&!await Fe(`当前仍有 ${o.activeMergeCount} 个在途合并与 ${o.activeTestCount} 个在途测试。强制立即切换将中断正在运行的队列任务，确认继续吗？`,"确认强制立即切换","强制切换并更新",!0))){h=o.bootId,f=!0,v=Date.now(),x=null,c=null,H();try{let p=await e.applyUpdate(u);if(O(p),p.bootId&&h&&p.bootId!==h){U(p);return}p.state==="Switching"&&C(!0,"新版服务正在重启，预计 2~10 秒自动重连..."),nn.has(p.state)?(H(),K()):(f=!1,h=null,v=null,H(),p.state==="Failed"&&p.errorMessage&&R(`启动热更新失败：${p.errorMessage}`,{isError:!0}))}catch(p){let k=p.message||"触发更新失败";f=!1,h=null,v=null,c=k,H(),R(`触发更新失败：${k}`,{isError:!0})}}}async function T(){if(!l){l=!0,H();try{let d=await e.cancelUpdate();O(d),nn.has(d.state)||(W(),f=!1,h=null,v=null,C(!1)),R("已请求取消更新")}catch(d){R(`取消更新失败：${d.message}`,{isError:!0})}finally{l=!1,H()}}}async function y(){if(!g){g=!0,H();try{let d=await e.dismissUpdateResult();O(d)}catch(d){R(`关闭更新结果提示失败：${d.message}`,{isError:!0})}finally{g=!1,H()}}}function H(){if(!xt("updateModal"))return;if(i&&!o){n.innerHTML='<div class="text-muted" style="padding:18px 4px;text-align:center;font-size:12px;">正在读取当前版本与更新状态...</div>';return}if(!o){n.innerHTML=`
        <div class="banner banner-err">${a(c||"暂时无法获取更新状态")}</div>
        <div class="action-bar" style="justify-content:flex-end;">
          <button type="button" id="updateRetryLoadBtn" class="btn btn-primary btn-sm">重新读取</button>
        </div>
      `;let oe=n.querySelector("#updateRetryLoadBtn");oe&&(oe.onclick=()=>{$()});return}let d=o,p=d.installMode==="ReleaseBundle",k=p?'<span class="tag tag-hash">预编译自包含包</span>':'<span class="tag">Git 源码模式</span>',V=mt(d.currentCommit),q=r||L||nn.has(d.state),m=L||nn.has(d.state),D=!L&&Rr.has(d.state),P=p?`
        <div class="update-feed-row">
          <div style="min-width:0;flex:1;">
            <span class="text-muted" style="font-size:11px;">当前更新源：</span>
            <span class="mono" style="font-size:11px;word-break:break-all;">${a(d.effectiveFeedUrl||d.defaultFeedUrl||"默认 GitHub Releases")}</span>
          </div>
          <button type="button" id="updateEditFeedBtn" class="btn btn-xs" ${q?"disabled":""}>修改更新源</button>
        </div>
      `:`
        <div class="update-feed-row">
          <div style="min-width:0;flex:1;font-size:11.5px;">
            <span class="text-muted">当前分支与上游：</span>
            <span class="mono">${a(d.gitBranch||"未知分支")}${d.gitUpstream?` → ${a(d.gitUpstream)}`:"（未配置追踪上游）"}</span>
          </div>
        </div>
      `,_="";if(d.lastResult){let oe=d.lastResult,ke=oe.rolledBack||!oe.succeeded?"banner-err":"banner-ok",we=oe.rolledBack?`上次更新失败，已自动回滚至 ${st(oe.fromVersion)}`:oe.succeeded?`已成功更新：${st(oe.fromVersion)} → ${st(oe.toVersion)}`:`上次更新未成功（${st(oe.fromVersion)} → ${st(oe.toVersion)}）`;_=`
        <div class="banner ${ke} update-result-banner">
          <div style="min-width:0;flex:1;">
            <div><strong>${a(we)}</strong></div>
            ${oe.message?`<div style="margin-top:3px;line-height:1.45;word-break:break-word;">${a(oe.message)}</div>`:""}
            <div style="margin-top:3px;font-size:11px;opacity:0.85;">时间：${a(De(oe.finishedAtUtc))}</div>
          </div>
          <button type="button" id="updateDismissResultBtn" class="btn btn-xs" ${g?"disabled":""}>知道了</button>
        </div>
      `}let ee=x||c||(d.state==="Failed"?d.errorMessage:null),se=ee?`<div class="banner banner-err">${a(ee)}</div>`:"",F="";if(m){let oe=Hr(d,L),de=oe.percent!==null?`${Math.max(2,Math.min(100,oe.percent))}%`:"100%",ke=L||d.state==="Switching"?"test-progress-fill is-merge":"test-progress-fill is-running",we=L||d.state==="Switching"?"test-progress-box test-progress-detail is-merge-active":"test-progress-box test-progress-detail is-running",he=L||d.state==="Switching"?`<div class="text-muted" style="font-size:11.5px;">新版服务正在重启，预计 2~10 秒自动重连${d.installMode==="GitSource"?"（源码模式需重新编译，耗时较长请耐心等待）":""}...</div>`:"";F=`
        <div class="${we}">
          <div class="test-progress-head">
            <span><strong>${a(oe.title)}</strong></span>
            <span class="test-progress-meta">${a(oe.meta)}</span>
          </div>
          <div class="subtask-progress-track subtask-progress-track-lg">
            <span class="${ke}" style="width:${de};"></span>
          </div>
          ${he}
          ${D?`
            <div class="action-bar" style="justify-content:flex-end;margin-top:4px;">
              <button type="button" id="updateCancelBtn" class="btn btn-xs" ${l?"disabled":""}>${l?"取消中...":"取消更新"}</button>
            </div>
          `:""}
        </div>
      `}let X="",te=d.lastCheck;if(te&&!L&&d.state!=="Switching")if(!te.hasUpdate)X=`
          <div class="banner banner-ok">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
              <span>✓ 当前已是最新版本（<span class="mono">${a(st(te.currentVersion))}</span>）</span>
              <span style="font-size:11px;opacity:0.85;">检查于 ${a(De(te.checkedAtUtc))}</span>
            </div>
          </div>
        `;else{let oe=[];te.assetSizeBytes&&oe.push(`<span class="tag">包体积 ${a(ds(te.assetSizeBytes))}</span>`),te.latestCommit&&oe.push(`<span class="tag mono">${a(mt(te.latestCommit))}</span>`),!p&&te.behindCount>0&&oe.push(`<span class="tag tag-hash">落后 ${te.behindCount} 提交</span>`),!p&&te.aheadCount>0&&oe.push(`<span class="tag tag-warn">领先 ${te.aheadCount} 提交</span>`),!p&&te.dirtyFileCount>0&&oe.push(`<span class="tag tag-warn">未提交改动 ${te.dirtyFileCount} 项</span>`),te.publishedAtUtc&&oe.push(`<span class="text-muted" style="font-size:11px;">发布于 ${a(De(te.publishedAtUtc))}</span>`);let de=d.activeMergeCount>0||d.activeTestCount>0?`
            <div class="info-callout" style="font-size:11.5px;margin-top:8px;">
              当前有 <strong>${d.activeMergeCount}</strong> 个在途合并、<strong>${d.activeTestCount}</strong> 个在途测试，默认将等待当前在途任务排空后切换。
            </div>
          `:"",ke=te.canApply?"":`
            <div class="banner banner-warn" style="margin-top:8px;">
              ⚠ 暂不可自动热更新：${a(te.blockedReason||"当前环境状态不满足自动更新条件")}
            </div>
          `,we=te.canApply&&!m?`
            <label class="checkbox-inline" style="margin-top:10px;font-size:12px;color:var(--text);">
              <input type="checkbox" id="updateForceDuringMergeCb" ${u?"checked":""} />
              <span>强制立即切换（不等待在途合并/测试排空）</span>
            </label>
          `:"";X=`
          <div class="section">
            <div class="section-head">
              <h3>发现新版本</h3>
              <span class="text-muted" style="font-size:11px;">检查于 ${a(De(te.checkedAtUtc))}</span>
            </div>
            <div class="update-compare-bar">
              <span class="mono">${a(st(te.currentVersion))}</span>
              <span class="text-muted">→</span>
              <strong class="mono" style="color:var(--accent);">${a(st(te.latestVersion))}</strong>
              ${oe.join("")}
            </div>
            ${te.releaseNotes?`<pre class="update-notes-pre">${a(te.releaseNotes)}</pre>`:""}
            ${de}
            ${ke}
            ${we}
          </div>
        `}else!te&&!m&&(X=`
        <div class="text-muted" style="font-size:12px;padding:4px 2px;">
          AgentBoard 不会在后台静默访问外网检查更新；请点击下方「检查更新」手动查询最新版本。
        </div>
      `);let ae=!!(te?.hasUpdate&&te?.canApply&&!q),pe=!!te?.hasUpdate;n.innerHTML=`
      <div class="section">
        <div class="update-info-head">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            <span class="update-version-pill">${a(st(d.currentVersion))}</span>
            ${V?`<span class="tag mono" title="${a(d.currentCommit)}">${a(V)}</span>`:""}
            ${k}
          </div>
          ${d.builtAtUtc?`<span class="text-muted" style="font-size:11px;">构建于 ${a(De(d.builtAtUtc))}</span>`:""}
        </div>
        ${d.installDirectory?`<div class="text-muted mono" style="font-size:11px;margin-top:5px;word-break:break-all;">安装目录：${a(d.installDirectory)}</div>`:""}
        ${P}
      </div>

      ${_}
      ${se}
      ${F}
      ${X}

      <div class="update-footer-bar">
        <button type="button" id="updateCheckBtn" class="btn btn-sm" ${q?"disabled":""}>
          ${fe("refresh",13)}<span>${r?"检查中...":"检查更新"}</span>
        </button>
        <div class="action-bar">
          ${pe?`
            <button type="button" id="updateApplyBtn" class="btn btn-primary btn-sm" ${ae?"":"disabled"}>
              ${fe("download",13)}<span>一键下载并热更新</span>
            </button>
          `:""}
          <button type="button" id="updateCloseFootBtn" class="btn btn-sm">关闭</button>
        </div>
      </div>
    `;let G=n.querySelector("#updateEditFeedBtn");G&&(G.onclick=()=>{M(),t.onOpenUpdateFeedSettings()});let Q=n.querySelector("#updateDismissResultBtn");Q&&(Q.onclick=()=>{y()});let re=n.querySelector("#updateCancelBtn");re&&(re.onclick=()=>{T()});let Y=n.querySelector("#updateForceDuringMergeCb");Y&&(Y.onchange=()=>{u=Y.checked});let ie=n.querySelector("#updateCheckBtn");ie&&(ie.onclick=()=>{B()});let Z=n.querySelector("#updateApplyBtn");Z&&(Z.onclick=()=>{S()});let ue=n.querySelector("#updateCloseFootBtn");ue&&(ue.onclick=M)}return{open(){Re("updateModal"),H(),$()},close:M,async loadInitialStatus(){try{let d=await e.getUpdateStatus();if(O(d),nn.has(d.state)&&(d.state!=="Checking"&&(f=!0,h=d.bootId,v===null&&(v=Date.now())),d.state==="Switching"&&C(!0,"新版服务正在重启，预计 2~10 秒自动重连..."),K()),!w&&d.lastResult){w=!0;let p=d.lastResult;p.rolledBack?R(`上次更新失败，已自动回滚至 ${st(p.fromVersion)}${p.message?`：${p.message}`:""}`,{isError:!0,durationMs:12e3}):p.succeeded?R(`已成功热更新至 ${st(p.toVersion)}`,{durationMs:6e3}):R(`上次更新未完成：${p.message||"请打开软件更新查看详情"}`,{isError:!0,durationMs:1e4})}return d}catch{return null}}}}var Wr=600,Ro=6e4;function Fr(e){if(!e)return"-";let t=Date.parse(e);if(!Number.isFinite(t))return"-";let n=Math.max(0,Math.floor((Date.now()-t)/1e3));if(n<60)return`${n} 秒`;let s=Math.floor(n/60);if(s<60)return`${s} 分钟`;let o=Math.floor(s/60),i=s%60;if(o<24)return i>0?`${o} 小时 ${i} 分钟`:`${o} 小时`;let r=Math.floor(o/24),l=o%24;return l>0?`${r} 天 ${l} 小时`:`${r} 天`}function Do(e,t){let n=document.getElementById("systemModalBody"),s=document.getElementById("closeSystemModalBtn"),o=null,i=!1,r=null,l=null,g="normal",u=null,c=null,f=null,h,v=!1,L=()=>{Te("systemModal")};We({id:"systemModal",onClose:L}),s.onclick=L;let N=()=>{h!==void 0&&(window.clearTimeout(h),h=void 0)},x=(O,U)=>{g=O,t.onLifecycleModeChange(O,U)},E=()=>{N(),h=window.setTimeout(()=>{I()},Wr)};async function I(){if(!(v||g!=="restarting")){v=!0;try{let O=await e.getSystemStatus();if(u&&O.bootId&&O.bootId!==u){N(),o=O,r=null,f=null,u=null,c=null,l=null,x("normal"),e.resumeAutoSync(),xt("systemModal")&&b(),R(`AgentBoard 已重启完成（PID ${O.pid}）`),await t.onRestartCompleted();return}if((c?Date.now()-c:0)>=Ro){N(),f="等待 AgentBoard 重启超时（60 秒），请检查本地服务进程或运行日志。",x("normal"),xt("systemModal")&&b(),R(f,{isError:!0});return}E()}catch{if((c?Date.now()-c:0)>=Ro){N(),f="等待 AgentBoard 重新上线超时（60 秒），请检查本地服务进程状态。",x("normal"),xt("systemModal")&&b(),R(f,{isError:!0});return}E()}finally{v=!1}}}async function w(){if(g!=="restarting"){i=!0,r=null,xt("systemModal")&&b();try{o=await e.getSystemStatus(),r=null,f=null,g==="stopped"&&(x("normal"),e.resumeAutoSync(),await t.onRestartCompleted())}catch(O){r=O.message||"无法连接到 AgentBoard 服务"}finally{i=!1,xt("systemModal")&&b()}}}function A(O){if(!O)return"";let U=[];return O.runningTaskCount>0&&U.push(`${O.runningTaskCount} 个进行中工单`),O.activeMergeCount>0&&U.push(`${O.activeMergeCount} 个在途合并`),O.activeTestCount>0&&U.push(`${O.activeTestCount} 个在途测试`),U.join("、")}async function M(){if(l||g==="restarting")return;let O=A(o),U=O?`当前仍有 ${O}。重启会优雅停止服务并重新拉起（外部 AI 会话不会被强制中止，但本机在途合并/测试将被中断）。确定立即重启 AgentBoard 吗？`:"确定要重启 AgentBoard 后台服务吗？服务将在数秒内重新上线并自动恢复连接。";if(await Fe(U,"重启 AgentBoard","确认重启",!1)){l="restart",r=null,f=null,u=o?.bootId||null,b();try{let K=await e.restartSystem();!u&&K.bootId&&(u=K.bootId),l=null,c=Date.now(),x("restarting","AgentBoard 服务正在重启，预计 2~10 秒自动重连..."),b(),E()}catch(K){l=null;let $=K.message||"发起重启失败";r=$,b(),R(`重启失败：${$}`,{isError:!0})}}}async function C(){if(l||g==="restarting")return;let O=A(o),U=O?`当前仍有 ${O}。关闭后 AgentBoard 服务将完全停止，看板将变为离线状态，本机在途合并/测试队列将被中断。确定要关闭 AgentBoard 吗？`:"确定要关闭 AgentBoard 后台服务吗？关闭后看板将离线，直到您再次手动启动或通过客户端拉起服务。";if(await Fe(U,"关闭 AgentBoard","确认关闭",!0)){l="shutdown",r=null,f=null,b();try{await e.shutdownSystem(),l=null,N(),e.stopAutoSync(),x("stopped","AgentBoard 服务已关闭，已暂停自动同步。"),b(),R("已发送关闭指令，AgentBoard 服务正在停止")}catch(K){l=null;let $=K.message||"发起关闭失败";r=$,b(),R(`关闭失败：${$}`,{isError:!0})}}}async function W(){if(!i){i=!0,r=null,b();try{let O=await e.getSystemStatus();o=O,x("normal"),e.resumeAutoSync(),R(`已重新连接到 AgentBoard（PID ${O.pid}）`),await t.onRestartCompleted()}catch(O){r=O.message||"服务尚未启动，暂时无法连接",R("AgentBoard 服务尚未运行",{isError:!0})}finally{i=!1,xt("systemModal")&&b()}}}function b(){let O=o,U=g==="restarting",z=g==="stopped",K=!!O?.isUpdating,$=U||z||K||l!==null,B=O?`
        <div class="detail-card">
          <div class="update-info-head">
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              <span class="update-version-pill">${a(st(O.version))}</span>
              <span class="tag">${O.isDaemon?"后台守护进程":"前台运行"}</span>
              <span class="tag">${O.installMode==="ReleaseBundle"?"自包含发行包":"源码模式"}</span>
            </div>
            <span class="text-muted mono" style="font-size:11px;">PID ${O.pid}</span>
          </div>
          <div class="system-meta-grid">
            <div class="system-meta-item">
              <span class="text-faint">监听地址</span>
              <span class="mono">${a(O.serverUrl)}</span>
            </div>
            <div class="system-meta-item">
              <span class="text-faint">已运行时长</span>
              <span title="启动于 ${a(De(O.startedAtUtc))}">${a(Fr(O.startedAtUtc))}</span>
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
      `:i?'<div class="detail-card text-muted" style="font-size:12px;">正在读取 AgentBoard 系统运行状态...</div>':"",S="";if(U)S=`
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
      `;else if(z)S=`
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
      `;else if(K)S=`
        <div class="banner banner-warn">
          当前正在执行软件更新，为避免中断更新流程，已暂时锁定重启与关闭操作。
        </div>
      `;else{let V=A(O);V&&(S=`
          <div class="banner banner-warn">
            当前检测到活跃负载：<strong>${a(V)}</strong>。重启或关闭不会中止外部 AI 会话，但会中断本机在途合并/测试队列。
          </div>
        `)}let T=f||r,y=T?`<div class="banner banner-err">${a(T)}</div>`:"";n.innerHTML=`
      <div class="stack-sm">
        ${B}
        ${S}
        ${y}

        <div class="system-action-grid">
          <div class="system-action-card">
            <div class="system-action-title">${fe("refresh",14)}<span>重启 AgentBoard</span></div>
            <p class="system-action-desc">
              优雅停止当前服务进程并以相同监听地址重新启动后台守护进程，界面将自动重连。
            </p>
            <button type="button" id="systemRestartBtn" class="btn btn-primary btn-sm" ${$?"disabled":""}>
              ${fe("refresh",13)}<span>${l==="restart"?"正在重启...":"重启服务"}</span>
            </button>
          </div>

          <div class="system-action-card system-action-card-danger">
            <div class="system-action-title">${fe("power",14)}<span>关闭 AgentBoard</span></div>
            <p class="system-action-desc">
              优雅停止本地 AgentBoard 后台服务进程并暂停看板自动轮询，彻底释放端口与资源。
            </p>
            <button type="button" id="systemShutdownBtn" class="btn btn-danger btn-sm" ${$?"disabled":""}>
              ${fe("power",13)}<span>${l==="shutdown"?"正在关闭...":"关闭服务"}</span>
            </button>
          </div>
        </div>

        <div class="update-footer-bar">
          <span class="text-muted" style="font-size:11px;">
            ${z?"服务当前处于已关闭状态":"仅本机回环地址允许执行系统控制操作"}
          </span>
          <div class="action-bar">
            <button type="button" id="systemRefreshBtn" class="btn btn-sm" ${i||U?"disabled":""}>
              ${fe("refresh",12)}<span>${i?"刷新中...":"刷新状态"}</span>
            </button>
          </div>
        </div>
      </div>
    `;let H=n.querySelector("#systemRestartBtn");H&&(H.onclick=()=>{M()});let d=n.querySelector("#systemShutdownBtn");d&&(d.onclick=()=>{C()});let p=n.querySelector("#systemRefreshBtn");p&&(p.onclick=()=>{w()});let k=n.querySelector("#systemReconnectBtn");k&&(k.onclick=()=>{W()})}return{open(){Re("systemModal"),b(),g!=="restarting"&&g!=="stopped"&&w()},reconnect(){return W()},getMode(){return g}}}var sn=["#b83232","#d14b3e","#c86428","#b47b2b","#7c5a3c","#2e8555","#1b7a78","#2b6cb0","#6a4ca8","#a63a6e","#5d6670","#8c7b68"];function Ho(e,t="#b83232"){let n=e.trim();if(/^#[0-9a-fA-F]{6}$/.test(n))return n.toLowerCase();if(/^#[0-9a-fA-F]{3}$/.test(n)){let s=n[1],o=n[2],i=n[3];return`#${s}${s}${o}${o}${i}${i}`.toLowerCase()}return t}function Wo(e,t={}){let n=Ho(t.initialColor||sn[0]);e.innerHTML=`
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
        ${sn.map(g=>`
          <button type="button" class="color-preset-dot ${g.toLowerCase()===n?"is-active":""}" data-preset-color="${g}" style="background:${g};" title="${g}" aria-label="选择颜色 ${g}"></button>
        `).join("")}
      </div>
    </div>
  `;let s=e.querySelector(".color-native-input"),o=e.querySelector(".color-swatch-preview"),i=e.querySelector(".color-hex-input"),r=Array.from(e.querySelectorAll("[data-preset-color]")),l=(g,u)=>{n=Ho(g,n),s.value=n,i.value=n,o.style.background=n;for(let c of r)c.classList.toggle("is-active",(c.dataset.presetColor||"").toLowerCase()===n);u&&t.onChange?.(n)};s.addEventListener("input",()=>{l(s.value,!0)}),i.addEventListener("input",()=>{let g=i.value.trim();/^#[0-9a-fA-F]{6}$/.test(g)&&l(g,!0)}),i.addEventListener("blur",()=>{l(i.value,!0)});for(let g of r)g.onclick=()=>{l(g.dataset.presetColor||n,!0)};return{getValue:()=>n,setValue:g=>l(g,!1)}}function Fo(e,t){let n=document.getElementById("tagModal"),s=document.getElementById("tagTreeList"),o=document.getElementById("tagForm"),i=document.getElementById("tagFormTitle"),r=document.getElementById("tagName"),l=document.getElementById("tagParent"),g=document.getElementById("tagColorPickerHost"),u=document.getElementById("tagDesc"),c=document.getElementById("tagDefaultModelHost"),f=document.getElementById("tagDefaultPreset"),h=document.getElementById("tagDefaultWalkthrough"),v=document.getElementById("tagDefaultWorkflowId"),L=document.getElementById("tagWorkflowMeta"),N=document.getElementById("tagWorkflowInputsHost"),x=document.getElementById("tagPromptHint"),E=document.getElementById("tagSortOrder"),I=document.getElementById("tagDeletePolicy"),w=Wo(g,{initialColor:sn[0]}),A=null,M=null,C=null,W=[],b=[],O={},U=0,z=async(y=!0,H)=>{try{let d=++U;O=y?{...O,...gt(N)}:{};let p=H!==void 0?H||"":v.value;p&&!Array.from(v.options).some(V=>V.value===p)&&(v.innerHTML=`<option value="">（不指定 / 继承父级或默认）</option><option value="${a(p)}">${a(p)}</option>`,v.value=p);try{W=await Bt(e,A?.activeRepositoryId)}catch{W=[]}if(d!==U)return;v.innerHTML=It(W,p,"（不指定 / 继承父级或默认）"),v.value=p;let k=W.find(V=>V.canonicalRef===p);if(L.textContent=k?[k.description,k.hasCommandVerify?"含 command 验证":""].filter(Boolean).join(" · "):"",!p){b=[],N.classList.add("hidden"),N.innerHTML="";return}N.classList.remove("hidden"),N.innerHTML='<div class="text-faint" style="font-size:11px;">正在加载工作流参数定义…</div>';try{b=await Et(e,p)}catch{b=[]}if(d!==U)return;N.innerHTML=Nt(b,O,!1,"tag")}catch{}},K=(y,H="")=>{if(!A)return;let d=Tt(A.snapshot?.tags||[]);l.innerHTML=['<option value="">（根级标签）</option>',...d.filter(V=>V.tag.id!==y).map(V=>`<option value="${V.tag.id}">${"　".repeat(V.depth)}${a(V.tag.name)}</option>`)].join("");let p=et(A);C?C.setState({boardState:A,adapterName:p,value:H,includeTierOptions:!0}):C=ft(c,{transport:e,boardState:A,adapterName:p,value:H,allowEmpty:!0,emptyLabel:"（不指定 / 继承父级或全局默认）",includeTierOptions:!0,allowCustom:!0});let k=[...new Set(["default",...A.config?.verifyPresets||[],"skip"])];f.innerHTML=['<option value="">（不指定 / 继承父级或默认）</option>',...k.map(V=>`<option value="${a(V)}">${V==="default"?"默认验证":V==="skip"?"跳过验证":a(V)}</option>`)].join("")},$=(y=null)=>{M=null,i.textContent=y?`新建子标签（父标签 #${y}）`:"新建标签",o.reset(),w.setValue(sn[0]),E.value="0",h.value="",O={},v.innerHTML='<option value="">（不指定 / 继承父级或默认）</option>',v.value="",K(null,""),l.value=y?String(y):"",z(!1,"")},B=y=>{M=y.id,i.textContent=`编辑标签 #${y.id}：${y.name}`,K(y.id,y.defaultModel||""),r.value=y.name,l.value=y.parentId?String(y.parentId):"",w.setValue(y.color||sn[0]),u.value=y.description||"",f.value=y.defaultVerifyPreset||"",h.value=y.defaultRequireWalkthrough===!0?"true":y.defaultRequireWalkthrough===!1?"false":"",O=y.defaultWorkflowInputs?{...y.defaultWorkflowInputs}:{},x.value=y.promptHint||"",E.value=String(y.sortOrder||0),z(!0,y.defaultWorkflowId||"")},S=()=>{if(!A)return;let y=A.snapshot?.tags||[],H=Tt(y);if(H.length===0){s.innerHTML='<div class="empty-col" style="padding:14px;">暂无标签。可在右侧创建如“总单 / 架构 / 策划 / 编码 / 资产”等树形分类。</div>';return}s.innerHTML=H.map(({tag:p,depth:k})=>`
      <div class="tag-tree-row" style="padding-left:${k*16+8}px;">
        <div class="tag-tree-info">
          <span class="color-dot" style="background:${a(p.color)};"></span>
          <strong>${a(p.name)}</strong>
          ${p.defaultModel?`<span class="tag">${a(p.defaultModel)}</span>`:""}
          ${p.defaultVerifyPreset?`<span class="tag">${a(p.defaultVerifyPreset)}</span>`:""}
          ${p.defaultWorkflowId?`<span class="tag tag-wf">WF:${a(vt(p.defaultWorkflowId))}</span>`:""}
          ${p.defaultRequireWalkthrough===!0?'<span class="tag tag-warn">需WT</span>':p.defaultRequireWalkthrough===!1?'<span class="tag">免WT</span>':""}
        </div>
        <div class="action-bar">
          <button type="button" class="btn btn-sm" data-add-child="${p.id}">+子</button>
          <button type="button" class="btn btn-sm" data-edit-tag="${p.id}">改</button>
          <button type="button" class="btn btn-danger btn-sm" data-del-tag="${p.id}">删</button>
        </div>
      </div>
    `).join("");let d=new Map((A.snapshot?.tags||[]).map(p=>[p.id,p]));s.querySelectorAll("[data-add-child]").forEach(p=>{p.onclick=()=>$(Number(p.dataset.addChild))}),s.querySelectorAll("[data-edit-tag]").forEach(p=>{p.onclick=()=>{let k=d.get(Number(p.dataset.editTag));k&&B(k)}}),s.querySelectorAll("[data-del-tag]").forEach(p=>{p.onclick=()=>{let k=Number(p.dataset.delTag);(async()=>{try{await e.deleteTag(k,I.value),R("标签已移除"),M===k&&$(),await t()}catch(V){R(`删除失败：${V.message}`)}})()}})},T=()=>{C?.destroy(),C=null,Te("tagModal")};return We({id:"tagModal",onClose:T}),document.getElementById("closeTagModalBtn").onclick=T,document.getElementById("resetTagFormBtn").onclick=()=>$(),v.onchange=()=>{O={},z(!1,v.value)},document.getElementById("seedDefaultTagsBtn").onclick=()=>{(async()=>{try{let y=await e.seedDefaultTags();R(y.createdCount>0?`已补充导入 ${y.createdCount} 个默认标签`:"默认标签已全部存在，无需重复导入"),await t()}catch(y){R(`导入默认标签失败：${y.message}`)}})()},o.addEventListener("submit",y=>{y.preventDefault(),(async()=>{try{let H=l.value?Number(l.value):null,d={name:r.value.trim(),color:w.getValue()||sn[0],description:u.value.trim(),sortOrder:Number(E.value)||0},p=C?.getValue()||"",k=v.value?qt({...O,...gt(N)}):void 0;M!==null?(H!==null?d.parentId=H:d.clearParentId=!0,p?d.defaultModel=p:d.clearDefaultModel=!0,f.value?d.defaultVerifyPreset=f.value:d.clearDefaultVerifyPreset=!0,h.value==="true"?d.defaultRequireWalkthrough=!0:h.value==="false"?d.defaultRequireWalkthrough=!1:d.clearDefaultRequireWalkthrough=!0,v.value?(d.defaultWorkflowId=v.value,k?d.defaultWorkflowInputs=k:d.clearDefaultWorkflowInputs=!0):(d.clearDefaultWorkflowId=!0,d.clearDefaultWorkflowInputs=!0),x.value.trim()?d.promptHint=x.value.trim():d.clearPromptHint=!0,await e.updateTag(M,d),R("标签已更新")):(H!==null&&(d.parentId=H),p&&(d.defaultModel=p),f.value&&(d.defaultVerifyPreset=f.value),h.value==="true"?d.defaultRequireWalkthrough=!0:h.value==="false"&&(d.defaultRequireWalkthrough=!1),v.value&&(d.defaultWorkflowId=v.value,k&&(d.defaultWorkflowInputs=k)),x.value.trim()&&(d.promptHint=x.value.trim()),await e.createTag(d),R("标签已创建")),$(),await t()}catch(H){R(`保存标签失败：${H.message}`)}})()}),{open(y){A=y,$(),S(),Re("tagModal",{focusSelector:"#tagName"})},refresh(y){A=y,n.classList.contains("hidden")||(C?.setState({boardState:y}),S())}}}function Oo(e,t,n){let s=document.getElementById("taskModal"),o=document.getElementById("taskModalTitle"),i=document.getElementById("taskForm"),r=document.getElementById("inTitle"),l=document.getElementById("inDesc"),g=document.getElementById("inPriority"),u=document.getElementById("inMode"),c=document.getElementById("taskAutoMergeWrap"),f=document.getElementById("taskManualNotice"),h=document.getElementById("taskAiConfigWrap"),v=document.getElementById("taskWalkthroughWrap"),L=document.getElementById("taskWorkflowLockNotice"),N=document.getElementById("taskWorkflowWrap"),x=document.getElementById("inWorkflowId"),E=document.getElementById("inWorkflowMeta"),I=document.getElementById("inWorkflowInputsHost"),w=document.getElementById("inAutoMerge"),A=document.getElementById("inParentTask"),M=document.getElementById("taskTierShortcutHost"),C=document.getElementById("inAdapter"),W=document.getElementById("inModelSelectorHost"),b=document.getElementById("inPreset"),O=document.getElementById("inRequireWalkthrough"),U=document.getElementById("publishFieldWrap"),z=document.getElementById("inPublish"),K=document.getElementById("tagPicker"),$=document.getElementById("depSearchInput"),B=document.getElementById("depShowDone"),S=document.getElementById("depSelectedChips"),T=document.getElementById("depPicker"),y=document.getElementById("submitTaskBtn"),H=document.getElementById("taskAddImgBtn"),d=document.getElementById("taskAddFileBtn"),p=document.getElementById("taskAttImageInput"),k=document.getElementById("taskAttFileInput"),V=document.getElementById("taskAttDropZone"),q=document.getElementById("taskAttEmptyHint"),m=document.getElementById("taskAttList"),D=null,P=null,_=new Set,ee=new Set,se=[],F=new Set,X=0,te=!1,ae=!1,pe=!1,G=!1,Q=!1,re=null,Y=!0,ie="",Z=null,ue=[],oe=[],de={},ke=0;O.onchange=()=>{pe=!0};let we=()=>!!P?.workflowRunId,he=()=>!!(P&&(P.workflowRunId||!["Draft","Blocked","Queued"].includes(P.status))),Se=l.placeholder||"",Ie=()=>{let ye=u.value==="Manual";f.classList.toggle("hidden",!ye),c.classList.toggle("hidden",ye),h.classList.toggle("hidden",ye),v.classList.toggle("hidden",ye),l.placeholder=ye?`面向人类的操作指引（支持 Markdown 标题、列表、代码块、勾选框等），例如：
## 操作步骤
1. 审核上游改动与数据库迁移脚本
2. 在控制台完成配置或推送受保护分支
3. 完成后点击「确认完成」并备注结果`:Se},He=async(ye=!0,me)=>{try{let xe=u.value==="Workflow",Be=we();if(L.classList.toggle("hidden",!Be),u.disabled=he(),x.disabled=Be,Ie(),N.classList.toggle("hidden",!xe),!xe){E.textContent="",I.classList.add("hidden"),I.innerHTML="";return}let Ee=++ke;de=ye?{...de,...gt(I)}:{};let Ve=me!==void 0?me||"":x.value||P?.workflowId||"";Ve&&!Array.from(x.options).some(Me=>Me.value===Ve)&&(x.innerHTML=`<option value="">— 请选择工作流模板 —</option><option value="${a(Ve)}">${a(Ve)}</option>`,x.value=Ve);try{ue=await Bt(e,D?.activeRepositoryId)}catch{ue=[]}if(Ee!==ke)return;x.innerHTML=It(ue,Ve),x.value=Ve;let be=ue.find(Me=>Me.canonicalRef===Ve);if(E.textContent=be?[be.description,be.hasCommandVerify?"含 command 验证":""].filter(Boolean).join(" · "):Ve?"":"请选择要执行的工作流模板",!Ve){oe=[],I.classList.add("hidden"),I.innerHTML="";return}I.classList.remove("hidden"),I.innerHTML='<div class="text-faint" style="font-size:11px;">正在加载工作流参数定义…</div>';try{oe=await Et(e,Ve)}catch{oe=[]}if(Ee!==ke)return;I.innerHTML=Nt(oe,de,Be,"task")}catch{}},Ke=()=>{Ut(M,D,{adapterName:C.value,model:re||Z?.getValue()||""},{onSelectTier:(me,xe)=>{if(te=!0,Y=!1,re=me,xe.isConfigured){if(D?.adapters?.some(Be=>Be.name.toLowerCase()===xe.adapterName.toLowerCase())){let Be=D.adapters.find(Ee=>Ee.name.toLowerCase()===xe.adapterName.toLowerCase()).name;C.value=Be}j(C.value,xe.model)}else j(C.value,me),R(`${me.toUpperCase()} 档位尚未自定义，可在「用户配置」中绑定专属 Harness 与模型`);Ke()},onOpenTierConfig:n?()=>{n()}:void 0});let ye=M.querySelector(".tier-shortcut-bar");if(ye&&D){let me=et(D),xe=D.config?.defaultModel||"pro",Be=document.createElement("button");Be.type="button",Be.className=`btn btn-xs${Y?" btn-primary":""}`,Be.title=`跟随当前默认配置（${me} / ${xe}），默认配置变更时未开始工单会自动同步`,Be.textContent=Y?"✓ 跟随默认":"跟随默认",Be.onclick=()=>{te=!0,Y=!0,re=null,C.value=me,j(me,xe)},ye.appendChild(Be)}},Pe=()=>JSON.stringify({title:r.value,desc:l.value,priority:g.value,mode:u.value,workflowId:x.value,workflowInputs:u.value==="Workflow"?{...de,...gt(I)}:{},autoMerge:w.value,parent:A.value,adapter:C.value,model:Z?.getValue()||"",preset:b.value,walkthrough:O.checked,publish:z.checked,deps:[..._].sort((ye,me)=>ye-me),tags:[...ee].sort((ye,me)=>ye-me),attIds:se.map(ye=>ye.id)}),pt=()=>s.classList.contains("hidden")?!1:X>0||F.size>0?!0:Pe()!==ie,$e=()=>{q.classList.toggle("hidden",se.length>0||X>0);let ye=X>0?`<span class="tag tag-wait">⏳ 正在上传 ${X} 个附件...</span>`:"";m.innerHTML=Xn(se,e)+ye,mn(m,se,e,{onRemovePending:async me=>{se=se.filter(xe=>xe.id!==me.id),$e(),F.has(me.id)&&(F.delete(me.id),await e.deleteAttachment(me.id).catch(()=>{}))}})},Ae=async ye=>{if(ye.length!==0){X+=ye.length,$e();try{let me=await Cn(ye,e,{maxCount:50,currentCount:se.length});for(let xe of me)se.push(xe),F.add(xe.id);me.length>0&&R(`已添加 ${me.length} 个附件`)}catch(me){R(`上传附件失败：${me.message}`)}finally{X=Math.max(0,X-ye.length),$e()}}};H.onclick=()=>{p.value="",p.click()},d.onclick=()=>{k.value="",k.click()},p.onchange=()=>{let ye=p.files?Array.from(p.files):[];ye.length>0&&Ae(ye)},k.onchange=()=>{let ye=k.files?Array.from(k.files):[];ye.length>0&&Ae(ye)},Vt(V,ye=>{Ae(ye)}),Vt(l,ye=>{Ae(ye)}),l.addEventListener("paste",ye=>{let me=pn(ye.clipboardData);me.length>0&&(ye.preventDefault(),Ae(me))});let j=(ye,me)=>{if(!D)return;let xe=D.modelsByAdapter?.[ye]||[],Be=me||xe[0]?.modelId||"";Z?Z.setState({boardState:D,adapterName:ye,value:Be}):Z=ft(W,{transport:e,boardState:D,adapterName:ye,value:Be,allowEmpty:!1,includeTierOptions:!1,allowCustom:!0,allowSaveCustom:!0,onChange:()=>{te=!0,Y=!1,re=null,Ke()}}),Ke()},ne=()=>{if(!D)return;let ye=Tt(D.snapshot.tags||[]);if(ye.length===0){K.innerHTML='<span class="task-id">暂无标签（可在顶部“标签管理”创建类型标签）</span>';return}K.innerHTML=ye.map(({tag:me,depth:xe})=>{let Be=ee.has(me.id)?"checked":"",Ee=[me.defaultModel?`模型:${me.defaultModel}`:"",me.defaultVerifyPreset?`验证:${me.defaultVerifyPreset}`:"",me.defaultWorkflowId?`工作流:${me.defaultWorkflowId}`:"",me.defaultRequireWalkthrough===!0?"需WT":me.defaultRequireWalkthrough===!1?"免WT":""].filter(Boolean).join(" · ");return`
        <label class="picker-row" style="padding-left:${xe*14+4}px;">
          <input type="checkbox" value="${me.id}" ${Be} />
          <span class="color-dot" style="background:${a(me.color)};"></span>
          <span>${a(me.name)}</span>
          ${Ee?`<span class="task-id">(${a(Ee)})</span>`:""}
        </label>
      `}).join(""),K.querySelectorAll('input[type="checkbox"]').forEach(me=>{me.onchange=()=>{let xe=Number(me.value);me.checked?ee.add(xe):ee.delete(xe),!P&&D&&ve(D.snapshot?.tags||[])}})},ve=ye=>{let me=new Map(ye.map(be=>[be.id,be])),xe=null,Be=null,Ee=null,Qe=null,Ve=null;for(let be of ee){let Me=be,tt=new Set;for(;Me&&!tt.has(Me);){tt.add(Me);let Ue=me.get(Me);if(!Ue)break;!xe&&Ue.defaultModel&&(xe=Ue.defaultModel),!Be&&Ue.defaultVerifyPreset&&(Be=Ue.defaultVerifyPreset),!Qe&&Ue.defaultWorkflowId?(Qe=Ue.defaultWorkflowId,Ue.defaultWorkflowInputs&&Object.keys(Ue.defaultWorkflowInputs).length>0&&(Ve={...Ue.defaultWorkflowInputs})):!Ve&&Ue.defaultWorkflowInputs&&Object.keys(Ue.defaultWorkflowInputs).length>0&&(Ve={...Ue.defaultWorkflowInputs}),Ee===null&&typeof Ue.defaultRequireWalkthrough=="boolean"&&(Ee=Ue.defaultRequireWalkthrough),Me=Ue.parentId}}if(!te&&xe){let be=Yt(xe);if(be&&D){Y=!1,re=be;let Me=En(D,be);if(Me.isConfigured){let tt=(D.adapters||[]).find(Ue=>Ue.name.toLowerCase()===Me.adapterName.toLowerCase());tt&&(C.value=tt.name),j(C.value,Me.model)}else j(C.value,xe)}else Y=!1,re=null,j(C.value,xe)}else if(!te&&!xe&&D){Y=!0,re=null;let be=et(D);C.value=be,j(be,D.config?.defaultModel||"pro")}if(!ae&&Be&&(b.value=Be),!pe){let be=!!A.value;O.checked=be?!1:Ee!==null?Ee:!!D?.config?.requireWalkthroughByDefault}!G&&!Q&&(Qe?(u.value="Workflow",de=Ve?{...Ve}:{},He(!0,Qe)):u.value==="Workflow"&&(u.value="AutoImplement",x.value="",de={},He(!1,"")))},ge=()=>{if(!D)return;let ye=D.snapshot?.tasks||[],me=new Map((D.snapshot?.tags||[]).map(be=>[be.id,be])),xe=new Map(ye.map(be=>[be.id,be])),Be=$.value.trim().toLowerCase(),Ee=B.checked,Qe=P?.id??-1;_.size===0?S.innerHTML='<span class="task-id">未选择前置工单</span>':(S.innerHTML=[..._].map(be=>{let Me=xe.get(be),tt=Me?`#${Me.id} ${Me.title}`:`#${be}`;return`<span class="chip">#${be} ${a(Me?Me.title.slice(0,22):"")}<button type="button" class="chip-x" data-remove-dep="${be}" title="${a(tt)}">×</button></span>`}).join(""),S.querySelectorAll("[data-remove-dep]").forEach(be=>{be.onclick=()=>{_.delete(Number(be.dataset.removeDep)),ge()}}));let Ve=ye.filter(be=>!be.isArchived&&be.id!==Qe&&be.status!=="Cancelled").filter(be=>Ee||be.status!=="Done"||_.has(be.id)).filter(be=>{if(!Be)return!0;let Me=Be.startsWith("#")?Be.slice(1):Be,tt=(be.tagIds||[]).map(Ue=>me.get(Ue)?.name||"").join(" ").toLowerCase();return String(be.id).includes(Me)||be.title.toLowerCase().includes(Be)||(nt[be.status]||be.status).toLowerCase().includes(Be)||tt.includes(Be)}).sort((be,Me)=>{let tt=be.status==="Done"?1:0,Ue=Me.status==="Done"?1:0;return tt!==Ue?tt-Ue:Me.id-be.id});T.innerHTML=Ve.length>0?Ve.slice(0,80).map(be=>{let Me=_.has(be.id)?"checked":"";return`
            <label class="picker-row">
              <input type="checkbox" value="${be.id}" ${Me} />
              <span class="status-badge st-${a(be.status)}">${a(nt[be.status]||be.status)}</span>
              <span class="task-key task-key-sm">#${be.id}</span>
              <span class="picker-text">${a(be.title)}</span>
            </label>
          `}).join(""):'<span class="task-id" style="padding:4px;">无匹配的前置工单</span>',T.querySelectorAll('input[type="checkbox"]').forEach(be=>{be.onchange=()=>{let Me=Number(be.value);be.checked?_.add(Me):_.delete(Me),ge()}})};C.onchange=()=>{te=!0,Y=!1,re=null;let ye=C.value,me=Z?.getValue()||"",xe=D?.modelsByAdapter?.[ye]||[],Be=xe.some(Ee=>Ee.modelId.toLowerCase()===me.toLowerCase());j(ye,Be?me:xe[0]?.modelId||me)},b.onchange=()=>{ae=!0},u.onchange=()=>{G=!0,He(!0)},x.onchange=()=>{Q=!0,de={},He(!1,x.value)},A.onchange=()=>{!P&&D&&ve(D.snapshot?.tags||[])},$.oninput=ge,B.onchange=ge;let Le=(ye,me,xe,Be,Ee,Qe)=>{D=ye,C.innerHTML=(ye.adapters||[]).map(Me=>`<option value="${a(Me.name)}">${a(Me.displayName||Me.name)} (${Me.isAvailable?"就绪":"未连"})</option>`).join(""),C.value=Be;let Ve=[...new Set(["default",...ye.config?.verifyPresets||[],"skip"])];b.innerHTML=Ve.map(Me=>`<option value="${a(Me)}">${Me==="default"?"默认验证":Me==="skip"?"跳过验证":a(Me)}</option>`).join(""),b.value=Ve.includes(Qe)?Qe:"default";let be=(ye.snapshot?.tasks||[]).filter(Me=>!Me.isArchived&&Me.id!==me&&Me.status!=="Cancelled");A.innerHTML=['<option value="">（无父工单 / 顶层工单）</option>',...be.map(Me=>`<option value="${Me.id}">#${Me.id} [${a(nt[Me.status]||Me.status)}] ${a(Me.title)}</option>`)].join(""),A.value=xe?String(xe):"",j(Be,Ee),$.value="",B.checked=!1,ne(),ge()},je=(ye,me=null,xe)=>{P=null,te=!1,ae=!1,pe=!1,G=!1,Q=!1,Y=!0,re=null,_=new Set,ee=new Set,se=[],F=new Set,X=0,oe=[],de={},o.textContent=me?`派发子工单（父工单 #${me}）`:"新建工单",y.textContent="创建工单",U.classList.remove("hidden"),i.reset(),g.value="50",u.value="AutoImplement",u.disabled=!1,x.disabled=!1,x.innerHTML='<option value="">— 请选择工作流模板 —</option>',x.value="",w.value=ye.config.autoMergeByDefault?"true":"false",O.checked=me?!1:!!ye.config.requireWalkthroughByDefault,z.checked=!0,Le(ye,null,me,et(ye),ye.config.defaultModel||"pro","default"),He(!1,""),$e(),xe?.title&&(r.value=xe.title),xe?.description&&(l.value=xe.description),ie=Pe(),Re("taskModal",{focusSelector:"#inTitle"})},at=(ye,me,xe)=>{if(P=me,te=!1,ae=!0,pe=!0,G=!0,Q=!!me.workflowId,oe=[],de=me.workflowInputs?{...me.workflowInputs}:{},Y=me.modelSource==="default",re=me.modelSource?.startsWith("tier:")?Yt(me.modelSource.slice(5)):null,_=new Set(me.dependencyIds||[]),ee=new Set(me.tagIds||[]),se=xe?[...xe]:[],F=new Set,X=0,o.textContent=`编辑工单 #${me.id} · r${me.revision??1}`,y.textContent="保存修改",U.classList.add("hidden"),r.value=me.title,l.value=me.description,g.value=String(me.priority),!Array.from(u.options).some(Qe=>Qe.value===me.executionMode)&&me.executionMode){let Qe=document.createElement("option");Qe.value=me.executionMode,Qe.textContent=me.executionMode,Qe.hidden=!0,u.appendChild(Qe)}u.value=me.executionMode||"AutoImplement";let Ee=me.workflowId||"";if(x.innerHTML=Ee?`<option value="">— 请选择工作流模板 —</option><option value="${a(Ee)}">${a(Ee)}</option>`:'<option value="">— 请选择工作流模板 —</option>',x.value=Ee,w.value=me.autoMerge?"true":"false",O.checked=!!me.requireWalkthrough,Le(ye,me.id,me.parentTaskId??null,me.adapterName,me.model,me.verifyPreset),He(!0,Ee),$e(),ie=Pe(),Re("taskModal",{focusSelector:"#inTitle"}),!xe){let Qe=me.id;e.getTask(Qe).then(Ve=>{if(P?.id===Qe&&Ve?.detail?.attachments){let be=se.filter(Me=>F.has(Me.id));se=[...Ve.detail.attachments,...be],$e(),ie=Pe()}}).catch(()=>{})}},Jt=()=>{let ye=[...F];F.clear();for(let me of ye)e.deleteAttachment(me).catch(()=>{})},ct=()=>{Jt(),Z?.destroy(),Z=null,Te("taskModal"),P=null,se=[]};return We({id:"taskModal",onClose:ct,hasUnsavedChanges:pt,unsavedMessage:"工单表单存在未保存的修改或附件，已阻止误触关闭（可点“取消”放弃）"}),document.getElementById("closeTaskModalBtn").onclick=ct,document.getElementById("cancelTaskModalBtn").onclick=ct,i.addEventListener("submit",ye=>{ye.preventDefault(),(async()=>{try{let me=C.value,xe=Z?.getValue()||"",Be=u.value==="Manual",Ee=!!Z?.isCustomValue(),Qe=!!Z?.shouldSaveCustom();if(!Be&&!xe){R("请选择或输入有效的模型 ID");return}if(!Be&&Ee&&Qe&&await e.saveModel(me,xe,xe,"开单时保存的自定义模型"),X>0){R("请等待附件上传完成后再提交");return}let Ve=A.value,be=Ve?Number(Ve):void 0,Me=se.map(Ct=>Ct.id),tt=we();if(u.value==="Workflow"&&!x.value&&!tt){R("选择工作流编排模式时必须指定工作流模板");return}let Ue;if(!tt&&u.value==="Workflow"&&x.value){let Ct={...de,...gt(I)};for(let $n of oe)if($n.required&&!(Ct[$n.name]??"").trim()){R(`请填写工作流必填参数：${$n.name}`);return}Ue=qt(Ct)}let _e={title:r.value.trim(),description:l.value.trim(),priority:Number(g.value),executionMode:u.value,autoMerge:w.value==="true",requireWalkthrough:O.checked,verifyPreset:b.value,dependencyIds:[..._],tagIds:[...ee],attachmentIds:Me};if(P)tt||he()?delete _e.executionMode:u.value==="Workflow"&&x.value?(_e.workflowId=x.value,Ue?_e.workflowInputs=Ue:P.workflowInputs&&Object.keys(P.workflowInputs).length>0&&(_e.clearWorkflowInputs=!0)):(P.workflowId&&(_e.clearWorkflowId=!0),P.workflowInputs&&Object.keys(P.workflowInputs).length>0&&(_e.clearWorkflowInputs=!0)),te&&(Y?_e.useDefaultModel=!0:re?(_e.adapterName="auto",_e.model=re):(_e.adapterName=me,_e.model=xe)),be?_e.parentTaskId=be:_e.clearParentTaskId=!0,["Draft","Blocked","Queued","Failed"].includes(P.status)||P.executionMode==="Manual"&&P.status==="Waiting"&&P.waitKind==="HumanAction"||delete _e.dependencyIds,typeof P.revision=="number"&&P.revision>0&&(_e.expectedRevision=P.revision),await e.updateTask(P.id,_e),F.clear(),R(`工单 #${P.id} 已保存修改`);else{Y||(re?(_e.adapterName="auto",_e.model=re):te&&(_e.adapterName=me,_e.model=xe)),be&&(_e.parentTaskId=be),u.value==="Workflow"&&x.value&&(_e.workflowId=x.value,Ue&&(_e.workflowInputs=Ue)),_e.publishImmediately=z.checked;let Ct=await e.createTask(_e);F.clear(),R(`已创建工单 #${Ct.id}`)}ct(),await t()}catch(me){await ht(me,{actionLabel:P?`保存工单 #${P.id}`:"保存工单",onRefresh:async()=>{ct(),await t()}})||R(`操作失败：${me.message}`)}})()}),{openCreate:je,openEdit:at,refresh:ye=>{D=ye,s.classList.contains("hidden")||(Z?.setState({boardState:ye}),Ke())},close:ct}}function No(e,t){let n=document.getElementById("testProfilerBody"),s=document.getElementById("profTabRadarBtn"),o=document.getElementById("profTabSlowBtn"),i=document.getElementById("profTabSmartBtn"),r=document.getElementById("profRefreshBtn"),l=document.getElementById("closeTestProfilerBtn"),g="radar",u=null,c=null,f=null,h="",v="",L=!1,N="Tools/Testing/SmartTest.json",x=!1,E=()=>{s.classList.toggle("active",g==="radar"),o.classList.toggle("active",g==="slow"),i.classList.toggle("active",g==="smart")},I=()=>{if(E(),x&&!u&&g!=="smart"){n.innerHTML='<div class="empty-col" style="padding:28px;">正在加载测试性能画像与瓶颈诊断...</div>';return}g==="radar"?w():g==="slow"?A():M()},w=()=>{if(!u){n.innerHTML='<div class="empty-col" style="padding:24px;">暂无历史性能画像，运行一次托管测试后将自动采集 .trx / JUnit / go-json 数据。</div>';return}let U=u.latestProfile,z=u.activeDiagnostics||[],K=u.recentRuns||[],$=(u.flakyTests||[]).filter(q=>q.flakyTransitions>0).length,B=U?`${Number(U.effectiveParallelism??0).toFixed(2)}x (${Math.round(Number(U.parallelismEfficiencyRatio??0)*100)}%)`:"-",S=U?Ge(U.wallDurationMs):"-",T=U?`${U.totalCases} 项（${U.failedCases} 失败）`:"暂无明细",y=z.length>0?z.map(q=>`
            <div class="prof-diag-card ${q.severity==="Error"?"prof-diag-err":q.severity==="Warning"?"prof-diag-warn":"prof-diag-info"}">
              <div class="prof-diag-head">
                <span class="tag">${a(q.code)}</span>
                <strong>${a(q.title)}</strong>
              </div>
              <div class="prof-diag-msg">${a(q.message)}</div>
              ${q.suggestion?`<div class="prof-diag-sug">💡 ${a(q.suggestion)}</div>`:""}
            </div>
          `).join(""):'<div class="banner" style="margin-bottom:10px;">✓ 当前未发现明显的分片失衡、串行瓶颈或耗时回归告警。</div>',H=Array.isArray(U?.stepProfiles)?U.stepProfiles:[],d=U&&H.length>0?`
        <div class="prof-section-head"><span>最近一轮步骤并行度画像（#${U.taskId} · ${a(U.runId)}）</span></div>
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
                  <td title="${a(q.stepCommand)}">${q.isSerialBottleneck?"⚠ ":""}${a(q.shortLabel)}</td>
                  <td>${a(Ge(q.wallDurationMs))}</td>
                  <td>${q.cumulativeCaseDurationMs>0?a(Ge(q.cumulativeCaseDurationMs)):"-"}</td>
                  <td>${q.allocatedCores} 核</td>
                  <td>${(q.effectiveParallelism??0)>0?`${Number(q.effectiveParallelism??0).toFixed(2)}x`:"-"}</td>
                  <td>${q.totalCases>0?`${q.totalCases}${q.failedCases>0?` (${q.failedCases}失)`:""}`:"-"}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      `:"",p=Math.max(1,...K.map(q=>q.wallDurationMs)),k=K.length>0?`
        <div class="prof-section-head" style="margin-top:12px;"><span>近期运行耗时趋势（近 ${K.length} 次）</span></div>
        <div class="prof-trend-list">
          ${K.slice().reverse().map(q=>{let m=Math.max(4,Math.round(q.wallDurationMs/p*100));return`
              <div class="prof-trend-row">
                <span class="mono" style="min-width:92px;">#${q.taskId} · ${a(q.verifyPreset)}</span>
                <div class="prof-bar-track"><div class="prof-bar-fill ${q.failedCases>0?"is-fail":""}" style="width:${m}%;"></div></div>
                <span class="mono" style="min-width:110px;text-align:right;">${a(Ge(q.wallDurationMs))} · ${Number(q.effectiveParallelism??0).toFixed(1)}x</span>
              </div>
            `}).join("")}
        </div>
      `:"";n.innerHTML=`
      <div class="prof-kpi-grid">
        <div class="prof-kpi-card">
          <div class="prof-kpi-label">最近挂钟耗时</div>
          <div class="prof-kpi-val">${a(S)}</div>
          <div class="prof-kpi-sub">${a(T)}</div>
        </div>
        <div class="prof-kpi-card">
          <div class="prof-kpi-label">有效并行度</div>
          <div class="prof-kpi-val">${a(B)}</div>
          <div class="prof-kpi-sub">${U?`配额 ${U.allocatedCores} 核`:"等待首次报告"}</div>
        </div>
        <div class="prof-kpi-card">
          <div class="prof-kpi-label">活跃瓶颈告警</div>
          <div class="prof-kpi-val">${z.length}</div>
          <div class="prof-kpi-sub">${u.configHealth?.hotReloaded?"已热重载配置":"配置同步中"}</div>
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
      <div class="stack-sm">${y}</div>
      ${d}
      ${k}
    `;let V=document.getElementById("profCreateOptTaskBtn");V&&(V.onclick=()=>{let q=[];if(z.length>0){q.push("## 检测到的测试瓶颈告警");for(let m of z)q.push(`- [${m.code}] ${m.title}: ${m.message}${m.suggestion?`（建议：${m.suggestion}）`:""}`);q.push("")}if((u?.slowestSuites||[]).length>0){q.push("## Top 慢测试套件/类");for(let m of(u?.slowestSuites||[]).slice(0,8))q.push(`- ${m.suiteKey}: 中位 ${(m.medianDurationMs/1e3).toFixed(1)}s（占比 ${m.sharePercent}% / ${m.caseCount} 用例）`)}O(),t("优化高耗时测试套件与并行分片效率",q.join(`
`)||"基于 AgentBoard 测试画像分析并优化慢测与串行瓶颈。")})},A=()=>{let U=u?.slowestSuites||[],z=u?.latestProfile?.topSlowCases||[],K=u?.flakyTests||[],$=U.length>0?`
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
              ${U.map(T=>{let y=T.deltaVsBaselineMs?`${T.deltaVsBaselineMs>0?"+":""}${Ge(T.deltaVsBaselineMs)}`:"-",H=(T.deltaVsBaselineMs??0)>2e3?'style="color:var(--warn);font-weight:600;"':"";return`
                  <tr>
                    <td class="mono">${a(T.suiteKey)}</td>
                    <td>${a(Ge(T.medianDurationMs))}</td>
                    <td>${a(Ge(T.latestDurationMs))}</td>
                    <td ${H}>${a(y)}</td>
                    <td>${T.caseCount}</td>
                    <td>${Number(T.sharePercent??0).toFixed(1)}%</td>
                  </tr>
                `}).join("")}
            </tbody>
          </table>
        </div>
      `:'<div class="empty-col">尚未采集到套件级耗时记录。</div>',B=z.length>0?`
        <div class="prof-section-head" style="margin-top:12px;"><span>最近一次运行最慢单用例 (Top ${z.length})</span></div>
        <div class="prof-table-wrap">
          <table class="prof-table">
            <thead>
              <tr><th>测试类 / 套件</th><th>用例名</th><th>耗时</th><th>结果</th></tr>
            </thead>
            <tbody>
              ${z.map(T=>`
                <tr>
                  <td class="mono">${a(T.suiteKey)}</td>
                  <td class="mono">${a(T.caseName)}</td>
                  <td>${a(Ge(T.durationMs))}</td>
                  <td>${a(T.outcome)}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      `:"",S=K.length>0?`
        <div class="prof-section-head" style="margin-top:12px;"><span>并发不稳定与频繁失败用例追踪</span></div>
        <div class="prof-table-wrap">
          <table class="prof-table">
            <thead>
              <tr><th>用例</th><th>翻脸次</th><th>通 / 败</th><th>最新摘要</th></tr>
            </thead>
            <tbody>
              ${K.map(T=>`
                <tr>
                  <td class="mono">${a(`${T.suiteKey}.${T.caseName}`)}</td>
                  <td><strong style="color:${T.flakyTransitions>0?"var(--warn)":"inherit"};">${T.flakyTransitions}</strong></td>
                  <td>${T.passCount} / ${T.failCount}</td>
                  <td class="text-muted">${a(T.lastErrorSummary||"-")}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      `:'<div class="text-muted" style="margin-top:10px;font-size:12px;">暂未发现跨次通败翻转的不稳定用例。</div>';n.innerHTML=`
      <div class="prof-section-head"><span>历史最慢测试类 / 套件排行</span></div>
      ${$}
      ${B}
      ${S}
    `},M=()=>{let U=c?.configHealth||u?.configHealth,z=U?`${U.status}${U.hotReloaded?" · 已热重载":""}`:"未检测",K=c?.previewSteps||[],$=(f?.projectGraph?.length?f.projectGraph:c?.projectGraph)||[],B=f?JSON.stringify(f.recommendedSmartTest,null,2):"";n.innerHTML=`
      <div class="prof-diag-card prof-diag-info" style="margin-bottom:10px;">
        <div class="prof-diag-head">
          <strong>当前仓库智能测试健康状态：${a(z)}</strong>
          ${U?.preset?`<span class="tag">preset: ${a(U.preset)}</span>`:""}
          ${U?.dynamicShardingEnabled?'<span class="tag tag-hash">动态装箱已开启</span>':""}
        </div>
        <div class="prof-diag-msg mono">
          主配置：${a(U?.configSourcePath||"无磁盘 .agentboard.json")} · 外置分片：${a(U?.externalSmartTestPath||"未独立外置")}
        </div>
        ${U?.warnings?.length?`<div class="prof-diag-sug" style="color:var(--warn);">⚠ ${U.warnings.map(a).join("；")}</div>`:""}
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
          <input id="profChangedPathsInput" type="text" class="mono" value="${a(v)}" placeholder="例如 Src/Core/Foo.cs, Tools/..." />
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

      ${K.length>0?`
        <div class="prof-section-head" style="margin-top:10px;">
          <span>预览展开结果（共 ${K.length} 步${c?.detectedPreset?` · 识别生态 ${a(c.detectedPreset)}`:""}）</span>
        </div>
        <div class="prof-table-wrap">
          <table class="prof-table">
            <thead>
              <tr><th>#</th><th>标签</th><th>并行批次 / 核配额</th><th>展开命令</th></tr>
            </thead>
            <tbody>
              ${K.map(k=>`
                <tr>
                  <td>${k.index}</td>
                  <td>${a(k.shortLabel)}</td>
                  <td class="mono">${k.parallelBatchId?a(k.parallelBatchId):"串行"}${k.overrideMaxCpuCores?` · ${k.overrideMaxCpuCores}核(off=${k.overrideCoreStartOffset??0})`:""}</td>
                  <td class="mono" style="word-break:break-all;">${a(k.command)}</td>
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
              ${$.slice(0,20).map(k=>{let V=Array.isArray(k.coveredTestIds)?k.coveredTestIds:[];return`
                  <tr>
                    <td><strong>${a(k.name)}</strong></td>
                    <td>${k.isTestProject?"🧪 测试":"源码"}</td>
                    <td class="mono">${a(k.directoryPrefix||k.relativePath)}</td>
                    <td class="mono">${V.length>0?a(V.join(", ")):"-"}</td>
                  </tr>
                `}).join("")}
            </tbody>
          </table>
        </div>
      `:""}

      ${f?`
        <div class="prof-section-head" style="margin-top:12px;">
          <span>推荐分片配置草案（${a(f.displayName)}）</span>
          <div class="action-bar" style="gap:6px;">
            <input id="profWritePathInput" type="text" class="mono" value="${a(N)}" style="width:210px;padding:3px 7px;font-size:11.5px;" />
            <button type="button" class="btn btn-sm" id="profCopyDraftBtn">复制 JSON</button>
            <button type="button" class="btn btn-primary btn-sm" id="profWriteDraftBtn">写入仓库文件</button>
          </div>
        </div>
        ${(f.notes||[]).length>0?`<div class="banner" style="margin-bottom:6px;font-size:11.5px;">${(f.notes||[]).map(a).join("<br>")}</div>`:""}
        <pre class="log-file-pre mono" style="max-height:220px;">${a(B)}</pre>
      `:""}
    `;let S=document.getElementById("profPresetSelect");S.value=h,S.onchange=()=>{h=S.value};let T=document.getElementById("profChangedPathsInput");T.onchange=()=>{v=T.value};let y=document.getElementById("profForceFullCb");y.onchange=()=>{L=y.checked},document.getElementById("profRunPreviewBtn").onclick=()=>{W()},document.getElementById("profGenerateDraftBtn").onclick=()=>{b(!1)};let H=document.getElementById("profWritePathInput");H&&(H.onchange=()=>{N=H.value.trim()||"Tools/Testing/SmartTest.json"});let d=document.getElementById("profCopyDraftBtn");d&&B&&(d.onclick=()=>{Ne(B,"已复制推荐 SmartTest JSON")});let p=document.getElementById("profWriteDraftBtn");p&&(p.onclick=()=>{(async()=>{let k=(H?.value||N).trim()||"Tools/Testing/SmartTest.json";await Fe(`确定将自动生成的推荐分片配置写入仓库文件 ${k} 吗？`,"写入 SmartTest 配置文件","确认写入")&&await b(!0,k)})()})},C=async()=>{x=!0;try{I(),u=await e.getTestProfiler(15,15)}catch(U){R(`加载测试性能画像失败：${U.message}`)}finally{x=!1;try{I()}catch(U){R(`渲染测试性能画像失败：${U.message}`)}}},W=async()=>{try{let U=v.split(/[,;\n]/).map(z=>z.trim()).filter(Boolean);c=await e.previewSmartTest({preset:h||void 0,changedPaths:U.length>0?U:void 0,forceFull:L}),I()}catch(U){R(`预览智能分片失败：${U.message}`)}},b=async(U,z)=>{try{f=await e.generateSmartTest({preset:h||void 0,writeFile:U,outputPath:z||N}),U?(R(f.writtenFilePath?`已写入 ${f.writtenFilePath}`:"已写入推荐配置文件"),await W()):I()}catch(K){R(`生成推荐分片配置失败：${K.message}`)}},O=()=>{Te("testProfilerModal")};return We({id:"testProfilerModal",onClose:O}),l.onclick=O,r.onclick=()=>{g==="smart"?W():C()},s.onclick=()=>{g="radar",I()},o.onclick=()=>{g="slow",I()},i.onclick=()=>{g="smart",I(),c||W()},{open:async()=>{g="radar",Re("testProfilerModal"),await C()},reset:()=>{u=null,c=null,f=null},close:O}}var Or=new Set(["Draft","Blocked","Queued"]),Nr=new Set(["Planning","Running","Waiting","MergeQueued"]),qr=new Set(["Done","Cancelled"]),qo=8,rt=null;function wn(e){rt&&rt.container===e&&(e.removeEventListener("scroll",rt.onScroll),e.removeEventListener("click",rt.onClick),e.removeEventListener("keydown",rt.onKeyDown),rt.resizeObserver&&rt.resizeObserver.disconnect(),rt.scrollRafId!==null&&window.cancelAnimationFrame(rt.scrollRafId),rt.measureRafId!==null&&window.cancelAnimationFrame(rt.measureRafId),rt=null),delete e.dataset.vboardMounted}function zo(e,t){let n=rt;if(!n||n.container!==e)return;let s=n.items.findIndex(i=>i.kind==="section-head"&&i.section===t);if(s<0)return;let o=Math.max(0,(n.offsets[s]??0)-8);e.scrollTo({top:o,behavior:"smooth"})}function Ns(e,t){let n=rt;if(!n||n.container!==e)return!1;let s=n.items.findIndex(l=>l.kind==="task-row"&&l.task.id===t);if(s<0)return!1;let o=n.offsets[s]??0,i=e.clientHeight||window.innerHeight||640,r=Math.max(0,o-Math.round(i*.25));return e.scrollTo({top:r,behavior:"smooth"}),On(n,!1),!0}function Ko(e,t,n,s){let{snapshot:o,mergeQueue:i}=t,r=Array.isArray(o?.tasks)?o.tasks:[],l=Array.isArray(o?.tags)?o.tags:[],g=new Map(l.map(p=>[p.id,p])),u=new Map;for(let p of o?.scheduledTasks||[])if(p.hasOverlapWarning&&p.lastTaskId){let k=u.get(p.lastTaskId)||[];k.push(p),u.set(p.lastTaskId,k)}let c=new Set(o?.staleSessionTaskIds||[]),f=o?.sessionActivities||{},h=o?.unreadMessageCounts||{},v=Qr(r,o?.subtaskProgressByTaskId),L=_a(t.testQueue),N=za(i),x=i?.active??null,E=new Map(r.map(p=>[p.id,p])),I=o?.statusEnteredAtUtcByTaskId||{},w={boardState:t,taskById:E,tagById:g,blockingSchedulesByTaskId:u,staleSet:c,sessionActivities:f,unreadCounts:h,subtaskProgressMap:v,testRunByTaskMap:L,mergeEntryByTaskMap:N,activeMerge:x,statusEnteredAtByTask:I,collapsedTaskIds:n.collapsedTaskIds,selectedTaskIds:n.selectedTaskIds},A=p=>!p.isArchived&&(p.status==="Failed"||p.status==="PlanReady"||p.status==="Waiting"&&(p.waitKind==="WorkflowApproval"||p.waitKind==="HumanAction")),M=r.filter(A).sort((p,k)=>{let V=jo(p,I),q=jo(k,I);return V-q||p.id-k.id}),C=r.filter(p=>!p.isArchived&&!A(p)),W=Vo(C),b=_o(W),O=C.filter(p=>Or.has(p.status)).length,U=C.filter(p=>Nr.has(p.status)).length,z=C.filter(p=>qr.has(p.status)).length,K=C.filter(p=>p.status==="Done").map(p=>p.id),$=r.filter(p=>!!p.isArchived),B=n.archivedSectionExpanded?$.length:o.archivedTaskCount??$.length,S=n.archivedSectionExpanded?Vo($,"desc"):[],T=_o(S),y=Ur(e,w,s),H=e.clientWidth||window.innerWidth||1024;y.lastContainerWidth>0&&Math.abs(H-y.lastContainerWidth)>12&&y.measuredHeights.clear(),y.lastContainerWidth=H,y.ctx=w,y.callbacks=s,y.mainParentIds=b,y.archivedParentIds=T,y.doneIds=K,y.sectionTaskIds={attention:M.map(p=>p.id),main:C.map(p=>p.id),archived:n.archivedSectionExpanded?$.map(p=>p.id):[]};let d=jr({attentionTasks:M,mainTasksCount:C.length,mainForest:W,mainParentIds:b,notStartedCount:O,inProgressCount:U,completedCount:z,doneIds:K,archivedCountDisplay:B,archivedForest:S,archivedParentIds:T,archivedExpanded:n.archivedSectionExpanded,collapsedTaskIds:n.collapsedTaskIds,selectedTaskIds:n.selectedTaskIds,sectionTaskIds:y.sectionTaskIds,containerWidth:H});y.orderedVisibleTaskIds=d.filter(p=>p.kind==="task-row").map(p=>p.task.id),y.items=d,qs(y),On(y,!0)}function Ur(e,t,n){if(rt&&rt.container===e&&e.dataset.vboardMounted==="1")return rt;wn(e),e.className="board-vertical",e.dataset.vboardMounted="1",e.innerHTML=`
    <div class="vboard-spacer">
      <div class="vboard-window"></div>
    </div>
  `;let s=e.querySelector(".vboard-spacer"),o=e.querySelector(".vboard-window"),i={container:e,spacerEl:s,windowEl:o,items:[],offsets:[0],totalHeight:0,measuredHeights:new Map,lastContainerWidth:e.clientWidth||window.innerWidth||1024,lastRenderStart:-1,lastRenderEnd:-1,ctx:t,callbacks:n,mainParentIds:[],archivedParentIds:[],doneIds:[],sectionTaskIds:{attention:[],main:[],archived:[]},orderedVisibleTaskIds:[],scrollRafId:null,measureRafId:null,resizeObserver:null,onScroll:()=>{i.scrollRafId===null&&(i.scrollRafId=window.requestAnimationFrame(()=>{i.scrollRafId=null,On(i,!1)}))},onClick:r=>Kr(r,i),onKeyDown:r=>Gr(r,i)};return e.addEventListener("scroll",i.onScroll,{passive:!0}),e.addEventListener("click",i.onClick),e.addEventListener("keydown",i.onKeyDown),typeof ResizeObserver<"u"&&(i.resizeObserver=new ResizeObserver(()=>{let r=e.clientWidth||0;r>0&&Math.abs(r-i.lastContainerWidth)>12?(i.lastContainerWidth=r,i.measuredHeights.clear(),qs(i),On(i,!0)):On(i,!1)}),i.resizeObserver.observe(e)),rt=i,i}function jr(e){let t=[],{attentionTasks:n,mainTasksCount:s,mainForest:o,mainParentIds:i,notStartedCount:r,inProgressCount:l,completedCount:g,doneIds:u,archivedCountDisplay:c,archivedForest:f,archivedParentIds:h,archivedExpanded:v,collapsedTaskIds:L,selectedTaskIds:N,sectionTaskIds:x,containerWidth:E}=e,I=C=>{let W=x[C]||[];if(W.length===0)return"";let b=W.filter(z=>N.has(z)).length,O=b>0&&b===W.length,U=b>0&&b<W.length;return`
      <label class="section-select-wrap" data-section-select-wrap="${C}" title="${O?"取消全选本分区工单":`全选本分区全部 ${W.length} 条工单`}">
        <input type="checkbox" class="section-select-check${U?" is-partial":""}" data-section-select="${C}" ${O?"checked":""} />
      </label>
    `},w=n.filter(C=>C.status==="Failed").length,A=n.filter(C=>C.status==="PlanReady").length;t.push({kind:"section-head",key:"head:attention",section:"attention",estimatedHeight:46,isSolo:!1,hasItems:n.length>0,isCollapsed:!1,html:`
      <div class="board-section-head">
        <div class="board-section-title-group">
          ${I("attention")}
          <span class="section-accent-pip is-attention"></span>
          <h2 class="board-section-title">需介入 · 待审核</h2>
          <span class="section-count ${n.length>0?"is-alert":""}">${n.length}</span>
          ${w>0?`<span class="tag tag-err">需介入 ${w}</span>`:""}
          ${A>0?`<span class="tag tag-warn">待审核 ${A}</span>`:""}
        </div>
        <div class="board-section-actions">
          <span class="text-faint">按进入该状态先后排序</span>
        </div>
      </div>
    `}),n.length===0?t.push({kind:"section-empty",key:"empty:attention",section:"attention",estimatedHeight:42,isLastInSection:!0,html:`<div class="section-empty-inline">${fe("check",14)}<span>当前没有需要介入或待审核的工单</span></div>`}):n.forEach((C,W)=>{t.push({kind:"task-row",key:`task:att:${C.id}`,section:"attention",task:C,depth:0,hasChildren:!1,isExpanded:!1,isTreeSection:!1,showEnteredWait:!0,parentInSameSection:!1,isLastInSection:W===n.length-1,estimatedHeight:Os(C,E)})}),t.push({kind:"section-gap",key:"gap:after-attention",estimatedHeight:14}),t.push({kind:"section-head",key:"head:main",section:"main",estimatedHeight:48,isSolo:!1,hasItems:o.length>0,isCollapsed:!1,html:`
      <div class="board-section-head">
        <div class="board-section-title-group">
          ${I("main")}
          <span class="section-accent-pip is-main"></span>
          <h2 class="board-section-title">未开始 · 进行中 · 已完成</h2>
          <span class="section-count">${s}</span>
          <span class="section-breakdown">
            <span class="tag">未开始 ${r}</span>
            <span class="tag tag-plan">进行中 ${l}</span>
            <span class="tag tag-ok">已完成 ${g}</span>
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
    `});let M=Uo(o,L);if(M.length===0?t.push({kind:"section-empty",key:"empty:main",section:"main",estimatedHeight:42,isLastInSection:!0,html:'<div class="section-empty-inline"><span>暂无未开始、进行中或已完成工单</span></div>'}):M.forEach((C,W)=>{t.push({kind:"task-row",key:`task:main:${C.node.task.id}`,section:"main",task:C.node.task,depth:C.depth,hasChildren:C.hasChildren,isExpanded:C.isExpanded,isTreeSection:!0,showEnteredWait:!1,parentInSameSection:C.node.parentInSameSection,isLastInSection:W===M.length-1,estimatedHeight:Os(C.node.task,E)})}),t.push({kind:"section-gap",key:"gap:after-main",estimatedHeight:14}),t.push({kind:"section-head",key:"head:archived",section:"archived",estimatedHeight:v?48:44,isSolo:!v,hasItems:v&&f.length>0,isCollapsed:!v,html:`
      <div id="archivedSection" class="board-section-head board-section-head-clickable" data-action="toggle-archived-section" role="button" tabindex="0" aria-expanded="${v?"true":"false"}">
        <div class="board-section-title-group">
          ${v?I("archived"):""}
          <span class="section-collapse-caret">${fe(v?"chevron-down":"chevron-right",15)}</span>
          <span class="section-accent-pip is-archived"></span>
          <h2 class="board-section-title">已归档</h2>
          <span class="section-count">${c}</span>
          <span class="text-faint">${v?"按父子关系 · 顶层按单号倒序":"默认收起 · 点击展开历史工单"}</span>
        </div>
        <div class="board-section-actions">
          ${v&&h.length>0?`
            <button type="button" class="btn btn-ghost btn-xs" id="expandAllArchivedTreeBtn">${fe("chevron-down",12)}<span>展开</span></button>
            <button type="button" class="btn btn-ghost btn-xs" id="collapseAllArchivedTreeBtn">${fe("chevron-right",12)}<span>收起</span></button>
          `:""}
        </div>
      </div>
    `}),v){let C=Uo(f,L);C.length===0?t.push({kind:"section-empty",key:"empty:archived",section:"archived",estimatedHeight:42,isLastInSection:!0,html:'<div class="section-empty-inline"><span>暂无匹配的已归档工单</span></div>'}):C.forEach((W,b)=>{t.push({kind:"task-row",key:`task:arch:${W.node.task.id}`,section:"archived",task:W.node.task,depth:W.depth,hasChildren:W.hasChildren,isExpanded:W.isExpanded,isTreeSection:!0,showEnteredWait:!1,parentInSameSection:W.node.parentInSameSection,isLastInSection:b===C.length-1,estimatedHeight:Os(W.node.task,E)})})}return t}function Os(e,t){let n=e.status==="Failed"&&!!e.lastError||e.status==="PlanReady"&&!!e.planSummary;return t<=720?n?122:106:t<=1080?n?96:80:n?68:52}function qs(e){let t=new Array(e.items.length+1);t[0]=0;for(let n=0;n<e.items.length;n++){let s=e.items[n],o=e.measuredHeights.get(s.key)??s.estimatedHeight;t[n+1]=t[n]+o}e.offsets=t,e.totalHeight=t[e.items.length]??0,e.spacerEl.style.height=`${Math.max(0,Math.round(e.totalHeight))}px`}function Vr(e,t,n){if(n<=0)return 0;let s=0,o=n-1;for(;s<o;){let i=s+o+1>>1;e[i]<=t?s=i:o=i-1}return s}function On(e,t){let n=e.items.length;if(n===0){e.windowEl.innerHTML="",e.lastRenderStart=-1,e.lastRenderEnd=-1;return}let s=Math.max(0,e.container.scrollTop),o=Math.max(200,e.container.clientHeight||window.innerHeight||640),i=s+o,r=Vr(e.offsets,s,n),l=r;for(;l<n-1&&e.offsets[l+1]<i;)l++;let g=Math.max(0,r-qo),u=Math.min(n-1,l+qo);if(!t&&g===e.lastRenderStart&&u===e.lastRenderEnd)return;e.lastRenderStart=g,e.lastRenderEnd=u;let c=[];for(let h=g;h<=u;h++)c.push(zr(e.items[h],e.ctx));let f=e.offsets[g]??0;e.windowEl.style.transform=`translate3d(0, ${Math.round(f)}px, 0)`,e.windowEl.innerHTML=c.join(""),tn(),_r(e,g)}function _r(e,t){e.measureRafId!==null&&window.cancelAnimationFrame(e.measureRafId),e.measureRafId=window.requestAnimationFrame(()=>{e.measureRafId=null;let n=e.windowEl.children;if(!n.length)return;let s=e.offsets[t]??0,o=!1;for(let l=0;l<n.length;l++){let g=n[l],u=g.dataset.vkey;if(!u)continue;let c=g.offsetHeight;if(c>0){let f=e.measuredHeights.get(u);(f===void 0||Math.abs(f-c)>=1)&&(e.measuredHeights.set(u,c),o=!0)}}if(!o)return;qs(e);let i=e.offsets[t]??0;e.windowEl.style.transform=`translate3d(0, ${Math.round(i)}px, 0)`;let r=i-s;e.container.scrollTop>0&&Math.abs(r)>=1&&Math.abs(r)<160&&(e.container.scrollTop=Math.max(0,e.container.scrollTop+r))})}function zr(e,t){if(e.kind==="section-gap")return`<div class="vrow-section-gap" data-vkey="${a(e.key)}"></div>`;if(e.kind==="section-head"){let l=`vsec-${e.section}`,g=e.isSolo?"is-last-in-section":"",u=e.hasItems?"is-has-items":"is-empty",c=e.isCollapsed?"is-collapsed":"";return`<div class="vrow-item vrow-section-head ${l} ${u} ${c} ${g}" data-vkey="${a(e.key)}">${e.html}</div>`}if(e.kind==="section-empty"){let l=`vsec-${e.section}`,g=e.isLastInSection?"is-last-in-section":"";return`<div class="vrow-item vrow-section-empty ${l} ${g}" data-vkey="${a(e.key)}">${e.html}</div>`}let n=Math.min(e.depth,6),s="";for(let l=0;l<n;l++)s+='<span class="vtree-guide" aria-hidden="true"></span>';let o=Jr(e.task,t,{depth:e.depth,hasChildren:e.hasChildren,isExpanded:e.isExpanded,isTreeSection:e.isTreeSection,showEnteredWait:e.showEnteredWait,parentInSameSection:e.parentInSameSection}),i=`vsec-${e.section}`,r=e.isLastInSection?"is-last-in-section":"";return`
    <div class="vrow-item vrow-task-wrap ${i} ${r}" data-vkey="${a(e.key)}">
      <div class="vtree-indent-row">
        ${s}
        <div class="vtree-card-slot">${o}</div>
      </div>
    </div>
  `}function Kr(e,t){let n=e.target;if(!n)return;let s=n.closest("[data-section-select]");if(s){e.stopPropagation();let x=s.dataset.sectionSelect,E=t.sectionTaskIds[x]||[];t.callbacks.onToggleSectionSelection(E,s.checked);return}if(n.closest("[data-section-select-wrap]")){e.stopPropagation();return}let i=n.closest(".card-select-check");if(i){e.stopPropagation(),t.callbacks.onToggleTaskSelection(Number(i.dataset.taskId),i.checked,e.shiftKey,t.orderedVisibleTaskIds);return}if(n.closest(".card-select-wrap")){e.stopPropagation();return}let l=n.closest(".card-open-folder-btn");if(l){e.stopPropagation(),t.callbacks.onOpenTaskFolder(Number(l.dataset.taskId));return}let g=n.closest("[data-toggle-tree]");if(g){e.stopPropagation(),t.callbacks.onToggleTreeNode(Number(g.dataset.toggleTree));return}let u=n.closest(".card-force-wake");if(u){e.stopPropagation(),t.callbacks.onForceWake(Number(u.dataset.taskId));return}let c=n.closest(".card-archive-btn");if(c){e.stopPropagation(),t.callbacks.onArchiveTask(Number(c.dataset.taskId),c.dataset.nextArchived==="true");return}let f=n.closest(".card-approve-btn");if(f){e.stopPropagation(),t.callbacks.onApprovePlan(Number(f.dataset.taskId));return}let h=n.closest(".card-complete-manual-btn");if(h){e.stopPropagation(),t.callbacks.onCompleteManualTask(Number(h.dataset.taskId));return}let v=n.closest(".card-retry-btn");if(v){e.stopPropagation(),t.callbacks.onRetryTask(Number(v.dataset.taskId));return}let L=n.closest(".card-start-now-btn");if(L){e.stopPropagation(),t.callbacks.onStartTaskNow(Number(L.dataset.taskId));return}if(n.closest("#expandAllMainTreeBtn")){e.stopPropagation(),t.callbacks.onSetTreeCollapsedAll(t.mainParentIds,!1);return}if(n.closest("#collapseAllMainTreeBtn")){e.stopPropagation(),t.callbacks.onSetTreeCollapsedAll(t.mainParentIds,!0);return}if(n.closest("#expandAllArchivedTreeBtn")){e.stopPropagation(),t.callbacks.onSetTreeCollapsedAll(t.archivedParentIds,!1);return}if(n.closest("#collapseAllArchivedTreeBtn")){e.stopPropagation(),t.callbacks.onSetTreeCollapsedAll(t.archivedParentIds,!0);return}if(n.closest("#bulkArchiveDoneBtn")){e.stopPropagation();let x=[...t.doneIds];if(x.length===0)return;(async()=>await Fe(`确定将当前看板中全部 ${x.length} 条已完成工单（含其关联子单）归档吗？`,"批量归档已完成工单","确认归档")&&t.callbacks.onBulkArchiveDone(x))();return}if(n.closest('[data-action="toggle-archived-section"]')){t.callbacks.onToggleArchivedSection();return}let N=n.closest(".task-row-card");if(N&&N.dataset.taskId){let x=Number(N.dataset.taskId);if(e.ctrlKey||e.metaKey){e.preventDefault(),t.callbacks.onToggleTaskSelection(x,!t.ctx.selectedTaskIds.has(x),!1,t.orderedVisibleTaskIds);return}t.callbacks.onSelectTask(x)}}function Gr(e,t){let n=e.target;if(n&&!(e.key!=="Enter"&&e.key!==" ")){if(n.dataset.action==="toggle-archived-section"){e.preventDefault(),t.callbacks.onToggleArchivedSection();return}n.classList.contains("task-row-card")&&n.dataset.taskId&&(e.preventDefault(),t.callbacks.onSelectTask(Number(n.dataset.taskId)))}}function Uo(e,t){let n=[],s=(o,i)=>{for(let r of o){let l=r.children.length>0,g=!t.has(r.task.id);n.push({node:r,depth:i,hasChildren:l,isExpanded:g}),l&&g&&s(r.children,i+1)}};return s(e,0),n}function jo(e,t){let n=t[String(e.id)]||e.updatedAtUtc||e.createdAtUtc,s=new Date(n).getTime();return Number.isFinite(s)?s:0}function Vo(e,t="asc"){let n=new Map(e.map(c=>[c.id,c])),s=new Map,o=[];for(let c of e)if(c.parentTaskId&&n.has(c.parentTaskId)&&c.parentTaskId!==c.id){let f=s.get(c.parentTaskId)||[];f.push(c),s.set(c.parentTaskId,f)}else o.push(c);let i=t==="desc"?(c,f)=>f.id-c.id:(c,f)=>c.id-f.id;o.sort(i);for(let c of s.values())c.sort((f,h)=>f.id-h.id);let r=new Set,l=(c,f)=>{r.add(c.id);let h=s.get(c.id)||[],v=[];for(let L of h)r.has(L.id)||v.push(l(L,!0));return{task:c,children:v,parentInSameSection:f}},g=o.map(c=>l(c,!1)),u=e.filter(c=>!r.has(c.id)).sort(i);for(let c of u)r.has(c.id)||g.push(l(c,!1));return g}function _o(e){let t=[],n=s=>{for(let o of s)o.children.length>0&&(t.push(o.task.id),n(o.children))};return n(e),t}function Jr(e,t,n){let s=t.blockingSchedulesByTaskId.get(e.id)||[],o=e.executionMode==="Manual",i=e.status==="Waiting"&&e.waitKind==="HumanAction",r=e.executionMode==="Workflow"||!!(e.workflowId||e.workflowRunId),l=e.status==="Waiting"&&e.waitKind==="WorkflowApproval",g=e.status==="Waiting"&&e.waitKind==="UserPaused",u=t.boardState.workflowRunStatusByTaskId?.[String(e.id)],c=t.sessionActivities[String(e.id)],f=r&&(u==="WaitingVerify"||c?.kind==="WaitingTest"),h=r&&(u==="WaitingMerge"||c?.kind==="WaitingMerge"),v=r&&(l||f||h||u==="WaitingApproval"||u==="WaitingVerify"||u==="WaitingMerge"||c?.kind==="WaitingTest"||c?.kind==="WaitingMerge"||c?.kind==="WaitingDispatch"||e.status==="Running"&&!e.sessionId),L=v||g||o?!1:t.staleSet.has(e.id),N=(v||g||o)&&c&&(c.kind==="SuspectedStale"||c.kind==="SessionNotFound")?void 0:c,x=t.unreadCounts[String(e.id)]||0,E=t.boardState.snapshot.attachmentCounts?.[String(e.id)]||0,I=t.boardState.snapshot.mergeLockTaskId===e.id,w=t.testRunByTaskMap.get(e.id),A=g?"card-st-UserPaused":i?"card-st-HumanAction":`card-st-${e.status}`,M=e.status==="Failed"?"task-key-err":e.status==="PlanReady"||l||i?"task-key-warn":"",C=s.length>0?"card-schedule-warn":"",W=e.isArchived?"card-is-archived":"",b=t.selectedTaskIds.has(e.id),O=b?"card-is-selected":"",U="";n.isTreeSection&&(n.hasChildren?U=`
        <button type="button" class="tree-toggle-btn" data-toggle-tree="${e.id}" aria-expanded="${n.isExpanded?"true":"false"}" title="${n.isExpanded?"收起子单":"展开子单"}">
          ${fe(n.isExpanded?"chevron-down":"chevron-right",14)}
        </button>
      `:U='<span class="tree-toggle-spacer" aria-hidden="true"></span>');let z="";if(e.status==="Failed"&&e.lastError){let H=zn(e.lastError);H?.isTransientNetwork?z=`<div class="row-excerpt row-excerpt-warn" title="${a(H.hint)}">🌐 ${a(H.label)}（代码无异常）：${a(e.lastError)}</div>`:z=`<div class="row-excerpt row-excerpt-err" title="${a(e.lastError)}">${H?`[${a(H.label)}] `:""}${a(e.lastError)}</div>`}else if(e.status==="PlanReady"&&e.planSummary)z=`<div class="row-excerpt row-excerpt-warn" title="${a(e.planSummary)}">${a(e.planSummary)}</div>`;else if(i&&e.description){let H=e.description.split(/\r?\n/).map(d=>d.replace(/^[#>*\-\s]+/,"").trim()).find(Boolean);H&&(z=`<div class="row-excerpt row-excerpt-warn" title="${a(H)}">${a(H)}</div>`)}let K=[];if(n.showEnteredWait){let H=t.statusEnteredAtByTask[String(e.id)]||e.updatedAtUtc||e.createdAtUtc,d=Math.max(0,(Date.now()-new Date(H).getTime())/1e3);K.push(`
      <span class="telemetry-pill ${e.status==="Failed"?"is-err":"is-warn"}" title="进入当前状态时间">
        ${fe("clock",12)}
        <span data-live-since="${a(H)}" data-live-prefix="已等待 ">已等待 ${a(ze(d))}</span>
      </span>
    `)}if(e.status==="Waiting")if(g){let H=e.waitReason?e.waitReason.length>22?`${e.waitReason.slice(0,22)}…`:e.waitReason:"待恢复续跑";K.push(`
        <span class="telemetry-pill is-paused" title="${a(e.waitReason||"工单已休眠，恢复全部后自动续跑")}">
          ${fe("moon",12)}
          <span>💤 已休眠 · ${a(H)}</span>
        </span>
      `)}else if(l)K.push(`
        <span class="telemetry-pill is-warn" title="${a(e.waitReason||"工作流挂起等待人工审批")}">
          ${fe("check",12)}
          <span>待人工审批</span>
        </span>
      `);else if(i)K.push(`
        <span class="telemetry-pill is-warn" title="人工参与工单已就绪，请打开详情查看操作指引并确认完成">
          ${fe("check",12)}
          <span>👤 待人工处理</span>
        </span>
      `);else{let H=e.waitingForTaskIds?.length?e.waitingForTaskIds.map(d=>`#${d}`).join(","):"信箱";K.push(`
        <span class="telemetry-pill is-wait" title="${a(e.waitReason||"协作挂起等待")}">
          ${fe("clock",12)}
          <span>等 ${a(H)} · ${a(Qn(e.waitTimeoutAtUtc))}</span>
        </span>
      `)}let $=ss(t.subtaskProgressMap.get(e.id),"row");if($&&K.push($),e.status==="MergeQueued"){let H=t.activeMerge&&t.activeMerge.taskId===e.id?t.activeMerge:null,d=t.mergeEntryByTaskMap.get(e.id),p=as(H,d,w);p&&K.push(`<div class="row-progress-slot">${p}</div>`)}else{let H=Dn(w,e.status,!0);H&&K.push(`<div class="row-progress-slot">${H}</div>`)}let B=Xr(N,L);B&&K.push(B);let S=[];e.parentTaskId&&!n.parentInSameSection&&S.push(`<span class="tag tag-parent" title="所属父工单 #${e.parentTaskId}">${fe("arrow-up",10)}#${e.parentTaskId}</span>`),x>0&&S.push(`<span class="tag tag-msg">${fe("mail",11)}<span>${x}</span></span>`),E>0&&S.push(`<span class="tag" title="含 ${E} 个附件">${fe("paperclip",11)}<span>${E}</span></span>`),e.requireWalkthrough?S.push(e.walkthroughDocPath?`<span class="tag tag-hash" title="已提交 Walkthrough：${a(e.walkthroughDocPath)}">${fe("check",11)}<span>WT</span></span>`:`<span class="tag tag-warn" title="完成前必须填写 Walkthrough 文档">${fe("file-text",11)}<span>需WT</span></span>`):e.walkthroughDocPath&&S.push(`<span class="tag" title="Walkthrough：${a(e.walkthroughDocPath)}">${fe("file-text",11)}<span>WT</span></span>`),I&&S.push(`<span class="tag tag-warn">${fe("lock",11)}<span>合并锁</span></span>`);for(let H of s)S.push(`<span class="tag tag-err" title="${a(H.overlapWarningMessage||"")}">${fe("alert",11)}<span>阻塞:${a(H.name)}</span></span>`);if(o&&S.push('<span class="tag tag-manual" title="人工参与工单：不自动调度 AI，需人工处理并确认完成">👤 人工参与</span>'),e.executionMode==="PlanOnly"&&e.status!=="PlanReady"&&S.push('<span class="tag tag-plan">仅Plan</span>'),r){let H=vt(e.workflowId)||"Workflow";S.push(`<span class="tag tag-wf" title="工作流：${a(e.workflowId||"Workflow")}${e.workflowRunId?` (${a(e.workflowRunId)})`:""}">WF:${a(H)}</span>`),f?S.push('<span class="tag tag-plan">Verify步骤</span>'):h?S.push('<span class="tag tag-plan">Merge步骤</span>'):!l&&e.workflowRunId&&e.status==="Running"&&!e.sessionId&&S.push('<span class="tag">流程调度中</span>')}e.dependencyIds?.length&&["Draft","Blocked","Queued"].includes(e.status)&&S.push(`<span class="tag">前置 ${e.dependencyIds.slice(0,2).map(H=>`#${H}`).join(",")}${e.dependencyIds.length>2?"…":""}</span>`),e.mergedCommitHash&&(e.status==="Done"||e.isArchived)?S.push(`<span class="tag tag-hash">${a(mt(e.mergedCommitHash))}</span>`):e.deliveredBranchHash&&(e.status==="Done"||e.isArchived)&&S.push(`<span class="tag tag-branch">分支@${a(mt(e.deliveredBranchHash))}</span>`);let T=(e.tagIds||[]).map(H=>t.tagById.get(H)).filter(H=>!!H);for(let H of T.slice(0,2))S.push(`<span class="tag tag-custom" style="border-color:${a(H.color)};color:${a(H.color)};">${a(H.name)}</span>`);T.length>2&&S.push(`<span class="tag">+${T.length-2}</span>`);let y=[];return y.push(`<button type="button" class="btn btn-ghost btn-xs card-open-folder-btn" data-task-id="${e.id}" title="打开工单 #${e.id} 文件空间">${fe("folder",12)}</button>`),!e.isArchived&&Yr(e,t)&&y.push(`<button type="button" class="btn btn-primary btn-xs card-start-now-btn" data-task-id="${e.id}" title="立即开始执行">${fe("play",11)}<span>立即执行</span></button>`),!e.isArchived&&(e.status==="Failed"||e.status==="Cancelled")&&y.push(`<button type="button" class="btn btn-primary btn-xs card-retry-btn" data-task-id="${e.id}">${fe("rotate-ccw",11)}<span>重新激活</span></button>`),!e.isArchived&&e.status==="PlanReady"&&y.push(`<button type="button" class="btn btn-success btn-xs card-approve-btn" data-task-id="${e.id}">${fe("check",11)}<span>批准开工</span></button>`),!e.isArchived&&i&&y.push(`<button type="button" class="btn btn-success btn-xs card-complete-manual-btn" data-task-id="${e.id}" title="快速确认该人工参与工单已完成（点击卡片可查看完整操作说明、填写备注或拉起 AI 协助会话）">${fe("check",11)}<span>确认完成</span></button>`),!e.isArchived&&e.status==="Waiting"&&e.waitKind!=="WorkflowApproval"&&e.waitKind!=="UserPaused"&&e.waitKind!=="HumanAction"&&y.push(`<button type="button" class="btn btn-warn btn-xs card-force-wake" data-task-id="${e.id}">${fe("zap",11)}<span>唤醒</span></button>`),!e.isArchived&&(e.status==="Done"||e.status==="Cancelled")&&y.push(`<button type="button" class="btn btn-ghost btn-xs card-archive-btn" data-task-id="${e.id}" data-next-archived="true" title="归档此工单">${fe("archive",12)}<span>归档</span></button>`),e.isArchived&&y.push(`<button type="button" class="btn btn-xs card-archive-btn" data-task-id="${e.id}" data-next-archived="false" title="取消归档并恢复回看板">${fe("archive-restore",12)}<span>恢复</span></button>`),`
    <article class="task-row-card ${A} ${C} ${W} ${O}" data-task-id="${e.id}" tabindex="0">
      <div class="row-left">
        <label class="card-select-wrap" title="多选工单（支持 Shift 连选 / Ctrl 点击）">
          <input type="checkbox" class="card-select-check" data-task-id="${e.id}" ${b?"checked":""} />
        </label>
        ${U}
        <span class="task-key ${M}">#${e.id}</span>
        <span class="tag tag-rev mono" title="工单乐观并发修订号 r${e.revision??1}">r${e.revision??1}</span>
        <span class="status-badge st-${a(g?"UserPaused":i?"HumanAction":e.status)}">${a(Kn(e.status,e.waitKind))}</span>
        <div class="row-title-wrap">
          <div class="row-title" title="${a(e.title)}">${a(e.title)}</div>
          ${z}
        </div>
      </div>
      <div class="row-center">
        ${K.join("")}
      </div>
      <div class="row-right">
        <div class="row-meta">${S.join("")}</div>
        <span class="row-model-hint" title="${o?`优先级 P${e.priority} · 人工参与（不自动调度 AI）`:`优先级 P${e.priority} · 模型 ${a(e.model)}`}">P${e.priority} · ${o?"人工参与":a(e.model)}</span>
        ${y.length>0?`<div class="row-actions">${y.join("")}</div>`:""}
      </div>
    </article>
  `}function Qr(e,t){let n=new Map;if(t){for(let[o,i]of Object.entries(t)){let r=Number(o);Number.isFinite(r)&&i&&i.totalCount>0&&n.set(r,i)}return n}let s=new Map;for(let o of e){if(!o.parentTaskId)continue;let i=s.get(o.parentTaskId)||[];i.push(o),s.set(o.parentTaskId,i)}for(let[o,i]of s.entries()){let r=ns(i);r&&n.set(o,r)}return n}function Yr(e,t){if(e.status!=="Queued"||e.executionMode==="Manual"||t.boardState.snapshot.activeSlotCount>=t.boardState.snapshot.maxConcurrency)return!1;let n=e.dependencyIds||[];for(let s of n){let o=t.taskById.get(s);if(o&&o.status!=="Done"&&o.status!=="Cancelled")return!1}return!0}function Xr(e,t){let n=e?.detail?` title="${a(e.detail)}"`:"";switch(e?.kind){case"WaitingTest":return`<span class="tag tag-wait"${n}>${fe("flask",11)}<span>等待测试</span></span>`;case"WaitingMerge":return`<span class="tag tag-wait"${n}>${fe("git-merge",11)}<span>等待合入</span></span>`;case"WaitingCollab":return`<span class="tag tag-wait"${n}>${fe("clock",11)}<span>等待协作</span></span>`;case"WaitingDispatch":return`<span class="tag tag-wait"${n}>${fe("clock",11)}<span>等待派发</span></span>`;case"SubagentActive":{let s=e.runningSubagentCount>0?`(${e.runningSubagentCount})`:e.subagentCount>0?`(${e.subagentCount})`:"";return`<span class="tag tag-branch"${n}>${fe("bot",11)}<span>子代理${s}</span></span>`}case"SessionNotFound":return`<span class="tag tag-err"${n}>${fe("alert",11)}<span>会话失联</span></span>`;case"SuspectedStale":return`<span class="tag tag-err"${n}>${fe("alert",11)}<span>疑卡住</span></span>`;default:return t?`<span class="tag tag-err">${fe("alert",11)}<span>疑卡住</span></span>`:""}}var Us=[{key:"active",label:"活跃执行槽",color:"var(--info)",strokeWidth:2.1,swatchClass:"legend-swatch",pick:e=>e.activeExecutionCount},{key:"test",label:"测试并发槽",color:"var(--purple)",strokeWidth:2.1,swatchClass:"legend-swatch",pick:e=>e.activeTestCount??0},{key:"testQueued",label:"测试排队长度",color:"var(--accent)",strokeWidth:2,dashArray:"4 3",swatchClass:"legend-swatch legend-swatch-dashed",pick:e=>e.queuedTestCount??0},{key:"waiting",label:"协作等待",color:"var(--orange)",strokeWidth:1.9,dashArray:"6 3",swatchClass:"legend-swatch legend-swatch-dashed",pick:e=>e.waitingCount},{key:"merge",label:"合并队列",color:"var(--cyan)",strokeWidth:1.9,dashArray:"3 2.5",swatchClass:"legend-swatch legend-swatch-dotted",pick:e=>e.mergeQueuedCount},{key:"planReady",label:"待审核",color:"var(--warn)",strokeWidth:1.8,dashArray:"9 3 2 3",swatchClass:"legend-swatch legend-swatch-dashed",pick:e=>e.planReadyCount}],js=[6e4,2*6e4,5*6e4,10*6e4,15*6e4,30*6e4,60*6e4,2*36e5,6*36e5,12*36e5,24*36e5],Vs=80,an=new Set,bt="full",Go="",Jo=0,Qo=0,Xe=0,lt=0,_s=0,Nn=null;function qn(e){return e>=1e6?`${(e/1e6).toFixed(2)}M`:e>=1e3?`${(e/1e3).toFixed(1)}k`:String(e)}function Zr(e){if(!e||e.totalEntries<=0)return"";let t=(e.byModel||[]).slice(0,3).map(o=>`<span class="badge badge-muted" title="输入 ${(o.inputTokens??0).toLocaleString()} / 输出 ${(o.outputTokens??0).toLocaleString()} / 缓存 ${(o.cachedTokens??0).toLocaleString()}">${a(o.key)}: ${qn(o.totalTokens??0)}</span>`).join(" "),n=(e.byPhase||[]).slice(0,3).map(o=>`<span class="badge badge-info">${a(o.key)} (${o.entryCount})</span>`).join(" "),s=e.totalEstimatedCostUsd>0?`<span class="tl-kpi-item">估算费用 <strong style="color:var(--ok);">$${e.totalEstimatedCostUsd.toFixed(4)}</strong></span>`:"";return`
    <section class="tl-kpi-strip" id="tlLedgerStrip" aria-label="Token 与费用台账">
      <div class="tl-kpi-items" style="flex-wrap:wrap;">
        <span class="tl-kpi-item">台账记录 <strong>${e.totalEntries}</strong> <span class="text-faint">(${e.distinctTaskCount} 单)</span></span>
        <span class="tl-kpi-item">累计 Token <strong style="color:var(--accent);">${qn(e.totalTokens)}</strong> <span class="text-faint">(入 ${qn(e.totalInputTokens)} / 出 ${qn(e.totalOutputTokens)}${e.totalCachedTokens>0?` / 缓存 ${qn(e.totalCachedTokens)}`:""})</span></span>
        ${s}
        ${t?`<span class="tl-kpi-item" style="gap:4px;"><span class="text-faint">模型:</span> ${t}</span>`:""}
        ${n?`<span class="tl-kpi-item" style="gap:4px;"><span class="text-faint">阶段:</span> ${n}</span>`:""}
      </div>
    </section>
  `}var el=[{key:"24h",label:"24小时"},{key:"today",label:"今天"},{key:"7d",label:"7天"},{key:"30d",label:"30天"},{key:"all",label:"全部"}];function tl(e,t,n){let s=Math.max(6e4,t-e),o=Math.max(3,Math.min(10,Math.floor(n/108))),i=s/o,r=js[js.length-1];for(let c of js)if(c>=i){r=c;break}let l=s>=16*36e5||new Date(e).getDate()!==new Date(t).getDate(),g=Math.ceil(e/r)*r,u=[];for(let c=g;c<=t;c+=r){let f=(c-e)/s*100;f>=0&&f<=100&&u.push({ms:c,pct:f,label:Jn(c,l)})}return(u.length===0||u[0].pct>14)&&u.unshift({ms:e,pct:0,label:Jn(e,l)}),u[u.length-1].pct<86&&u.push({ms:t,pct:100,label:Jn(t,l)}),u}function Yo(e,t,n,s){Nn&&(Nn.disconnect(),Nn=null),e.className="timeline-page";let o=Array.isArray(n)?n:[],i=Array.isArray(t?.tasks)?t.tasks:[],r=new Map(o.map(F=>[F.id,F])),l=new Date(t.windowStartUtc).getTime(),g=Math.max(l+6e4,new Date(t.windowEndUtc).getTime()),u=`${s.rangePreset}|${s.includeArchived}`;Go!==u||lt<=Xe||Xe<l-12e4||lt>g+3e5?(Go=u,Xe=l,lt=g):Math.abs(lt-Qo)<9e4&&Math.abs(Xe-Jo)<9e4?(Xe=l,lt=g):(Xe=Math.max(l,Math.min(Xe,g-6e4)),lt=Math.min(g,Math.max(Xe+6e4,lt))),Jo=l,Qo=g;let c=t.excludedArchivedTaskCount??0,f=el.map(F=>`
    <button type="button" class="view-btn ${s.rangePreset===F.key?"active":""}" data-tl-range="${F.key}">${F.label}</button>
  `).join(""),h=s.includeArchived?'<button type="button" class="btn btn-xs tl-archive-toggle is-active" id="tlToggleArchivedBtn" title="当前已纳入已归档工单，点击排除">含已归档</button>':`<button type="button" class="btn btn-xs tl-archive-toggle" id="tlToggleArchivedBtn" title="点击将历史已归档工单纳入统计">不含归档${c>0?` (${c})`:""}</button>`,v=Us.map(F=>`
      <button type="button" class="legend-item legend-toggle ${an.has(F.key)?"is-hidden":""}" data-series-toggle="${F.key}" title="点击开关该曲线">
        <i class="${F.swatchClass}" style="border-top-color:${F.color};"></i>
        <span>${a(F.label)}</span>
      </button>
    `).join(""),L=["Queued","Planning","PlanReady","Running","Waiting","MergeQueued","Failed"].map(F=>`
    <span class="legend-item">
      <i class="legend-dot" style="background:${ln[F]};"></i>
      ${a(nt[F])}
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
          ${f}
        </div>
        ${h}
      </div>
    </section>

    ${Zr(s.ledgerReport)}

    <section class="tl-workspace" id="tlWorkspace">
      <div class="tl-toolbar">
        <div class="legend-bar">
          ${v}
          <span class="legend-item"><i class="legend-dash"></i>上限(${t.maxConcurrency})</span>
        </div>
        <div class="action-bar" style="gap:5px;">
          <div class="view-switch">
            <button type="button" class="view-btn ${bt==="full"?"active":""}" data-chart-mode="full">曲线展开</button>
            <button type="button" class="view-btn ${bt==="mini"?"active":""}" data-chart-mode="mini">迷你</button>
            <button type="button" class="view-btn ${bt==="collapsed"?"active":""}" data-chart-mode="collapsed">收起</button>
          </div>
        </div>
      </div>

      <div class="tl-split-row tl-chart-band ${bt==="mini"?"is-mini":bt==="collapsed"?"is-collapsed":""}" id="tlChartBand">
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
      ${L}
    </div>
  `;let N=e.querySelector("#tlWorkspace"),x=e.querySelector("#tlChartBand"),E=e.querySelector("#tlYAxisCol"),I=e.querySelector("#tlChartWrap"),w=e.querySelector("#tlTopAxisTrack"),A=e.querySelector("#tlTopTicks"),M=e.querySelector("#tlBottomTicks"),C=e.querySelector("#tlScroll"),W=e.querySelector("#tlRowsHost"),b=e.querySelector("#tlCrosshairLine"),O=e.querySelector("#tlCrosshairPill"),U=e.querySelector("#tlChartTooltip"),z=Date.now(),K=t.concurrencySeries||[],$=K.map(F=>new Date(F.atUtc).getTime()),B=[],S=()=>w.getBoundingClientRect(),T=()=>window.innerWidth<=640?60:44,y=()=>{let F=Math.max(240,w.clientWidth||640);B=tl(Xe,lt,F);let X=B.map((te,ae)=>`<span class="tl-tick-label ${ae===0&&te.pct<4?"is-first":ae===B.length-1&&te.pct>96?"is-last":""}" style="left:${te.pct.toFixed(3)}%;">${a(te.label)}</span>`).join("");A.innerHTML=X,M.innerHTML=X},H=()=>{if(bt==="collapsed")return;let F=Math.max(240,Math.floor(I.clientWidth||w.clientWidth||640)),X=bt==="mini"?64:154,te=10,pe=Math.max(24,X-te-8),G=Math.max(1,lt-Xe),Q=Us.filter($e=>!an.has($e.key)),re=K.reduce(($e,Ae)=>Math.max($e,Ae.activeExecutionCount,Ae.activeTestCount??0,Ae.queuedTestCount??0,Ae.waitingCount,Ae.mergeQueuedCount,Ae.planReadyCount),0),Y=Math.max(t.maxConcurrency+1,(t.maxConcurrentTestRuns??0)+1,re+1,2),ie=$e=>($e-Xe)/G*F,Z=$e=>te+pe-$e/Y*pe;E.innerHTML=`<span>${Y}</span>${bt==="full"?`<span>${Math.round(Y/2)}</span>`:""}<span>0</span>`;let ue=pe/Y,oe=Math.min(3.2,Math.max(1.8,ue*.22)),de=te+2,ke=te+pe-1.5,we=new Map;for(let $e of Q)we.set($e.key,new Array(K.length));for(let $e=0;$e<K.length;$e++){let Ae=K[$e],j=new Map;for(let ne of Q){let ve=ne.pick(Ae),ge=j.get(ve)||[];ge.push(ne),j.set(ve,ge)}for(let[ne,ve]of j.entries()){let ge=Z(ne),Le=ve.length;for(let je=0;je<Le;je++){let at=ge;Le>1?at=ne===0?ke-(Le-1-je)*oe:ge+(je-(Le-1)/2)*oe:ne===0&&(at=ke),we.get(ve[je].key)[$e]=Math.max(de,Math.min(ke,at))}}}let he=$e=>{if(K.length===0)return"";let Ae=we.get($e.key);if(!Ae||Ae.length===0)return"";let j=`M ${ie($[0]).toFixed(1)} ${Ae[0].toFixed(1)}`;for(let ne=1;ne<K.length;ne++){let ve=Ae[ne-1].toFixed(1),ge=ie($[ne]).toFixed(1),Le=Ae[ne].toFixed(1);j+=` L ${ge} ${ve} L ${ge} ${Le}`}return j},Se=()=>{if(K.length===0||an.has("active"))return"";let $e=`M ${ie($[0]).toFixed(1)} ${Z(K[0].activeExecutionCount).toFixed(1)}`;for(let ve=1;ve<K.length;ve++){let ge=Z(K[ve-1].activeExecutionCount).toFixed(1),Le=ie($[ve]).toFixed(1),je=Z(K[ve].activeExecutionCount).toFixed(1);$e+=` L ${Le} ${ge} L ${Le} ${je}`}let Ae=ie($[K.length-1]).toFixed(1),j=ie($[0]).toFixed(1),ne=(te+pe).toFixed(1);return`${$e} L ${Ae} ${ne} L ${j} ${ne} Z`},Ie=B.map($e=>{let Ae=$e.pct/100*F;return`<line x1="${Ae.toFixed(1)}" y1="${te}" x2="${Ae.toFixed(1)}" y2="${(te+pe).toFixed(1)}" stroke="currentColor" stroke-opacity="0.07" stroke-width="1" />`}).join(""),He=[0,Math.round(Y/2),Y].filter(($e,Ae,j)=>j.indexOf($e)===Ae).map($e=>{let Ae=Z($e);return`<line x1="0" y1="${Ae.toFixed(1)}" x2="${F}" y2="${Ae.toFixed(1)}" stroke="currentColor" stroke-opacity="0.1" stroke-width="1" />`}).join(""),Ke=Z(t.maxConcurrency),Pe=Se(),pt=Q.map($e=>{let Ae=he($e);if(!Ae)return"";let j=$e.dashArray?` stroke-dasharray="${$e.dashArray}"`:"";return`<path d="${Ae}" fill="none" stroke="${$e.color}" stroke-width="${$e.strokeWidth}"${j} stroke-linejoin="round" stroke-linecap="round" />`}).join("");I.innerHTML=`
      <svg width="${F}" height="${X}" viewBox="0 0 ${F} ${X}" class="concurrency-svg" preserveAspectRatio="none">
        ${He}
        ${Ie}
        <line x1="0" y1="${Ke.toFixed(1)}" x2="${F}" y2="${Ke.toFixed(1)}" stroke="#f26874" stroke-dasharray="5 4" stroke-width="1.2" />
        ${Pe?`<path d="${Pe}" fill="rgba(94,139,255,0.14)" />`:""}
        ${pt}
      </svg>
    `},d=()=>{let F=i.length;if(F===0){W.style.paddingTop="0px",W.style.paddingBottom="0px",W.innerHTML='<div class="empty-col" style="padding:36px;">当前筛选时间窗口内暂无工单阶段记录。</div>';return}let X=T(),te=Math.max(1,lt-Xe),ae=F>Vs,pe=0,G=F;if(ae){let Y=C.clientHeight||480,ie=Math.ceil(Y/X);pe=Math.max(0,Math.floor(C.scrollTop/X)-8),G=Math.min(F,pe+ie+16),W.style.paddingTop=`${pe*X}px`,W.style.paddingBottom=`${Math.max(0,F-G)*X}px`}else W.style.paddingTop="0px",W.style.paddingBottom="0px";let Q=B.map(Y=>`<span class="gantt-gridline" style="left:${Y.pct.toFixed(3)}%;"></span>`).join(""),re=i.slice(pe,G);W.innerHTML=re.map(Y=>{let ie=(Y.tagIds||[]).slice(0,1).map(oe=>{let de=r.get(oe);return de?`<span class="tag tag-custom" style="border-color:${a(de.color)};color:${a(de.color)};">${a(de.name)}</span>`:""}).join(""),Z=(Y.spans||[]).map(oe=>{let de=new Date(oe.startedAtUtc).getTime(),ke=oe.endedAtUtc?new Date(oe.endedAtUtc).getTime():z;if(ke<=Xe||de>=lt)return"";let we=Math.max(Xe,de),he=Math.min(lt,ke);if(he<=we)return"";let Se=(we-Xe)/te*100,Ie=Math.max(.45,(he-we)/te*100),He=ln[oe.status]||"#64748b",Ke=Math.max(0,(ke-de)/1e3),Pe=`${nt[oe.status]||oe.status}（第 ${oe.attempt} 次）
${De(oe.startedAtUtc)} ~ ${oe.endedAtUtc?De(oe.endedAtUtc):"进行中"}
耗时：${ze(Ke)}${oe.note?`
说明：${oe.note}`:""}`;return`<div class="gantt-seg" style="left:${Se.toFixed(3)}%;width:${Ie.toFixed(3)}%;background:${He};" title="${a(Pe)}"></div>`}).join(""),ue=Y.currentStatus==="Failed"?"task-key-err":Y.currentStatus==="PlanReady"?"task-key-warn":"";return`
        <div class="gantt-row" data-task-id="${Y.taskId}">
          <div class="gantt-label">
            <div class="gantt-title-line">
              <span class="task-key task-key-sm ${ue}">#${Y.taskId}</span>
              <span class="gantt-title" title="${a(Y.title)}">${a(Y.title)}</span>
            </div>
            <div class="gantt-sub">
              <span class="status-badge st-${a(Y.currentStatus)}" style="padding:1px 6px;font-size:10px;">${a(nt[Y.currentStatus]||Y.currentStatus)}</span>
              ${ie}
            </div>
          </div>
          <div class="gantt-track">
            ${Q}
            <div class="gantt-bar-wrap">${Z}</div>
          </div>
        </div>
      `}).join("")},p=()=>{y(),H(),d()},k=(F,X)=>{let te=S(),ae=N.getBoundingClientRect();if(te.width<=0)return;let pe=F-te.left;if(pe<0||pe>te.width){V();return}let G=te.left-ae.left+pe,Q=(bt==="collapsed"?w:x).getBoundingClientRect().top-ae.top,re=C.getBoundingClientRect().bottom-ae.top;b.style.top=`${Math.max(0,Math.round(Q))}px`,b.style.height=`${Math.max(0,Math.round(re-Q))}px`,b.style.transform=`translateX(${G.toFixed(1)}px)`,b.classList.remove("hidden");let Y=pe/te.width,ie=Xe+Y*(lt-Xe);O.textContent=fs(ie);let Z=Math.max(58,Math.min(te.width-58,pe));if(O.style.left=`${Z.toFixed(0)}px`,O.classList.remove("hidden"),X&&K.length>0&&bt!=="collapsed"){let ue=0;for(let Ie=0;Ie<$.length&&$[Ie]<=ie;Ie++)ue=Ie;let oe=K[ue],de=Us.map(Ie=>`
        <div class="chart-tooltip-row" ${an.has(Ie.key)?'style="opacity:0.4;"':""}>
          <span class="chart-tooltip-name"><i class="legend-dot" style="background:${Ie.color};"></i>${a(Ie.label)}</span>
          <span class="chart-tooltip-val">${Ie.pick(oe)}</span>
        </div>
      `).join("");U.innerHTML=`
        <div class="chart-tooltip-time">${a(fs(ie))}</div>
        ${de}
      `,U.classList.remove("hidden");let ke=U.offsetWidth||180,we=x.getBoundingClientRect().top-ae.top+8,he=G+12,Se=he+ke>ae.width-8?Math.max(8,G-ke-12):he;U.style.top=`${Math.round(we)}px`,U.style.left=`${Math.round(Se)}px`}else U.classList.add("hidden")},V=()=>{b.classList.add("hidden"),O.classList.add("hidden"),U.classList.add("hidden")},q=(F,X=.5)=>{let te=Math.max(6e4,g-l),ae=lt-Xe,pe=Math.min(te,6e4),G=Math.max(pe,Math.min(te,ae*F)),re=Xe+ae*X-G*X,Y=re+G;re<l&&(re=l,Y=Math.min(g,re+G)),Y>g&&(Y=g,re=Math.max(l,Y-G)),Xe=re,lt=Y,p()},m=()=>{Xe=l,lt=g,p()},D=e.querySelector("#tlToggleArchivedBtn");D&&(D.onclick=()=>s.onToggleIncludeArchived()),e.querySelectorAll("[data-tl-range]").forEach(F=>{F.onclick=()=>{let X=F.dataset.tlRange;X&&X!==s.rangePreset&&s.onChangeRangePreset(X)}}),e.querySelectorAll("[data-series-toggle]").forEach(F=>{F.onclick=()=>{let X=F.dataset.seriesToggle;an.has(X)?(an.delete(X),F.classList.remove("is-hidden")):(an.add(X),F.classList.add("is-hidden")),H()}}),e.querySelectorAll("[data-chart-mode]").forEach(F=>{F.onclick=()=>{bt=F.dataset.chartMode||"full",e.querySelectorAll("[data-chart-mode]").forEach(X=>X.classList.toggle("active",X===F)),x.classList.toggle("is-mini",bt==="mini"),x.classList.toggle("is-collapsed",bt==="collapsed"),p()}}),e.querySelector("#tlZoomInBtn").onclick=()=>q(.6),e.querySelector("#tlZoomOutBtn").onclick=()=>q(1.65),e.querySelector("#tlZoomResetBtn").onclick=()=>m(),w.ondblclick=()=>m();let P=null,_=0,ee=0;w.onmousedown=F=>{P=F.clientX,_=Xe,ee=lt;let X=ae=>{if(P===null)return;let pe=Math.max(1,w.clientWidth),G=ae.clientX-P,Q=ee-_,re=-(G/pe)*Q,Y=_+re,ie=ee+re;Y<l&&(Y=l,ie=l+Q),ie>g&&(ie=g,Y=Math.max(l,g-Q)),Xe=Y,lt=ie,p()},te=()=>{P=null,window.removeEventListener("mousemove",X),window.removeEventListener("mouseup",te)};window.addEventListener("mousemove",X),window.addEventListener("mouseup",te)};let se=(F,X)=>{if(X&&!F.ctrlKey&&!F.metaKey)return;F.preventDefault();let te=S(),ae=te.width>0?Math.max(0,Math.min(1,(F.clientX-te.left)/te.width)):.5;q(F.deltaY>0?1.35:.74,ae)};if(w.addEventListener("wheel",F=>se(F,!1),{passive:!1}),N.addEventListener("wheel",F=>se(F,!0),{passive:!1}),I.onmousemove=F=>k(F.clientX,!0),C.onmousemove=F=>k(F.clientX,!1),N.onmouseleave=()=>V(),W.onclick=F=>{let X=F.target.closest(".gantt-row");X&&X.dataset.taskId&&s.onSelectTask(Number(X.dataset.taskId))},C.onscroll=()=>{_s=C.scrollTop,i.length>Vs&&d()},p(),C.scrollTop=_s,i.length>Vs&&_s>0&&d(),typeof ResizeObserver<"u"){let F=Math.floor(w.clientWidth);Nn=new ResizeObserver(()=>{let X=Math.floor(w.clientWidth);X>0&&Math.abs(X-F)>=6&&(F=X,p())}),Nn.observe(w)}}var ti="agentboard.workflow.nodes.v1",cs="agentboard.workflow.clipboard.v1",Wt=null,zs=new Set,Xo=!1;function Gt(e){return JSON.parse(JSON.stringify(e))}function nl(e){if(!e||typeof e!="object")return!1;let t=e;return t.type===ti&&t.version===1&&Array.isArray(t.steps)&&t.steps.length>0}function Ks(){for(let e of zs)try{e()}catch{}}function ni(e){if(zs.add(e),!Xo&&typeof window<"u"){Xo=!0;try{window.addEventListener("storage",t=>{t.key===cs&&(Wt=si(),Ks())})}catch{}}return()=>{zs.delete(e)}}function si(){try{let e=window.localStorage.getItem(cs);if(!e)return null;let t=JSON.parse(e);return nl(t)?t:null}catch{return null}}function Un(){if(Wt)return Wt;let e=si();return e&&(Wt=e),Wt}function ai(){Wt=null;try{window.localStorage.removeItem(cs)}catch{}Ks()}function oi(e){Wt=Gt(e);try{window.localStorage.setItem(cs,JSON.stringify(Wt))}catch{}try{typeof navigator<"u"&&navigator.clipboard&&typeof navigator.clipboard.writeText=="function"&&navigator.clipboard.writeText(JSON.stringify(Wt,null,2)).catch(()=>{})}catch{}Ks()}function sl(e){let t=[],n=(s,o,i,r)=>{let l=(o||"").trim();l&&t.push({edgeKind:s,target:l,branchName:i,exitName:r})};n("next",e.next),n("onApprove",e.onApprove),n("onReject",e.onReject),n("onPass",e.onPass),n("onFail",e.onFail),n("onMergeFail",e.onMergeFail),n("onMaxIterations",e.onMaxIterations);for(let s of e.branches||[])n("decisionBranch",s.target,s.name);for(let[s,o]of Object.entries(e.exits||{}))n("subflowExit",o,void 0,s);return t}function al(e){let t=new Set,n=JSON.stringify(e),s=/\{\{\s*inputs\.([a-zA-Z0-9_-]+)/g,o;for(;(o=s.exec(n))!==null;)t.add(o[1]);let i=r=>{if(!r)return;let l=/\binputs\.([a-zA-Z0-9_-]+)/g,g;for(;(g=l.exec(r))!==null;)t.add(g[1])};for(let r of e){i(r.when);for(let l of r.parallelBranches||[])i(l.when)}return t}function Gs(e,t,n){let s=new Set(t),o=(e.steps||[]).filter(E=>s.has(E.id));if(o.length===0)return null;let i=new Map,r=new Map;for(let E of o)i.set(E.id,0),r.set(E.id,[]);let l=[];for(let E of o)for(let I of sl(E))s.has(I.target)?I.target!==E.id&&(r.get(E.id).push(I.target),i.set(I.target,(i.get(I.target)||0)+1)):hn(I.target)||l.push({fromStepId:E.id,edgeKind:I.edgeKind,branchName:I.branchName,exitName:I.exitName,originalTarget:I.target});let g=o.filter(E=>(i.get(E.id)||0)===0).map(E=>E.id),u=[],c=[...g],f=new Set(c),h=new Map(i);for(;c.length>0;){let E=c.shift();u.push(E);for(let I of r.get(E)||[]){let w=(h.get(I)||1)-1;h.set(I,w),w<=0&&!f.has(I)&&(f.add(I),c.push(I))}}for(let E of o)f.has(E.id)||u.push(E.id);let v=new Map(o.map(E=>[E.id,E])),L=u.map(E=>Gt(v.get(E))),N=al(L),x={};for(let E of N)e.inputs&&e.inputs[E]&&(x[E]=Gt(e.inputs[E]));return{type:ti,version:1,copiedAtUtc:new Date().toISOString(),sourceWorkflowRef:n||e.id||"draft",steps:L,referencedInputs:x,entryStepIds:g.length>0?g:[L[0].id],danglingEdges:l}}function Zo(e){return e.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}function ei(e,t){if(t[e])return t[e];let n=e.indexOf("/");if(n>0){let s=e.slice(0,n);if(t[s])return`${t[s]}${e.slice(n)}`}return e}function ii(e,t){let n=Object.keys(t).filter(r=>t[r]!==r);if(n.length===0)return e;n.sort((r,l)=>l.length-r.length);let s=new RegExp(`(\\{\\{\\s*steps\\.)(${n.map(Zo).join("|")})(\\.|\\/|\\s*\\}\\})`,"g"),o=new RegExp(`(\\bsteps\\.)(${n.map(Zo).join("|")})(\\.|\\/)`,"g"),i=(r,l)=>{if(typeof r=="string"){let g=r.replace(s,(u,c,f,h)=>`${c}${t[f]||f}${h}`);return l==="expression"&&(g=g.replace(o,(u,c,f,h)=>`${c}${t[f]||f}${h}`)),g}if(Array.isArray(r))return l==="stepIds"?r.map(g=>typeof g=="string"?ei(g,t):i(g)):r.map(g=>i(g));if(r&&typeof r=="object"){let g={};for(let[u,c]of Object.entries(r))u==="againstStepId"&&typeof c=="string"?g[u]=ei(c,t):g[u]=i(c,u);return g}return r};return i(e)}function ol(e,t){let n=e.replace(/[^a-zA-Z0-9_-]/g,"_")||"step";if(!t.has(n))return t.add(n),n;let s=n.replace(/_\d+$/,""),o=2;for(;t.has(`${s}_${o}`);)o++;let i=`${s}_${o}`;return t.add(i),i}function ri(e,t,n={}){let s=Gt(e);s.steps=s.steps||[],s.inputs=s.inputs||{};let o=new Set(s.steps.map(I=>I.id)),i=new Set(o),r=new Set(t.steps.map(I=>I.id)),l={};for(let I of t.steps)l[I.id]=ol(I.id,i);let g={},u=(I,w,A,M,C)=>{let W=g[I]||[];W.push({fromStepId:I,edgeKind:w,branchName:M,exitName:C,originalTarget:A,suggestedTarget:o.has(A)?A:void 0}),g[I]=W},c=(I,w,A,M,C)=>{let W=(A||"").trim();if(W){if(hn(W))return W;if(r.has(W))return l[W];u(I,w,W,M,C)}},f=[];for(let I of t.steps){let w=ii(Gt(I),l),A=l[I.id];if(w.id=A,w.next&&(w.next=c(A,"next",w.next)),w.onApprove&&(w.onApprove=c(A,"onApprove",w.onApprove)),w.onReject&&(w.onReject=c(A,"onReject",w.onReject)),w.onPass&&(w.onPass=c(A,"onPass",w.onPass)),w.onFail&&(w.onFail=c(A,"onFail",w.onFail)),w.onMergeFail&&(w.onMergeFail=c(A,"onMergeFail",w.onMergeFail)),w.onMaxIterations&&(w.onMaxIterations=c(A,"onMaxIterations",w.onMaxIterations)),Array.isArray(w.branches)&&(w.branches=w.branches.map(M=>({...M,target:c(A,"decisionBranch",M.target,M.name)||""}))),w.exits&&typeof w.exits=="object"){let M={};for(let[C,W]of Object.entries(w.exits)){let b=c(A,"subflowExit",W,void 0,C);b&&(M[C]=b)}w.exits=M}f.push(w)}let h=null,v=t.entryStepIds[0]?l[t.entryStepIds[0]]:f[0]?.id;if(n.anchorStepId&&v){let I=s.steps.find(w=>w.id===n.anchorStepId);if(I){let w=wt(I.kind);w==="agent"||w==="parallel"?(I.next=v,h=I.id):w==="approval"?(I.onApprove=v,h=I.id):(w==="verify"||w==="publish")&&(I.onPass=v,h=I.id)}}s.steps.push(...f),!s.entry&&v&&(s.entry=v);let L=[];for(let[I,w]of Object.entries(t.referencedInputs||{}))s.inputs[I]||(s.inputs[I]=Gt(w),L.push(I));let N=Object.entries(l).filter(([I,w])=>I!==w).length,x=Object.values(g).reduce((I,w)=>I+w.length,0),E=[`已粘贴 ${f.length} 个节点`];return N>0&&E.push(`重命名 ${N} 个冲突 ID`),L.length>0&&E.push(`自动导入 ${L.length} 个 inputs`),h&&E.push(`已接在 ${h} 后`),x>0&&E.push(`${x} 条外部悬空边待连线`),{nextDef:s,pastedStepIds:f.map(I=>I.id),renamedMap:l,importedInputNames:L,danglingByStep:g,anchoredFrom:h,summary:E.join(" · ")}}function li(e,t,n,s){let o=Gs(e,t,e.id);if(!o||o.steps.length===0)return null;let i=new Set(o.steps.map(u=>u.id)),r=[],l=u=>{let c=u.toLowerCase().replace(/[^a-z0-9_-]/g,"_")||"done";return r.includes(c)||r.push(c),c},g=Gt(o.steps).map(u=>{let c=(f,h,v)=>{let L=(h||"").trim();return L?i.has(L)||hn(L)?L:l(v||(f==="onFail"||f==="onReject"?"fail":"done")):void 0};if(u.next&&(u.next=c("next",u.next)),u.onApprove&&(u.onApprove=c("onApprove",u.onApprove)),u.onReject&&(u.onReject=c("onReject",u.onReject)),u.onPass&&(u.onPass=c("onPass",u.onPass)),u.onFail&&(u.onFail=c("onFail",u.onFail)),u.onMergeFail&&(u.onMergeFail=c("onMergeFail",u.onMergeFail)),u.onMaxIterations&&(u.onMaxIterations=c("onMaxIterations",u.onMaxIterations)),u.exits&&typeof u.exits=="object"){let f={};for(let[h,v]of Object.entries(u.exits)){let L=c("subflowExit",v,h);L&&(f[h]=L)}u.exits=f}return Array.isArray(u.branches)&&(u.branches=u.branches.map(f=>{let h={...f,target:c("decisionBranch",f.target,f.name)||l(f.name||"done")};return delete h.startsNewRound,h})),u});return r.length===0&&r.push("done"),{schemaVersion:1,id:n,name:s||n,description:`从 ${e.id||"workflow"} 提取的子流程`,kind:"subflow",entry:o.entryStepIds[0]||g[0].id,maxTotalSteps:25,inputs:o.referencedInputs,exits:r,steps:g}}function di(e,t,n){let s=n.trim();if(!s||s===t)return e;let o={[t]:s},i=ii(Gt(e),o);i.entry===t&&(i.entry=s),i.budgets?.onBudgetExceeded===t&&(i.budgets={...i.budgets,onBudgetExceeded:s});for(let r of i.steps||[]){if(r.id===t&&(r.id=s),r.next===t&&(r.next=s),r.onApprove===t&&(r.onApprove=s),r.onReject===t&&(r.onReject=s),r.onPass===t&&(r.onPass=s),r.onFail===t&&(r.onFail=s),r.onMergeFail===t&&(r.onMergeFail=s),r.onMaxIterations===t&&(r.onMaxIterations=s),Array.isArray(r.branches))for(let l of r.branches)l.target===t&&(l.target=s);if(r.exits)for(let l of Object.keys(r.exits))r.exits[l]===t&&(r.exits[l]=s)}return i}var il=[["artifact_exists","artifact_exists (产物存在)"],["required_outputs","required_outputs (必填产物)"],["verdict","verdict (审阅结论)"],["reviewer_independent","reviewer_independent (独立审阅)"],["test_passed","test_passed (测试通过)"],["workspace_clean","workspace_clean (工作区干净)"],["has_changes","has_changes (存在有效改动)"],["scope_compliant","scope_compliant (范围合规)"],["expression","expression (安全表达式)"]];function ot(e){return e?e.trim().replace(/([a-z0-9])([A-Z])/g,"$1_$2").replace(/-/g,"_").toLowerCase():""}var Oe=(e,t)=>e.map(([n,s])=>`<option value="${a(n)}"${t===n?" selected":""}>${a(s)}</option>`).join(""),Je=(e,t,n,s,o={})=>`<label class="field"><span>${e}</span><input id="${t}" type="${o.type||"text"}"${o.cls?` class="${o.cls}"`:""} value="${a(String(n))}"${o.ph?` placeholder="${a(o.ph)}"`:""}${o.min!==void 0?` min="${o.min}"`:""}${o.max!==void 0?` max="${o.max}"`:""}${s?" disabled":""}/></label>`,qe=(e,t,n,s,o="")=>`<label class="field"><span>${e}</span><select${t?` id="${t}"`:""}${o?` ${o}`:""}${s?" disabled":""}>${n}</select></label>`;function Pt(e,t,n){let s=(t||"").trim(),o=[["","— 未连接 —"]],i=new Set(["","$escalate","$fail"]);for(let r of e.steps||[])r.id!==n&&(i.add(r.id),o.push([r.id,r.title?`${r.id} (${r.title})`:r.id]));if(e.kind?.toLowerCase()==="subflow")for(let r of e.exits||[])i.add(r),o.push([r,`出口: ${r}`]);return o.push(["$escalate","$escalate (人工介入)"],["$fail","$fail (失败终止)"]),s&&!i.has(s)&&o.push([s,`${s} (未定义)`]),Oe(o,s)}function ci(e){let t=e.trim();if(t){if(/^\d+(\.\d+)?$/.test(t)){let n=Number(t);if(Number.isFinite(n))return n}return t}}function ui(e,t,n,s){let o=e||[],i=o.map(g=>`<span class="wf-skill-tag"><span>${a(g)}</span>${n?"":`<button type="button" class="wf-tag-x" data-rm-skill="${a(g)}" data-skill-prefix="${s}">×</button>`}</span>`).join(""),r=t.filter(g=>!o.includes(g.canonicalRef)&&!o.includes(g.bareId)),l=!n&&o.length<8?`<select class="wf-mini-select" data-add-skill="${s}"><option value="">+ 添加 Skill (${o.length}/8)…</option>${r.map(g=>`<option value="${a(g.canonicalRef)}">[${a(g.layer)}] ${a(g.name||g.bareId)} (${(g.byteLength/1024).toFixed(1)}KB)</option>`).join("")}</select><div class="wf-insp-row" style="margin-top:3px;"><input type="text" class="mono" data-add-custom-skill-input="${s}" placeholder="或输入动态模板如 {{inputs.skill}}" /><button type="button" class="btn btn-xs" data-add-custom-skill-btn="${s}">+ 模板</button></div>`:"";return`<div class="wf-skill-picker"><div class="wf-skill-chips">${i||'<span class="text-faint" style="font-size:11px;">未挂载 Skill</span>'}</div>${l}</div>`}function pi(e,t,n){let s=e||{},o=t?" disabled":"";return`<div class="wf-insp-subbox"><label class="checkbox-inline"><input id="${n}KnowEnabled" type="checkbox"${s.enabled?" checked":""}${o}/><strong>启用仓库经验注入 (knowledge)</strong></label>`+(s.enabled?'<div class="wf-insp-row" style="margin-top:6px;">'+qe("模式 (mode)",`${n}KnowMode`,Oe([["","search (默认检索)"],["search","search (动态检索)"],["pinned","pinned (固定前缀缓存)"]],ot(s.mode)),t)+qe("范围 (scope)",`${n}KnowScope`,Oe([["","repo (默认仓库)"],["repo","repo (仅仓库)"],["task","task (仅任务)"],["task_first","task_first (任务优先)"]],ot(s.scope)),t)+'</div><div class="wf-insp-row">'+qe("来源 (sourceKind)",`${n}KnowSource`,Oe(["all","lesson","task","audit","workflow"].map(i=>[i,i]),s.sourceKind||"all"),t)+Je("分类 (category)",`${n}KnowCategory`,s.category||"",t,{cls:"mono",ph:"如 architecture"})+'</div><div class="wf-insp-row">'+Je("条数",`${n}KnowMaxItems`,s.maxItems??5,t,{type:"number",min:1,max:20})+Je("字节",`${n}KnowMaxBytes`,s.maxBytes??2048,t,{type:"number",min:256,max:16384})+"</div>"+Je("查询词 (query)",`${n}KnowQuery`,s.query||"",t,{ph:"默认按任务标题检索"}):"")+"</div>"}function Js(e,t,n){let s=t?" disabled":"",o=e.map((i,r)=>{let l=ot(i.kind||"artifact_exists")||"artifact_exists",g="";if(l==="artifact_exists")g=`<input type="text" class="mono" data-ck-field="artifactPath" data-ck-idx="${r}" value="${a(i.artifactPath||"")}" placeholder="artifactPath (如 plan.md)"${s}/><div class="wf-insp-row"><select data-ck-field="pathScope" data-ck-idx="${r}"${s}>${Oe([["","scope: storage"],["workspace","workspace"],["auto","auto"]],ot(i.pathScope))}</select><label class="checkbox-inline"><input type="checkbox" data-ck-field="nonEmpty" data-ck-idx="${r}"${i.nonEmpty?" checked":""}${s}/>非空</label></div><div class="wf-insp-row"><input type="number" min="0" data-ck-field="minBytes" data-ck-idx="${r}" value="${a(i.minBytes!=null?String(i.minBytes):"")}" placeholder="minBytes (可选)"${s}/><input type="number" min="1" data-ck-field="maxBytes" data-ck-idx="${r}" value="${a(i.maxBytes!=null?String(i.maxBytes):"")}" placeholder="maxBytes (防膨胀上限)"${s}/></div>`;else if(l==="verdict")g=`<input type="text" class="mono" data-ck-field="artifactPath" data-ck-idx="${r}" value="${a(i.artifactPath||"")}" placeholder="产物路径 (可选)"${s}/><div class="wf-insp-row"><input type="text" data-ck-field="passValues" data-ck-idx="${r}" value="${a((i.passValues||[]).join(","))}" placeholder="passValues"${s}/><input type="text" data-ck-field="failValues" data-ck-idx="${r}" value="${a((i.failValues||[]).join(","))}" placeholder="failValues"${s}/></div>`;else if(l==="reviewer_independent"){let u=i.requireCandidateMatchMode!=null?String(i.requireCandidateMatchMode).toLowerCase():"";g=`<input type="text" class="mono" data-ck-field="againstStepId" data-ck-idx="${r}" value="${a(i.againstStepId||"")}" placeholder="againstStepId (如 implement)"${s}/><input type="text" class="mono" data-ck-field="stepIds" data-ck-idx="${r}" value="${a((i.stepIds||[]).join(", "))}" placeholder="stepIds 逗号分隔 (如 dual_review/a, dual_review/b)"${s}/><div class="wf-insp-row"><label class="checkbox-inline"><input type="checkbox" data-ck-field="requireDistinctReviewers" data-ck-idx="${r}"${i.requireDistinctReviewers!==!1?" checked":""}${s}/>多审阅者互异</label><select data-ck-field="requireCandidateMatchMode" data-ck-idx="${r}"${s}>${Oe([["","候选指纹: 默认"],["auto","auto"],["true","true (强制匹配)"],["false","false (不要求)"]],u)}</select></div>`}else l==="test_passed"?g=`<input type="text" data-ck-field="verifyPreset" data-ck-idx="${r}" value="${a(i.verifyPreset||"")}" placeholder="verifyPreset (默认 default)"${s}/>`:l==="expression"&&(g=`<input type="text" class="mono" data-ck-field="expression" data-ck-idx="${r}" value="${a(i.expression||"")}" placeholder="安全布尔表达式"${s}/>`);return`<div class="wf-check-card" data-ck-group="${n}"><div class="wf-insp-row"><select data-ck-field="kind" data-ck-idx="${r}"${s}>${Oe(il,l)}</select>${t?"":`<button type="button" class="btn btn-ghost btn-xs" data-ck-rm="${r}" data-ck-group="${n}">✕</button>`}</div>${g}</div>`}).join("");return`<div class="wf-checks-list" data-ck-container="${n}">${o||'<div class="text-faint" style="font-size:11px;">尚未配置检查项</div>'}${t?"":`<button type="button" class="btn btn-xs" data-ck-add="${n}">+ 添加确定性检查</button>`}</div>`}function mi(e){let t=[],n=()=>{for(let u of t)try{u.destroy()}catch{}t=[]},s=(u,c,f,h,v)=>{let L=u.querySelector(`[data-ck-container="${c}"]`);L&&(L.querySelector(`[data-ck-add="${c}"]`)?.addEventListener("click",()=>{v.onMutate(N=>h(N,[...f(N),{kind:"artifact_exists",artifactPath:"",nonEmpty:!0}]))}),L.querySelectorAll(`[data-ck-rm][data-ck-group="${c}"]`).forEach(N=>{N.onclick=()=>{let x=Number(N.dataset.ckRm);v.onMutate(E=>h(E,f(E).filter((I,w)=>w!==x)))}}),L.querySelectorAll("[data-ck-field]").forEach(N=>{N.onchange=()=>{let x=Number(N.dataset.ckIdx),E=N.dataset.ckField;v.onMutate(I=>{let w=[...f(I)];if(E==="kind"){let A=N.value.trim()||"artifact_exists";w[x]=A==="artifact_exists"?{kind:A,artifactPath:"",nonEmpty:!0}:{kind:A}}else{let A={...w[x]||{kind:"artifact_exists"}};if(E==="nonEmpty")A.nonEmpty=N.checked;else if(E==="requireDistinctReviewers")A.requireDistinctReviewers=N.checked;else if(E==="minBytes"||E==="maxBytes"){let M=N.value.trim(),C=M===""?void 0:Number(M);A[E]=C!==void 0&&Number.isFinite(C)&&C>=0?Math.floor(C):void 0}else if(E==="passValues"||E==="failValues"||E==="stepIds"){let M=N.value.split(",").map(C=>C.trim()).filter(Boolean);A[E]=M.length>0?M:void 0}else A[E]=N.value.trim()||void 0;w[x]=A}h(I,w)})}}))},o=(u,c,f,h,v,L)=>{if(v.readOnly){c&&(c.innerHTML=`<div class="mono text-muted" style="font-size:11.5px;">${a(h||"继承默认模型")}</div>`);return}u&&Ut(u,v.boardState,{adapterName:f||"auto",model:h||""},{onSelectTier:N=>L(N),onOpenTierConfig:v.onOpenUserTierConfig}),c&&t.push(ft(c,{transport:v.transport,boardState:v.boardState,adapterName:f||v.boardState?.config?.defaultAdapter||"antigravity",value:h||"",allowEmpty:!0,emptyLabel:"继承默认 / 不指定",includeTierOptions:!0,allowCustom:!0,allowSaveCustom:!1,onChange:N=>L(N||void 0)}))},i=(u,c,f,h)=>{e.querySelector(`#${u}KnowEnabled`)?.addEventListener("change",L=>{let N=L.target.checked;h.onMutate(x=>{f(x,N?{...c(x)||{},enabled:!0}:void 0)})});let v=(L,N)=>{let x=e.querySelector(`#${u}${L}`);x&&(x.onchange=()=>h.onMutate(E=>{let I={...c(E)||{},enabled:!0};N(I,x.value),f(E,I)}))};v("KnowMode",(L,N)=>{L.mode=N||void 0}),v("KnowScope",(L,N)=>{L.scope=N||void 0}),v("KnowSource",(L,N)=>{L.sourceKind=N||void 0}),v("KnowCategory",(L,N)=>{L.category=N.trim()||void 0}),v("KnowMaxItems",(L,N)=>{let x=Number(N);L.maxItems=Number.isFinite(x)&&x>=1?Math.floor(x):5}),v("KnowMaxBytes",(L,N)=>{let x=Number(N);L.maxBytes=Number.isFinite(x)&&x>=256?Math.floor(x):2048}),v("KnowQuery",(L,N)=>{L.query=N.trim()||void 0})},r=u=>{let{def:c,readOnly:f,skills:h,schema:v}=u,L=f?" disabled":"",N=c.defaults||{},x=N.knowledge||{},E=c.contextPrefix||{},I=c.budgets||{},w=(c.kind||"").toLowerCase()==="subflow",A=Object.entries(c.inputs||{}),M=c.exits||[],C=v?.availableAdapters?.length?v.availableAdapters:(u.boardState?.adapters||[]).map($=>$.name),W=v?.verifyPresets?.length?v.verifyPresets:u.boardState?.config?.verifyPresets||["default","affected","fast","docs-only"],b=(c.steps||[]).some($=>wt($.kind)==="verify"&&($.verifyMode==="Command"||($.mode||"").toLowerCase()==="command"));if(e.innerHTML=`<div class="wf-insp-head"><div><strong>流程属性</strong><span class="text-faint" style="margin-left:6px;">${c.steps?.length||0} 步骤</span></div><div class="action-bar">${f?'<button type="button" class="btn btn-primary btn-xs" id="wfInspForkBtn">派生副本编辑</button>':""}${u.onCloseSheet?'<button type="button" class="btn btn-xs wf-sheet-back-btn" id="wfInspBackBtn">← 返回画布</button>':""}</div></div><div class="wf-insp-body">`+(f?'<div class="banner banner-info" style="font-size:11.5px;">内置模板只读。可多选节点复制，或点击「派生副本编辑」。</div>':"")+(b?'<div class="banner banner-warn" style="font-size:11.5px;">⚠ 含 <code>verify(command)</code>：MCP 禁止保存，仅限 Web 看板人工授信保存。</div>':"")+'<div class="wf-insp-sec"><div class="wf-insp-sec-title">基本信息</div>'+Je("名称","wfMetaName",c.name||"",f)+`<div class="wf-insp-row">${Je("流程 ID","wfMetaId",c.id||"",f,{cls:"mono"})}${qe("类型","wfMetaKind",Oe([["workflow","主流程 (workflow)"],["subflow","子流程 (subflow)"]],(c.kind||"workflow").toLowerCase()),f)}</div><div class="wf-insp-row">${qe("入口步骤","wfMetaEntry",Oe((c.steps||[]).map($=>[$.id,$.id]),c.entry||""),f)}${Je("最大步数","wfMetaMaxSteps",c.maxTotalSteps??50,f,{type:"number",min:1,max:1e3})}</div><label class="field"><span>描述</span><textarea id="wfMetaDesc" rows="2"${L}>${a(c.description||"")}</textarea></label></div>`+(w?"":`<div class="wf-insp-sec"><div class="wf-insp-sec-title">运行预算控制 (budgets)</div><div class="wf-insp-row">${Je("最大 Token（数字或 {{inputs.*}}）","wfBudgetTokens",I.maxTotalTokens??"",f,{cls:"mono",ph:"如 300000 或 {{inputs.maxTokens}}"})}${Je("最大估算成本 USD","wfBudgetCost",I.maxEstimatedCostUsd??"",f,{cls:"mono",ph:"如 2.5 或 {{inputs.maxCost}}"})}</div>`+qe("超预算跳转 (onBudgetExceeded)","wfBudgetExceeded",Pt(c,I.onBudgetExceeded),f)+"</div>")+`<div class="wf-insp-sec"><div class="wf-insp-sec-title">稳定前缀注入 (contextPrefix · Prompt Cache)</div><label class="field"><span>文件列表（逗号或换行分隔，最多 5 个仓内相对路径）</span><textarea id="wfCtxPrefixFiles" rows="2" class="mono" style="font-size:11px;" placeholder="AGENTS.md, docs/spec.md"${L}>${a((E.files||[]).join(`
`))}</textarea></label><div class="wf-insp-row">${Je("最大字节 (maxBytes)","wfCtxPrefixMaxBytes",E.maxBytes??"",f,{type:"number",min:256,max:32768,ph:"默认 6144"})}<label class="checkbox-inline" style="margin-top:14px;"><input id="wfCtxPrefixHint" type="checkbox"${E.includeMissingHint?" checked":""}${L}/>缺失文件提示</label></div></div><div class="wf-insp-sec"><div class="wf-insp-sec-title">默认运行配置 (defaults)</div><div id="wfDefTierHost"></div><div id="wfDefModelHost" style="margin-top:6px;"></div><div class="wf-insp-row" style="margin-top:6px;">${qe("默认 Adapter","wfDefAdapter",Oe([["","自动"],...C.map($=>[$,$])],N.adapter||""),f)}${qe("VerifyPreset","wfDefVerifyPreset",Oe([["","默认"],...W.map($=>[$,$])],N.verifyPreset||""),f)}</div><div class="wf-insp-row">${qe("Workspace","wfDefWorkspace",Oe([["","未指定"],["inherit","inherit"],["read_only","read_only"],["isolated","isolated"]],ot(N.workspace)),f)}${qe("Session","wfDefSession",Oe([["","未指定"],["reuse","reuse"],["fresh","fresh"]],ot(N.session)),f)}</div><div class="field" style="margin-top:6px;"><span>默认 Skills（冻结在稳定前缀区）</span>${ui(N.skills||[],h,f,"defaults")}</div>`+pi(x,f,"wfDef")+`</div><div class="wf-insp-sec"><div class="wf-insp-sec-head"><span class="wf-insp-sec-title">输入参数 (inputs)</span>${f?"":'<button type="button" class="btn btn-xs" id="wfAddInputBtn">+ 新增</button>'}</div><div class="wf-kv-list">`+(A.length===0?'<div class="text-faint" style="font-size:11px;">暂无 inputs</div>':A.map(([$,B])=>`<div class="wf-kv-card" data-input-name="${a($)}"><div class="wf-insp-row"><input type="text" class="mono" data-in-rename="${a($)}" value="${a($)}" style="max-width:110px;font-size:11.5px;font-weight:600;"${L}/><select data-in-field="type"${L}>${Oe([["string","string"],["boolean","boolean"],["number","number"]],B.type||"string")}</select><label class="checkbox-inline"><input type="checkbox" data-in-field="required"${B.required?" checked":""}${L}/>必填</label>${f?"":`<button type="button" class="btn btn-ghost btn-xs" data-rm-input="${a($)}">✕</button>`}</div><div class="wf-insp-row"><input type="text" data-in-field="default" value="${a(B.default??"")}" placeholder="默认值"${L}/><input type="text" data-in-field="description" value="${a(B.description||"")}" placeholder="说明"${L}/></div></div>`).join(""))+"</div></div>"+(w?`<div class="wf-insp-sec"><div class="wf-insp-sec-head"><span class="wf-insp-sec-title">子流程出口 (exits)</span>${f?"":'<button type="button" class="btn btn-xs" id="wfAddExitBtn">+ 出口</button>'}</div><div class="wf-skill-chips">${M.map($=>`<span class="wf-skill-tag mono">${a($)}${f?"":`<button type="button" class="wf-tag-x" data-rm-exit="${a($)}">×</button>`}</span>`).join("")||'<span class="text-faint" style="font-size:11px;">暂无出口</span>'}</div></div>`:"")+"</div>",e.querySelector("#wfInspForkBtn")?.addEventListener("click",()=>u.onForkWorkflow()),e.querySelector("#wfInspBackBtn")?.addEventListener("click",()=>u.onCloseSheet?.()),o(e.querySelector("#wfDefTierHost"),e.querySelector("#wfDefModelHost"),N.adapter||"",N.model||"",u,$=>{u.onMutate(B=>{B.defaults={...B.defaults||{},model:$}})}),f)return;let O=($,B)=>{let S=e.querySelector(`#${$}`);S&&(S.onchange=()=>u.onMutate(T=>B(T,S.value)))},U=$=>{$.budgets&&$.budgets.maxTotalTokens==null&&$.budgets.maxEstimatedCostUsd==null&&!$.budgets.onBudgetExceeded&&($.budgets=void 0)},z=$=>{$.contextPrefix&&(!$.contextPrefix.files||$.contextPrefix.files.length===0)&&$.contextPrefix.maxBytes==null&&!$.contextPrefix.includeMissingHint&&($.contextPrefix=void 0)};O("wfMetaName",($,B)=>{$.name=B.trim()}),O("wfMetaId",($,B)=>{B.trim()&&($.id=B.trim())}),O("wfMetaKind",($,B)=>{$.kind=B,B==="subflow"&&((!$.exits||$.exits.length===0)&&($.exits=["done"]),$.budgets=void 0)}),O("wfMetaEntry",($,B)=>{$.entry=B}),O("wfMetaMaxSteps",($,B)=>{let S=Number(B);$.maxTotalSteps=Number.isFinite(S)&&S>0?S:50}),O("wfMetaDesc",($,B)=>{$.description=B.trim()}),O("wfBudgetTokens",($,B)=>{$.budgets={...$.budgets||{},maxTotalTokens:ci(B)??null},U($)}),O("wfBudgetCost",($,B)=>{$.budgets={...$.budgets||{},maxEstimatedCostUsd:ci(B)??null},U($)}),O("wfBudgetExceeded",($,B)=>{$.budgets={...$.budgets||{},onBudgetExceeded:B.trim()||void 0},U($)}),O("wfCtxPrefixFiles",($,B)=>{let S=B.split(/[\n,]/).map(T=>T.trim()).filter(Boolean).slice(0,5);$.contextPrefix={...$.contextPrefix||{},files:S},z($)}),O("wfCtxPrefixMaxBytes",($,B)=>{let S=B.trim()===""?void 0:Number(B);$.contextPrefix={...$.contextPrefix||{},maxBytes:S!==void 0&&Number.isFinite(S)?Math.floor(S):void 0},z($)}),e.querySelector("#wfCtxPrefixHint")?.addEventListener("change",$=>{let B=$.target.checked;u.onMutate(S=>{S.contextPrefix={...S.contextPrefix||{},includeMissingHint:B||void 0},z(S)})}),O("wfDefAdapter",($,B)=>{$.defaults={...$.defaults||{},adapter:B||void 0}}),O("wfDefVerifyPreset",($,B)=>{$.defaults={...$.defaults||{},verifyPreset:B||void 0}}),O("wfDefWorkspace",($,B)=>{$.defaults={...$.defaults||{},workspace:B||void 0}}),O("wfDefSession",($,B)=>{$.defaults={...$.defaults||{},session:B||void 0}}),i("wfDef",$=>$.defaults?.knowledge,($,B)=>{$.defaults={...$.defaults||{},knowledge:B}},u);let K=$=>{let B=$.trim();B&&u.onMutate(S=>{let T=[...S.defaults?.skills||[]];!T.includes(B)&&T.length<8&&T.push(B),S.defaults={...S.defaults||{},skills:T}})};e.querySelector('[data-add-skill="defaults"]')?.addEventListener("change",$=>{K($.target.value)}),e.querySelector('[data-add-custom-skill-btn="defaults"]')?.addEventListener("click",()=>{let $=e.querySelector('[data-add-custom-skill-input="defaults"]');$?.value.trim()&&K($.value)}),e.querySelectorAll('[data-rm-skill][data-skill-prefix="defaults"]').forEach($=>{$.onclick=()=>u.onMutate(B=>{B.defaults={...B.defaults||{},skills:(B.defaults?.skills||[]).filter(S=>S!==$.dataset.rmSkill)}})}),e.querySelector("#wfAddInputBtn")?.addEventListener("click",()=>{u.onMutate($=>{$.inputs=$.inputs||{};let B=Object.keys($.inputs).length+1;for(;$.inputs[`param_${B}`];)B++;$.inputs[`param_${B}`]={type:"string",required:!1,default:"",description:""}})}),e.querySelectorAll("[data-rm-input]").forEach($=>{$.onclick=()=>u.onMutate(B=>{B.inputs&&delete B.inputs[$.dataset.rmInput]})}),e.querySelectorAll("[data-input-name]").forEach($=>{let B=$.dataset.inputName,S=$.querySelector("[data-in-rename]");S&&(S.onchange=()=>{let T=S.value.trim();if(!T||T===B){S.value=B;return}if(!/^[a-zA-Z0-9][a-zA-Z0-9_-]{0,63}$/.test(T)){R("输入参数名仅支持字母、数字、下划线和短横线"),S.value=B;return}if(c.inputs&&c.inputs[T]!==void 0){R(`输入参数 '${T}' 已存在`),S.value=B;return}u.onMutate(y=>{if(!y.inputs||y.inputs[B]===void 0)return;let H={};for(let[d,p]of Object.entries(y.inputs))H[d===B?T:d]=p;y.inputs=H})}),$.querySelectorAll("[data-in-field]").forEach(T=>{T.onchange=()=>u.onMutate(y=>{y.inputs=y.inputs||{};let H={...y.inputs[B]||{type:"string"}},d=T.dataset.inField;d==="required"?H.required=T.checked:d==="default"?H.default=T.value===""?void 0:T.value:d==="type"?H.type=T.value:d==="description"&&(H.description=T.value.trim()||void 0),y.inputs[B]=H})})}),e.querySelector("#wfAddExitBtn")?.addEventListener("click",()=>{u.onMutate($=>{$.exits=[...$.exits||[]];let B=$.exits.length+1;for(;$.exits.includes(`exit_${B}`);)B++;$.exits.push(`exit_${B}`)})}),e.querySelectorAll("[data-rm-exit]").forEach($=>{$.onclick=()=>u.onMutate(B=>{B.exits=(B.exits||[]).filter(S=>S!==$.dataset.rmExit)})})},l=(u,c)=>{let{def:f,readOnly:h,skills:v,schema:L,subflows:N}=u,x=h?" disabled":"",E=wt(c.kind),I=u.danglingByStep[c.id]||[],w=L?.availableAdapters?.length?L.availableAdapters:(u.boardState?.adapters||[]).map(d=>d.name),A=L?.verifyPresets?.length?L.verifyPresets:u.boardState?.config?.verifyPresets||["default","affected","fast","docs-only"],M=L?.checkPresets||[],C=ot(c.verifyMode||c.mode||"test_queue")||"test_queue",W=ot(c.deliverMode||c.mode||"auto")||"auto",b=ot(c.publishMode||c.mode||"push_branch")||"push_branch",O=[...Object.keys(f.inputs||{}).map(d=>`{{inputs.${d}}}`),...(f.steps||[]).filter(d=>d.id!==c.id).slice(0,4).map(d=>`{{steps.${d.id}.summary}}`),"{{task.title}}","{{task.branch}}","{{run.storageDir}}","{{run.round}}","{{run.lastCheckpointId}}"],U=I.length>0?`<div class="banner banner-warn wf-dangling-banner"><div style="font-weight:600;margin-bottom:4px;">⚠ 跨流程粘贴产生 ${I.length} 条悬空出边</div>${I.map((d,p)=>`<div class="wf-dangling-row"><span><code>${a(d.edgeKind)}</code> 原→<code>${a(d.originalTarget)}</code></span><div class="action-bar">${!h&&d.suggestedTarget?`<button type="button" class="btn btn-primary btn-xs" data-dangling-connect="${p}">一键连向 ${a(d.suggestedTarget)}</button>`:""}${h?"":`<button type="button" class="btn btn-ghost btn-xs" data-dangling-dismiss="${p}">忽略</button>`}</div></div>`).join("")}</div>`:"",z=E==="agent"||E==="decision"?`<div class="wf-insp-row" style="margin-top:4px;">${qe("自动注入 Diff (includeDiff)","wfStepIncludeDiff",Oe([["","none (不注入)"],["round","round (本轮增量)"],["cumulative","cumulative (相对基线累计)"]],ot(c.includeDiff)),h)}${Je("Diff 上限字节","wfStepDiffMaxBytes",c.diffMaxBytes??"",h,{type:"number",min:1024,max:65536,ph:"默认 16384"})}</div>`:"",K="";if(E==="agent"){let d=c.outputs||[];K=`<div class="wf-insp-sec"><div class="wf-insp-sec-title">模型与执行环境</div><div id="wfStepTierHost"></div><div id="wfStepModelHost" style="margin-top:6px;"></div><div class="wf-insp-row" style="margin-top:6px;">${qe("Adapter","wfStepAdapter",Oe([["","继承"],...w.map(p=>[p,p])],c.adapter||""),h)}${qe("Workspace","wfStepWorkspace",Oe([["","继承"],["inherit","inherit"],["read_only","read_only"],["isolated","isolated"]],ot(c.workspace)),h)}${qe("Session","wfStepSession",Oe([["","继承"],["reuse","reuse"],["fresh","fresh"]],ot(c.session)),h)}</div><div class="field" style="margin-top:6px;"><span>挂载 Skills（支持 {{inputs.*}} 动态模板）</span>${ui(c.skills||[],v,h,"step")}</div>`+pi(c.knowledge,h,"wfStep")+z+'</div><div class="wf-insp-sec"><div class="wf-insp-sec-title">Prompt 提示词与变量芯片</div>'+(h?"":`<div class="wf-var-chips">${O.map(p=>`<button type="button" class="wf-var-chip mono" data-insert-var="${a(p)}">${a(p)}</button>`).join("")}</div>`)+`<textarea id="wfStepPrompt" rows="5" class="mono" style="font-size:11.5px;" placeholder="输入步骤执行提示词..."${x}>${a(c.prompt||"")}</textarea><div class="wf-insp-row">${qe("证据类型","wfStepEvidence",Oe(["","none","plan","review","code","walkthrough","artifact"].map(p=>[p,p||"默认"]),ot(c.evidenceKind)),h)}${qe("治理桥接","wfStepBridge",Oe(["","none","submit_plan","update_plan","record_review","record_parent_audit","record_lesson"].map(p=>[p,p||"无"]),ot(c.governanceBridge)),h)}</div><div class="wf-insp-subbox"><div class="wf-insp-sec-head"><span style="font-size:11.5px;font-weight:600;">声明产物 (outputs)</span>${h?"":'<button type="button" class="btn btn-xs" id="wfAddOutputBtn">+ 产物</button>'}</div>`+(d.map((p,k)=>`<div class="wf-insp-row" style="margin-top:4px;"><input type="text" class="mono" data-out-path="${k}" value="${a(p.path)}" placeholder="plan.md"${x}/><label class="checkbox-inline"><input type="checkbox" data-out-req="${k}"${p.required!==!1?" checked":""}${x}/>必填</label>${h?"":`<button type="button" class="btn btn-ghost btn-xs" data-out-rm="${k}">✕</button>`}</div>`).join("")||'<div class="text-faint" style="font-size:11px;">无显式声明产物</div>')+`</div></div><div class="wf-insp-sec"><div class="wf-insp-sec-title">确定性退出门禁 (exitConditions)</div><div class="wf-insp-row">${qe("匹配模式","wfExitMatch",Oe([["all","all (全部满足)"],["any","any (任一满足)"]],(c.exitConditions?.match||"all").toLowerCase()),h)}${Je("最大拒退","wfExitMaxRej",c.exitConditions?.maxRejections??3,h,{type:"number",min:1,max:10})}</div>${Js(c.exitConditions?.checks||[],h,"exit")}</div>`}else if(E==="parallel"){let d=c.parallelBranches||[],p=ot(c.joinMode||"all")||"all";K=`<div class="wf-insp-sec"><div class="wf-insp-sec-head"><span class="wf-insp-sec-title">并行只读扇出 (parallel · ${d.length}/6)</span>${!h&&d.length<6?'<button type="button" class="btn btn-xs" id="wfAddParallelBranchBtn">+ 分支</button>':""}</div><div class="banner banner-info" style="font-size:11px;margin:0;">所有并行分支强制以 <code>read_only</code> + <code>fresh</code> 独立会话执行；可通过 <code>steps.${a(c.id)}/&lt;branchId&gt;.*</code> 引用分支结果。</div>`+qe("汇合策略 (joinMode)","wfParallelJoinMode",Oe([["all","all (等待全部完成)"],["fail_fast","fail_fast (遇失败立即中止其余)"]],p),h)+'<div class="wf-kv-list" style="margin-top:4px;">'+(d.length===0?'<div class="text-faint" style="font-size:11px;">至少需要 1 个并行分支</div>':d.map((k,V)=>`
              <details class="wf-parallel-branch-editor" ${V===0?"open":""}>
                <summary>
                  <span class="mono">⑂ ${a(k.id||`branch_${V+1}`)}</span>
                  <span class="text-muted" style="font-size:10.5px;flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${a(k.title||"")}</span>
                  ${k.model?`<span class="tag">${a(k.model)}</span>`:""}
                  ${h?"":`<button type="button" class="btn btn-ghost btn-xs" data-pb-rm="${V}" title="删除分支">✕</button>`}
                </summary>
                <div class="wf-parallel-branch-body">
                  <div class="wf-insp-row">
                    <label class="field"><span>分支 ID</span><input type="text" class="mono" data-pb-field="id" data-pb-idx="${V}" value="${a(k.id)}"${x}/></label>
                    <label class="field"><span>标题</span><input type="text" data-pb-field="title" data-pb-idx="${V}" value="${a(k.title||"")}" placeholder="独立评审 A"${x}/></label>
                  </div>
                  <div class="wf-insp-row">
                    <label class="field"><span>Adapter</span><input type="text" class="mono" data-pb-field="adapter" data-pb-idx="${V}" value="${a(k.adapter||"")}" placeholder="继承或 {{inputs.*}}"${x}/></label>
                    <label class="field"><span>Model</span><input type="text" class="mono" data-pb-field="model" data-pb-idx="${V}" value="${a(k.model||"")}" placeholder="pro / flash / {{inputs.*}}"${x}/></label>
                  </div>
                  <div class="wf-insp-row">
                    <label class="field"><span>条件 (when)</span><input type="text" class="mono" data-pb-field="when" data-pb-idx="${V}" value="${a(k.when||"")}" placeholder="可选 inputs.* 表达式"${x}/></label>
                    <label class="field"><span>includeDiff</span><select data-pb-field="includeDiff" data-pb-idx="${V}"${x}>${Oe([["","继承/none"],["none","none"],["round","round"],["cumulative","cumulative"]],ot(k.includeDiff))}</select></label>
                    <label class="field"><span>diffMaxBytes</span><input type="number" min="1024" max="65536" data-pb-field="diffMaxBytes" data-pb-idx="${V}" value="${a(k.diffMaxBytes!=null?String(k.diffMaxBytes):"")}" placeholder="16384"${x}/></label>
                  </div>
                  <div class="wf-insp-row">
                    <label class="field"><span>证据类型</span><select data-pb-field="evidenceKind" data-pb-idx="${V}"${x}>${Oe(["","none","plan","review","code","walkthrough","artifact"].map(q=>[q,q||"默认"]),ot(k.evidenceKind))}</select></label>
                    <label class="field"><span>治理桥接</span><select data-pb-field="governanceBridge" data-pb-idx="${V}"${x}>${Oe(["","none","submit_plan","update_plan","record_review","record_parent_audit","record_lesson"].map(q=>[q,q||"无"]),ot(k.governanceBridge))}</select></label>
                  </div>
                  <label class="field"><span>Skills（逗号分隔，支持 {{inputs.*}}）</span><input type="text" class="mono" data-pb-field="skills" data-pb-idx="${V}" value="${a((k.skills||[]).join(", "))}" placeholder="可选"${x}/></label>
                  <label class="field"><span>声明产物路径（逗号分隔）</span><input type="text" class="mono" data-pb-field="outputs" data-pb-idx="${V}" value="${a((k.outputs||[]).map(q=>q.path).join(", "))}" placeholder="review-a.md"${x}/></label>
                  <label class="field"><span>分支提示词 (prompt)</span><textarea rows="3" class="mono" style="font-size:11px;" data-pb-field="prompt" data-pb-idx="${V}" placeholder="输入该并行分支的独立审阅/分析指令..."${x}>${a(k.prompt||"")}</textarea></label>
                  <div class="wf-insp-subbox">
                    <span style="font-size:11px;font-weight:600;">分支退出门禁 (exitConditions)</span>
                    ${Js(k.exitConditions?.checks||[],h,`pb_exit_${V}`)}
                  </div>
                </div>
              </details>
            `).join(""))+"</div></div>"}else if(E==="approval")K=`<div class="wf-insp-sec"><div class="wf-insp-sec-title">人工审批配置</div><label class="field"><span>审批提示说明</span><textarea id="wfStepPrompt" rows="3"${x}>${a(c.prompt||"")}</textarea></label>${Je("关联产物路径（逗号分隔）","wfStepArtifacts",(c.artifactPaths||[]).join(", "),h,{cls:"mono",ph:"plan.md, review.md"})}<label class="checkbox-inline"><input id="wfStepReqNote" type="checkbox"${c.requireNoteOnReject?" checked":""}${x}/>驳回时必须填写原因说明</label></div>`;else if(E==="verify"){let d=c.checks?.length?c.checks:c.check?.checks||[],p=[["","— 选择预设 —"],...M.map(k=>[k.name,k.description?`${k.name} · ${k.description}`:k.name])];c.checkPreset&&!M.some(k=>k.name===c.checkPreset)&&p.push([c.checkPreset,c.checkPreset]),K='<div class="wf-insp-sec"><div class="wf-insp-sec-title">服务端验证配置 (verify)</div>'+qe("验证模式 (mode)","wfVerifyMode",Oe([["test_queue","test_queue (托管测试队列)"],["check_preset","check_preset (受信任预设)"],["check","check (确定性门禁)"],["command","command (自定义命令 · 需授信)"]],C),h)+(C==="command"?'<div class="banner banner-warn" style="font-size:11px;">MCP 通道禁止保存 verify(command)，建议使用 check_preset 或在 Web 看板授信保存。</div>':"")+(C==="test_queue"?`<div class="wf-insp-row">${qe("VerifyPreset","wfStepVerifyPreset",Oe([["","默认"],...A.map(k=>[k,k])],c.verifyPreset||""),h)}${Je("Filter","wfStepFilter",c.filter||"",h,{cls:"mono"})}</div>`:"")+(C==="check_preset"?qe("CheckPreset","wfStepCheckPreset",Oe(p,c.checkPreset||""),h):"")+(C==="check"?`${qe("匹配模式","wfVerifyMatch",Oe([["all","all"],["any","any"]],(c.match||c.check?.match||"all").toLowerCase()),h)}${Js(d,h,"verify")}`:"")+(C==="command"?`${Je("命令 (command)","wfStepCommand",c.command||"",h,{cls:"mono"})}<div class="wf-insp-row">${Je("工作目录","wfStepWorkDir",c.workingDirectory||"",h,{cls:"mono"})}${Je("超时(秒)","wfStepTimeout",c.timeoutSeconds??300,h,{type:"number",min:5,max:3600})}</div>`:"")+"</div>"}else if(E==="decision"){let d=c.branches||[];K=`<div class="wf-insp-sec"><div class="wf-insp-sec-head"><span class="wf-insp-sec-title">决策分支 (branches)</span>${h?"":'<button type="button" class="btn btn-xs" id="wfAddBranchBtn">+ 分支</button>'}</div><label class="field"><span>决策说明</span><textarea id="wfStepPrompt" rows="2"${x}>${a(c.prompt||"")}</textarea></label>`+z+'<div class="wf-kv-list">'+(d.map((p,k)=>`<div class="wf-kv-card"><div class="wf-insp-row"><input type="text" class="mono" data-br-field="name" data-br-idx="${k}" value="${a(p.name)}" placeholder="分支名"${x}/><select data-br-field="role" data-br-idx="${k}"${x}>${Oe([["pass","pass"],["fail","fail"],["escalate","escalate"]],(p.role||"pass").toLowerCase())}</select>${h?"":`<button type="button" class="btn btn-ghost btn-xs" data-br-rm="${k}">✕</button>`}</div><div class="wf-insp-row"><select data-br-field="target" data-br-idx="${k}"${x}>${Pt(f,p.target,c.id)}</select></div><div class="wf-insp-row"><label class="checkbox-inline"><input type="checkbox" data-br-field="countsTowardLoop" data-br-idx="${k}"${p.countsTowardLoop??p.role?.toLowerCase()==="fail"?" checked":""}${x}/>计入循环</label><label class="checkbox-inline"><input type="checkbox" data-br-field="startsNewRound" data-br-idx="${k}"${p.startsNewRound?" checked":""}${x}/>开启新轮次 (startsNewRound)</label></div></div>`).join("")||'<div class="text-faint" style="font-size:11px;">暂无分支</div>')+"</div></div>"}else if(E==="publish")K=`<div class="wf-insp-sec"><div class="wf-insp-sec-title">分阶段分支交付 (publish · 非终态)</div>${qe("发布模式","wfPublishMode",Oe([["push_branch","push_branch (推任务分支)"],["merge_branch","merge_branch (合入目标分支并推)"]],b),h)}<div class="wf-insp-row">${Je("目标分支","wfStepTargetBranch",c.targetBranch||"",h,{cls:"mono",ph:"dev / {{inputs.stageBranch}}"})}${Je("远端分支","wfStepRemoteBranch",c.remoteBranch||"",h,{cls:"mono"})}</div></div>`;else if(E==="deliver")K=`<div class="wf-insp-sec"><div class="wf-insp-sec-title">终态交付配置 (deliver)</div>${qe("交付模式","wfDeliverMode",Oe([["auto","auto"],["merge_queue","merge_queue"],["branch_only","branch_only"],["complete","complete"]],W),h)}<div class="wf-insp-row">${Je("目标分支","wfStepTargetBranch",c.targetBranch||"",h,{cls:"mono",ph:"默认主干"})}${Je("Walkthrough","wfStepWalkthrough",c.walkthroughPath||"",h,{cls:"mono"})}</div><label class="checkbox-inline"><input id="wfStepPushBranch" type="checkbox"${c.pushBranch?" checked":""}${x}/>自动推送分支 (pushBranch)</label><label class="field"><span>总结模板</span><textarea id="wfStepSummaryTpl" rows="2"${x}>${a(c.summaryTemplate||"")}</textarea></label></div>`;else if(E==="subflow"){let d=[["","— 选择子流程 —"],...N.map(k=>[k.canonicalRef,`${k.name||k.bareId} (${k.canonicalRef})`])];c.uses&&!N.some(k=>k.canonicalRef===c.uses||k.bareId===c.uses)&&d.push([c.uses,c.uses]);let p=Object.entries(c.exits||{});K=`<div class="wf-insp-sec"><div class="wf-insp-sec-title">子流程调用 (subflow)</div>${qe("引用子流程 (uses)","wfStepUses",Oe(d,c.uses||""),h)}<div class="wf-insp-sec-head" style="margin-top:6px;"><span style="font-size:11.5px;font-weight:600;">出口映射 (exits)</span>${h?"":'<button type="button" class="btn btn-xs" id="wfAddSfExitBtn">+ 映射</button>'}</div>${p.map(([k,V])=>`<div class="wf-insp-row" style="margin-top:4px;"><input type="text" class="mono" data-sf-exit-rename="${a(k)}" value="${a(k)}" style="max-width:96px;"${x}/><select data-sf-exit="${a(k)}"${x}>${Pt(f,V,c.id)}</select>${h?"":`<button type="button" class="btn btn-ghost btn-xs" data-sf-exit-rm="${a(k)}">✕</button>`}</div>`).join("")||'<div class="text-faint" style="font-size:11px;">尚未配置出口映射</div>'}</div>`}let $=E!=="subflow"?`<div class="wf-insp-sec"><div class="wf-insp-sec-title">检查点与宿主资源锁 (checkpoint / resourceLock)</div><div class="wf-insp-row">${qe("检查点 (checkpoint)","wfStepCheckpoint",Oe([["","none (不保存)"],["before","before (步前)"],["after","after (步后)"],["both","both (步前后)"]],ot(c.checkpoint)),h)}${Je("检查点标签","wfStepCheckpointLabel",c.checkpointLabel||"",h,{cls:"mono",ph:"可选，如 round-{{run.round}}"})}</div>`+Je("宿主互斥资源锁 (resourceLock)","wfStepResourceLock",c.resourceLock||"",h,{cls:"mono",ph:"如 gpu-0 或 {{inputs.benchLock}}"})+"</div>":"",B="";if(E==="agent"||E==="parallel"?B=qe("下一步 (next)","",Pt(f,c.next,c.id),h,'data-edge-field="next"'):E==="approval"?B=`<div class="wf-insp-row">${qe("批准 (onApprove)","",Pt(f,c.onApprove,c.id),h,'data-edge-field="onApprove"')}${qe("驳回 (onReject)","",Pt(f,c.onReject,c.id),h,'data-edge-field="onReject"')}</div>`:E==="verify"||E==="publish"?B=`<div class="wf-insp-row">${qe("通过 (onPass)","",Pt(f,c.onPass,c.id),h,'data-edge-field="onPass"')}${qe("失败 (onFail)","",Pt(f,c.onFail,c.id),h,'data-edge-field="onFail"')}</div>`:E==="deliver"&&(B=qe("合入失败 (onMergeFail)","",Pt(f,c.onMergeFail,c.id),h,'data-edge-field="onMergeFail"')),e.innerHTML=`<div class="wf-insp-head"><div style="min-width:0;display:flex;align-items:center;gap:6px;"><strong style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${a(c.title||c.id)}</strong><span class="tag">${a(E)}</span></div><div class="action-bar"><button type="button" class="btn btn-xs" id="wfStepCopyBtn">复制</button>${h?"":'<button type="button" class="btn btn-danger btn-xs" id="wfStepDelBtn">删除</button>'}${u.onCloseSheet?'<button type="button" class="btn btn-xs wf-sheet-back-btn" id="wfInspBackBtn">← 返回画布</button>':""}</div></div><div class="wf-insp-body">${U}<div class="wf-insp-sec"><div class="wf-insp-sec-title">步骤标识与类型</div><div class="wf-insp-row">${Je("步骤 ID（级联重命名）","wfStepId",c.id,h,{cls:"mono"})}${qe("类型","wfStepKind",Oe(["agent","parallel","approval","verify","decision","publish","deliver","subflow"].map(d=>[d,d]),E),h)}</div><div class="wf-insp-row">${Je("显示标题","wfStepTitle",c.title||"",h,{ph:"步骤标题"})}${Je("条件跳过 (when)","wfStepWhen",c.when||"",h,{cls:"mono",ph:"inputs.skip != 'true'"})}</div></div>`+K+$+`<div class="wf-insp-sec"><div class="wf-insp-sec-title">连线与循环上限</div>${B}<div class="wf-insp-row" style="margin-top:4px;">${Je("最大循环","wfStepMaxIter",c.maxIterations??"",h,{type:"number",min:1,max:50,ph:"无限制"})}${qe("超限逃逸","",Pt(f,c.onMaxIterations,c.id),h,'data-edge-field="onMaxIterations"')}</div></div></div>`,e.querySelector("#wfStepCopyBtn")?.addEventListener("click",()=>u.onCopySelection()),e.querySelector("#wfStepDelBtn")?.addEventListener("click",()=>u.onDeleteSelection()),e.querySelector("#wfInspBackBtn")?.addEventListener("click",()=>u.onCloseSheet?.()),e.querySelectorAll("[data-dangling-connect]").forEach(d=>{d.onclick=()=>{let p=I[Number(d.dataset.danglingConnect)];p?.suggestedTarget&&u.onResolveDangling(c.id,p,p.suggestedTarget)}}),e.querySelectorAll("[data-dangling-dismiss]").forEach(d=>{d.onclick=()=>u.onDismissDangling(c.id,Number(d.dataset.danglingDismiss))}),E==="agent"&&o(e.querySelector("#wfStepTierHost"),e.querySelector("#wfStepModelHost"),c.adapter||f.defaults?.adapter||"",c.model||"",u,d=>{u.onMutate(p=>{let k=p.steps.find(V=>V.id===c.id);k&&(k.model=d)})}),h)return;let S=d=>{u.onMutate(p=>{let k=p.steps.find(V=>V.id===c.id);k&&d(k)})},T=e.querySelector("#wfStepId");T&&(T.onchange=()=>{let d=T.value.trim();if(!(!d||d===c.id)){if(!/^[a-zA-Z0-9][a-zA-Z0-9_-]{0,63}$/.test(d)){R("步骤 ID 仅支持字母、数字、下划线和短横线"),T.value=c.id;return}if(f.steps.some(p=>p.id===d)){R(`步骤 ID '${d}' 已存在`),T.value=c.id;return}u.onMutate(p=>{let k=di(p,c.id,d);p.entry=k.entry,p.budgets=k.budgets,p.steps=k.steps}),u.onSelectSteps([d])}});let y=(d,p)=>{let k=e.querySelector(`#${d}`);k&&(k.onchange=()=>S(V=>p(V,k.value)))};y("wfStepKind",(d,p)=>{d.kind=p,d.mode=void 0,d.verifyMode=void 0,d.deliverMode=void 0,d.publishMode=void 0,p==="verify"?d.mode="test_queue":p==="deliver"?d.mode="auto":p==="publish"?d.mode="push_branch":p==="parallel"&&(d.joinMode=d.joinMode||"all",(!d.parallelBranches||d.parallelBranches.length===0)&&(d.parallelBranches=[{id:"reviewer_a",title:"独立评审 A",workspace:"read_only",session:"fresh",prompt:"请独立审查当前变更。"},{id:"reviewer_b",title:"独立评审 B",workspace:"read_only",session:"fresh",prompt:"请从独立视角审查当前变更。"}]))}),y("wfStepTitle",(d,p)=>{d.title=p.trim()||void 0}),y("wfStepWhen",(d,p)=>{d.when=p.trim()||void 0}),y("wfStepAdapter",(d,p)=>{d.adapter=p||void 0}),y("wfStepWorkspace",(d,p)=>{d.workspace=p||void 0}),y("wfStepSession",(d,p)=>{d.session=p||void 0}),y("wfStepPrompt",(d,p)=>{d.prompt=p||void 0}),y("wfStepEvidence",(d,p)=>{d.evidenceKind=p||void 0}),y("wfStepBridge",(d,p)=>{d.governanceBridge=p||void 0}),y("wfStepCheckpoint",(d,p)=>{d.checkpoint=p||void 0}),y("wfStepCheckpointLabel",(d,p)=>{d.checkpointLabel=p.trim()||void 0}),y("wfStepIncludeDiff",(d,p)=>{d.includeDiff=p||void 0}),y("wfStepDiffMaxBytes",(d,p)=>{let k=p.trim()===""?void 0:Number(p);d.diffMaxBytes=k!==void 0&&Number.isFinite(k)&&k>=1024?Math.floor(k):void 0}),y("wfStepResourceLock",(d,p)=>{d.resourceLock=p.trim()||void 0}),y("wfParallelJoinMode",(d,p)=>{d.joinMode=p||"all"}),y("wfStepArtifacts",(d,p)=>{d.artifactPaths=p.split(",").map(k=>k.trim()).filter(Boolean)}),y("wfVerifyMode",(d,p)=>{d.mode=p,d.verifyMode=void 0}),y("wfStepVerifyPreset",(d,p)=>{d.verifyPreset=p||void 0}),y("wfStepFilter",(d,p)=>{d.filter=p.trim()||void 0}),y("wfStepCheckPreset",(d,p)=>{d.checkPreset=p||void 0}),y("wfVerifyMatch",(d,p)=>{d.match=p}),y("wfStepCommand",(d,p)=>{d.command=p.trim()||void 0}),y("wfStepWorkDir",(d,p)=>{d.workingDirectory=p.trim()||void 0}),y("wfStepTimeout",(d,p)=>{d.timeoutSeconds=Number(p)||void 0}),y("wfPublishMode",(d,p)=>{d.mode=p,d.publishMode=void 0}),y("wfDeliverMode",(d,p)=>{d.mode=p,d.deliverMode=void 0}),y("wfStepTargetBranch",(d,p)=>{d.targetBranch=p.trim()||void 0}),y("wfStepRemoteBranch",(d,p)=>{d.remoteBranch=p.trim()||void 0}),y("wfStepWalkthrough",(d,p)=>{d.walkthroughPath=p.trim()||void 0}),y("wfStepSummaryTpl",(d,p)=>{d.summaryTemplate=p||void 0}),y("wfStepUses",(d,p)=>{d.uses=p||void 0}),y("wfStepMaxIter",(d,p)=>{let k=Number(p);d.maxIterations=Number.isFinite(k)&&k>=1?k:void 0}),y("wfExitMatch",(d,p)=>{d.exitConditions={...d.exitConditions||{},match:p}}),y("wfExitMaxRej",(d,p)=>{d.exitConditions={...d.exitConditions||{},maxRejections:Number(p)||3}}),e.querySelector("#wfStepReqNote")?.addEventListener("change",d=>S(p=>{p.requireNoteOnReject=d.target.checked})),e.querySelector("#wfStepPushBranch")?.addEventListener("change",d=>S(p=>{p.pushBranch=d.target.checked})),e.querySelectorAll("[data-insert-var]").forEach(d=>{d.onclick=()=>{let p=e.querySelector("#wfStepPrompt"),k=d.dataset.insertVar||"";if(!p||!k)return;let V=p.selectionStart??p.value.length,q=p.selectionEnd??p.value.length;p.value=p.value.slice(0,V)+k+p.value.slice(q),p.focus(),p.setSelectionRange(V+k.length,V+k.length),S(m=>{m.prompt=p.value})}});let H=d=>{let p=d.trim();p&&S(k=>{let V=[...k.skills||[]];!V.includes(p)&&V.length<8&&V.push(p),k.skills=V})};e.querySelector('[data-add-skill="step"]')?.addEventListener("change",d=>{H(d.target.value)}),e.querySelector('[data-add-custom-skill-btn="step"]')?.addEventListener("click",()=>{let d=e.querySelector('[data-add-custom-skill-input="step"]');d?.value.trim()&&H(d.value)}),e.querySelectorAll('[data-rm-skill][data-skill-prefix="step"]').forEach(d=>{d.onclick=()=>S(p=>{p.skills=(p.skills||[]).filter(k=>k!==d.dataset.rmSkill)})}),E==="agent"&&i("wfStep",d=>d.steps.find(p=>p.id===c.id)?.knowledge,(d,p)=>{let k=d.steps.find(V=>V.id===c.id);k&&(k.knowledge=p)},u),E==="parallel"&&(e.querySelector("#wfAddParallelBranchBtn")?.addEventListener("click",()=>S(d=>{let p=[...d.parallelBranches||[]];if(p.length>=6)return;let k=p.length+1;for(;p.some(V=>V.id===`branch_${k}`);)k++;p.push({id:`branch_${k}`,title:`并行分支 ${k}`,workspace:"read_only",session:"fresh",prompt:"请独立完成分析并汇报结果。"}),d.parallelBranches=p})),e.querySelectorAll("[data-pb-rm]").forEach(d=>{d.onclick=p=>{p.preventDefault(),p.stopPropagation();let k=Number(d.dataset.pbRm);S(V=>{V.parallelBranches=(V.parallelBranches||[]).filter((q,m)=>m!==k)})}}),e.querySelectorAll("[data-pb-field]").forEach(d=>{d.onchange=()=>{let p=Number(d.dataset.pbIdx),k=d.dataset.pbField,V=d.value;S(q=>{let m=[...q.parallelBranches||[]],D=m[p];if(D){if(k==="id"){let P=V.trim();if(!P||!/^[a-zA-Z0-9][a-zA-Z0-9_-]{0,63}$/.test(P)){R("分支 ID 仅支持字母、数字、下划线和短横线"),d.value=D.id;return}if(m.some((_,ee)=>ee!==p&&_.id===P)){R(`并行分支 ID '${P}' 已存在`),d.value=D.id;return}D.id=P}else if(k==="diffMaxBytes"){let P=V.trim()===""?void 0:Number(V);D.diffMaxBytes=P!==void 0&&Number.isFinite(P)&&P>=1024?Math.floor(P):void 0}else k==="skills"?D.skills=V.split(",").map(P=>P.trim()).filter(Boolean).slice(0,8):k==="outputs"?D.outputs=V.split(",").map(P=>P.trim()).filter(Boolean).map(P=>({path:P,required:!0})):k==="prompt"?D.prompt=V||void 0:D[k]=V.trim()||void 0;q.parallelBranches=m}})}}),(c.parallelBranches||[]).forEach((d,p)=>{s(e,`pb_exit_${p}`,k=>k.steps.find(V=>V.id===c.id)?.parallelBranches?.[p]?.exitConditions?.checks||[],(k,V)=>{let q=k.steps.find(m=>m.id===c.id)?.parallelBranches?.[p];q&&(q.exitConditions=V.length>0?{...q.exitConditions||{},checks:V}:void 0)},u)})),e.querySelector("#wfAddOutputBtn")?.addEventListener("click",()=>S(d=>{d.outputs=[...d.outputs||[],{path:"artifact.md",required:!0}]})),e.querySelectorAll("[data-out-path]").forEach(d=>{d.onchange=()=>S(p=>{p.outputs?.[Number(d.dataset.outPath)]&&(p.outputs[Number(d.dataset.outPath)].path=d.value.trim())})}),e.querySelectorAll("[data-out-req]").forEach(d=>{d.onchange=()=>S(p=>{p.outputs?.[Number(d.dataset.outReq)]&&(p.outputs[Number(d.dataset.outReq)].required=d.checked)})}),e.querySelectorAll("[data-out-rm]").forEach(d=>{d.onclick=()=>S(p=>{p.outputs=(p.outputs||[]).filter((k,V)=>V!==Number(d.dataset.outRm))})}),s(e,"exit",d=>d.steps.find(p=>p.id===c.id)?.exitConditions?.checks||[],(d,p)=>{let k=d.steps.find(V=>V.id===c.id);k&&(k.exitConditions=p.length>0?{...k.exitConditions||{},checks:p}:void 0)},u),s(e,"verify",d=>{let p=d.steps.find(k=>k.id===c.id);return p?.checks?.length?p.checks:p?.check?.checks||[]},(d,p)=>{let k=d.steps.find(V=>V.id===c.id);k&&(k.checks=p,k.check=void 0)},u),e.querySelector("#wfAddBranchBtn")?.addEventListener("click",()=>S(d=>{d.branches=[...d.branches||[],{name:`branch_${(d.branches?.length||0)+1}`,target:"",role:"pass"}]})),e.querySelectorAll("[data-br-rm]").forEach(d=>{d.onclick=()=>S(p=>{p.branches=(p.branches||[]).filter((k,V)=>V!==Number(d.dataset.brRm))})}),e.querySelectorAll("[data-br-field]").forEach(d=>{d.onchange=()=>S(p=>{let k=p.branches?.[Number(d.dataset.brIdx)];if(!k)return;let V=d.dataset.brField;V==="countsTowardLoop"?k.countsTowardLoop=d.checked:V==="startsNewRound"?k.startsNewRound=d.checked||void 0:V==="name"?k.name=d.value.trim():V==="role"?k.role=d.value:V==="target"&&(k.target=d.value)})}),e.querySelector("#wfAddSfExitBtn")?.addEventListener("click",()=>S(d=>{d.exits={...d.exits||{}};let p=Object.keys(d.exits).length+1,k=p===1?"done":`exit_${p}`;for(;d.exits[k]!==void 0;)p++,k=`exit_${p}`;d.exits[k]=""})),e.querySelectorAll("[data-sf-exit-rename]").forEach(d=>{d.onchange=()=>{let p=d.dataset.sfExitRename,k=d.value.trim();if(!k||k===p){d.value=p;return}if(!/^[a-zA-Z0-9][a-zA-Z0-9_-]{0,63}$/.test(k)){R("出口名仅支持字母、数字、下划线和短横线"),d.value=p;return}if(c.exits&&c.exits[k]!==void 0){R(`出口 '${k}' 已存在`),d.value=p;return}S(V=>{if(!V.exits||V.exits[p]===void 0)return;let q={};for(let[m,D]of Object.entries(V.exits))q[m===p?k:m]=D;V.exits=q})}}),e.querySelectorAll("[data-sf-exit]").forEach(d=>{d.onchange=()=>S(p=>{p.exits={...p.exits||{},[d.dataset.sfExit]:d.value}})}),e.querySelectorAll("[data-sf-exit-rm]").forEach(d=>{d.onclick=()=>S(p=>{p.exits&&delete p.exits[d.dataset.sfExitRm]})}),e.querySelectorAll("[data-edge-field]").forEach(d=>{d.onchange=()=>S(p=>{p[d.dataset.edgeField]=d.value||void 0})})},g=u=>{let{def:c,selectedStepIds:f,readOnly:h,skills:v}=u,L=new Set(f),N=(c.steps||[]).filter(E=>L.has(E.id)),x=N.filter(E=>wt(E.kind)==="agent").length;e.innerHTML=`<div class="wf-insp-head"><strong>已多选 ${N.length} 个节点</strong>${u.onCloseSheet?'<button type="button" class="btn btn-xs wf-sheet-back-btn" id="wfInspBackBtn">← 返回画布</button>':""}</div><div class="wf-insp-body"><div class="wf-skill-chips">${N.map(E=>`<span class="tag mono">${a(E.id)}</span>`).join("")}</div><div class="wf-insp-sec"><div class="wf-insp-sec-title">批量操作</div><div class="action-bar" style="flex-wrap:wrap;"><button type="button" class="btn btn-primary btn-sm" id="wfMultiCopyBtn">📋 复制 (${N.length})</button><button type="button" class="btn btn-sm" id="wfMultiSubflowBtn">⧉ 另存子流程</button>${h?"":'<button type="button" class="btn btn-danger btn-sm" id="wfMultiDelBtn">删除选中</button>'}</div></div>`+(!h&&x>0?`<div class="wf-insp-sec"><div class="wf-insp-sec-title">批量模型档位 (${x} Agent)</div><div class="action-bar" style="flex-wrap:wrap;"><button type="button" class="btn btn-xs" data-batch-tier="pro">Pro</button><button type="button" class="btn btn-xs" data-batch-tier="flash">Flash</button><button type="button" class="btn btn-xs" data-batch-tier="lite">Lite</button><button type="button" class="btn btn-ghost btn-xs" data-batch-tier="">清除</button></div></div><div class="wf-insp-sec"><div class="wf-insp-sec-title">批量追加 Skill</div><select id="wfBatchAddSkill" class="wf-mini-select"><option value="">选择 Skill…</option>${v.map(E=>`<option value="${a(E.canonicalRef)}">[${a(E.layer)}] ${a(E.name||E.bareId)}</option>`).join("")}</select></div>`:"")+"</div>",e.querySelector("#wfInspBackBtn")?.addEventListener("click",()=>u.onCloseSheet?.()),e.querySelector("#wfMultiCopyBtn")?.addEventListener("click",()=>u.onCopySelection()),e.querySelector("#wfMultiSubflowBtn")?.addEventListener("click",()=>u.onSaveAsSubflow()),e.querySelector("#wfMultiDelBtn")?.addEventListener("click",()=>u.onDeleteSelection()),e.querySelectorAll("[data-batch-tier]").forEach(E=>{E.onclick=()=>{let I=E.dataset.batchTier||void 0;u.onMutate(w=>{for(let A of w.steps)L.has(A.id)&&wt(A.kind)==="agent"&&(A.model=I)}),R(`已批量设置 ${x} 个节点模型档位`)}}),e.querySelector("#wfBatchAddSkill")?.addEventListener("change",E=>{let I=E.target.value;I&&(u.onMutate(w=>{for(let A of w.steps)if(L.has(A.id)&&wt(A.kind)==="agent"){let M=[...A.skills||[]];!M.includes(I)&&M.length<8&&M.push(I),A.skills=M}}),R(`已向 ${x} 个节点追加 Skill`))})};return{render(u){if(n(),u.selectedStepIds.length>1)g(u);else if(u.selectedStepIds.length===1){let c=(u.def.steps||[]).find(f=>f.id===u.selectedStepIds[0]);c?l(u,c):r(u)}else r(u)},destroy(){n()}}}function fi(e){return e==="Repo"?'<span class="tag tag-branch">Repo</span>':e==="Global"?'<span class="tag tag-plan">Global</span>':'<span class="tag">Builtin</span>'}function gi(e,t,n={}){let{state:s}=e,o=null,i=null,r=null,l=null,g=null,u=()=>!!(o&&o.querySelector(".wf-studio")),c=()=>{if(!o)return;let b=o.querySelector("#wfStudioList");if(!b)return;let O=s.searchQuery.trim().toLowerCase(),U=s.workflows.filter(z=>!s.includeShadowed&&z.shadowedBy||s.layerFilter&&z.layer!==s.layerFilter||s.kindFilter&&z.kind!==s.kindFilter?!1:O?`${z.canonicalRef} ${z.bareId} ${z.name} ${z.description}`.toLowerCase().includes(O):!0);if(U.length===0){b.innerHTML='<div class="empty-col" style="padding:16px;">未匹配到工作流模板</div>';return}b.innerHTML=U.map(z=>`
        <button type="button" class="wf-lib-item ${s.selectedRef===z.canonicalRef&&!s.isNewDraft?"is-selected":""}" data-studio-ref="${a(z.canonicalRef)}">
          <div class="wf-lib-item-top">
            <strong class="wf-lib-item-name">${a(z.name||z.bareId)}</strong>
            ${fi(z.layer)}
          </div>
          <div class="wf-lib-item-ref mono">${a(z.canonicalRef)}</div>
          <div class="wf-lib-item-badges">
            <span class="tag">${z.kind==="Subflow"?"子流程":"主流程"}</span>
            ${z.isReadOnly?'<span class="tag">只读</span>':""}
            ${z.hasCommandVerify?'<span class="tag tag-warn">command</span>':""}
            ${z.shadowedBy?`<span class="tag tag-warn">被 ${a(z.shadowedBy)} 遮蔽</span>`:""}
          </div>
        </button>
      `).join(""),b.querySelectorAll("[data-studio-ref]").forEach(z=>{z.onclick=()=>{let K=z.dataset.studioRef;K&&e.loadWorkflowByRef(K)}})},f=()=>{if(!o)return;let b=o.querySelector("#wfClipboardTray");if(!b)return;let O=Un();if(!O){b.classList.add("hidden"),b.innerHTML="";return}let U=s.selectedStepIds.length===1;b.classList.remove("hidden"),b.innerHTML=`
      <span class="wf-clip-info">📋 已复制 <strong>${O.steps.length}</strong> 个节点 <span class="text-muted mono">(${a(O.sourceWorkflowRef)})</span></span>
      <div class="action-bar" style="gap:4px;">
        <button type="button" class="btn btn-primary btn-xs" id="wfClipPasteBtn" title="智能粘贴到当前工作流 (Ctrl+V)">粘贴 Ctrl+V</button>
        ${U?`<button type="button" class="btn btn-xs" id="wfClipPasteAfterBtn" title="接在所选节点 ${a(s.selectedStepIds[0])} 后粘贴">接在选中后</button>`:""}
        <button type="button" class="btn btn-ghost btn-xs" id="wfClipClearBtn" title="清空节点剪贴板">✕</button>
      </div>
    `,b.querySelector("#wfClipPasteBtn")?.addEventListener("click",()=>{e.handleSmartPaste(!1)}),b.querySelector("#wfClipPasteAfterBtn")?.addEventListener("click",()=>{e.handleSmartPaste(!0)}),b.querySelector("#wfClipClearBtn")?.addEventListener("click",()=>{ai()})},h=()=>{if(!o)return;let b=o.querySelector("#wfDiskConflictBanner");if(b){if(!s.diskConflictSha){b.classList.add("hidden"),b.innerHTML="";return}b.classList.remove("hidden"),b.innerHTML=`
      <span>⚠ 磁盘版本已更新${s.isDirty?"（当前草稿有未保存修改）":""} · 请选择处理方式：</span>
      <div class="action-bar" style="gap:5px;">
        <button type="button" class="btn btn-sm" id="wfReloadDiskBtn">重新加载</button>
        ${s.isDirty?'<button type="button" class="btn btn-warn btn-sm" id="wfForceOverwriteBtn">强制覆盖保存</button>':""}
        <button type="button" class="btn btn-ghost btn-sm" id="wfIgnoreDiskBtn">忽略</button>
      </div>
    `,b.querySelector("#wfReloadDiskBtn")?.addEventListener("click",()=>{s.selectedRef&&e.loadWorkflowByRef(s.selectedRef,!0)}),b.querySelector("#wfForceOverwriteBtn")?.addEventListener("click",()=>{e.handleSaveWorkflow(!0)}),b.querySelector("#wfIgnoreDiskBtn")?.addEventListener("click",()=>{s.diskConflictIgnoredSha=s.diskConflictSha,s.diskConflictSha=null,h()})}},v=()=>{if(!o)return;let b=o.querySelector("#wfStudioDiagBar");if(!b)return;if(s.diagnostics.length===0){b.classList.add("hidden"),b.innerHTML="";return}let O=s.diagnostics.filter(U=>!U.isWarning).length;b.classList.remove("hidden"),b.innerHTML=`
      <div class="wf-diag-chips">
        ${s.diagnostics.slice(0,6).map(U=>`
          <button type="button" class="wf-diag-chip ${U.isWarning?"is-warn":"is-err"}" data-diag-step="${a(U.stepId||"")}" title="${a(U.message)}">
            ${U.isWarning?"⚠":"✕"} [${a(U.code)}] ${U.stepId?`${a(U.stepId)}: `:""}${a(U.message)}
          </button>
        `).join("")}
        ${s.diagnostics.length>6?`<span class="text-muted" style="font-size:11px;">+${s.diagnostics.length-6} 条诊断</span>`:""}
      </div>
      <span class="text-faint" style="font-size:11px;white-space:nowrap;">${O>0?`${O} 错误`:"仅警告"}</span>
    `,b.querySelectorAll("[data-diag-step]").forEach(U=>{U.onclick=()=>{let z=U.dataset.diagStep?.split("/")[0];!z||!s.draftDef||s.draftDef.steps.some(K=>K.id===z)&&(s.selectedStepIds=[z],s.activePane="canvas",A(!1),i?.centerOnNodes([z]))}})},L=()=>{if(!o)return;let b=o.querySelector("#wfStudioTitle"),O=o.querySelector("#wfStudioMeta");b&&(b.innerHTML=`
        <span>${a(s.draftDef?.name||s.draftDef?.id||"未选择工作流")}</span>
        ${s.isDirty?'<span class="wf-dirty-dot" title="有未保存改动">●</span>':""}
        ${fi(s.loadedLayer)}
        ${s.loadedReadOnly?'<span class="tag">只读</span>':""}
      `),O&&(O.textContent=s.selectedRef||(s.draftDef?`${s.draftScope}:${s.draftDef.id} (草稿)`:""));let U=o.querySelector("#wfUndoBtn"),z=o.querySelector("#wfRedoBtn");U&&(U.disabled=s.loadedReadOnly||s.undoStack.length===0),z&&(z.disabled=s.loadedReadOnly||s.redoStack.length===0);let K=o.querySelector("#wfSaveBtn"),$=o.querySelector("#wfForkBtn"),B=o.querySelector("#wfDeleteBtn"),S=o.querySelector("#wfRunLocalBtn"),T=o.querySelector("#wfSaveScopeSel");if(K&&(K.classList.toggle("hidden",s.loadedReadOnly),K.disabled=s.hasCommandVerify&&t.mode==="mcp"),$&&$.classList.toggle("hidden",!s.loadedReadOnly),B&&B.classList.toggle("hidden",s.loadedReadOnly||s.isNewDraft||!s.selectedRef),S){let p=!!(s.selectedRef&&!s.isDirty&&s.sessionLocalCompatible&&(s.draftDef?.kind||"workflow").toLowerCase()!=="subflow");S.classList.toggle("hidden",!p)}if(T){T.classList.toggle("hidden",s.loadedReadOnly);let p=T.querySelector('option[value="repo"]');p&&(p.disabled=!s.hasRepoLibrary),T.value=s.draftScope}let y=o.querySelector("#wfTrustBar");if(y){y.classList.toggle("hidden",!s.hasCommandVerify||s.loadedReadOnly);let p=y.querySelector("#wfStudioTrustCommandVerify"),k=y.querySelector("#wfStudioTrustHint");p&&(p.disabled=t.mode==="mcp",p.checked=s.trustCommandVerify),k&&(k.textContent=t.mode==="mcp"?"MCP 模式禁止保存 verify(command)，请切换至 Web 看板人工授信保存。":"勾选后将记录人工授信审计日志并允许保存。")}o.querySelectorAll("[data-studio-pane]").forEach(p=>{p.classList.toggle("active",p.dataset.studioPane===s.activePane)}),o.querySelectorAll("[data-graph-mode]").forEach(p=>{p.classList.toggle("active",p.dataset.graphMode===s.graphViewMode)});let H=o.querySelector("#wfDirToggleBtn");H&&(H.textContent=s.direction==="TD"?"方向: 纵向":"方向: 横向");let d=o.querySelector("#wfToolToggleBtn");d&&(d.textContent=s.interactionTool==="pan"?"抓手":"框选"),f()},N=()=>{if(!o)return;let b=o.querySelector("#wfStudioYamlEditor");b&&(b.readOnly=s.loadedReadOnly,document.activeElement!==b&&(b.value=s.draftYaml));let O=o.querySelector("#wfStudioMermaidPre");O&&(O.textContent=s.preview?.mermaid||"（当前工作流尚未编译出 Mermaid 源码）"),v(),L()},x=()=>{if(!o)return;let b=o.querySelector(".wf-studio");b&&(b.classList.toggle("is-lib-open",s.libraryDrawerOpen),b.classList.toggle("is-sheet-open",s.narrowSheetOpen))},E=()=>{if(!r||!s.draftDef)return;let b=s.workflows.filter(O=>O.kind==="Subflow");r.render({transport:t,boardState:s.boardState,def:s.draftDef,selectedStepIds:s.selectedStepIds,readOnly:s.loadedReadOnly,skills:s.skills,schema:s.schema,subflows:b,danglingByStep:s.danglingByStep,onMutate:(O,U)=>{e.mutateDefinition(O,U)},onSelectSteps:O=>{s.selectedStepIds=O,w()},onResolveDangling:(O,U,z)=>e.handleResolveDangling(O,U,z),onDismissDangling:(O,U)=>e.handleDismissDangling(O,U),onCopySelection:()=>e.handleCopySelection(),onDeleteSelection:()=>{e.handleDeleteSelection()},onSaveAsSubflow:()=>{e.handleSaveAsSubflow()},onForkWorkflow:()=>{e.forkCurrentToCustom()},onOpenUserTierConfig:n.onOpenUserTierConfig,onCloseSheet:()=>{s.narrowSheetOpen=!1,x()}})},I=(b=!1)=>{if(o){if(i&&(s.draftDef||s.preview)){let O=s.graphViewMode==="flattened"&&s.preview?en(s.preview,s.draftDef,s.diagnostics):s.draftDef?Na(s.draftDef,s.diagnostics,s.danglingByStep):en(s.preview,null,s.diagnostics);i.render(O,{direction:s.direction,readOnly:s.loadedReadOnly||s.graphViewMode==="flattened",selectedStepIds:s.selectedStepIds,selectedEdgeId:s.selectedEdge?.id||null,fitIfFirst:b})}f()}},w=(b=!1)=>{o&&(I(b),E())},A=(b=!1)=>{o&&(o.querySelector("#wfPaneCanvas")?.classList.toggle("hidden",s.activePane!=="canvas"),o.querySelector("#wfPaneYaml")?.classList.toggle("hidden",s.activePane!=="yaml"),o.querySelector("#wfPaneMermaid")?.classList.toggle("hidden",s.activePane!=="mermaid"),c(),L(),h(),N(),w(b),x())},M=()=>`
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
  `,C=b=>{let O=b.querySelector("#wfPaneCanvas"),U=b.querySelector("#wfStudioInspector");i=vn(O,{mode:"studio",direction:s.direction,readOnly:s.loadedReadOnly,initialViewport:s.savedViewport,onSelectionChange:(y,H)=>{s.selectedStepIds=y,s.selectedEdge=H,y.length>0&&b.clientWidth<720&&(s.narrowSheetOpen=!0,x()),E(),f()},onConnectPort:(y,H,d)=>{e.handleConnectPort(y,H,d)},onDeleteEdge:y=>{s.selectedEdge=y,e.handleDeleteSelection()},onNodeDoubleClick:y=>{s.selectedStepIds=[y],s.narrowSheetOpen=!0,x(),E()},onViewportChange:y=>{s.savedViewport=y}}),i.setInteractionTool(s.interactionTool),r=mi(U);let z=b.querySelector("#wfStudioSearch");z.oninput=()=>{s.searchQuery=z.value,c()};let K=b.querySelector("#wfStudioLayerFilter");K.onchange=()=>{s.layerFilter=K.value,c()};let $=b.querySelector("#wfStudioKindFilter");$.onchange=()=>{s.kindFilter=$.value,c()};let B=b.querySelector("#wfStudioIncludeShadowed");B.onchange=()=>{s.includeShadowed=B.checked,c()},b.querySelector("#wfNewFlowBtn")?.addEventListener("click",()=>{e.startNewWorkflow("workflow")}),b.querySelector("#wfNewSubflowBtn")?.addEventListener("click",()=>{e.startNewWorkflow("subflow")}),b.querySelector("#wfRefreshLibBtn")?.addEventListener("click",()=>{At(),e.loadCatalog()}),b.querySelector("#wfToggleLibBtn")?.addEventListener("click",()=>{s.libraryDrawerOpen=!s.libraryDrawerOpen,x()}),b.querySelector("#wfCloseLibDrawerBtn")?.addEventListener("click",()=>{s.libraryDrawerOpen=!1,x()}),b.querySelector("#wfLibBackdrop")?.addEventListener("click",()=>{s.libraryDrawerOpen=!1,x()}),b.querySelector("#wfToggleSheetBtn")?.addEventListener("click",()=>{s.narrowSheetOpen=!s.narrowSheetOpen,x()}),b.querySelector("#wfSaveBtn")?.addEventListener("click",()=>{e.handleSaveWorkflow(!1)}),b.querySelector("#wfForkBtn")?.addEventListener("click",()=>{e.forkCurrentToCustom()}),b.querySelector("#wfDeleteBtn")?.addEventListener("click",()=>{e.handleDeleteWorkflow()}),b.querySelector("#wfRunLocalBtn")?.addEventListener("click",()=>{s.selectedRef&&n.onStartSessionLocal?.(s.selectedRef)}),b.querySelector("#wfSaveScopeSel")?.addEventListener("change",y=>{let H=y.target.value;s.draftScope=H==="repo"&&s.hasRepoLibrary?"repo":"global"}),b.querySelector("#wfStudioTrustCommandVerify")?.addEventListener("change",y=>{s.trustCommandVerify=y.target.checked}),b.querySelectorAll("[data-studio-pane]").forEach(y=>{y.onclick=()=>{let H=y.dataset.studioPane;if(H===s.activePane)return;let d=s.activePane==="yaml";s.activePane=H,A(!1),d&&s.isDirty&&e.syncFromYaml()}}),b.querySelectorAll("[data-graph-mode]").forEach(y=>{y.onclick=()=>{let H=y.dataset.graphMode;H!==s.graphViewMode&&(s.graphViewMode=H,H==="flattened"&&!s.preview&&s.draftDef?e.syncFromDefinition(!0):(L(),w(!1)))}}),b.querySelector("#wfDirToggleBtn")?.addEventListener("click",()=>{s.direction=s.direction==="TD"?"LR":"TD",L(),w(!1),window.requestAnimationFrame(()=>i?.fitToView())}),b.querySelector("#wfToolToggleBtn")?.addEventListener("click",()=>{s.interactionTool=s.interactionTool==="pan"?"select":"pan",i?.setInteractionTool(s.interactionTool),L()}),b.querySelector("#wfFitBtn")?.addEventListener("click",()=>i?.fitToView()),b.querySelector("#wfZoomInBtn")?.addEventListener("click",()=>i?.zoomBy(1.18)),b.querySelector("#wfZoomOutBtn")?.addEventListener("click",()=>i?.zoomBy(1/1.18)),b.querySelector("#wfUndoBtn")?.addEventListener("click",()=>e.applyUndoRedo("undo")),b.querySelector("#wfRedoBtn")?.addEventListener("click",()=>e.applyUndoRedo("redo"));let S=b.querySelector("#wfAddStepSel");S.onchange=()=>{let y=S.value;S.value="",y&&e.handleAddStep(y)};let T=b.querySelector("#wfStudioYamlEditor");T.oninput=()=>{e.cancelPendingSync(),s.draftYaml=T.value,s.loadedReadOnly||(s.isDirty=!0,s.yamlDirtyFromDef=!1,L())},b.querySelector("#wfYamlValidateBtn")?.addEventListener("click",()=>{e.syncFromYaml().then(y=>{R(y?"YAML 校验通过，已同步画布":"YAML 存在校验错误，请查看诊断条")})}),b.querySelector("#wfYamlCopyBtn")?.addEventListener("click",()=>{Ne(s.draftYaml,"已复制工作流 YAML")}),b.querySelector("#wfCopyMermaidBtn")?.addEventListener("click",()=>{s.preview?.mermaid&&Ne(s.preview.mermaid,"已复制 Mermaid 源码")}),l=ni(()=>{u()&&f()}),g=y=>{if(!u()||xn()!==null)return;let H=y.target,d=H?.tagName;if(d==="INPUT"||d==="TEXTAREA"||d==="SELECT"||!!H?.isContentEditable){(y.ctrlKey||y.metaKey)&&y.key.toLowerCase()==="s"&&(y.preventDefault(),e.handleSaveWorkflow(!1));return}let k=y.ctrlKey||y.metaKey,V=y.key.toLowerCase();k&&V==="z"&&!y.shiftKey?(y.preventDefault(),e.applyUndoRedo("undo")):k&&V==="z"&&y.shiftKey||k&&V==="y"?(y.preventDefault(),e.applyUndoRedo("redo")):k&&V==="c"&&s.selectedStepIds.length>0?(y.preventDefault(),e.handleCopySelection()):k&&V==="v"&&Un()?(y.preventDefault(),e.handleSmartPaste(!1)):k&&V==="s"?(y.preventDefault(),e.handleSaveWorkflow(!1)):k&&V==="a"&&s.activePane==="canvas"&&s.draftDef?(y.preventDefault(),s.selectedStepIds=(s.draftDef.steps||[]).map(q=>q.id),w(!1)):(y.key==="Delete"||y.key==="Backspace")&&s.activePane==="canvas"&&!s.loadedReadOnly&&(s.selectedStepIds.length>0||s.selectedEdge)?(y.preventDefault(),e.handleDeleteSelection()):!k&&y.key==="0"&&s.activePane==="canvas"?(y.preventDefault(),i?.fitToView()):y.key==="Escape"&&(s.narrowSheetOpen?(s.narrowSheetOpen=!1,x()):s.libraryDrawerOpen?(s.libraryDrawerOpen=!1,x()):(s.selectedStepIds.length>0||s.selectedEdge)&&(s.selectedStepIds=[],s.selectedEdge=null,w(!1)))},window.addEventListener("keydown",g)},W=()=>{e.cancelPendingSync(),i&&(s.savedViewport=i.getViewport(),i.destroy(),i=null),r&&(r.destroy(),r=null),l&&(l(),l=null),g&&(window.removeEventListener("keydown",g),g=null),o=null};return{mount(b){W(),o=b,b.className="wf-studio-host",b.innerHTML=M(),C(b)},unmount:W,isMounted:u,renderSidebarList:c,renderClipboardTray:f,renderDiskConflictBanner:h,updateDiagnosticsUi:v,renderToolbarState:L,updateYamlAndMetaUi:N,renderInspectorOnly:E,renderCanvasOnly:I,renderCanvasAndInspector:w,renderAllPanes:A,centerOnNodes(b){i?.centerOnNodes(b)},async flushFocusedInspectorInput(){let b=o?.querySelector("#wfStudioInspector"),O=document.activeElement;b&&O&&b.contains(O)&&(O.blur(),await Promise.resolve())},isInspectorFocused(){let b=o?.querySelector("#wfStudioInspector");return!!(b&&document.activeElement&&b.contains(document.activeElement))},setCatalogError(b){let O=o?.querySelector("#wfStudioList");O&&(O.innerHTML=`<div class="banner banner-err">${a(b)}</div>`)}}}var rl=50;function kn(e){return JSON.parse(JSON.stringify(e))}function ll(e="workflow"){return e==="subflow"?{schemaVersion:1,id:"custom-subflow",name:"自定义子流程",description:"可复用的子流程模板",kind:"subflow",entry:"step_1",maxTotalSteps:20,inputs:{},exits:["done"],steps:[{id:"step_1",title:"执行子步骤",kind:"agent",workspace:"isolated",session:"fresh",prompt:"请完成子流程任务并汇报结果。",next:"done"}]}:{schemaVersion:1,id:"custom-flow",name:"自定义工作流",description:"多步骤可视化编排工作流",kind:"workflow",entry:"implement",maxTotalSteps:40,inputs:{},steps:[{id:"implement",title:"实现需求",kind:"agent",workspace:"isolated",session:"fresh",prompt:"请完成需求开发并提交改动。",next:"verify_tests"},{id:"verify_tests",title:"运行托管测试",kind:"verify",mode:"test_queue",verifyPreset:"default",maxIterations:3,onMaxIterations:"$escalate",onPass:"deliver_main",onFail:"implement"},{id:"deliver_main",title:"提交交付队列",kind:"deliver",mode:"auto",onMergeFail:"implement"}]}}function Qs(e){return e?JSON.stringify({repoId:e.activeRepositoryId||"",defaultAdapter:e.config?.defaultAdapter||"",defaultModel:e.config?.defaultModel||"",verifyPresets:e.config?.verifyPresets||[],tiers:e.userConfig?.modelTiers||null,adapters:(e.adapters||[]).map(t=>`${t.name}:${t.isAvailable}:${t.statusSummary||""}`)}):""}function hi(e,t={}){let n={boardState:null,workflows:[],hasRepoLibrary:!1,skills:[],schema:null,skillsLoaded:!1,searchQuery:"",layerFilter:"",kindFilter:"",includeShadowed:!0,selectedRef:null,loadedLayer:"Global",loadedReadOnly:!1,loadedSourceSha256:"",diskConflictSha:null,diskConflictIgnoredSha:null,draftDef:null,draftYaml:"",draftScope:"global",draftHasComments:!1,visualCommentWarned:!1,isDirty:!1,yamlDirtyFromDef:!1,isNewDraft:!1,trustCommandVerify:!1,lastBoardInspectorSig:"",preview:null,diagnostics:[],hasCommandVerify:!1,sessionLocalCompatible:!1,activePane:"canvas",graphViewMode:"author",direction:"TD",interactionTool:"pan",savedViewport:null,selectedStepIds:[],selectedEdge:null,danglingByStep:{},undoStack:[],redoStack:[],libraryDrawerOpen:!1,narrowSheetOpen:!1},s=null,o,i=0,r=()=>!!s?.isMounted(),l=()=>{window.clearTimeout(o),o=void 0,i++},g=()=>{n.draftDef&&(n.undoStack.push({def:kn(n.draftDef),selectedStepIds:[...n.selectedStepIds],danglingByStep:kn(n.danglingByStep)}),n.undoStack.length>rl&&n.undoStack.shift(),n.redoStack=[])},u=async(B=!1)=>{if(!n.draftDef)return!1;window.clearTimeout(o),o=void 0;let S=async()=>{if(!n.draftDef)return!1;let T=++i;try{let y=await e.serializeWorkflow({definition:n.draftDef,workflowId:n.draftDef.id||"custom-flow",scope:n.draftScope});return T!==i?!1:(n.draftYaml=y.yamlContent||n.draftYaml,n.yamlDirtyFromDef=!1,n.preview=y.preview||null,n.diagnostics=y.diagnostics||[],n.hasCommandVerify=!!y.hasCommandVerify,n.sessionLocalCompatible=!!y.sessionLocalCompatible,s?.updateYamlAndMetaUi(),s?.renderCanvasOnly(),!0)}catch(y){return T!==i||(n.diagnostics=[{code:"SERIALIZE_ERROR",message:y.message}],s?.updateDiagnosticsUi()),!1}};return B?await S():(o=window.setTimeout(()=>{S()},220),!0)},c=async()=>{let B=++i;try{let S=await e.parseWorkflow({yamlContent:n.draftYaml,workflowId:n.draftDef?.id||void 0,scope:n.draftScope});return B!==i?!1:(S.definition&&(n.draftDef=S.definition),n.draftHasComments=!!S.hasComments,n.preview=S.preview||null,n.diagnostics=S.diagnostics||[],n.hasCommandVerify=!!S.hasCommandVerify,n.sessionLocalCompatible=!!S.sessionLocalCompatible,s?.updateYamlAndMetaUi(),s?.renderCanvasAndInspector(),S.valid)}catch(S){return n.diagnostics=[{code:"PARSE_ERROR",message:S.message}],s?.updateDiagnosticsUi(),!1}},f=async(B,S,T={})=>{if(!n.draftDef)return!1;if(n.loadedReadOnly)return R("内置模板只读，请先点击「派生副本」或粘贴时一键派生"),!1;if(n.draftHasComments&&!n.visualCommentWarned&&!T.skipCommentPrompt){if(!await Fe(`该 YAML 包含手工 # 注释。可视化编辑重新序列化后会移除手工注释；如需完整保留注释，请切换至「YAML 源码」标签页直接编辑。

是否继续可视化编辑？`,"YAML 注释保留提示","继续可视化编辑"))return!1;n.visualCommentWarned=!0}return g(),B(n.draftDef),T.nextSelection&&(n.selectedStepIds=T.nextSelection),T.nextDangling&&(n.danglingByStep=T.nextDangling),n.isDirty=!0,n.yamlDirtyFromDef=!0,s?.renderToolbarState(),s?.renderCanvasAndInspector(),u(!1),!0},h=B=>{if(!n.draftDef||n.loadedReadOnly)return;let S=B==="undo"?n.undoStack:n.redoStack,T=B==="undo"?n.redoStack:n.undoStack,y=S.pop();y&&(T.push({def:kn(n.draftDef),selectedStepIds:[...n.selectedStepIds],danglingByStep:kn(n.danglingByStep)}),n.draftDef=y.def,n.selectedStepIds=y.selectedStepIds,n.danglingByStep=y.danglingByStep,n.selectedEdge=null,n.isDirty=!0,n.yamlDirtyFromDef=!0,s?.renderToolbarState(),s?.renderCanvasAndInspector(),u(!1))},v=async()=>{if(!n.skillsLoaded){n.skillsLoaded=!0;try{let[B,S]=await Promise.all([e.listSkills().catch(()=>null),e.getWorkflowSchema().catch(()=>null)]);B?.skills&&(n.skills=B.skills),S&&(n.schema=S),r()&&s?.renderInspectorOnly()}catch{}}},L=async(B,S=!1)=>{if(!(!S&&n.isDirty&&!await Fe("当前工作流有未保存改动，切换将丢弃草稿。确定切换吗？","未保存改动","丢弃并切换",!0))){l();try{let T=await e.getWorkflow(B);n.selectedRef=T.canonicalRef,n.loadedLayer=T.layer,n.loadedReadOnly=!!T.isReadOnly,n.loadedSourceSha256=T.sourceSha256||"",n.diskConflictSha=null,n.diskConflictIgnoredSha=null,n.draftYaml=T.yamlContent||"",n.draftDef=T.definition?kn(T.definition):null,n.draftHasComments=!!T.hasComments,n.visualCommentWarned=!1,n.draftScope=T.layer==="Repo"&&n.hasRepoLibrary?"repo":"global",n.isDirty=!1,n.yamlDirtyFromDef=!1,n.isNewDraft=!1,n.trustCommandVerify=!1,n.preview=T.preview||null,n.diagnostics=T.diagnostics||[],n.hasCommandVerify=!!T.hasCommandVerify,n.sessionLocalCompatible=typeof T.sessionLocalCompatible=="boolean"?T.sessionLocalCompatible:!!(T.valid&&!T.hasCommandVerify),n.selectedStepIds=[],n.selectedEdge=null,n.danglingByStep={},n.undoStack=[],n.redoStack=[],n.savedViewport=null,n.libraryDrawerOpen=!1,n.narrowSheetOpen=!1,n.draftDef||(n.activePane="yaml"),t.onSelectedRefChange?.(n.selectedRef),r()&&s?.renderAllPanes(!0)}catch(T){R(`加载工作流失败：${T.message}`)}}},N=async B=>{try{let S=await e.listWorkflows({includeShadowed:!0});if(n.workflows=S.workflows||[],n.hasRepoLibrary=!!S.hasRepoLibrary,!n.hasRepoLibrary&&n.draftScope==="repo"&&(n.draftScope="global"),n.selectedRef&&!n.isNewDraft){let y=n.workflows.find(H=>H.canonicalRef===n.selectedRef);y&&n.loadedSourceSha256&&y.sourceSha256&&y.sourceSha256!==n.loadedSourceSha256&&y.sourceSha256!==n.diskConflictIgnoredSha&&(n.diskConflictSha=y.sourceSha256)}r()&&(s?.renderSidebarList(),s?.renderDiskConflictBanner());let T=B||(n.draftDef?null:n.selectedRef||n.workflows[0]?.canonicalRef||null);T&&T!==n.selectedRef?await L(T,!0):T&&!n.draftDef&&await L(T,!0)}catch(S){r()&&s?.setCatalogError(S.message)}},x=async B=>{if(n.isDirty&&!await Fe("当前草稿尚未保存，新建将替换当前编辑区。确定继续吗？","新建工作流","继续新建",!0))return;l();let S=ll(B);n.selectedRef=null,n.loadedLayer=n.hasRepoLibrary?"Repo":"Global",n.loadedReadOnly=!1,n.loadedSourceSha256="",n.diskConflictSha=null,n.diskConflictIgnoredSha=null,n.draftDef=S,n.draftScope=n.hasRepoLibrary?"repo":"global",n.draftHasComments=!1,n.visualCommentWarned=!1,n.isDirty=!0,n.yamlDirtyFromDef=!0,n.isNewDraft=!0,n.trustCommandVerify=!1,n.selectedStepIds=[],n.selectedEdge=null,n.danglingByStep={},n.undoStack=[],n.redoStack=[],n.savedViewport=null,n.activePane="canvas",n.graphViewMode="author",n.libraryDrawerOpen=!1,t.onSelectedRefChange?.(null),r()&&s?.renderAllPanes(!0),await u(!0)},E=async()=>{if(!n.draftDef)return!1;l();let B=(n.draftDef.id||"custom-flow").replace(/[^a-z0-9/_-]/gi,"-").toLowerCase(),S=B.endsWith("-custom")?`${B}-2`:`${B}-custom`;return n.draftDef=kn(n.draftDef),n.draftDef.id=S,n.draftDef.name=`${n.draftDef.name||B} (自定义副本)`,n.selectedRef=null,n.loadedReadOnly=!1,n.loadedSourceSha256="",n.diskConflictSha=null,n.draftScope=n.hasRepoLibrary?"repo":"global",n.loadedLayer=n.draftScope==="repo"?"Repo":"Global",n.isDirty=!0,n.yamlDirtyFromDef=!0,n.isNewDraft=!0,n.graphViewMode="author",n.undoStack=[],n.redoStack=[],t.onSelectedRefChange?.(null),r()&&s?.renderAllPanes(!1),await u(!0),R(`已派生自定义副本 ${S}，可自由编辑并保存`),!0};return{state:n,bindDom(B){s=B},cancelPendingSync:l,syncFromDefinition:u,syncFromYaml:c,mutateDefinition:f,applyUndoRedo:h,loadSkillsAndSchema:v,loadCatalog:N,loadWorkflowByRef:L,startNewWorkflow:x,forkCurrentToCustom:E,handleCopySelection:()=>{if(!n.draftDef||n.selectedStepIds.length===0){R("请先在画布中选中至少 1 个节点");return}let B=Gs(n.draftDef,n.selectedStepIds,n.selectedRef||n.draftDef.id||"draft");B&&(oi(B),R(`已复制 ${B.steps.length} 个节点（可跨工作流粘贴）`),s?.renderClipboardTray())},handleSmartPaste:async(B=!1)=>{let S=Un();if(!S){R("剪贴板为空，请先在任意工作流中复制节点");return}if(n.draftDef||await x("workflow"),!n.draftDef)return;if(n.loadedReadOnly){if(!await Fe(`当前打开的是只读内置模板 (${n.selectedRef||n.draftDef.id})。
是否一键派生自定义副本并将剪贴板中的 ${S.steps.length} 个节点粘贴进去？`,"派生副本并粘贴","派生并粘贴"))return;await E()}let T=B&&n.selectedStepIds.length===1?n.selectedStepIds[0]:null,y=ri(n.draftDef,S,{anchorStepId:T}),H={...n.danglingByStep};for(let[p,k]of Object.entries(y.danglingByStep))H[p]=[...H[p]||[],...k];await f(p=>{p.entry=y.nextDef.entry,p.inputs=y.nextDef.inputs,p.steps=y.nextDef.steps},"智能粘贴节点",{nextSelection:y.pastedStepIds,nextDangling:H})&&(n.activePane="canvas",n.graphViewMode="author",s?.renderAllPanes(!1),window.requestAnimationFrame(()=>s?.centerOnNodes(y.pastedStepIds)),R(y.summary))},handleDeleteSelection:async()=>{if(!n.draftDef||n.loadedReadOnly)return;if(n.selectedEdge){let S=n.selectedEdge;await f(T=>{let y=T.steps.find(H=>H.id===S.from);y&&(S.kind==="next"&&y.next===S.to?y.next=void 0:S.kind==="onApprove"&&y.onApprove===S.to?y.onApprove=void 0:S.kind==="onReject"&&y.onReject===S.to?y.onReject=void 0:S.kind==="onPass"&&y.onPass===S.to?y.onPass=void 0:S.kind==="onFail"&&y.onFail===S.to?y.onFail=void 0:S.kind==="onMergeFail"&&y.onMergeFail===S.to?y.onMergeFail=void 0:S.kind==="decisionBranch"&&y.branches?y.branches=y.branches.filter(H=>!(H.target===S.to&&(!S.branchName||H.name===S.branchName))):S.kind==="subflowExit"&&y.exits&&S.exitName&&delete y.exits[S.exitName])},"删除连线"),n.selectedEdge=null;return}if(n.selectedStepIds.length===0)return;let B=new Set(n.selectedStepIds);await f(S=>{S.steps=S.steps.filter(T=>!B.has(T.id));for(let T of S.steps)if(T.next&&B.has(T.next)&&(T.next=void 0),T.onApprove&&B.has(T.onApprove)&&(T.onApprove=void 0),T.onReject&&B.has(T.onReject)&&(T.onReject=void 0),T.onPass&&B.has(T.onPass)&&(T.onPass=void 0),T.onFail&&B.has(T.onFail)&&(T.onFail=void 0),T.onMergeFail&&B.has(T.onMergeFail)&&(T.onMergeFail=void 0),T.onMaxIterations&&B.has(T.onMaxIterations)&&(T.onMaxIterations=void 0),T.branches&&(T.branches=T.branches.map(y=>B.has(y.target)?{...y,target:""}:y)),T.exits)for(let y of Object.keys(T.exits))B.has(T.exits[y])&&delete T.exits[y];B.has(S.entry)&&(S.entry=S.steps[0]?.id||""),S.budgets?.onBudgetExceeded&&B.has(S.budgets.onBudgetExceeded)&&(S.budgets={...S.budgets,onBudgetExceeded:void 0})},"删除选中步骤",{nextSelection:[]});for(let S of B)delete n.danglingByStep[S]},handleAddStep:async B=>{if(n.draftDef||await x("workflow"),!n.draftDef)return;if(n.loadedReadOnly){if(!await Fe("内置模板只读，是否先派生自定义副本再添加节点？","派生副本","派生副本"))return;await E()}let S=new Set(n.draftDef.steps.map(V=>V.id)),T=1,y=`${B}_${T}`;for(;S.has(y);)T++,y=`${B}_${T}`;let d={id:y,title:{agent:"执行步骤",parallel:"并行只读评审",approval:"人工审批",verify:"自动化验证",decision:"分支决策",publish:"分阶段推分支",deliver:"终态交付",subflow:"调用子流程"}[B]||B,kind:B};B==="agent"?(d.workspace="isolated",d.session="fresh",d.prompt="请完成本步骤任务并汇报结果。"):B==="parallel"?(d.joinMode="all",d.parallelBranches=[{id:"reviewer_a",title:"独立评审 A",workspace:"read_only",session:"fresh",prompt:"请独立审查当前变更并输出审查报告。",outputs:[{path:"review-a.md",required:!0}]},{id:"reviewer_b",title:"独立评审 B",workspace:"read_only",session:"fresh",prompt:"请从独立视角审查当前变更并输出审查报告。",outputs:[{path:"review-b.md",required:!0}]}]):B==="verify"?(d.mode="test_queue",d.verifyPreset="default"):B==="publish"?d.mode="push_branch":B==="deliver"?d.mode="auto":B==="decision"?d.branches=[{name:"pass",target:"",role:"pass"},{name:"fail",target:"",role:"fail"}]:B==="subflow"&&(d.uses=n.workflows.find(V=>V.kind==="Subflow")?.canonicalRef||"",d.exits={done:""});let p=n.selectedStepIds.length===1?n.selectedStepIds[0]:null;await f(V=>{if(V.steps.push(d),V.entry||(V.entry=y),p){let q=V.steps.find(m=>m.id===p);if(q){let m=wt(q.kind);(m==="agent"||m==="parallel")&&!q.next?q.next=y:m==="approval"&&!q.onApprove?q.onApprove=y:(m==="verify"||m==="publish")&&!q.onPass&&(q.onPass=y)}}},`添加节点 ${y}`,{nextSelection:[y]})&&(n.activePane="canvas",n.graphViewMode="author",s?.renderAllPanes(!1),window.requestAnimationFrame(()=>s?.centerOnNodes([y])))},handleSaveAsSubflow:async()=>{if(!n.draftDef||n.selectedStepIds.length===0)return;let B=`${(n.draftDef.id||"flow").replace(/[^a-z0-9_-]/gi,"-")}-sub`,S=li(n.draftDef,n.selectedStepIds,B,`${n.draftDef.name||"子流程"} · 提取`);S&&(n.isDirty&&!await Fe("将打开新提取的子流程草稿，当前未保存的父流程改动会丢失。确定继续吗？","另存为子流程","继续提取",!0)||(n.selectedRef=null,n.loadedReadOnly=!1,n.loadedSourceSha256="",n.diskConflictSha=null,n.draftDef=S,n.draftScope=n.hasRepoLibrary?"repo":"global",n.loadedLayer=n.draftScope==="repo"?"Repo":"Global",l(),n.isDirty=!0,n.yamlDirtyFromDef=!0,n.isNewDraft=!0,n.selectedStepIds=[],n.danglingByStep={},n.undoStack=[],n.redoStack=[],n.activePane="canvas",n.graphViewMode="author",t.onSelectedRefChange?.(null),s?.renderAllPanes(!0),await u(!0),R(`已从选中节点提取子流程 ${S.id}，请确认 exits 后保存`)))},handleSaveWorkflow:async(B=!1)=>{if(n.activePane==="yaml")await c();else if(n.draftDef&&(await s?.flushFocusedInspectorInput(),(n.yamlDirtyFromDef||!n.draftYaml.trim())&&!await u(!0))){R("工作流 YAML 序列化失败，请检查属性配置后重试");return}let S=(n.draftDef?.id||"").trim();if(!S){R("请先在属性检查器或 YAML 中填写有效的流程 ID");return}if(n.draftScope==="repo"&&!n.hasRepoLibrary){R("当前无活跃仓库，请保存至全局库 (Global)"),n.draftScope="global";return}if(n.hasCommandVerify&&e.mode==="mcp"){R("安全策略禁止经 MCP 保存含 verify(command) 的工作流，请在 Web 看板人工授信保存");return}if(n.hasCommandVerify&&!n.trustCommandVerify){R("含 verify(command) 的工作流须先勾选「人工授信 verify(command)」");return}let T=!B&&!n.isNewDraft&&n.selectedRef===`${n.draftScope}:${S}`&&n.loadedSourceSha256?n.loadedSourceSha256:void 0;try{let y=await e.saveWorkflow({workflowId:S,yamlContent:n.draftYaml,scope:n.draftScope,trustCommandVerify:e.mode==="web"&&n.hasCommandVerify&&n.trustCommandVerify,expectedSourceSha256:T});At(),n.loadedSourceSha256=y.sourceSha256||"",n.selectedRef=y.canonicalRef,n.loadedLayer=y.layer,n.loadedReadOnly=!1,n.isDirty=!1,n.yamlDirtyFromDef=!1,n.isNewDraft=!1,n.diskConflictSha=null,n.diskConflictIgnoredSha=null,R(`已保存工作流：${y.canonicalRef}`),t.onSelectedRefChange?.(n.selectedRef),await N(y.canonicalRef),await t.onLibraryChanged?.(),s?.renderToolbarState(),s?.renderDiskConflictBanner()}catch(y){let H=y;H.status===409||H.code==="WORKFLOW_CONFLICT"||H.message.includes("WORKFLOW_CONFLICT")?(n.diskConflictSha=H.actualSourceSha256||"updated",s?.renderDiskConflictBanner(),R("保存冲突：磁盘上的工作流已被其他会话修改，请选择重新加载或强制覆盖")):R(`保存失败：${H.message}`)}},handleDeleteWorkflow:async()=>{if(!n.selectedRef||n.loadedReadOnly||n.isNewDraft)return;let B=n.loadedLayer==="Repo"?"repo":"global";if(await Fe(`确定删除工作流 ${n.selectedRef} 吗？删除后无法恢复。`,"删除工作流","确认删除",!0)){l();try{await e.deleteWorkflow(n.selectedRef,B),At(),R(`已删除工作流：${n.selectedRef}`),n.selectedRef=null,n.draftDef=null,n.isDirty=!1,n.yamlDirtyFromDef=!1,await N(),await t.onLibraryChanged?.()}catch(T){R(`删除失败：${T.message}`)}}},handleConnectPort:(B,S,T)=>{!n.draftDef||n.loadedReadOnly||n.graphViewMode==="flattened"||(f(y=>{let H=y.steps.find(d=>d.id===B);if(H){if(S==="next")H.next=T;else if(S==="onApprove")H.onApprove=T;else if(S==="onReject")H.onReject=T;else if(S==="onPass")H.onPass=T;else if(S==="onFail")H.onFail=T;else if(S==="onMergeFail")H.onMergeFail=T;else if(S==="decisionBranch"){H.branches=[...H.branches||[]];let d=H.branches.find(p=>!p.target);d?d.target=T:H.branches.push({name:`to_${T}`,target:T,role:"pass"})}else if(S==="subflowExit"){let d={...H.exits||{}},p=Object.entries(d).find(([,V])=>!V||!String(V).trim()),k=p?p[0]:"done";d[k]=T,H.exits=d}}},`连接 ${B} → ${T}`),n.danglingByStep[B]&&(n.danglingByStep[B]=n.danglingByStep[B].filter(y=>y.edgeKind!==S),n.danglingByStep[B].length===0&&delete n.danglingByStep[B]))},handleResolveDangling:(B,S,T)=>{f(y=>{let H=y.steps.find(d=>d.id===B);if(H)if(S.edgeKind==="next")H.next=T;else if(S.edgeKind==="onApprove")H.onApprove=T;else if(S.edgeKind==="onReject")H.onReject=T;else if(S.edgeKind==="onPass")H.onPass=T;else if(S.edgeKind==="onFail")H.onFail=T;else if(S.edgeKind==="onMergeFail")H.onMergeFail=T;else if(S.edgeKind==="onMaxIterations")H.onMaxIterations=T;else if(S.edgeKind==="decisionBranch"&&H.branches){let d=H.branches.find(p=>p.name===S.branchName);d&&(d.target=T)}else S.edgeKind==="subflowExit"&&S.exitName&&(H.exits={...H.exits||{},[S.exitName]:T})},"重连悬空边"),n.danglingByStep[B]=(n.danglingByStep[B]||[]).filter(y=>y!==S),n.danglingByStep[B].length===0&&delete n.danglingByStep[B]},handleDismissDangling:(B,S)=>{n.danglingByStep[B]=(n.danglingByStep[B]||[]).filter((T,y)=>y!==S),n.danglingByStep[B].length===0&&delete n.danglingByStep[B],s?.renderCanvasAndInspector()},updateBoardState:B=>{if(n.boardState=B,!r())return;let S=Qs(B);S!==n.lastBoardInspectorSig&&(n.lastBoardInspectorSig=S,!s?.isInspectorFocused()&&s?.renderInspectorOnly())},resetForRepositoryChange:()=>{l(),n.skillsLoaded=!1,n.skills=[],n.schema=null,n.lastBoardInspectorSig="",n.loadedLayer==="Repo"&&(n.selectedRef=null,n.draftDef=null,n.draftYaml="",n.isDirty=!1,n.yamlDirtyFromDef=!1,n.isNewDraft=!1,n.loadedSourceSha256="",n.diskConflictSha=null,n.diskConflictIgnoredSha=null,n.selectedStepIds=[],n.selectedEdge=null,n.danglingByStep={}),r()&&(v(),N())}}}function vi(e,t={}){let n=hi(e,t),s=gi(n,e,t);return n.bindDom(s),{async mount(o,i,r){s.unmount(),n.state.boardState=i,n.state.lastBoardInspectorSig=Qs(i),s.mount(o),n.loadSkillsAndSchema(),n.state.draftDef&&(!r||r===n.state.selectedRef)?(s.renderAllPanes(!1),n.loadCatalog()):await n.loadCatalog(r||n.state.selectedRef)},unmount:s.unmount,updateBoardState(o){n.updateBoardState(o)},async openRef(o){o&&o!==n.state.selectedRef&&await n.loadWorkflowByRef(o)},async refreshCatalogOnly(){s.isMounted()&&await n.loadCatalog()},resetForRepositoryChange(){n.resetForRepositoryChange()},getSelectedRef(){return n.state.selectedRef},hasUnsavedDraft(){return n.state.isDirty}}}function yi(e){fo();let t=null,n=null,s=null,o=null,i=hs(),r=i.view||"board",l=i.ref||null,g=!1,u=!1,c=new Set,f=new Set,h=null,v=!0,L="24h",N=new Map,x=0,E=!1,I="",w="normal",A="",M={timePreset:"all",customFrom:"",customTo:"",filterTerminalOnly:!0,search:"",selectedTagId:null,includeChildTags:!0,includeArchived:!1},C=document.getElementById("mainContent"),W=document.getElementById("batchActionBar"),b=document.getElementById("refreshBtn"),O=document.getElementById("createBtn"),U=document.getElementById("archiveBoxBtn"),z=document.getElementById("sessionLocalBtn"),K=document.getElementById("sessionLocalBadge"),$=document.getElementById("delegatedBtn"),B=document.getElementById("delegatedBadge"),S=document.getElementById("brickDraftBtn"),T=document.getElementById("brickDraftBadge");Bo();let y=lo({onLocateTask:j=>{r!=="board"&&(r="board",dn("board"),He()),Ns(C,j)||de.refreshAll(!0,!0).then(()=>{Ns(C,j)})},onOpenTaskDetail:j=>{$e(j,!1)},onRollbackCheckpoint:j=>{Ss(j),$e(j,!1).then(()=>{document.getElementById("detailSlotCheckpoints")?.scrollIntoView({behavior:"smooth",block:"center"})})},onReconnect:()=>{e.reconnectLiveStream?.(),de.refreshAll(!0,!1)}}),H=()=>{p(),Ts(),At(),ee.reset(),se.reset(),ae.resetCaches(),pe.resetCaches(),G.resetCaches(),u=!1,c.clear(),f.clear(),h=null,N.clear(),M.selectedTagId=null,M.search="",oe.resetFilterInputs(),n=null,s=null,de.resetSignatures(),Q.resetForRepositoryChange()},d=xo(e,{onRepositoryChanged:async()=>{H(),await de.refreshAll(!1,!0)},onUserConfigUpdated:async()=>{await de.refreshAll(!1,!0)}}),p=()=>{o=null,xs(),Te("detailDrawer")};We({id:"detailDrawer",onClose:p,hasUnsavedChanges:Ms,unsavedMessage:"信箱中有未发送的消息或附件，已阻止点击外侧关闭"}),We({id:"attachModal",onClose:()=>Te("attachModal"),hasUnsavedChanges:()=>{let j=document.getElementById("attachModal");if(!j||j.classList.contains("hidden"))return!1;let ne=document.getElementById("inAttachSessionId").value.trim(),ve=document.getElementById("inAttachTitle").value.trim(),ge=document.getElementById("inAttachDesc").value.trim();return!!(ne||ve||ge)},unsavedMessage:"绑定会话表单有未保存输入，已阻止点击外侧关闭"}),We({id:"perfPlanModal",onClose:()=>Te("perfPlanModal")}),We({id:"fastForwardModal",onClose:()=>Te("fastForwardModal")});let k=()=>{d.open(t,"user")},V=Oo(e,async()=>{await de.refreshAll(!1,!0)},k),q=ma(e,async j=>{j&&(f.clear(),h=null),await de.refreshAll(!1,!0)},k),m=Fo(e,async()=>{await de.refreshAll(!1,!0)}),D=Po(e,async()=>{await de.refreshAll(!1,!0)},k),P=Za(e),_=Eo(e),ee=No(e,(j,ne)=>{Ye(t)&&V.openCreate(t,null,{title:j,description:ne})}),se=so(e),F=Ao(e,{onOpenUpdateFeedSettings:()=>{d.open(t,"user")},onReconnectingChange:(j,ne)=>{E=j,I=ne||"新版服务正在重启，预计 2~10 秒自动重连...";let ve=(t?.snapshot?.scheduledTasks||[]).filter(ge=>ge.hasOverlapWarning);oe.renderSystemAlertBar(ve)},onStatusLoaded:j=>{let ne=document.getElementById("menuUpdateMeta");if(ne){let ve=st(j.currentVersion);ne.textContent=j.lastCheck?.hasUpdate?`${ve} · 有新版`:ve}},onUpdateCompleted:async()=>{await de.refreshAll(!1,!0)}}),X=Do(e,{onLifecycleModeChange:(j,ne)=>{w=j,A=ne||"";let ve=(t?.snapshot?.scheduledTasks||[]).filter(ge=>ge.hasOverlapWarning);oe.renderSystemAlertBar(ve)},onRestartCompleted:async()=>{await de.refreshAll(!1,!0)}}),te=Co(e,async()=>{await de.refreshAll(!1,!0)},j=>{$e(j,!1)},k),ae=Lo(e,{onCountsChanged:(j,ne)=>{let ve=document.getElementById("menuSessionLocalMeta");ve&&(ve.textContent=ne>0?`⚠ ${ne} 待审`:j>0?`${j} 运行`:""),ne>0?(K.textContent=String(ne),K.classList.remove("hidden"),z.classList.add("btn-warn")):j>0?(K.textContent=String(j),K.classList.remove("hidden"),z.classList.remove("btn-warn")):(K.classList.add("hidden"),z.classList.remove("btn-warn"))},onOpenLibrary:j=>{re(j)}}),pe=ba(e,{onPendingCountChanged:j=>{let ne=document.getElementById("menuBrickDraftMeta");ne&&(ne.textContent=j>0?`⚠ ${j} 待审`:""),j>0?(T.textContent=String(j),T.classList.remove("hidden"),S.classList.add("btn-warn")):(T.classList.add("hidden"),S.classList.remove("btn-warn"))},onOpenWorkflowStudio:j=>{re(j)},onOpenTaskDetail:j=>{$e(j,!1)},onLibraryChanged:async()=>{await de.refreshAll(!0,!1)}}),G=Ma(e,{onCountsChanged:j=>{let ne=document.getElementById("menuDelegationsMeta");ne&&(ne.textContent=j>0?`${j} 活跃`:""),j>0?(B.textContent=String(j),B.classList.remove("hidden")):B.classList.add("hidden")},onOpenWorkflowStudio:j=>{re(j)}}),Q=vi(e,{onLibraryChanged:async()=>{await de.refreshAll(!1,!0)},onStartSessionLocal:j=>{ae.open(j)},onSelectedRefChange:j=>{r==="workflows"&&dn("workflows",j)},onOpenUserTierConfig:k});function re(j){j&&(l=j),r!=="workflows"?(r="workflows",dn("workflows",j||Q.getSelectedRef()),He()):j&&(dn("workflows",j),Q.openRef(j))}let Y={onSelectTask:j=>{$e(j,!1)},onUpdateRuntime:async(j,ne,ve,ge,Le,je)=>{try{await e.updateRuntime(j,ne,ve,ge,Le,je),Le&&R("已手动解除合并独占锁"),je!==void 0&&R(je?"已暂停合并与测试队列":"已恢复合并与测试队列"),await de.refreshAll(!1,!0)}catch(at){R(`更新运行配置失败：${at.message}`)}},onProbeAntigravity:async()=>{try{let j=await e.probeAntigravity();return R(j.message||(j.connected?"Antigravity 连接正常":"Antigravity 未连接")),await de.refreshAll(!1,!0),j}catch(j){return R(`检测 Antigravity 连接失败：${j.message}`),null}},onConnectAntigravity:async j=>{try{let ne=await e.connectAntigravity(j);return R(ne.message||(ne.connected?"Antigravity 已连接":"Antigravity 连接失败")),ne.connected&&await de.refreshAll(!1,!0),ne}catch(ne){return R(`连接 Antigravity 失败：${ne.message}`),null}},onProbeAdapter:async j=>{try{let ne=await e.probeAdapter(j),ve=ne.connected?`${j} 连接正常`:`${j} 未连接`,ge=typeof ne.syncedModelCount=="number"&&ne.syncedModelCount>0?`（已同步 ${ne.syncedModelCount} 个模型）`:"";return R(`${ne.message||ve}${ge}`),await de.refreshAll(!1,!0),ne}catch(ne){return R(`检测 ${j} 连接失败：${ne.message}`),null}},onRefreshAdapterModels:async j=>{try{let ne=await e.refreshAdapterModels(j),ve=ne.models?.length??0;return R(`已刷新 ${ne.adapterName||j} 模型列表（共 ${ve} 个模型）`),await de.refreshAll(!1,!0),ne}catch(ne){return R(`刷新 ${j} 模型失败：${ne.message}`),null}},onApplyPerformancePreset:async j=>{try{let ne=await e.applyPerformancePreset(j,!1);R(ne.record.succeeded?`已应用性能预设「${ne.record.presetName}」：${ne.record.summary}`:`预设「${ne.record.presetName}」部分失败：${ne.record.errorMessage||ne.record.summary}`),await de.refreshAll(!1,!0),Z.syncStatus(!0)}catch(ne){R(`应用性能预设失败：${ne.message}`)}},onOpenPerformancePlanModal:()=>{oe.closeAllPopovers(),we()},onOpenTestProfilerModal:()=>{oe.closeAllPopovers(),Ye(t)&&ee.open(t)},onShowToast:j=>{R(j)}},ie={onSwitchRepo:async j=>{try{let ne=await e.switchRepository(j);R(`已切换仓库：${ne.repository.name}`),H(),await de.refreshAll(!1,!0)}catch(ne){R(`切换仓库失败：${ne.message}`)}},onOpenManager:j=>{d.open(t,j)}},Z=Mo(e,{getBoardState:()=>t,onRefreshAll:(j,ne)=>de.refreshAll(j,ne),onToggleDispatchPaused:j=>Y.onUpdateRuntime(j)}),oe=To({getBoardState:()=>t,getActiveView:()=>r,filterState:M,popoverCallbacks:Y,repoSwitcherCallbacks:ie,isUpdateReconnecting:()=>E,getUpdateReconnectMessage:()=>I,getSystemLifecycleMode:()=>w,getSystemLifecycleMessage:()=>A,onRenderHibernateControlsAndBanner:()=>Z.renderControlsAndBanner(),onRenderBatchActionBar:()=>{da({batchActionBarEl:W,transport:e,getBoardState:()=>t,getActiveView:()=>r,selectedTaskIds:f,clearLastSelectedTaskId:()=>{h=null},getSelectedTaskId:()=>o,onCloseDetailDrawer:p,onOpenBatchEdit:(j,ne)=>q.open(j,ne),onRenderMainView:He,onRefreshAll:(j,ne)=>de.refreshAll(j,ne)})},onRenderFollowAgentPopover:()=>y.renderPopover(),onOpenUpdateModal:()=>F.open(),onOpenSystemModal:()=>X.open(),onReconnectSystem:()=>X.reconnect(),onOpenScheduleModal:j=>te.open(j),onOpenDetail:j=>{$e(j,!1)},onOpenRepoManager:(j,ne)=>d.open(j,ne),onTimelineThemeChanged:()=>{r==="timeline"&&t&&n&&Ye(t)&&He()},onRefreshAll:(j,ne)=>de.refreshAll(j,ne)}),de=la(e,{getBoardState:()=>t,setBoardState:j=>{t=j},getTimelineReport:()=>n,setTimelineReport:j=>{n=j},setLedgerReport:j=>{s=j},getActiveView:()=>r,getFilterState:()=>M,getArchivedSectionExpanded:()=>u,getTimelineIncludeArchived:()=>v,getTimelineRangePreset:()=>L,getSelectedTaskId:()=>o,isWorkflowStudioMounted:()=>g,isUpdateReconnecting:()=>E,getSystemLifecycleMode:()=>w,isHibernateTrackingActive:()=>Z.isTrackingActive(),onFollowAgentRepoMeta:j=>y.setRepoMeta(j),liveEventCallbacks:{onConnectionState:j=>y.setConnectionState(j),onConnectedMeta:j=>{typeof j.latestSeq=="number"&&y.setRepoMeta({latestSeq:j.latestSeq})},onActivity:j=>y.handleActivity(j),onResyncRequired:j=>y.handleResyncRequired(j)},onRenderMainView:()=>He(),onRenderHeaderAndPopovers:()=>oe.renderHeaderAndPopovers(),onSyncHibernateStatus:j=>{Z.syncStatus(j)},onOpenDetailSilent:j=>$e(j,!0),onRefreshWorkflowCatalog:()=>{Q.refreshCatalogOnly()},onRefreshSessionLocalIfOpen:()=>{ae.refreshIfOpen(),G.refreshIfOpen(),pe.refreshIfOpen()},onRenderErrorState:(j,ne)=>Ie(j,ne),onInitialConnected:()=>{F.loadInitialStatus(),Z.syncStatus(!0)}}),ke={onRefresh:()=>e.getPerformancePlans(),onSetEnabled:async j=>{let ne=await e.setPerformancePlanEnabled(j);return await de.refreshAll(!0,!0),ne},onSavePreset:async j=>{let ne=await e.savePerformancePreset(j);return await de.refreshAll(!0,!0),ne.snapshot},onDeletePreset:async j=>{let ne=await e.deletePerformancePreset(j);return await de.refreshAll(!0,!0),ne},onApplyPreset:async(j,ne)=>{let ve=await e.applyPerformancePreset(j,ne);return await de.refreshAll(!0,!0),Z.syncStatus(!0),ve},onSaveRule:async j=>{let ne=await e.savePerformanceRule(j);return await de.refreshAll(!0,!0),ne.snapshot},onDeleteRule:async j=>{let ne=await e.deletePerformanceRule(j);return await de.refreshAll(!0,!0),ne},onToggleRule:async(j,ne)=>{let ve=await e.togglePerformanceRule(j,ne);return await de.refreshAll(!0,!0),ve.snapshot},onApplyTemplate:async j=>{let ne=await e.applyPerformanceTemplate(j);return await de.refreshAll(!0,!0),ne},onConfirm:(j,ne,ve="确定",ge=!1)=>Fe(ne,j,ve,ge),onShowToast:j=>R(j)};async function we(){Re("perfPlanModal");try{t?.performancePlan&&dt(t.performancePlan,ke);let j=await e.getPerformancePlans();dt(j,ke)}catch(j){R(`加载性能计划失败：${j.message}`)}}function he(){if(!t||!t.snapshot){R("请先添加或选择一个 Git 仓库");return}let j=document.getElementById("fastForwardTargetHint");j&&(j.textContent=`目标仓库：${t.snapshot.repositoryName} · 本地分支：${t.snapshot.baseBranch}`),document.getElementById("fastForwardCleanUntracked").checked=!1,Re("fastForwardModal")}async function Se(){try{if(!Ye(t)){R("请先添加或选择一个 Git 仓库");return}r!=="board"&&(r="board"),u?He():(u=!0,await de.refreshAll(!1,!0)),window.requestAnimationFrame(()=>{zo(C,"archived")})}catch(j){R(`跳转归档区失败：${j.message}`)}}function Ie(j,ne){if(t){R(`${j}：${ne}`);return}wn(C),C.className="tree-page",C.innerHTML=`
      <div style="padding:36px 18px;text-align:center;color:var(--text-muted);">
        <div style="font-size:14px;font-weight:600;color:var(--err);margin-bottom:8px;">${a(j)}</div>
        <div style="font-size:12px;margin-bottom:14px;white-space:pre-wrap;word-break:break-word;">${a(ne)}</div>
        <button id="retryBootBtn" class="btn btn-primary">立即重试</button>
      </div>
    `;let ve=document.getElementById("retryBootBtn");ve&&(ve.onclick=()=>{de.refreshAll(!1,!0)})}function He(){if(t){if(oe.renderHeaderAndPopovers(),r==="workflows"){W.classList.add("hidden"),wn(C);let j=l;l=null,g?(Q.updateBoardState(t),j&&Q.openRef(j)):(g=!0,Q.mount(C,t,j)),tn();return}if(g&&(Q.unmount(),g=!1),!Ye(t)){W.classList.add("hidden"),wn(C),So(C,t,e,{onRepositoryChanged:async()=>{H(),await de.refreshAll(!1,!0)},onUserConfigUpdated:async()=>{await de.refreshAll(!1,!0)},onOpenWorkflowLibrary:()=>{re()},onOpenSessionLocal:()=>{ae.open()}});return}r==="board"?Ko(C,t,{archivedSectionExpanded:u,collapsedTaskIds:c,selectedTaskIds:f},{onSelectTask:j=>{$e(j,!1)},onToggleTaskSelection:(j,ne,ve,ge)=>{if(ve&&h!==null&&ge.length>0){let Le=ge.indexOf(h),je=ge.indexOf(j);if(Le>=0&&je>=0){let at=Math.min(Le,je),Jt=Math.max(Le,je);for(let ct=at;ct<=Jt;ct++)ne?f.add(ge[ct]):f.delete(ge[ct])}else ne?f.add(j):f.delete(j)}else ne?f.add(j):f.delete(j);h=j,He()},onToggleSectionSelection:(j,ne)=>{for(let ve of j)ne?f.add(ve):f.delete(ve);He()},onOpenTaskFolder:j=>{(async()=>{try{let ne=await e.openTaskStorageFolder(j);R(ne.message||`已打开工单 #${j} 文件空间`)}catch(ne){R(`打开文件空间失败：${ne.message}`)}})()},onForceWake:j=>{(async()=>{try{await e.forceWake(j,"用户从看板卡片点击强制唤醒"),R(`工单 #${j} 已强制唤醒`),await de.refreshAll(!1,!0)}catch(ne){R(`强制唤醒失败：${ne.message}`)}})()},onApprovePlan:j=>{(async()=>{let ne=t?.snapshot?.tasks?.find(ve=>ve.id===j);try{await e.approvePlan(j,!0,{expectedRevision:ne?.revision,expectedPlanSha256:ne?.currentPlanSha256??void 0}),R(`工单 #${j} 已批准并开工`),await de.refreshAll(!1,!0)}catch(ve){await ht(ve,{actionLabel:`批准工单 #${j} 方案`,onRefresh:()=>de.refreshAll(!1,!0)})||R(`批准失败：${ve.message}`)}})()},onCompleteManualTask:j=>{(async()=>{let ne=t?.snapshot?.tasks?.find(ge=>ge.id===j);if(await Fe(`确认人工参与工单 #${j}${ne?`《${ne.title}》`:""}已完成并解锁下游依赖工单吗？（如需填写处理备注或拉起 AI 协助会话，请点“取消”后点击卡片进入详情页）`,"确认完成人工工单","确认完成"))try{await e.completeTask(j,"人工确认完成"),R(`人工参与工单 #${j} 已确认完成`),await de.refreshAll(!1,!0)}catch(ge){R(`标记完成失败：${ge.message}`)}})()},onRetryTask:j=>{(async()=>{try{await e.retryTask(j),R(`工单 #${j} 已重新激活`),await de.refreshAll(!1,!0)}catch(ne){R(`重新激活失败：${ne.message}`)}})()},onStartTaskNow:j=>{(async()=>{try{await e.startTaskNow(j),R(`工单 #${j} 已手动开始执行`),await de.refreshAll(!1,!0)}catch(ne){R(`手动开始执行失败：${ne.message}`)}})()},onArchiveTask:(j,ne)=>{(async()=>{try{let ve=await e.archiveTask(j,ne);R(ve.message||(ne?`工单 #${j} 已归档`:`工单 #${j} 已取消归档`)),ne&&o===j&&p(),await de.refreshAll(!1,!0)}catch(ve){R(`归档操作失败：${ve.message}`)}})()},onBulkArchiveDone:j=>{j.length&&(async()=>{R(`正在归档 ${j.length} 条已完成工单...`);try{let ne=await e.archiveTasksBatch(j,!0);o!==null&&j.includes(o)&&p(),R(ne.message||`已归档 ${ne.archivedTaskCount??j.length} 条已完成工单`),await de.refreshAll(!1,!0)}catch(ne){R(`批量归档失败：${ne.message}`)}})()},onToggleTreeNode:j=>{c.has(j)?c.delete(j):c.add(j),He()},onSetTreeCollapsedAll:(j,ne)=>{for(let ve of j)ne?c.add(ve):c.delete(ve);He()},onToggleArchivedSection:()=>{u=!u,de.refreshAll(!1,!0)}}):(wn(C),n?Yo(C,n,t.snapshot.tags||[],{onSelectTask:j=>{$e(j,!1)},includeArchived:v,onToggleIncludeArchived:()=>{v=!v,de.refreshAll(!1,!0)},rangePreset:M.timePreset!=="all"?M.timePreset==="custom"?"custom":M.timePreset:L,onChangeRangePreset:j=>{L=j,M.timePreset!=="all"&&(M.timePreset="all",oe.hideCustomTimeWrap()),de.refreshAll(!1,!0)},ledgerReport:s}):(C.className="tree-page",C.innerHTML='<div class="empty-col" style="padding:32px;">正在加载时间与并行度分析...</div>')),tn(),V.refresh(t),q.refresh(t),m.refresh(t),D.refresh(t),te.refresh(t)}}function Ke(j,ne){if(N.delete(j),N.set(j,ne),N.size>40){let ve=N.keys().next().value;ve!==void 0&&N.delete(ve)}}function Pe(j){let ne=t?.snapshot;if(!ne)return null;let ve=ne.tasks||[],ge=ve.find(Ee=>Ee.id===j);if(!ge)return null;let Le=new Map(ve.map(Ee=>[Ee.id,Ee])),je=new Map((ne.tags||[]).map(Ee=>[Ee.id,Ee])),at=ge.parentTaskId?Le.get(ge.parentTaskId)??null:null,Jt=ve.filter(Ee=>Ee.parentTaskId===j),ct=ve.filter(Ee=>(Ee.dependencyIds||[]).includes(j)),jn=(ge.dependencyIds||[]).map(Ee=>Le.get(Ee)).filter(Ee=>!!Ee).map(Ee=>({taskId:Ee.id,title:Ee.title,status:Ee.status,mergedCommitHash:Ee.mergedCommitHash??null})),ye=(ge.tagIds||[]).map(Ee=>je.get(Ee)).filter(Ee=>!!Ee),me=t?.testQueue,Be=[...me?.running||[],...me?.queued||[],...me?.recentCompleted||[]].find(Ee=>Ee.taskId===j)??null;return{detail:{task:ge,parentTask:at,subtasks:Jt,subtaskProgress:ne.subtaskProgressByTaskId?.[String(j)]??null,tags:ye,prerequisites:jn,dependents:ct,events:[],stageSpans:[],messages:[],attachments:[],workspaceFiles:[],unreadMessageCount:ne.unreadMessageCounts?.[String(j)]??0},sessionOpenHint:"",liveSessionState:null,waiterConnected:(t?.connectedWaiterTaskIds||[]).includes(j),collabWaiterConnected:(t?.connectedCollabWaiterTaskIds||[]).includes(j),mergeWaiterConnected:(t?.connectedMergeWaiterTaskIds||[]).includes(j),pendingMergeRetry:(t?.pendingMergeRetryTaskIds||[]).includes(j),isStaleSession:(ne.staleSessionTaskIds||[]).includes(j),sessionActivity:ne.sessionActivities?.[String(j)]??null,latestTestRun:Be}}function pt(j){if(!j?.detail?.task)throw new Error("工单详情数据不完整");let ne=new Map((t?.snapshot?.tasks||[]).map(Le=>[Le.id,Le])),ve=t?.mergeQueue?.active??null,ge=t?.mergeQueue?.queued?.find(Le=>Le.taskId===j.detail.task.id);Ya(j,e,{onRefresh:()=>de.refreshAll(!0,!0),onSelectTask:Le=>{$e(Le,!1)},onEditTask:(Le,je)=>{t&&V.openEdit(t,Le,je)},onCreateSubtask:Le=>{t&&V.openCreate(t,Le)},onOpenDocument:Le=>{P.openDocument(Le)},onOpenTaskLogs:Le=>{_.openLiveLogs(Le)},onOpenTestLogFile:Le=>{let je=Le.startsWith("run-")?`${Le}.log`:`run-${Le}.log`;_.openLogFile("test",je)},onCloseDrawer:p},{schedules:t?.snapshot?.scheduledTasks||[],allTasksById:ne,activeMerge:ve,mergeQueueEntry:ge,hibernateActive:!!t?.snapshot?.hibernateActive,adapters:t?.adapters||[]}),tn()}async function $e(j,ne){if(ne){let ge=document.getElementById("detailDrawer");if(!ge||ge.classList.contains("hidden"))return}let ve=++x;if(o=j,!ne){let ge=N.get(j),Le=!1;if(ge)try{pt(ge),Le=!0}catch{N.delete(j)}if(!Le)try{let je=Pe(j);if(je){pt(je);let at=document.getElementById("detailSlotEvents");at&&(at.innerHTML='<div class="text-muted" style="font-size:11.5px;padding:6px 0;">正在同步完整时间线、消息与附件...</div>')}}catch{}}try{let ge=await e.getTask(j);if(ve!==x||o!==j)return;if(!ge?.detail?.task)throw new Error("服务端返回的工单详情格式异常");pt(ge),Ke(j,ge)}catch(ge){if(E||w!=="normal")return;!ne&&ve===x&&o===j&&R(`读取详情失败：${ge.message}`)}}b.onclick=()=>{de.refreshAll(!1,!0)},O.onclick=()=>{oe.closeAllPopovers(),Ye(t)&&V.openCreate(t,null)},z.onclick=()=>{oe.closeAllPopovers(),ae.open()},$.onclick=()=>{oe.closeAllPopovers(),G.open()},S.onclick=()=>{oe.closeAllPopovers(),pe.open()},U.onclick=()=>{oe.closeAllPopovers(),Se()},document.getElementById("menuWorkflowLibraryBtn").onclick=()=>{oe.closeAllPopovers(),re()},document.getElementById("menuBrickDraftBtn").onclick=()=>{oe.closeAllPopovers(),pe.open()},document.getElementById("menuDelegationsBtn").onclick=()=>{oe.closeAllPopovers(),G.open()},document.getElementById("menuSessionWorkflowsBtn").onclick=()=>{oe.closeAllPopovers(),ae.open()},document.getElementById("menuRepoMgrBtn").onclick=()=>{oe.closeAllPopovers(),d.open(t,"repos")},document.getElementById("menuPerfPlanBtn").onclick=()=>{oe.closeAllPopovers(),we()},document.getElementById("menuTestProfilerBtn").onclick=()=>{oe.closeAllPopovers(),Ye(t)?ee.open(t):R("请先添加或选择一个 Git 仓库")},document.getElementById("menuExtensionsBtn").onclick=()=>{oe.closeAllPopovers(),se.open(t)},document.getElementById("menuFastForwardMainBtn").onclick=()=>{oe.closeAllPopovers(),he()},document.getElementById("menuScheduleBtn").onclick=()=>{oe.closeAllPopovers(),Ye(t)?te.open(t):R("请先添加或选择一个 Git 仓库")},document.getElementById("menuTagBtn").onclick=()=>{oe.closeAllPopovers(),Ye(t)?m.open(t):R("请先添加或选择一个 Git 仓库")},document.getElementById("menuMaintBtn").onclick=()=>{oe.closeAllPopovers(),Ye(t)?D.open(t):R("请先添加或选择一个 Git 仓库")},document.getElementById("menuLogsBtn").onclick=()=>{oe.closeAllPopovers(),_.openLiveLogs()},document.getElementById("menuUpdateBtn").onclick=()=>{oe.closeAllPopovers(),F.open()},document.getElementById("menuSystemBtn").onclick=()=>{oe.closeAllPopovers(),X.open()},document.getElementById("menuAttachBtn").onclick=()=>{if(oe.closeAllPopovers(),!Ye(t)){R("请先添加或选择一个 Git 仓库");return}Re("attachModal",{focusSelector:"#inAttachSessionId"})},document.getElementById("closeAttachBtn").onclick=()=>Te("attachModal"),document.getElementById("cancelAttachBtn").onclick=()=>Te("attachModal"),document.getElementById("closePerfPlanModalBtn").onclick=()=>Te("perfPlanModal"),document.getElementById("closeFastForwardModalBtn").onclick=()=>Te("fastForwardModal"),document.getElementById("cancelFastForwardBtn").onclick=()=>Te("fastForwardModal"),document.getElementById("confirmFastForwardBtn").onclick=()=>{let j=document.getElementById("confirmFastForwardBtn"),ne=document.getElementById("fastForwardCleanUntracked").checked;j.disabled=!0,j.textContent="正在快进...",e.fastForwardMain(ne).then(ve=>(Te("fastForwardModal"),R(ve.message||"本地 main 已快进至远端"),de.refreshAll(!1,!0))).catch(ve=>{R(`快进本地 main 失败：${ve.message}`)}).finally(()=>{j.disabled=!1,j.textContent="确认快进本地 main"})},document.getElementById("closeDetailBtn").onclick=()=>{_n("detailDrawer","button")};let Ae=j=>{r!==j&&(r=j,dn(j,j==="workflows"?Q.getSelectedRef():null),He(),j==="timeline"&&de.refreshAll(!1,!0))};document.getElementById("viewBoardBtn").onclick=()=>Ae("board"),document.getElementById("viewTimelineBtn").onclick=()=>Ae("timeline"),document.getElementById("viewWorkflowsBtn").onclick=()=>Ae("workflows"),de.bindHashChange({onOpenWorkflowStudio:j=>re(j),onSwitchView:j=>Ae(j)}),document.getElementById("attachForm").addEventListener("submit",j=>{j.preventDefault(),(async()=>{try{let ne=await e.attachSession({sessionId:document.getElementById("inAttachSessionId").value.trim(),title:document.getElementById("inAttachTitle").value.trim()||void 0,description:document.getElementById("inAttachDesc").value.trim(),autoCompleteOnIdlePush:document.getElementById("inAttachAutoComplete").checked});document.getElementById("attachForm").reset(),document.getElementById("inAttachAutoComplete").checked=!0,Te("attachModal"),R(`已绑定现有会话为工单 #${ne.id}`),await de.refreshAll(!1,!0)}catch(ne){R(`绑定失败：${ne.message}`)}})()}),window.addEventListener("keydown",j=>{if(j.key==="Escape"){oe.closeAllPopovers(),xn()===null&&f.size>0&&(f.clear(),h=null,He());return}if(xn()!==null)return;let ne=j.target?.tagName;ne==="INPUT"||ne==="TEXTAREA"||ne==="SELECT"||j.ctrlKey||j.metaKey||j.altKey||(j.key==="/"?r!=="workflows"&&(j.preventDefault(),oe.focusSearch()):j.key==="1"?Ae("board"):j.key==="2"?Ae("timeline"):j.key==="3"&&Ae("workflows"))}),window.addEventListener("error",j=>{Ie("看板脚本运行异常",j.message||"未知脚本错误")}),window.addEventListener("unhandledrejection",j=>{if(E||w!=="normal")return;let ne=j.reason instanceof Error?j.reason.message:String(j.reason??"未知异步错误");Ie("看板异步请求异常",ne)}),de.connectAndStart()}function bi(e,t,n){let s=new Error(e);if(typeof n=="number"&&(s.status=n),!t)return s;let o=t.details&&typeof t.details=="object"?t.details:void 0;typeof t.code=="string"&&t.code.trim()&&(s.code=t.code.trim()),typeof t.actualSourceSha256=="string"&&t.actualSourceSha256.trim()&&(s.actualSourceSha256=t.actualSourceSha256.trim()),typeof t.taskId=="number"?s.taskId=t.taskId:typeof o?.taskId=="number"&&(s.taskId=o.taskId),typeof t.expectedRevision=="number"?s.expectedRevision=t.expectedRevision:typeof o?.expectedRevision=="number"&&(s.expectedRevision=o.expectedRevision),typeof t.currentRevision=="number"?s.currentRevision=t.currentRevision:typeof o?.currentRevision=="number"&&(s.currentRevision=o.currentRevision),typeof t.lastReason=="string"&&(s.lastReason=t.lastReason),typeof t.retryable=="boolean"?s.retryable=t.retryable:typeof o?.retryable=="boolean"&&(s.retryable=o.retryable),typeof t.checkpointId=="string"?s.checkpointId=t.checkpointId:typeof o?.checkpointId=="string"&&(s.checkpointId=o.checkpointId),typeof t.expectedFingerprint=="string"?s.expectedFingerprint=t.expectedFingerprint:typeof o?.expectedFingerprint=="string"&&(s.expectedFingerprint=o.expectedFingerprint),typeof t.currentFingerprint=="string"?s.currentFingerprint=t.currentFingerprint:typeof o?.currentFingerprint=="string"&&(s.currentFingerprint=o.currentFingerprint);let i=Array.isArray(t.divergedFiles)?t.divergedFiles:Array.isArray(o?.divergedFiles)?o.divergedFiles:void 0;return i&&(s.divergedFiles=i.map(String)),o&&(s.details=o),s}function Ze(e){let t=new URLSearchParams;for(let[s,o]of Object.entries(e))o==null||o===""||(Array.isArray(o)?o.length>0&&t.set(s,o.join(",")):t.set(s,String(o)));let n=t.toString();return n?`?${n}`:""}async function le(e,t={}){let n=await fetch(e,{headers:{"Content-Type":"application/json",...t.headers||{}},...t}),s=await n.text(),o={};if(s)try{o=JSON.parse(s)}catch{throw n.ok?new Error("服务端返回了非 JSON 响应"):new Error(`请求失败（HTTP ${n.status}）`)}if(!n.ok){let i=typeof o.error=="string"&&o.error||`请求失败（HTTP ${n.status}）`;throw bi(i,o,n.status)}return o}var us=class{mode="web";eventSource=null;sseReconnectTimer;liveChangeHandler=null;liveCallbacks=null;lastEventSeq=null;hasConnectedOnce=!1;autoSyncStopped=!1;setLiveEventCallbacks(t){this.liveCallbacks=t}reconnectLiveStream(){this.autoSyncStopped&&(this.autoSyncStopped=!1),this.openSse()}openSse(){if(this.autoSyncStopped||!this.liveChangeHandler)return;this.sseReconnectTimer!==void 0&&(window.clearTimeout(this.sseReconnectTimer),this.sseReconnectTimer=void 0),this.eventSource&&(this.eventSource.close(),this.eventSource=null),this.liveCallbacks?.onConnectionState?.(this.hasConnectedOnce?"Reconnecting":"Connecting");let t=this.lastEventSeq!==null&&this.lastEventSeq>0?`/api/events?since=${encodeURIComponent(String(this.lastEventSeq))}`:"/api/events",n=new EventSource(t);this.eventSource=n,n.addEventListener("connected",s=>{this.hasConnectedOnce=!0,this.liveCallbacks?.onConnectionState?.("Connected");try{let o=JSON.parse(s.data||"{}");typeof o.latestSeq=="number"&&o.latestSeq>0&&(this.lastEventSeq===null||o.latestSeq>this.lastEventSeq)&&(this.lastEventSeq=o.latestSeq),this.liveCallbacks?.onConnectedMeta?.(o)}catch{}}),n.addEventListener("board_activity",s=>{if(!this.autoSyncStopped)try{let o=s,i=JSON.parse(o.data||"{}"),r=typeof i.seq=="number"?i.seq:Number(o.lastEventId||0);if(Number.isFinite(r)&&r>0){if(this.lastEventSeq!==null&&r<=this.lastEventSeq)return;this.lastEventSeq=r,i.seq=r}this.liveCallbacks?.onActivity?.(i)}catch{}}),n.addEventListener("resync_required",s=>{if(!this.autoSyncStopped){try{let o=JSON.parse(s.data||"{}");typeof o.latestSeq=="number"&&o.latestSeq>=0&&(this.lastEventSeq=o.latestSeq),this.liveCallbacks?.onResyncRequired?.(o)}catch{this.liveCallbacks?.onResyncRequired?.({reason:"cursor_out_of_range"})}this.liveChangeHandler?.()}}),n.addEventListener("board_changed",()=>{this.autoSyncStopped||this.liveChangeHandler?.()}),n.onerror=()=>{n.close(),this.eventSource===n&&(this.eventSource=null),this.autoSyncStopped?this.liveCallbacks?.onConnectionState?.("Disconnected"):(this.liveCallbacks?.onConnectionState?.("Reconnecting"),this.sseReconnectTimer=window.setTimeout(()=>this.openSse(),3e3))}}async connect(t,n){this.liveChangeHandler=n,this.autoSyncStopped=!1,this.openSse()}stopAutoSync(){this.autoSyncStopped=!0,this.sseReconnectTimer!==void 0&&(window.clearTimeout(this.sseReconnectTimer),this.sseReconnectTimer=void 0),this.eventSource&&(this.eventSource.close(),this.eventSource=null),this.liveCallbacks?.onConnectionState?.("Disconnected")}resumeAutoSync(){this.autoSyncStopped=!1,this.openSse()}getSnapshot(t){return le(`/api/board${Ze(t)}`)}listArchivedTasks(t){return le(`/api/tasks/archived${Ze(t)}`)}getTask(t){return le(`/api/tasks/${t}`)}createTask(t){return le("/api/tasks",{method:"POST",body:JSON.stringify(t)})}updateTask(t,n){return le(`/api/tasks/${t}`,{method:"PUT",body:JSON.stringify(n)})}batchUpdateTasks(t){return le("/api/tasks/batch-update",{method:"POST",body:JSON.stringify(t)})}attachSession(t){return le("/api/tasks/attach-session",{method:"POST",body:JSON.stringify(t)})}publishTask(t){return le(`/api/tasks/${t}/publish`,{method:"POST"})}switchToNewSession(t){return le(`/api/tasks/${t}/switch-new-session`,{method:"POST"})}approvePlan(t,n,s){let o={launchNewSession:n};return s?.expectedRevision!==void 0&&(o.expectedRevision=s.expectedRevision),s?.expectedPlanSha256&&(o.expectedPlanSha256=s.expectedPlanSha256),le(`/api/tasks/${t}/approve-plan`,{method:"POST",body:JSON.stringify(o)})}getTaskGovernance(t){return le(`/api/tasks/${t}/governance`)}approveExpandScope(t,n){return le(`/api/tasks/${t}/governance/expand-scope`,{method:"POST",body:JSON.stringify(n)})}listCheckpoints(t){return le(`/api/tasks/${t}/checkpoints`)}saveCheckpoint(t,n){return le(`/api/tasks/${t}/checkpoints`,{method:"POST",body:JSON.stringify(n?{label:n}:{})})}rollbackCheckpoint(t,n,s=!1){return le(`/api/tasks/${t}/checkpoints/rollback`,{method:"POST",body:JSON.stringify({checkpointId:n,...s?{force:!0}:{}})})}submitForMerge(t,n,s=!1,o){return le(`/api/tasks/${t}/submit-merge`,{method:"POST",body:JSON.stringify({completionSummary:n,acknowledgeMessages:s,...o?.skipTestCheck!==void 0?{skipTestCheck:o.skipTestCheck}:{},...o?.selfReviewSummary!==void 0?{selfReviewSummary:o.selfReviewSummary}:{},...o?.reviewFindings!==void 0?{reviewFindings:o.reviewFindings}:{},...o?.walkthroughDocPath!==void 0?{walkthroughDocPath:o.walkthroughDocPath}:{},...o?.walkthroughContent!==void 0?{walkthroughContent:o.walkthroughContent}:{},...o?.unresolved!==void 0?{unresolved:o.unresolved}:{}})})}completeTask(t,n,s){return le(`/api/tasks/${t}/complete`,{method:"POST",body:JSON.stringify({completionSummary:n,commitHash:s?.trim()||void 0})})}launchAssistSession(t,n){return le(`/api/tasks/${t}/launch-assist-session`,{method:"POST",body:JSON.stringify({instruction:n?.instruction?.trim()||void 0,adapterName:n?.adapterName?.trim()||void 0,model:n?.model?.trim()||void 0})})}recordParentAudit(t,n){return le(`/api/tasks/${t}/governance/parent-audit`,{method:"POST",body:JSON.stringify(n)})}retryTask(t,n){return le(`/api/tasks/${t}/retry`,{method:"POST",body:JSON.stringify(n?{retryMode:n}:{})})}startTaskNow(t){return le(`/api/tasks/${t}/start-now`,{method:"POST"})}requeueTask(t,n){return le(`/api/tasks/${t}/requeue`,{method:"POST",body:JSON.stringify({reason:n})})}archiveTask(t,n,s=!1){return le(`/api/tasks/${t}/archive`,{method:"POST",body:JSON.stringify({archived:n,includeSubtasks:s})})}archiveTasksBatch(t,n){return le("/api/tasks/archive-batch",{method:"POST",body:JSON.stringify({taskIds:t,archived:n})})}cancelTask(t,n,s,o){return le(`/api/tasks/${t}/cancel`,{method:"POST",body:JSON.stringify({cascadePolicy:n,cleanupWorktree:s,...o?{reason:o}:{}})})}listWorkflows(t={}){return le(`/api/workflows${Ze(t)}`)}getWorkflow(t){return le(`/api/workflows/item${Ze({ref:t})}`)}parseWorkflow(t){return le("/api/workflows/parse",{method:"POST",body:JSON.stringify(t)})}serializeWorkflow(t){return le("/api/workflows/serialize",{method:"POST",body:JSON.stringify(t)})}validateWorkflow(t){return le("/api/workflows/validate",{method:"POST",body:JSON.stringify(typeof t=="string"?{workflowId:t}:t)})}previewWorkflowGraph(t){return le("/api/workflows/preview-graph",{method:"POST",body:JSON.stringify(t)})}saveWorkflow(t){return le("/api/workflows/save",{method:"POST",body:JSON.stringify(t)})}deleteWorkflow(t,n){return le(`/api/workflows/item${Ze({ref:t,layer:n})}`,{method:"DELETE"})}listSkills(t={}){return le(`/api/skills${Ze(t)}`)}getWorkflowSchema(){return le("/api/workflows/schema")}getWorkflowAnalytics(t={}){return le(`/api/workflows/analytics${Ze({workflowId:t.workflowId,runId:t.runId,includeRounds:t.includeRounds!==void 0?String(t.includeRounds):void 0,limit:t.limit,carrier:t.carrier})}`)}listBricks(t={}){return le(`/api/workflows/bricks${Ze(t)}`)}getBrick(t){return le(`/api/workflows/bricks/item${Ze({ref:t})}`)}listDrafts(t={}){return le(`/api/workflows/drafts${Ze(t)}`)}getDraft(t){return le(`/api/workflows/drafts/${encodeURIComponent(t)}`)}approveDraftForTrial(t,n){return le(`/api/workflows/drafts/${encodeURIComponent(t)}/approve-trial`,{method:"POST",body:JSON.stringify({expectedContentSha256:n.expectedContentSha256,approvedBy:n.approvedBy??"user",approvalSource:"user:http_api"})})}promoteDraft(t,n){return le(`/api/workflows/drafts/${encodeURIComponent(t)}/promote`,{method:"POST",body:JSON.stringify({expectedContentSha256:n.expectedContentSha256,targetLayer:n.targetLayer??"repo",approvedBy:n.approvedBy??"user",approvalSource:"user:http_api"})})}rejectDraft(t,n){return le(`/api/workflows/drafts/${encodeURIComponent(t)}/reject`,{method:"POST",body:JSON.stringify({rejectedBy:n?.rejectedBy??"user",approvalSource:"user:http_api"})})}listDelegations(t={}){return le(`/api/workflows/delegations${Ze(t)}`)}getDelegation(t){return le(`/api/workflows/delegations/${encodeURIComponent(t)}`)}cancelDelegation(t,n){return le(`/api/workflows/delegations/${encodeURIComponent(t)}/cancel`,{method:"POST",body:JSON.stringify(n?{reason:n}:{})})}listWorkflowRuns(t={}){return le(`/api/workflows/runs${Ze({carrier:t.carrier??"session_local",activeOnly:t.activeOnly,limit:t.limit})}`)}startSessionLocalWorkflow(t){return le("/api/workflows/runs",{method:"POST",body:JSON.stringify(t)})}cancelSessionLocalWorkflow(t,n){return le(`/api/workflows/runs/${encodeURIComponent(t)}/cancel`,{method:"POST",body:JSON.stringify(n?{reason:n}:{})})}getWorkflowRun(t){return le(`/api/workflows/runs/${encodeURIComponent(t)}`)}getWorkflowApproval(t){return le(`/api/workflows/runs/${encodeURIComponent(t)}/approval`)}resolveWorkflowApproval(t,n){return le(`/api/workflows/runs/${encodeURIComponent(t)}/approval`,{method:"POST",body:JSON.stringify(n)})}forceWake(t,n){return le(`/api/tasks/${t}/force-wake`,{method:"POST",body:JSON.stringify({reason:n})})}getTimeline(t){return le(`/api/analytics/timeline${Ze(t)}`)}getLedgerAnalytics(t={}){return le(`/api/analytics/ledger${Ze(t)}`)}inspectCommits(t){return le(`/api/tasks/${t}/commits`)}sendMessage(t,n,s,o){return le(`/api/tasks/${t}/messages`,{method:"POST",body:JSON.stringify({senderRole:"User",kind:s,content:n,attachmentIds:o&&o.length>0?o:[]})})}ackMessages(t){return le(`/api/tasks/${t}/messages/ack`,{method:"POST",body:"{}"})}listSteeringNotes(t,n=!1){return le(`/api/tasks/${t}/steering${n?"?pendingOnly=true":""}`)}steerTask(t,n){return le(`/api/tasks/${t}/steer`,{method:"POST",body:JSON.stringify(n)})}async uploadAttachment(t,n){let s=new FormData;s.append("file",t,t.name||"attachment"),n?.taskId!==void 0&&s.append("taskId",String(n.taskId)),n?.caption&&s.append("caption",n.caption),n?.relativePath&&s.append("relativePath",n.relativePath),n?.overwrite&&s.append("overwrite","true");let o=await fetch("/api/attachments",{method:"POST",body:s}),i=await o.text(),r={};if(i)try{r=JSON.parse(i)}catch{throw o.ok?new Error("上传附件返回了非 JSON 响应"):new Error(`上传附件失败（HTTP ${o.status}）`)}if(!o.ok)throw new Error(typeof r.error=="string"&&r.error||`上传附件失败（HTTP ${o.status}）`);return r}deleteAttachment(t){return le(`/api/attachments/${encodeURIComponent(t)}`,{method:"DELETE"})}getCachedAttachmentPreviewUrl(t){return t.downloadUrl||`/api/attachments/${encodeURIComponent(t.id)}`}async getAttachmentPreviewUrl(t){return this.getCachedAttachmentPreviewUrl(t)||`/api/attachments/${encodeURIComponent(t.id)}`}async downloadAttachment(t){let n=t.downloadUrl||`/api/attachments/${encodeURIComponent(t.id)}`,s=document.createElement("a");s.href=`${n}?download=1`,s.download=t.fileName||"attachment",s.rel="noopener",document.body.appendChild(s),s.click(),s.remove()}encodeTaskFileUrl(t,n){let s=n.replace(/\\/g,"/").split("/").map(o=>encodeURIComponent(o)).join("/");return`/api/tasks/${t}/files/${s}`}listTaskFiles(t){return le(`/api/tasks/${t}/files`)}openTaskStorageFolder(t){return le(`/api/tasks/${t}/files/open-folder`,{method:"POST"})}readTaskTextFile(t,n){return le(`${this.encodeTaskFileUrl(t,n)}?asText=true`)}writeTaskTextFile(t,n,s){return le(this.encodeTaskFileUrl(t,n),{method:"PUT",body:JSON.stringify(s)})}deleteTaskFile(t,n){return le(this.encodeTaskFileUrl(t,n),{method:"DELETE"})}async getTaskFileUrl(t,n){return this.encodeTaskFileUrl(t,n)}async downloadTaskFile(t,n,s){let o=this.encodeTaskFileUrl(t,n),i=document.createElement("a");i.href=`${o}?download=1`,i.download=s||n.split("/").pop()||"file",i.rel="noopener",document.body.appendChild(i),i.click(),i.remove()}queryLogs(t={}){return le(`/api/logs${Ze(t)}`)}listLogFiles(t="all"){return le(`/api/logs/files${Ze({kind:t})}`)}readLogFileTail(t,n,s=400){return le(`/api/logs/files/content${Ze({kind:t,file:n,tailLines:s})}`)}createTag(t){return le("/api/tags",{method:"POST",body:JSON.stringify(t)})}updateTag(t,n){return le(`/api/tags/${t}`,{method:"PUT",body:JSON.stringify(n)})}deleteTag(t,n){return le(`/api/tags/${t}?policy=${encodeURIComponent(n)}`,{method:"DELETE"})}seedDefaultTags(){return le("/api/tags/seed-defaults",{method:"POST"})}saveModel(t,n,s,o){return le("/api/models",{method:"POST",body:JSON.stringify({adapterName:t,modelId:n,displayName:s,description:o})})}deleteModel(t,n){return le(`/api/models/${encodeURIComponent(t)}/${encodeURIComponent(n)}`,{method:"DELETE"})}updateRuntime(t,n,s,o,i,r){return le("/api/runtime",{method:"PUT",body:JSON.stringify({dispatchPaused:t,maxConcurrency:n,maxConcurrentTestRuns:s,testMaxCpuCores:o,clearMergeLock:i,queuesPaused:r})})}async listOrphanWorktrees(){let t=await le("/api/maintenance/worktrees");return Array.isArray(t)?t:[]}cleanupOrphanWorktrees(t,n){return le("/api/maintenance/worktrees/cleanup",{method:"POST",body:JSON.stringify({worktreePaths:t,deleteBranches:n})})}fastForwardMain(t){return le("/api/maintenance/fast-forward-main",{method:"POST",body:JSON.stringify({cleanUntracked:t})})}getPerformancePlans(){return le("/api/performance-plans")}setPerformancePlanEnabled(t){return le("/api/performance-plans/enabled",{method:"PUT",body:JSON.stringify({enabled:t})})}savePerformancePreset(t){return le("/api/performance-plans/presets",{method:"POST",body:JSON.stringify(t)})}deletePerformancePreset(t){return le(`/api/performance-plans/presets/${encodeURIComponent(t)}`,{method:"DELETE"})}applyPerformancePreset(t,n=!1){return le(`/api/performance-plans/presets/${encodeURIComponent(t)}/apply`,{method:"POST",body:JSON.stringify({notify:n})})}savePerformanceRule(t){return le("/api/performance-plans/rules",{method:"POST",body:JSON.stringify(t)})}deletePerformanceRule(t){return le(`/api/performance-plans/rules/${encodeURIComponent(t)}`,{method:"DELETE"})}togglePerformanceRule(t,n){return le(`/api/performance-plans/rules/${encodeURIComponent(t)}/toggle`,{method:"POST",body:JSON.stringify({enabled:n})})}applyPerformanceTemplate(t=!1){return le("/api/performance-plans/apply-template",{method:"POST",body:JSON.stringify({replaceExisting:t})})}createSchedule(t){return le("/api/schedules",{method:"POST",body:JSON.stringify(t)})}updateSchedule(t,n){return le(`/api/schedules/${t}`,{method:"PUT",body:JSON.stringify(n)})}deleteSchedule(t){return le(`/api/schedules/${t}`,{method:"DELETE"})}toggleSchedule(t,n){return le(`/api/schedules/${t}/toggle`,{method:"POST",body:JSON.stringify({enabled:n})})}triggerScheduleNow(t){return le(`/api/schedules/${t}/trigger`,{method:"POST"})}clearScheduleWarning(t){return le(`/api/schedules/${t}/clear-warning`,{method:"POST"})}probeAntigravity(){return le("/api/adapters/antigravity/probe",{method:"POST"})}connectAntigravity(t){return le("/api/adapters/antigravity/connect",{method:"POST",body:JSON.stringify(t)})}probeAdapter(t){return le(`/api/adapters/${encodeURIComponent(t)}/probe`,{method:"POST"})}refreshAdapterModels(t){return le(`/api/adapters/${encodeURIComponent(t)}/models/refresh`,{method:"POST"})}listRepositories(){return le("/api/repos")}addOrCreateRepository(t){return le("/api/repos",{method:"POST",body:JSON.stringify(t)})}updateRepositorySettings(t,n){return le(`/api/repos/${encodeURIComponent(t)}`,{method:"PUT",body:JSON.stringify(n)})}switchRepository(t){return le(`/api/repos/${encodeURIComponent(t)}/activate`,{method:"POST"})}removeRepository(t,n=!1){return le(`/api/repos/${encodeURIComponent(t)}${n?"?force=true":""}`,{method:"DELETE"})}updateUserConfig(t){return le("/api/user-config",{method:"PUT",body:JSON.stringify(t)})}browseFileSystem(t){return le(`/api/fs/browse${Ze({path:t?.path,mode:t?.mode,includeHidden:t?.includeHidden?"true":void 0})}`)}createDirectory(t,n){return le("/api/fs/mkdir",{method:"POST",body:JSON.stringify({parentPath:t,folderName:n})})}getUpdateStatus(){return le("/api/update/status")}checkForUpdates(){return le("/api/update/check",{method:"POST",body:"{}"})}applyUpdate(t=!1){return le("/api/update/apply",{method:"POST",body:JSON.stringify({forceDuringMerge:t})})}cancelUpdate(){return le("/api/update/cancel",{method:"POST",body:"{}"})}dismissUpdateResult(){return le("/api/update/dismiss-result",{method:"POST",body:"{}"})}getSystemStatus(){return le("/api/system/status")}restartSystem(){return le("/api/system/restart",{method:"POST",body:"{}"})}shutdownSystem(){return le("/api/system/stop",{method:"POST",body:"{}"})}getHibernateStatus(t){return le(`/api/system/hibernate-status${Ze({scope:t?.scope||"all",repoId:t?.repoId})}`)}hibernateAll(t){return le("/api/system/hibernate",{method:"POST",body:JSON.stringify({scope:t?.scope||"all",repoId:t?.repoId,reason:t?.reason,triggeredBy:"web_ui",drainMergeTimeoutSeconds:t?.drainMergeTimeoutSeconds})})}resumeAll(t){return le("/api/system/resume",{method:"POST",body:JSON.stringify({scope:t?.scope||"all",repoId:t?.repoId,reason:t?.reason,triggeredBy:"web_ui"})})}getTestProfiler(t=15,n=15){return le(`/api/tests/profiler${Ze({top:t,recentRuns:n})}`)}previewSmartTest(t){return le(`/api/tests/smart-config/preview${Ze({preset:t?.preset,changedPaths:t?.changedPaths,forceFull:t?.forceFull?"true":void 0})}`)}generateSmartTest(t){return le("/api/tests/smart-config/generate",{method:"POST",body:JSON.stringify(t||{})})}listExtensions(t=!1){return le(`/api/extensions${Ze({includeShadowed:t?"true":void 0})}`)}describeExtension(t){return le(`/api/extensions/${encodeURIComponent(t)}`)}planExtension(t){return le("/api/extensions/plan",{method:"POST",body:JSON.stringify(t)})}runExtension(t){return le("/api/extensions/run",{method:"POST",body:JSON.stringify(t)})}verifyExtension(t){return le("/api/extensions/verify",{method:"POST",body:JSON.stringify(t)})}listExtensionJobs(t){return le(`/api/extensions/jobs${Ze({extensionRef:t?.extensionRef,taskId:t?.taskId,limit:t?.limit})}`)}};yi(new us);})();
