"use strict";(()=>{var Ei={sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>',moon:'<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',monitor:'<rect width="20" height="14" x="2" y="3" rx="2"/><line x1="8" x2="16" y1="21" y2="21"/><line x1="12" x2="12" y1="17" y2="21"/>',"chevron-down":'<path d="m6 9 6 6 6-6"/>',"chevron-right":'<path d="m9 18 6-6-6-6"/>',"chevron-up":'<path d="m18 15-6-6-6 6"/>',folder:'<path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/>',"folder-plus":'<path d="M12 10v6M9 13h6"/><path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/>',"git-branch":'<line x1="6" x2="6" y1="3" y2="15"/><circle cx="18" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M18 9a9 9 0 0 1-9 9"/>',"file-text":'<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8M16 13H8M16 17H8"/>',file:'<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/>',image:'<rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/>',play:'<polygon points="6 3 20 12 6 21 6 3"/>',pause:'<rect x="14" y="4" width="4" height="16" rx="1"/><rect x="6" y="4" width="4" height="16" rx="1"/>',refresh:'<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',"rotate-ccw":'<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',check:'<path d="M20 6 9 17l-5-5"/>',x:'<path d="M18 6 6 18M6 6l12 12"/>',plus:'<path d="M5 12h14M12 5v14"/>',search:'<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',filter:'<polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/>',alert:'<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4M12 17h.01"/>',mail:'<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',lock:'<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',unlock:'<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 9.9-1"/>',archive:'<rect width="20" height="5" x="2" y="3" rx="1"/><path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8"/><path d="M10 12h4"/>',"archive-restore":'<rect width="20" height="5" x="2" y="3" rx="1"/><path d="M4 8v11a2 2 0 0 0 2 2h2M20 8v11a2 2 0 0 1-2 2h-2M9 15l3-3 3 3M12 12v9"/>',tag:'<path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z"/><circle cx="7.5" cy="7.5" r=".5" fill="currentColor"/>',clock:'<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',sliders:'<line x1="4" x2="4" y1="21" y2="14"/><line x1="4" x2="4" y1="10" y2="3"/><line x1="12" x2="12" y1="21" y2="12"/><line x1="12" x2="12" y1="8" y2="3"/><line x1="20" x2="20" y1="21" y2="16"/><line x1="20" x2="20" y1="12" y2="3"/><line x1="2" x2="6" y1="14" y2="14"/><line x1="10" x2="14" y1="8" y2="8"/><line x1="18" x2="22" y1="16" y2="16"/>',more:'<circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/>',copy:'<rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',download:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/>',edit:'<path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/>',trash:'<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>',terminal:'<polyline points="4 17 10 11 4 5"/><line x1="12" x2="20" y1="19" y2="19"/>',zap:'<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',link:'<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',eye:'<path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>',"arrow-up":'<path d="m5 12 7-7 7 7"/><path d="M12 19V5"/>',home:'<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>',"hard-drive":'<line x1="22" x2="2" y1="12" y2="12"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/><line x1="6" x2="6.01" y1="16" y2="16"/><line x1="10" x2="10.01" y1="16" y2="16"/>',palette:'<circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/>',bot:'<path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2M20 14h2M15 13v2M9 13v2"/>',"git-merge":'<circle cx="18" cy="18" r="3"/><circle cx="6" cy="6" r="3"/><path d="M6 21V9a9 9 0 0 0 9 9"/>',layers:'<polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/>',flask:'<path d="M10 2v7.527a2 2 0 0 1-.211.896L4.72 20.55a1 1 0 0 0 .9 1.45h12.76a1 1 0 0 0 .9-1.45l-5.069-10.127A2 2 0 0 1 14 9.527V2"/><path d="M8.5 2h7"/><path d="M7 16h10"/>',paperclip:'<path d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.57a2 2 0 0 1-2.83-2.83l8.49-8.48"/>',power:'<path d="M12 2v10"/><path d="M18.4 6.6a9 9 0 1 1-12.77.04"/>'};function me(e,t=14,n=""){let s=Ei[e]||"";return`<svg class="ab-icon${n?` ${n}`:""}" width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${s}</svg>`}var Pi=1e3,Ci=10,_n=new Map,it=[],xn=new Map,sa=!1;function hs(e){let t=["a[href]","button:not([disabled])",'input:not([disabled]):not([type="hidden"])',"select:not([disabled])","textarea:not([disabled])",'[tabindex]:not([tabindex="-1"])'].join(",");return Array.from(e.querySelectorAll(t)).filter(n=>n.offsetParent!==null||n===document.activeElement)}function aa(){it.forEach((e,t)=>{let n=document.getElementById(e.id);n&&(n.style.zIndex=String(Pi+t*Ci))})}function Li(e){let t=e.querySelector(".modal-card, .lightbox-card, .drawer-panel");t&&(t.classList.remove("modal-unsaved-shake"),t.offsetWidth,t.classList.add("modal-unsaved-shake"),window.setTimeout(()=>t.classList.remove("modal-unsaved-shake"),380))}function oa(){sa||(sa=!0,window.addEventListener("keydown",e=>{if(it.length===0)return;let t=it[it.length-1],n=document.getElementById(t.id);if(!n||n.classList.contains("hidden")){it.pop();return}if(e.key==="Escape"){if(_n.get(t.id)?.closeOnEscape===!1)return;e.preventDefault(),e.stopPropagation(),zn(t.id,"escape");return}if(e.key==="Tab"){let s=hs(n);if(s.length===0)return;let o=s[0],i=s[s.length-1],r=document.activeElement;!r||!n.contains(r)?(e.preventDefault(),(e.shiftKey?i:o).focus()):e.shiftKey&&r===o?(e.preventDefault(),i.focus()):!e.shiftKey&&r===i&&(e.preventDefault(),o.focus())}},!0))}function We(e){oa(),_n.set(e.id,e);let t=document.getElementById(e.id);!t||t.dataset.modalManaged==="1"||(t.dataset.modalManaged="1",t.setAttribute("role","dialog"),t.setAttribute("aria-modal","true"),t.addEventListener("pointerdown",n=>{let s=n.pointerType!=="mouse"||n.button===0;xn.set(e.id,s&&n.target===t)}),t.addEventListener("pointercancel",()=>{xn.set(e.id,!1)}),t.addEventListener("pointerup",n=>{let s=xn.get(e.id)===!0;xn.set(e.id,!1),s&&n.target===t&&zn(e.id,"backdrop")}))}function Re(e,t){oa(),_n.has(e)||We({id:e});let n=document.getElementById(e);if(!n)return;let s=it.findIndex(r=>r.id===e),o=null;if(s>=0)o=it[s].openerEl,it.splice(s,1);else{let r=document.activeElement;r&&!n.contains(r)&&(o=r)}if(it.push({id:e,openerEl:o}),aa(),n.classList.remove("hidden"),t?.focusSelector){let r=n.querySelector(t.focusSelector);if(r){r.focus();return}}let i=document.activeElement;if(!i||!n.contains(i)){let r=n.querySelector("[autofocus]")||hs(n)[0];r?r.focus():(n.setAttribute("tabindex","-1"),n.focus())}}function Te(e){let t=document.getElementById(e);t&&t.classList.add("hidden"),xn.delete(e);let n=it.findIndex(o=>o.id===e),s=null;if(n>=0&&(s=it[n].openerEl,it.splice(n,1)),aa(),s&&s.isConnected&&it.length===0)s.focus();else if(it.length>0){let o=document.getElementById(it[it.length-1].id);o&&!o.contains(document.activeElement)&&hs(o)[0]?.focus()}}function zn(e,t="button"){let n=_n.get(e),s=document.getElementById(e);return!s||s.classList.contains("hidden")?!0:t==="backdrop"&&n?.closeOnBackdrop===!1?!1:(t==="backdrop"||t==="escape")&&n?.hasUnsavedChanges?.()?(Li(s),R(n.unsavedMessage||"存在未保存的内容，已阻止关闭，请先保存或点击取消按钮。"),!1):(n?.onClose?(n.onClose(t),s.classList.contains("hidden")||Te(e)):Te(e),!0)}function xt(e){let t=document.getElementById(e);return!!(t&&!t.classList.contains("hidden"))}function Tn(){for(let e=it.length-1;e>=0;e--){let t=it[e].id,n=document.getElementById(t);if(n&&!n.classList.contains("hidden"))return t}return null}var la={Approved:"已批准",Pending:"待审批",Rejected:"已驳回",Superseded:"已失效/终态关闭"},Mn={None:"无",RebaseConflict:"变基冲突",VerifyFailed:"验证失败",PushRejected:"推送被拒",WorkspaceInvalid:"工作区无效",InternalError:"内部异常",DeliveryVerificationFailed:"交付校验失败",TransientNetworkFailed:"纯网络抖动故障"};function Kn(e,t){let n=(e||"").trim(),s=t?.slice().reverse().find(i=>i.kind==="MergeFailed"||i.kind==="DeliveryMismatch"),o=`${n}
${s?.message||""}`;return o.trim()?/TRANSIENT_NETWORK_FAILED|纯网络故障|瞬时网络故障|纯网络抖动|不计入代码修复失败次数|不会拉起\s*LLM\s*修复会话|svn commit 遇瞬时网络故障/i.test(o)?{kind:"TransientNetworkFailed",label:Mn.TransientNetworkFailed,isTransientNetwork:!0,hint:"远端网络瞬时抖动导致推送/提交失败（代码变更与本地验证均无异常，未计入修复失败次数），待网络恢复后直接重试合入即可。"}:/交付校验未通过|DeliveryVerificationFailed|DeliveryMismatch|READ_ONLY_REVIEW_MUTATED_WORKTREE/i.test(o)?{kind:"DeliveryVerificationFailed",label:Mn.DeliveryVerificationFailed,isTransientNetwork:!1,hint:"交付范围或字节校验未通过（区别于网络故障），请核查改动范围与审阅结论。"}:/推送被拒|PUSH_REJECTED/i.test(o)?{kind:"PushRejected",label:Mn.PushRejected,isTransientNetwork:!1,hint:"上游主干已推进导致推送被拒，需同步最新主干后重交卷。"}:/变基冲突|REBASE_CONFLICT/i.test(o)?{kind:"RebaseConflict",label:Mn.RebaseConflict,isTransientNetwork:!1,hint:"合入主干时发生代码变基冲突，需解决冲突后重新验证提交。"}:/验证失败|VerifyFailed|测试失败/i.test(o)?{kind:"VerifyFailed",label:Mn.VerifyFailed,isTransientNetwork:!1,hint:"合入前构建或测试验证未通过，需修复代码或测试后重新提交。"}:null:null}function et(e){let t=e?.config?.defaultAdapter?.trim();if(t&&t!=="auto")return t;let n=e?.userConfig?.effectiveDefaultAdapter?.trim();if(n)return n;let s=e?.adapters?.find(i=>i.isAvailable)?.name?.trim();if(s)return s;let o=e?.adapters?.[0]?.name?.trim();return o||"paseo"}var nt={Draft:"草稿",Blocked:"等待前置",Queued:"排队就绪",Planning:"规划中",PlanReady:"待审核",Running:"开发中",Waiting:"协作等待",MergeQueued:"等待合入",Done:"已完成",Failed:"需介入",Cancelled:"已撤销"},dn={Draft:"var(--text-faint)",Blocked:"var(--text-muted)",Queued:"var(--border-strong)",Planning:"var(--purple)",PlanReady:"var(--warn)",Running:"var(--info)",Waiting:"var(--orange)",MergeQueued:"var(--cyan)",Done:"var(--ok)",Failed:"var(--err)",Cancelled:"var(--text-faint)"},da={Instruction:"紧急指令",Question:"提问确认",Reply:"回复",Notice:"提醒"};function Gn(e,t){return e==="Waiting"&&t==="WorkflowApproval"?"待审批":e==="Waiting"&&t==="HumanAction"?"待人工处理":e==="Waiting"&&t==="UserPaused"?"💤 已休眠":nt[e]||e}function a(e){return String(e??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replace(/'/g,"&#39;")}function ft(e){return e?e.slice(0,10):""}function De(e){return e?new Date(e).toLocaleString("zh-CN",{hour12:!1}):"-"}function Jn(e){let t=new Date(e),n=String(t.getMonth()+1).padStart(2,"0"),s=String(t.getDate()).padStart(2,"0"),o=String(t.getHours()).padStart(2,"0"),i=String(t.getMinutes()).padStart(2,"0");return`${n}-${s} ${o}:${i}`}function Qn(e,t){let n=new Date(e),s=String(n.getHours()).padStart(2,"0"),o=String(n.getMinutes()).padStart(2,"0");if(!t)return`${s}:${o}`;let i=String(n.getMonth()+1).padStart(2,"0"),r=String(n.getDate()).padStart(2,"0");return`${i}-${r} ${s}:${o}`}function vs(e){let t=new Date(e),n=String(t.getMonth()+1).padStart(2,"0"),s=String(t.getDate()).padStart(2,"0"),o=String(t.getHours()).padStart(2,"0"),i=String(t.getMinutes()).padStart(2,"0"),r=String(t.getSeconds()).padStart(2,"0");return`${n}-${s} ${o}:${i}:${r}`}function ze(e){let t=Math.max(0,Math.round(e));if(t<60)return`${t}s`;let n=Math.floor(t/60),s=t%60;if(n<60)return s>0?`${n}m ${s}s`:`${n}m`;let o=Math.floor(n/60),i=n%60;return i>0?`${o}h ${i}m`:`${o}h`}function Ke(e){return e==null||!Number.isFinite(e)?"":ze(Math.max(0,e)/1e3)}function Yn(e){if(!e)return"-";let t=Math.round((new Date(e).getTime()-Date.now())/1e3);return t<=0?"已超时待唤醒":`剩余 ${ze(t)}`}var ia=4500,Ai=1e4;function Ri(e){return/(失败|错误|异常|无法|拒绝|denied|error|failed)/i.test(e)}function R(e,t){let n=document.getElementById("toast");if(!n)return;let s=t?.isError??Ri(e),o=t?.durationMs??(s?Ai:ia);n._duration=o;let i=()=>{window.clearTimeout(n._t),n._t=void 0},r=()=>{i(),n._t=window.setTimeout(()=>{n._hovered||n.classList.add("hidden")},n._duration??ia)};n._wired||(n._wired=!0,n.addEventListener("mouseenter",()=>{n._hovered=!0,i()}),n.addEventListener("mouseleave",()=>{n._hovered=!1,n.classList.contains("hidden")||r()})),n.classList.toggle("toast-error",s);let d=s?`<span class="toast-icon toast-icon-err">${me("alert",15)}</span>`:`<span class="toast-icon toast-icon-info">${me("check",15)}</span>`;n.innerHTML=`${d}<span class="toast-text">${a(e)}</span><button type="button" class="toast-close-btn" title="关闭提示" aria-label="关闭提示">${me("x",13)}</button>`;let g=n.querySelector(".toast-close-btn");g&&(g.onclick=()=>{i(),n._hovered=!1,n.classList.add("hidden")}),n.classList.remove("hidden"),n._hovered||r()}function Ne(e,t="已复制"){if(!navigator.clipboard){R(e);return}navigator.clipboard.writeText(e).then(()=>R(`${t}：${e}`)).catch(()=>R(e))}function Tt(e){let t=new Map,n=new Set(e.map(r=>r.id));for(let r of e){let d=r.parentId&&n.has(r.parentId)?r.parentId:null,g=t.get(d)||[];g.push(r),t.set(d,g)}for(let r of t.values())r.sort((d,g)=>d.sortOrder-g.sortOrder||d.id-g.id);let s=[],o=new Set,i=(r,d,g)=>{let u=t.get(r)||[];for(let c of u){if(o.has(c.id))continue;o.add(c.id);let m=g?`${g} / ${c.name}`:c.name;s.push({tag:c,depth:d,fullPath:m}),i(c.id,d+1,m)}};return i(null,0,""),s}function ys(e,t){let n={filterTerminalOnly:e.filterTerminalOnly,includeChildTags:e.includeChildTags,includeArchived:t??!1},s=new Date,o=new Date(Math.ceil(s.getTime()/6e4)*6e4).toISOString();if(e.timePreset==="24h"){let i=Math.ceil(s.getTime()/6e4)*6e4;n.fromUtc=new Date(i-24*36e5).toISOString(),n.toUtc=new Date(i).toISOString()}else if(e.timePreset==="today"){let i=new Date(s.getFullYear(),s.getMonth(),s.getDate());n.fromUtc=i.toISOString(),n.toUtc=o}else if(e.timePreset==="7d")n.fromUtc=new Date(Math.ceil(s.getTime()/6e4)*6e4-7*864e5).toISOString(),n.toUtc=o;else if(e.timePreset==="30d")n.fromUtc=new Date(Math.ceil(s.getTime()/6e4)*6e4-30*864e5).toISOString(),n.toUtc=o;else if(e.timePreset==="custom"&&(e.customFrom&&(n.fromUtc=new Date(e.customFrom).toISOString()),e.customTo)){let i=new Date(e.customTo);i.setHours(23,59,59,999),n.toUtc=i.toISOString()}return e.search.trim()&&(n.search=e.search.trim()),e.selectedTagId!==null&&(n.tagIds=[e.selectedTagId]),n}var In=null,ra=!1;function Fe(e,t="确认操作",n="确定",s=!1){let o=document.getElementById("confirmModal"),i=document.getElementById("confirmModalTitle"),r=document.getElementById("confirmModalMessage"),d=document.getElementById("confirmModalOkBtn"),g=document.getElementById("confirmModalCancelBtn"),u=document.getElementById("confirmModalCloseBtn");return!o||!i||!r||!d||!g||!u?Promise.resolve(!1):(In&&In(!1),ra||(ra=!0,We({id:"confirmModal",onClose:()=>{In?.(!1)}})),i.textContent=t,r.textContent=e,d.textContent=n,d.className=s?"btn btn-danger btn-sm":"btn btn-primary btn-sm",new Promise(c=>{let m=!1,f=v=>{m||(m=!0,In=null,d.onclick=null,g.onclick=null,u.onclick=null,Te("confirmModal"),c(v))};In=f,d.onclick=()=>f(!0),g.onclick=()=>f(!1),u.onclick=()=>f(!1),Re("confirmModal",{focusSelector:"#confirmModalOkBtn"})}))}function Bn(e){switch(e){case"Healthy":return{label:"✓ 健康跳过",tagClass:"tag-hash",boxClass:"is-healthy"};case"Triggered":return{label:"⚡ 已触发建单",tagClass:"tag-warn",boxClass:"is-triggered"};case"Failed":return{label:"✕ 检查失败",tagClass:"tag-err",boxClass:"is-failed"};default:return{label:"待首次检查",tagClass:"",boxClass:""}}}function Ye(e){return!!(e&&e.hasActiveRepository!==!1&&e.snapshot)}function bs(){try{let e=(window.location.hash||"").replace(/^#/,"");if(!e)return{};let t=new URLSearchParams(e),n=t.get("view"),s=t.get("ref")||void 0;if(n==="board"||n==="timeline"||n==="workflows")return{view:n,ref:s}}catch{}return{}}function cn(e,t){try{if(e==="workflows"){let n=t?`#view=workflows&ref=${encodeURIComponent(t)}`:"#view=workflows";window.location.hash!==n&&window.history.replaceState(null,"",n)}else window.location.hash.startsWith("#view=")&&window.history.replaceState(null,"",`#view=${e}`)}catch{}}function ca(e){let t=e.snapshot?(()=>{let{generatedAtUtc:n,...s}=e.snapshot;return s})():null;return JSON.stringify({hasActiveRepository:e.hasActiveRepository!==!1&&!!e.snapshot,activeRepositoryId:e.activeRepositoryId??null,repositories:e.repositories??[],userConfig:e.userConfig??null,snapshot:t,adapters:e.adapters,modelsByAdapter:e.modelsByAdapter,connectedWaiterTaskIds:e.connectedWaiterTaskIds,connectedCollabWaiterTaskIds:e.connectedCollabWaiterTaskIds,connectedMergeWaiterTaskIds:e.connectedMergeWaiterTaskIds,pendingMergeRetryTaskIds:e.pendingMergeRetryTaskIds,testQueue:e.testQueue,mergeQueue:e.mergeQueue,performancePlan:e.performancePlan})}function ua(e,t){let n=!1,s=!1,o=!0,i=!1,r="",d="",g="",u=m=>{t.onFollowAgentRepoMeta({repoName:m.snapshot?.repositoryName||"",boardRevision:typeof m.boardRevision=="number"?m.boardRevision:(m.snapshot?.tasks||[]).reduce((f,v)=>f+(v.revision??1),0),latestSeq:m.latestActivitySeq})};async function c(m=!1,f=!1){if(!(m&&t.getSystemLifecycleMode()==="stopped")){if(n){s=!0,i=i||f,o=o&&m;return}n=!0;try{let v=t.getFilterState(),A=ys(v,t.getArchivedSectionExpanded()),N=await e.getSnapshot(A),T=ca(N),L=t.getBoardState(),E=f||!L||T!==r;t.setBoardState(N),r=T,u(N);let S=!1;if(t.getActiveView()==="timeline"&&Ye(N)){let M=v.timePreset==="all"?{...v,timePreset:t.getTimelineRangePreset()}:v,P=ys(M,t.getTimelineIncludeArchived()),[h,H]=await Promise.all([e.getTimeline(P),e.getLedgerAnalytics({fromUtc:P.fromUtc,toUtc:P.toUtc}).catch(()=>null)]),F=JSON.stringify(h),z=JSON.stringify(H);S=f||!t.getTimelineReport()||F!==d||z!==g,t.setTimelineReport(h),t.setLedgerReport(H),d=F,g=z}E||S?t.onRenderMainView():t.onRenderHeaderAndPopovers(),(Ye(N)&&(!!N.snapshot.hibernateActive||(N.snapshot.userPausedTaskCount??0)>0)||t.isHibernateTrackingActive())&&t.onSyncHibernateStatus(!0);let I=t.getSelectedTaskId();I!==null&&Ye(N)&&await t.onOpenDetailSilent(I),t.getActiveView()==="workflows"&&t.isWorkflowStudioMounted()&&t.onRefreshWorkflowCatalog(),t.onRefreshSessionLocalIfOpen()}catch(v){if(t.isUpdateReconnecting()||t.getSystemLifecycleMode()!=="normal")return;let A=v.message||String(v);t.getBoardState()?m||R(`刷新失败：${A}`):t.onRenderErrorState("暂时无法读取 AgentBoard 数据（将自动重试）",A)}finally{if(n=!1,s){let v=o,A=i;s=!1,o=!0,i=!1,v&&t.getSystemLifecycleMode()==="stopped"||c(v,A)}}}}return t.liveEventCallbacks&&e.setLiveEventCallbacks?.({...t.liveEventCallbacks,onResyncRequired:m=>{t.liveEventCallbacks?.onResyncRequired?.(m),c(!0,!0)}}),{refreshAll:c,resetSignatures(){r="",d="",g=""},connectAndStart(){(async()=>{try{await e.connect(m=>{!m||typeof m!="object"||!("snapshot"in m)&&!("hasActiveRepository"in m)||(t.setBoardState(m),r=ca(m),u(m),t.onRenderMainView())},()=>{c(!0,!1)},m=>{let f=document.getElementById("bootSubText");f&&!t.getBoardState()&&(f.textContent=m)}),t.getBoardState()||await c(!1,!0),t.onInitialConnected?.()}catch(m){t.onRenderErrorState("连接 AgentBoard 失败",m.message||String(m))}})()},bindHashChange(m){window.addEventListener("hashchange",()=>{let f=bs();f.view&&(f.view==="workflows"?m.onOpenWorkflowStudio(f.ref):m.onSwitchView(f.view))})}}}function pa(e){let{batchActionBarEl:t,transport:n,selectedTaskIds:s}=e,o=e.getBoardState();if(!o||!Ye(o)||e.getActiveView()!=="board"){t.classList.add("hidden"),t.innerHTML="";return}let i=o.snapshot.tasks||[],r=new Map(i.map(h=>[h.id,h]));for(let h of[...s])r.has(h)||s.delete(h);if(s.size===0){t.classList.add("hidden"),t.innerHTML="";return}let d=[...s].map(h=>r.get(h)).filter(h=>!!h),g=d.filter(h=>h.status!=="Done"&&h.status!=="Cancelled"),u=d.filter(h=>!h.isArchived&&h.status==="Draft"),c=d.filter(h=>!h.isArchived&&(h.status==="Failed"||h.status==="Cancelled")),m=d.filter(h=>!h.isArchived),f=d.filter(h=>!!h.isArchived),v=d.filter(h=>!h.isArchived&&h.status!=="Done"&&h.status!=="Cancelled"),A=i.filter(h=>!h.isArchived&&["Draft","Blocked","Queued"].includes(h.status));t.classList.remove("hidden"),t.innerHTML=`
    <div class="batch-bar-left">
      <span class="batch-count-pill">已选 <strong>${d.length}</strong> 条工单</span>
      ${A.length>0?`<button type="button" class="btn btn-ghost btn-xs" id="batchSelectNotStartedBtn" title="选中当前全部未开始工单（草稿/阻塞/排队）">全选未开始 (${A.length})</button>`:""}
      <button type="button" class="btn btn-ghost btn-xs" id="batchSelectAllVisibleBtn">全选当前 (${i.length})</button>
      <button type="button" class="btn btn-ghost btn-xs" id="batchClearSelectionBtn">取消选择</button>
    </div>
    <div class="batch-bar-actions">
      <button type="button" class="btn btn-primary btn-xs" id="batchOpenEditBtn" ${g.length===0?'disabled title="所选工单均为终态，无法编辑"':'title="批量修改所选工单属性（未改动字段保持各工单原样）"'}>${me("edit",12)}<span>批量编辑${g.length>0?` (${g.length})`:""}</span></button>
      ${u.length>0?`<button type="button" class="btn btn-xs" id="batchPublishBtn" title="将所选草稿工单批量发布进入调度">${me("play",12)}<span>发布 (${u.length})</span></button>`:""}
      ${c.length>0?`<button type="button" class="btn btn-xs" id="batchRetryBtn" title="重新激活所选失败或已撤销工单">${me("rotate-ccw",12)}<span>重激活 (${c.length})</span></button>`:""}
      ${m.length>0?`<button type="button" class="btn btn-xs" id="batchArchiveBtn" title="批量归档所选工单">${me("archive",12)}<span>归档 (${m.length})</span></button>`:""}
      ${f.length>0?`<button type="button" class="btn btn-xs" id="batchUnarchiveBtn" title="批量取消归档所选工单">${me("archive-restore",12)}<span>恢复 (${f.length})</span></button>`:""}
      ${v.length>0?`<button type="button" class="btn btn-danger btn-xs" id="batchCancelBtn" title="批量撤销所选未终结工单">${me("x",12)}<span>撤销 (${v.length})</span></button>`:""}
    </div>
  `;let N=t.querySelector("#batchSelectNotStartedBtn");N&&(N.onclick=()=>{s.clear();for(let h of A)s.add(h.id);e.onRenderMainView()}),t.querySelector("#batchSelectAllVisibleBtn").onclick=()=>{for(let h of i)s.add(h.id);e.onRenderMainView()},t.querySelector("#batchClearSelectionBtn").onclick=()=>{s.clear(),e.clearLastSelectedTaskId(),e.onRenderMainView()};let T=t.querySelector("#batchOpenEditBtn");T&&(T.onclick=()=>{let h=e.getBoardState();h&&d.length>0&&e.onOpenBatchEdit(h,d)});let L=t.querySelector("#batchPublishBtn");L&&(L.onclick=()=>{(async()=>{try{let h=await n.batchUpdateTasks({taskIds:u.map(H=>H.id),publishDrafts:!0});R(h.message||`已批量发布 ${h.updatedCount} 条草稿工单`),s.clear(),await e.onRefreshAll(!1,!0)}catch(h){R(`批量发布失败：${h.message}`)}})()});let E=async(h,H,F)=>{let z=0,K=[];for(let $ of h)try{await F($),z++}catch(B){let k=B instanceof Error?B.message:String(B);console.warn(`[AgentBoard] 批量${H}工单 #${$.id} 失败:`,B),K.push(`#${$.id}: ${k}`)}return{okCount:z,failures:K}},S=(h,H,F)=>{if(F.length===0)return`已批量${h} ${H} 条工单`;let z=F.slice(0,3).join("；"),K=F.length>3?` 等 ${F.length} 项`:"";return`已${h} ${H} 条工单，${F.length} 条失败（${z}${K}）`},O=t.querySelector("#batchRetryBtn");O&&(O.onclick=()=>{(async()=>{let{okCount:h,failures:H}=await E(c,"重新激活",F=>n.retryTask(F.id));R(S("重新激活",h,H)),s.clear(),await e.onRefreshAll(!1,!0)})()});let I=t.querySelector("#batchArchiveBtn");I&&(I.onclick=()=>{(async()=>{if(await Fe(`确定批量归档已选的 ${m.length} 条工单吗？`,"批量归档工单","确认归档"))try{let H=m.map(K=>K.id),F=await n.archiveTasksBatch(H,!0),z=e.getSelectedTaskId();z!==null&&H.includes(z)&&e.onCloseDetailDrawer(),R(F.message||`已批量归档 ${H.length} 条工单`),s.clear(),await e.onRefreshAll(!1,!0)}catch(H){R(`批量归档失败：${H.message}`)}})()});let M=t.querySelector("#batchUnarchiveBtn");M&&(M.onclick=()=>{(async()=>{try{let h=f.map(F=>F.id),H=await n.archiveTasksBatch(h,!1);R(H.message||`已批量恢复 ${h.length} 条工单`),s.clear(),await e.onRefreshAll(!1,!0)}catch(h){R(`批量恢复失败：${h.message}`)}})()});let P=t.querySelector("#batchCancelBtn");P&&(P.onclick=()=>{(async()=>{if(!await Fe(`确定批量撤销已选的 ${v.length} 条未终结工单吗？（下游依赖将保持阻塞，不自动删除 Worktree）`,"批量撤销工单","确认撤销",!0))return;let{okCount:H,failures:F}=await E(v,"撤销",z=>n.cancelTask(z.id,"KeepDependentsBlocked",!1));R(S("撤销",H,F)),s.clear(),await e.onRefreshAll(!1,!0)})()})}function En(e){let t=e.trim();return t.startsWith('"')&&t.endsWith('"')||t.startsWith("'")&&t.endsWith("'")?t.slice(1,-1):t}function Di(e){let t=!1,n=!1;for(let s=0;s<e.length;s++){let o=e[s];if(o==="'"&&!n)t=!t;else if(o==='"'&&!t)n=!n;else if(o==="#"&&!t&&!n&&(s===0||/\s/.test(e[s-1])))return e.slice(0,s).trim()}return e.trim()}function Hi(e){if(!e)return[];let t=e.replace(/\r\n/g,`
`).split(`
`),n=[],s=!1,o=-1,i=-1,r=null;for(let d of t){let g=d.trim();if(!g||g.startsWith("#"))continue;let u=d.length-d.trimStart().length;if(!s){u===0&&/^inputs\s*:\s*(#.*)?$/.test(g)&&(s=!0,o=u);continue}if(u<=o)break;let c=Di(g),m=c.indexOf(":");if(m<=0)continue;let f=c.slice(0,m).trim(),v=c.slice(m+1).trim();r===null||u<=i?(r&&n.push(r),i=u,r={name:En(f),type:"string",required:!1,defaultValue:v?En(v):void 0}):r&&(f==="type"&&v?r.type=En(v):f==="required"?r.required=v.toLowerCase()==="true":f==="default"&&v!=="null"&&v!=="~"?r.defaultValue=En(v):f==="description"&&v&&(r.description=En(v)))}return r&&n.push(r),n}function Wi(e){let t=e.layer==="Builtin"?"内置":e.layer==="Repo"?"仓库":"全局",n=e.name&&e.name!==e.bareId?`${e.name} (${e.canonicalRef})`:e.canonicalRef;return`[${t}] ${n}`}function vt(e){return e?e.replace(/^(builtin|global|repo):/i,""):""}function Bt(e,t,n="— 请选择工作流模板 —"){let s=e.filter(d=>!d.kind||d.kind==="Workflow"),o=s.length>0?s:e,i=[`<option value="">${a(n)}</option>`],r=!!(t&&o.some(d=>d.canonicalRef===t));t&&!r&&i.push(`<option value="${a(t)}">${a(t)} (已配置)</option>`);for(let d of o)i.push(`<option value="${a(d.canonicalRef)}">${a(Wi(d))}</option>`);return i.join("")}function qt(e,t,n,s){return e.length===0?'<div class="text-faint" style="font-size:11px;">该工作流未声明额外 inputs 参数，将直接使用工单标题、描述与仓库上下文运行。</div>':`<div class="wf-inputs-grid">${e.map(i=>{let r=t[i.name]??i.defaultValue??"",d=i.required?' <span style="color:var(--err);">*</span>':"",g=i.description?`<span class="text-faint" style="font-size:11px;">${a(i.description)}</span>`:"",u=`${s}_wfInput_${i.name.replace(/[^a-zA-Z0-9_-]/g,"_")}`;return`
      <label class="field">
        <span>${a(i.name)}${d} <code class="text-faint">(${a(i.type||"string")})</code></span>
        <input id="${a(u)}" type="text" data-wf-input="${a(i.name)}" value="${a(r)}" placeholder="${a(i.defaultValue??`输入 ${i.name}`)}" ${n?"disabled":""} />
        ${g}
      </label>
    `}).join("")}</div>`}function gt(e){let t={};return e.querySelectorAll("[data-wf-input]").forEach(n=>{let s=n.dataset.wfInput;s&&(t[s]=n.value)}),t}function Ut(e){let t={};for(let[n,s]of Object.entries(e)){let o=n.trim();o&&s!==""&&(t[o]=s)}return Object.keys(t).length>0?t:void 0}var ks=new Map,$s=new Map;function Rt(){ks.clear(),$s.clear()}function Yt(e){switch(e){case"Completed":return{cls:"tag-hash",label:"已完成"};case"WaitingApproval":return{cls:"tag-warn",label:"待人工审批"};case"WaitingVerify":return{cls:"tag-wf",label:"等待验证"};case"WaitingMerge":return{cls:"tag-wf",label:"等待合入"};case"Running":return{cls:"tag-wf",label:"运行中"};case"Failed":case"Escalated":return{cls:"tag-err",label:e==="Escalated"?"已升级":"失败"};case"Cancelled":return{cls:"",label:"已取消"};default:return{cls:"",label:e||"未知"}}}function yt(e){switch(e){case"Completed":case"Done":return{cls:"is-done",icon:"✓",label:"已完成"};case"Running":return{cls:"is-running",icon:"●",label:"执行中"};case"WaitingVerify":return{cls:"is-running",icon:"🧪",label:"验证中"};case"WaitingMerge":return{cls:"is-running",icon:"🔀",label:"合入中"};case"WaitingApproval":return{cls:"is-approval",icon:"⏳",label:"待审批"};case"Skipped":return{cls:"is-cancelled",icon:"↷",label:"已跳过"};case"Failed":case"Escalated":return{cls:"is-failed",icon:"✕",label:e==="Escalated"?"升级中断":"失败"};case"Cancelled":return{cls:"is-cancelled",icon:"⊘",label:"已中止"};default:return{cls:"is-pending",icon:"○",label:"待执行"}}}async function Et(e,t,n=!1){let s=t??"__global__";if(!n){let r=ks.get(s);if(r)return r}let o=await e.listWorkflows({kind:"workflow"}),i=Array.isArray(o?.workflows)?o.workflows:[];return ks.set(s,i),i}async function Pt(e,t,n=!1){if(!t)return[];let s=n?void 0:$s.get(t);if(s)return s;let o=await e.getWorkflow(t),i;return o.definition&&o.definition.inputs&&typeof o.definition.inputs=="object"?i=Object.entries(o.definition.inputs).map(([r,d])=>({name:r,type:d?.type||"string",required:!!d?.required,defaultValue:d?.default!=null?String(d.default):"",description:d?.description||""})):i=Hi(o.yamlContent),$s.set(t,i),i}function Nt(e){return e==null||!Number.isFinite(e)?"—":e>=1e6?`${(e/1e6).toFixed(2)}M`:e>=1e3?`${(e/1e3).toFixed(1)}k`:String(Math.round(e))}function ws(e){return e==null||!Number.isFinite(e)?"—":e===0?"$0.00":e<.01?`$${e.toFixed(4)}`:`$${e.toFixed(3)}`}function fa(e){return e==null||!Number.isFinite(e)?"—":`${(e*100).toFixed(1)}%`}function ma(e){if(e==null||!Number.isFinite(e))return"—";let t=Math.abs(e);return t===0?"0":t>=1e3?e.toFixed(1):t>=10?e.toFixed(2):Number(e.toFixed(4)).toString()}function ga(e){if(e==null||!Number.isFinite(e))return{text:"—",cls:""};let t=e>0?"+":"",n=e>0?"is-pos":e<0?"is-neg":"";return{text:`${t}${ma(e)}`,cls:n}}function Fi(e){let t=Array.from(new Set([...Object.keys(e.metrics||{}),...Object.keys(e.metricDeltas||{})]));return t.length===0?'<span class="text-faint">—</span>':t.map(n=>{let s=e.metrics?.[n],o=e.metricDeltas?.[n],i=o!==void 0?ga(o):null;return`<span class="wf-kpi-chip">${a(n)}=${a(ma(s))}${i?` <span class="wf-kpi-delta ${i.cls}">(${a(i.text)})</span>`:""}</span>`}).join("")}function Oi(e){let t=Object.entries(e.metricGainPerMillionTokens||{});return t.length===0?'<span class="text-faint">—</span>':t.map(([n,s])=>{if(s==null||!Number.isFinite(s))return`<span class="wf-kpi-chip">${a(n)}: —</span>`;let o=ga(s);return`<span class="wf-kpi-chip">${a(n)}: <span class="wf-kpi-delta ${o.cls}">${a(o.text)}/1M</span></span>`}).join("")}function Xn(e,t={}){let n=t.refreshBtnId?`<button type="button" class="btn btn-ghost btn-xs" id="${a(t.refreshBtnId)}" title="刷新分轮 Token/KPI 账本">↻ 刷新账本</button>`:"";if(t.error)return`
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
        总 Token <strong>${a(Nt(i))}</strong>
        <span class="text-faint">(${a(Nt(e.totalInputTokens))} in / ${a(Nt(e.totalOutputTokens))} out)</span>
      </span>
      <span class="wf-analytics-stat" title="缓存命中 Token: ${e.totalCachedTokens}">
        Cache 命中 <strong>${a(fa(o))}</strong>
        ${e.totalCachedTokens>0?`<span class="text-faint">(${a(Nt(e.totalCachedTokens))})</span>`:""}
      </span>
      <span class="wf-analytics-stat">
        估算成本 <strong>${a(ws(e.totalEstimatedCostUsd))}</strong>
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
            ${s.map(u=>{let c=[u.startCheckpointId?`起:${u.startCheckpointId}`:"",u.endCheckpointId?`止:${u.endCheckpointId}`:""].filter(Boolean).join(" · "),m=u.durationSeconds!=null&&Number.isFinite(u.durationSeconds)?ze(u.durationSeconds):"—";return`
                <tr>
                  <td class="mono" title="${a(c||`第 ${u.roundIndex} 轮`)}">
                    <strong>R${u.roundIndex}</strong>
                    ${c?'<span class="text-faint" style="font-size:10px;display:block;">📌 CP</span>':""}
                  </td>
                  <td class="mono">${u.stepExecutionCount}</td>
                  <td class="mono">${a(m)}</td>
                  <td class="mono" title="输入 ${u.inputTokens} / 输出 ${u.outputTokens}">${a(Nt(u.inputTokens))} / ${a(Nt(u.outputTokens))}</td>
                  <td class="mono" title="缓存 ${u.cachedTokens} / 总输入 ${u.inputTokens}">${a(fa(u.cacheHitRate))}${u.cachedTokens>0?` <span class="text-faint">(${a(Nt(u.cachedTokens))})</span>`:""}</td>
                  <td class="mono">${a(ws(u.estimatedCostUsd))}</td>
                  <td>${Fi(u)}</td>
                  <td>${Oi(u)}</td>
                </tr>
              `}).join("")}
          </tbody>
        </table>
      </div>
    `:'<div class="text-faint" style="font-size:11.5px;">暂无分轮明细（步骤完成并上报 Token 或指标后将自动生成分轮账本）。</div>',g=Array.isArray(e.modelUsage)&&e.modelUsage.length>0?`<div class="wf-analytics-summary" style="margin-top:2px;">
        <span class="text-faint" style="font-size:10.5px;">分模型消耗：</span>
        ${e.modelUsage.map(u=>`<span class="tag mono" title="${a(`${u.adapterName}/${u.model} · ${u.stepExecutionCount} 步 · cache ${u.cachedTokens}`)}">${a(u.model)}: ${a(Nt(u.inputTokens+u.outputTokens))} · ${a(ws(u.estimatedCostUsd))}</span>`).join("")}
      </div>`:"";return`
    <div class="wf-analytics-box">
      <div class="wf-analytics-head">
        <strong>分轮 Token / Cache / KPI 账本</strong>
        ${n}
      </div>
      ${r}
      ${d}
      ${g}
    </div>
  `}var pn=[{key:"pro",label:"Pro",shortDesc:"高阶推理 / 架构设计",badgeClass:"tier-badge-pro"},{key:"flash",label:"Flash",shortDesc:"均衡主力 / 常规开发",badgeClass:"tier-badge-flash"},{key:"lite",label:"Lite",shortDesc:"轻量极速 / 文档巡检",badgeClass:"tier-badge-lite"}];function Xt(e){if(!e)return null;let t=e.trim().toLowerCase();return t==="pro"?"pro":t==="flash"?"flash":t==="lite"||t==="flash_lite"||t==="flash-lite"?"lite":null}function Pn(e,t){let n=e?.userConfig?.effectiveModelTiers?.[t];if(n)return n;let s=e?.userConfig?.modelTiers?.[t],o=et(e),i=s?.adapterName&&s.adapterName!=="auto"?s.adapterName:o,r=e?.adapters?.find(c=>c.name.toLowerCase()===i.toLowerCase()),d=s?.model?.trim()||t,u=(e?.modelsByAdapter?.[i]||[]).find(c=>c.modelId.toLowerCase()===d.toLowerCase());return{tier:t,isConfigured:!!(s?.adapterName?.trim()||s?.model?.trim()),configuredAdapterName:s?.adapterName?.trim()||"",configuredModel:s?.model?.trim()||"",adapterName:i,adapterDisplayName:r?.displayName||i,model:d,modelDisplayName:u?.displayName||d}}function jt(e,t,n,s){let o=(n.adapterName||"").trim().toLowerCase(),i=(n.model||"").trim().toLowerCase(),r=Xt(i),d=pn.map(u=>{let c=Pn(t,u.key),m=c.isConfigured&&c.adapterName.toLowerCase()===o&&c.model.toLowerCase()===i,f=r===u.key&&(o==="auto"||o===""||!c.isConfigured),v=m||f,A=c.isConfigured?`${c.adapterDisplayName} · ${c.modelDisplayName}`:"未配置（点配置）",N=c.isConfigured?`${u.label} 档位 → ${c.adapterDisplayName} (${c.adapterName}) / ${c.modelDisplayName} (${c.model})`:`${u.label} 档位尚未自定义，将按当前环境默认解析`;return`
      <button type="button" class="tier-pill ${u.badgeClass}${v?" is-active":""}${c.isConfigured?"":" is-unconfigured"}" data-tier-key="${u.key}" title="${a(N)}">
        <span class="tier-pill-head">
          <span class="tier-pill-badge">${a(u.label)}</span>
          ${v?'<span class="tier-pill-check">✓</span>':""}
        </span>
        <span class="tier-pill-target">${a(A)}</span>
      </button>
    `}).join("");e.innerHTML=`
    <div class="tier-shortcut-bar">
      <div class="tier-shortcut-pills">${d}</div>
      ${s.onOpenTierConfig?`<button type="button" class="btn btn-xs tier-config-link" title="前往用户配置设置 Pro / Flash / Lite 实际 Harness 与模型">${me("sliders",12)}<span>配置档位</span></button>`:""}
    </div>
  `,e.querySelectorAll("[data-tier-key]").forEach(u=>{u.onclick=()=>{let c=u.dataset.tierKey,m=Pn(t,c);s.onSelectTier(c,m)}});let g=e.querySelector(".tier-config-link");g&&s.onOpenTierConfig&&(g.onclick=()=>s.onOpenTierConfig?.())}var Ni={"antigravity-cli":"Antigravity","antigravity-sync":"Antigravity",paseo:"Paseo","remote-bridge":"远程插件","claude-settings":"Claude 配置","codex-config":"Codex 配置","codex-cache":"Codex 缓存",builtin:"内置",config:"项目配置",custom:"自定义",tier:"用户档位"};function qi(e){return e.isCustom||e.source==="custom"?"custom":e.source==="builtin"||e.source==="config"?"builtin":"synced"}function Ui(e){return Ni[e]||e||"模型"}var un=null;function mt(e,t){let n=t.boardState,s=t.adapterName||"",o=t.value??"",i=!!t.allowEmpty,r=t.emptyLabel||"（留空 / 跟随默认）",d=!!t.includeTierOptions,g=t.allowCustom!==!1,u=!!t.allowSaveCustom,c=t.placeholder||"选择模型...",m=!1,f=!1,v=!1,A=!1,N="",T=-1,L=null;e.classList.add("ms-host");let E=()=>s&&s!=="auto"&&s!=="tier"?s:et(n),S=()=>{let l=E();return n?.adapters?.find(p=>p.name.toLowerCase()===l.toLowerCase())||null},O=()=>{let l=E();if(!n?.modelsByAdapter)return[];let p=n.modelsByAdapter[l];if(p)return p;let w=Object.keys(n.modelsByAdapter).find(U=>U.toLowerCase()===l.toLowerCase());return w?n.modelsByAdapter[w]:[]},I=()=>{let l=[],p=new Set;if(d)for(let U of pn){let V=Pn(n,U.key),b=V.isConfigured?`→ ${V.adapterDisplayName} / ${V.modelDisplayName}`:`→ 跟随默认环境 (${V.adapterDisplayName})`;l.push({group:"tier",value:U.key,displayName:`${U.label} 档位`,subtitle:U.key,description:`${U.shortDesc} ${b}`,sourceLabel:"用户档位",tierKey:U.key}),p.add(U.key.toLowerCase())}let w=O();for(let U of w){let V=U.modelId.toLowerCase();d&&p.has(V)||(p.add(V),l.push({group:qi(U),value:U.modelId,displayName:U.displayName||U.modelId,subtitle:U.displayName&&U.displayName!==U.modelId?U.modelId:"",description:U.description||"",sourceLabel:Ui(U.source)}))}return l},M=l=>{if(!l)return null;let p=I(),w=p.find(U=>U.value.toLowerCase()===l.toLowerCase());if(w)return w;if(d){let U=Xt(l);if(U)return p.find(V=>V.group==="tier"&&V.value===U)||null}return null},P=l=>l?M(l)!==null:i,h=()=>{t.onChange?.(o,{isCustom:m||!!o&&!P(o),saveCustom:f})},H=()=>{A&&(A=!1,N="",T=-1,L&&(L.remove(),L=null),document.removeEventListener("mousedown",F,!0),document.removeEventListener("keydown",z,!0),window.removeEventListener("resize",K),un===H&&(un=null),W())},F=l=>{let p=l.target;p&&(e.contains(p)||L?.contains(p)||H())},z=l=>{A&&l.key==="Escape"&&(l.preventDefault(),l.stopPropagation(),H())},K=()=>{if(!L)return;let l=e.querySelector(".ms-trigger");if(!l)return;let p=l.getBoundingClientRect(),w=Math.max(p.width,280),U=Math.min(w,window.innerWidth-20),V=Math.max(10,Math.min(p.left,window.innerWidth-U-10)),b=window.innerHeight-p.bottom-12,C=p.top-12,x=b<220&&C>b,_=Math.max(160,Math.min(340,x?C:b));L.style.width=`${U}px`,L.style.left=`${V}px`,x?(L.style.top="auto",L.style.bottom=`${window.innerHeight-p.top+4}px`):(L.style.bottom="auto",L.style.top=`${p.bottom+4}px`);let Q=L.querySelector(".ms-list");Q&&(Q.style.maxHeight=`${Math.max(120,_-92)}px`)},$=(l,p=!1)=>{o=l,m=p,p||(f=!1),H(),W(),h(),p&&window.setTimeout(()=>{e.querySelector(".ms-custom-input")?.focus()},0)},B=async()=>{let l=E();if(!(!l||v)){v=!0,W(),A&&D();try{let p=await t.transport.refreshAdapterModels(l);n&&(n.modelsByAdapter={...n.modelsByAdapter||{},[p.adapterName||l]:p.models||[]}),t.onModelsRefreshed?.(p.adapterName||l,p.models||[]),R(`已刷新 ${l} 模型列表（${(p.models||[]).length} 个）`)}catch(p){R(`刷新模型失败：${p.message}`)}finally{v=!1,W(),A&&D()}}},k=()=>{let l=N.trim().toLowerCase(),p=[];i&&(!l||r.toLowerCase().includes(l)||"默认".includes(l)||"留空".includes(l))&&p.push({type:"empty"});for(let w of I())(!l||w.displayName.toLowerCase().includes(l)||w.value.toLowerCase().includes(l)||w.description.toLowerCase().includes(l)||w.sourceLabel.toLowerCase().includes(l))&&p.push({type:"entry",entry:w});return p},D=()=>{if(!L)return;let l=L.querySelector(".ms-list");if(!l)return;let p=k();if(p.length===0){l.innerHTML=`<div class="ms-empty">未找到匹配「${a(N)}」的模型${g?"，可在下方手动输入自定义 ID":""}</div>`;return}let w={tier:"用户模型档位（自动匹配实际 Harness + 模型）",synced:"已同步可用模型",builtin:"内置与预设模型",custom:"自定义已保存模型"},U=[],V=0,b=null;for(let C of p){if(C.type==="empty"){let j=!m&&o==="",te=V===T;U.push(`
          <button type="button" class="ms-option${j?" is-selected":""}${te?" is-highlighted":""}" data-ms-idx="${V}" data-ms-val="">
            <div class="ms-option-main">
              <span class="ms-option-name">${a(r)}</span>
            </div>
            ${j?'<span class="ms-check">✓</span>':""}
          </button>
        `),V++;continue}let{entry:x}=C;x.group!==b&&(b=x.group,U.push(`<div class="ms-group-label">${a(w[x.group])}</div>`));let _=!m&&o.toLowerCase()===x.value.toLowerCase(),Q=V===T,se=x.tierKey?`<span class="ms-tier-tag tier-badge-${x.tierKey}">${a(x.tierKey.toUpperCase())}</span>`:"";U.push(`
        <button type="button" class="ms-option${_?" is-selected":""}${Q?" is-highlighted":""}" data-ms-idx="${V}" data-ms-val="${a(x.value)}">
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
      `),V++}l.innerHTML=U.join(""),l.querySelectorAll("[data-ms-val]").forEach(C=>{C.onclick=()=>{$(C.dataset.msVal??"",!1)}})},y=()=>{if(A){H();return}un&&un!==H&&un(),un=H,A=!0,N="",T=-1;let l=S(),p=!!l?.capabilities?.supportsDynamicModelSync,w=E();L=document.createElement("div"),L.className="ms-dropdown",L.innerHTML=`
      <div class="ms-search-row">
        <input type="text" class="ms-search-input" placeholder="搜索 ${a(l?.displayName||w||"")} 模型名称或 ID..." />
        ${p?`<button type="button" class="btn btn-xs ms-dropdown-refresh" title="从 ${a(l?.displayName||w)} 重新拉取模型列表">${me("refresh",12)}</button>`:""}
      </div>
      <div class="ms-list"></div>
      ${g?`
        <div class="ms-footer">
          <button type="button" class="ms-custom-trigger">+ 手动输入自定义模型 ID</button>
        </div>
      `:""}
    `,document.body.appendChild(L),D(),K(),W();let U=L.querySelector(".ms-search-input");U.oninput=()=>{N=U.value,T=0,D()},U.onkeydown=C=>{let x=k();if(C.key==="ArrowDown")C.preventDefault(),x.length>0&&(T=(T+1)%x.length,D(),L?.querySelector(`[data-ms-idx="${T}"]`)?.scrollIntoView({block:"nearest"}));else if(C.key==="ArrowUp")C.preventDefault(),x.length>0&&(T=T<=0?x.length-1:T-1,D(),L?.querySelector(`[data-ms-idx="${T}"]`)?.scrollIntoView({block:"nearest"}));else if(C.key==="Enter"){C.preventDefault();let _=x[T>=0?T:0];_?$(_.type==="empty"?"":_.entry.value,!1):g&&N.trim()&&$(N.trim(),!0)}};let V=L.querySelector(".ms-dropdown-refresh");V&&(V.onclick=()=>{B()});let b=L.querySelector(".ms-custom-trigger");b&&(b.onclick=()=>{let C=N.trim()||o;$(C,!0)}),window.setTimeout(()=>U.focus(),0),document.addEventListener("mousedown",F,!0),document.addEventListener("keydown",z,!0),window.addEventListener("resize",K)},W=()=>{let p=!!S()?.capabilities?.supportsDynamicModelSync,w=M(o),U="";m?U=`<span class="ms-trigger-text"><span class="ms-option-source">自定义</span><span class="ms-trigger-name mono">${a(o||"手动输入中...")}</span></span>`:o?w?U=`
        <span class="ms-trigger-text">
          ${w.tierKey?`<span class="ms-tier-tag tier-badge-${w.tierKey}">${a(w.tierKey.toUpperCase())}</span>`:""}
          <span class="ms-trigger-name">${a(w.displayName)}</span>
          ${w.subtitle?`<span class="ms-trigger-id mono">${a(w.subtitle)}</span>`:""}
        </span>
      `:U=`<span class="ms-trigger-text"><span class="ms-trigger-name mono">${a(o)}</span><span class="ms-option-source">自定义</span></span>`:U=`<span class="ms-trigger-text ms-trigger-placeholder">${a(i?r:c)}</span>`,e.innerHTML=`
      <div class="ms-control-row">
        <button type="button" class="ms-trigger${A?" is-open":""}" aria-expanded="${A?"true":"false"}">
          ${U}
          <span class="ms-chevron">▾</span>
        </button>
        ${p?`<button type="button" class="btn btn-sm ms-refresh-btn${v?" is-spinning":""}" title="刷新当前运行环境可用模型列表" ${v?"disabled":""}>${me("refresh",13)}</button>`:""}
      </div>
      ${g&&m?`
        <div class="ms-custom-box">
          <input type="text" class="ms-custom-input" value="${a(o)}" placeholder="输入自定义模型 ID（例如：provider/model-id）" />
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
    `;let V=e.querySelector(".ms-trigger");V.onclick=()=>y();let b=e.querySelector(".ms-refresh-btn");b&&(b.onclick=()=>{B()});let C=e.querySelector(".ms-custom-input");C&&(C.oninput=()=>{o=C.value.trim(),h()});let x=e.querySelector(".ms-save-custom-cb");x&&(x.onchange=()=>{f=x.checked,h()});let _=e.querySelector(".ms-back-picker-btn");_&&(_.onclick=()=>{m=!1,f=!1,W(),y()})};return W(),{getValue:()=>o.trim(),isCustomValue:()=>m||!!o.trim()&&!P(o.trim()),shouldSaveCustom:()=>m&&f,setState(l){l.boardState!==void 0&&(n=l.boardState),l.adapterName!==void 0&&(s=l.adapterName),l.includeTierOptions!==void 0&&(d=l.includeTierOptions),l.allowEmpty!==void 0&&(i=l.allowEmpty),l.value!==void 0&&(o=l.value,m=!1,f=!1),W(),A&&D()},destroy(){H(),e.innerHTML=""}}}var ji={AutoImplement:"自动开发",PlanOnly:"仅制定方案",Workflow:"工作流编排",Manual:"人工参与"};function ha(e,t,n){let s=document.getElementById("batchEditModal"),o=document.getElementById("batchEditModalTitle"),i=document.getElementById("batchEditModalSub"),r=document.getElementById("batchEditNotice"),d=document.getElementById("batchEditForm"),g=document.getElementById("bePriority"),u=document.getElementById("bePriorityHint"),c=document.getElementById("beMode"),m=document.getElementById("beWorkflowWrap"),f=document.getElementById("beWorkflowId"),v=document.getElementById("beWorkflowMeta"),A=document.getElementById("beClearWorkflow"),N=document.getElementById("beWorkflowInputsHost"),T=document.getElementById("beAutoMerge"),L=document.getElementById("beRequireWalkthrough"),E=document.getElementById("bePreset"),S=document.getElementById("beParentTask"),O=document.getElementById("beModelMode"),I=document.getElementById("beTierShortcutHost"),M=document.getElementById("beModelCustomWrap"),P=document.getElementById("beAdapter"),h=document.getElementById("beModelSelectorHost"),H=document.getElementById("beModelHint"),F=document.getElementById("beTagMode"),z=document.getElementById("beTagPickerWrap"),K=document.getElementById("beTagPicker"),$=document.getElementById("bePublishDraftsWrap"),B=document.getElementById("bePublishDrafts"),k=document.getElementById("bePublishDraftsLabel"),D=document.getElementById("beChangeSummary"),y=document.getElementById("submitBatchEditBtn"),W=null,l=[],p="keep",w=null,U=new Set,V=null,b=[],C=[],x=0,_=()=>{let oe=se();return oe.length>0&&oe.every(ee=>!!ee.workflowRunId)},Q=async oe=>{try{let ue=se().some(Se=>Se.executionMode==="Workflow"||!!Se.workflowId),ie=c.value==="Workflow"||c.value===""&&ue;m.classList.toggle("hidden",!ie);let de=_();if(c.disabled=de,f.disabled=de||A.checked,A.disabled=de||c.value==="Workflow",c.value==="Workflow"&&(A.checked=!1),!ie){v.textContent="",N.classList.add("hidden"),N.innerHTML="";return}let ke=++x,we=oe!==void 0?oe||"":f.value;try{b=await Et(e,W?.activeRepositoryId)}catch{b=[]}if(ke!==x)return;f.innerHTML=Bt(b,we,"— 保持各工单原样 —"),f.value=we;let he=b.find(Se=>Se.canonicalRef===we);if(v.textContent=he?[he.description,he.hasCommandVerify?"含 command 验证":""].filter(Boolean).join(" · "):"",!we||A.checked){C=[],N.classList.add("hidden"),N.innerHTML="";return}N.classList.remove("hidden"),N.innerHTML='<div class="text-faint" style="font-size:11px;">正在加载工作流参数定义…</div>';try{C=await Pt(e,we)}catch{C=[]}if(ke!==x)return;N.innerHTML=qt(C,{},de,"be"),G()}catch{}},se=()=>l.filter(oe=>oe.status!=="Done"&&oe.status!=="Cancelled"),j=(oe,ee)=>{let ue=oe?.closest(".field");ue&&ue.classList.toggle("is-batch-modified",ee)},te=()=>{if(O.value=p,M.classList.toggle("hidden",p!=="custom"),j(O,p!=="keep"),W){let ee=et(W),ue=W.config?.defaultModel||"pro";p==="keep"?H.textContent="当前未修改：各工单维持各自原有的运行环境与模型。":p==="default"?H.textContent=`将重置为跟随默认配置（当前：${ee} / ${ue}），后续默认模型变更时未开始工单会自动同步。`:p==="tier"&&w?H.textContent=`将绑定至用户级 ${w.toUpperCase()} 档位，后续档位映射变更时未开始工单会自动同步。`:H.textContent="将统一设为下方指定的具体运行环境与模型。"}jt(I,W,{adapterName:p==="custom"?P.value:"auto",model:p==="tier"?w||"":p==="custom"&&V?.getValue()||""},{onSelectTier:(ee,ue)=>{p="tier",w=ee,ue.isConfigured||R(`${ee.toUpperCase()} 档位尚未自定义，将按当前默认环境解析`),te(),G()},onOpenTierConfig:n?()=>n():void 0});let oe=I.querySelector(".tier-shortcut-bar");if(oe){let ee=document.createElement("button");ee.type="button",ee.className=`btn btn-xs${p==="keep"?" btn-primary":""}`,ee.textContent=p==="keep"?"✓ 保持原样":"保持原样",ee.onclick=()=>{p="keep",w=null,te(),G()},oe.prepend(ee);let ue=document.createElement("button");ue.type="button",ue.className=`btn btn-xs${p==="default"?" btn-primary":""}`,ue.textContent=p==="default"?"✓ 跟随默认":"跟随默认",ue.onclick=()=>{p="default",w=null,te(),G()},oe.appendChild(ue)}},J=(oe,ee)=>{if(!W)return;let ue=W.modelsByAdapter?.[oe]||[],ie=ee||ue[0]?.modelId||"";V?V.setState({boardState:W,adapterName:oe,value:ie}):V=mt(h,{transport:e,boardState:W,adapterName:oe,value:ie,allowEmpty:!1,includeTierOptions:!1,allowCustom:!0,allowSaveCustom:!0,onChange:()=>{G()}})},ae=()=>{let oe=F.value;if(z.classList.toggle("hidden",!oe),j(F,!!oe),!oe||!W)return;let ee=Tt(W.snapshot?.tags||[]);if(ee.length===0){K.innerHTML='<span class="task-id">暂无标签（可在“更多 → 标签管理”创建）</span>';return}K.innerHTML=ee.map(({tag:ue,depth:ie})=>{let de=U.has(ue.id)?"checked":"";return`
        <label class="picker-row" style="padding-left:${ie*14+4}px;">
          <input type="checkbox" value="${ue.id}" ${de} />
          <span class="color-dot" style="background:${a(ue.color)};"></span>
          <span>${a(ue.name)}</span>
        </label>
      `}).join(""),K.querySelectorAll('input[type="checkbox"]').forEach(ue=>{ue.onchange=()=>{let ie=Number(ue.value);ue.checked?U.add(ie):U.delete(ie),G()}})},pe=()=>{let ee={taskIds:se().map(ke=>ke.id)},ue=[],ie=g.value.trim();if(ie!==""&&(ee.priority=Number(ie),ue.push(`优先级 → P${ie}`)),j(g,ie!==""),c.value){ee.executionMode=c.value;let ke=ji[c.value]||c.value;ue.push(`执行模式 → ${ke}`)}if(j(c,!!c.value),A.checked&&!A.disabled)ee.clearWorkflowId=!0,ee.clearWorkflowInputs=!0,ue.push("清空工作流绑定");else if(f.value&&!m.classList.contains("hidden")&&(ee.workflowId=f.value,ue.push(`工作流 → ${f.value}`),!_())){let ke=Ut(gt(N));ke&&(ee.workflowInputs=ke,ue.push(`工作流参数 (${Object.keys(ke).length} 项)`))}if(j(f,!!(f.value||A.checked)),T.value&&(ee.autoMerge=T.value==="true",ue.push(`交付方式 → ${ee.autoMerge?"验证合入主干":"仅保留分支"}`)),j(T,!!T.value),L.value&&(ee.requireWalkthrough=L.value==="true",ue.push(`Walkthrough → ${ee.requireWalkthrough?"必须提交":"不强制"}`)),j(L,!!L.value),p==="default")ee.useDefaultModel=!0,ue.push("模型 → 跟随默认");else if(p==="tier"&&w)ee.adapterName="auto",ee.model=w,ue.push(`模型 → ${w.toUpperCase()} 档位`);else if(p==="custom"){let ke=V?.getValue()?.trim()||"";P.value&&ke&&(ee.adapterName=P.value,ee.model=ke,ue.push(`模型 → ${P.value} / ${ke}`))}E.value&&(ee.verifyPreset=E.value,ue.push(`验证预设 → ${E.value}`)),j(E,!!E.value),S.value==="__clear__"?(ee.clearParentTaskId=!0,ue.push("所属父工单 → 设为顶层")):S.value&&(ee.parentTaskId=Number(S.value),ue.push(`所属父工单 → #${S.value}`)),j(S,!!S.value);let de=F.value;return de==="replace"?(ee.tagIds=[...U],ue.push(`标签覆盖 (${U.size} 项)`)):de==="add"&&U.size>0?(ee.addTagIds=[...U],ue.push(`追加标签 (+${U.size})`)):de==="remove"&&U.size>0&&(ee.removeTagIds=[...U],ue.push(`移除标签 (-${U.size})`)),B.checked&&!$.classList.contains("hidden")&&(ee.publishDrafts=!0,ue.push("同时发布草稿工单")),{payload:ee,labels:ue}},G=()=>{let oe=se(),{labels:ee}=pe();if(oe.length===0){D.textContent="所选工单均已处于终态（已完成/已撤销），无法进行属性编辑。",y.disabled=!0;return}if(ee.length===0){D.textContent=`尚未改动任何字段（共 ${oe.length} 条可编辑工单；仅你修改的字段会被更新，其余维持原样）。`,y.disabled=!0;return}D.textContent=`将更新 ${oe.length} 条工单的 ${ee.length} 项改动：${ee.join(" · ")}（其余字段维持各工单原样）。`,y.disabled=!1};g.oninput=G,c.onchange=()=>{Q(),G()},f.onchange=()=>{Q(f.value),G()},A.onchange=()=>{Q(),G()},N.oninput=G,T.onchange=G,L.onchange=G,E.onchange=G,S.onchange=G,B.onchange=G,O.onchange=()=>{let oe=O.value;if(p=oe,oe==="tier"&&!w?w="pro":oe!=="tier"&&(w=null),oe==="custom"&&W){let ee=P.value||et(W),ue=W.modelsByAdapter?.[ee]||[];J(ee,V?.getValue()||ue[0]?.modelId||W.config?.defaultModel||"pro")}te(),G()},P.onchange=()=>{let oe=P.value,ee=V?.getValue()||"",ue=W?.modelsByAdapter?.[oe]||[],ie=ue.some(de=>de.modelId.toLowerCase()===ee.toLowerCase());J(oe,ie?ee:ue[0]?.modelId||ee),G()},F.onchange=()=>{ae(),G()};let X=(oe,ee)=>{W=oe,l=[...ee],p="keep",w=null,U=new Set;let ue=se(),ie=l.length-ue.length,de=ue.filter(Pe=>Pe.status==="Draft").length,ke=ue.filter(Pe=>!!Pe.workflowRunId).length;o.textContent=`批量编辑工单（已选 ${l.length} 条）`;let we=l.slice(0,12).map(Pe=>`#${Pe.id}`).join("、");i.textContent=`${we}${l.length>12?` 等共 ${l.length} 条`:""} · 未改动的字段将在各工单内维持原样`;let he=[];ie>0&&he.push(`包含 ${ie} 条已终结工单，提交时将自动跳过，仅更新其余 ${ue.length} 条未终结工单。`),ke>0&&he.push(`其中 ${ke} 条工单已启动工作流实例，执行模式与工作流引用不可更改。`),he.length>0?(r.textContent=`提示：${he.join(" ")}`,r.classList.remove("hidden")):r.classList.add("hidden"),d.reset(),g.value="";let Se=[...new Set(ue.map(Pe=>Pe.priority))];Se.length===1?u.textContent=`当前一致：P${Se[0]}（留空保持原样）`:Se.length>1?u.textContent=`当前混合：P${Math.min(...Se)} ~ P${Math.max(...Se)}（留空保持各自原样）`:u.textContent="留空保持各工单原样",c.value="",f.innerHTML='<option value="">— 保持各工单原样 —</option>',f.value="",A.checked=!1,C=[],T.value="",L.value="",P.innerHTML=(oe.adapters||[]).map(Pe=>`<option value="${a(Pe.name)}">${a(Pe.displayName||Pe.name)} (${Pe.isAvailable?"就绪":"未连"})</option>`).join(""),P.value=et(oe);let Ie=[...new Set(["default",...oe.config?.verifyPresets||[],"skip"])];E.innerHTML=['<option value="">— 保持各工单原样 —</option>',...Ie.map(Pe=>`<option value="${a(Pe)}">${Pe==="default"?"默认验证":Pe==="skip"?"跳过验证":a(Pe)}</option>`)].join(""),E.value="";let He=new Set(l.map(Pe=>Pe.id)),Ge=(oe.snapshot?.tasks||[]).filter(Pe=>!Pe.isArchived&&!He.has(Pe.id)&&Pe.status!=="Cancelled");S.innerHTML=['<option value="">— 保持各工单原样 —</option>','<option value="__clear__">设为顶层工单（清空所属父工单）</option>',...Ge.map(Pe=>`<option value="${Pe.id}">#${Pe.id} [${a(nt[Pe.status]||Pe.status)}] ${a(Pe.title)}</option>`)].join(""),S.value="",F.value="",z.classList.add("hidden"),de>0?($.classList.remove("hidden"),B.checked=!1,k.textContent=`同时发布其中 ${de} 条草稿工单进入调度`):($.classList.add("hidden"),B.checked=!1),te(),Q(""),G(),Re("batchEditModal")},re=()=>{V?.destroy(),V=null,l=[],Te("batchEditModal")};return We({id:"batchEditModal",onClose:re}),document.getElementById("closeBatchEditModalBtn").onclick=re,document.getElementById("cancelBatchEditBtn").onclick=re,d.addEventListener("submit",oe=>{oe.preventDefault(),(async()=>{try{let{payload:ee,labels:ue}=pe();if(ee.taskIds.length===0){R("没有可编辑的未终结工单");return}if(ue.length===0){R("请至少修改一个字段后再保存");return}if(p==="custom"){let de=!!V?.isCustomValue(),ke=!!V?.shouldSaveCustom();de&&ke&&ee.adapterName&&ee.model&&await e.saveModel(ee.adapterName,ee.model,ee.model,"批量编辑时保存的自定义模型")}y.disabled=!0,y.textContent="正在应用...";let ie=await e.batchUpdateTasks(ee);if(ie.failedTasks&&ie.failedTasks.length>0){let de=ie.failedTasks[0];R(`${ie.message}（例如 #${de.taskId}：${de.error}）`)}else R(ie.message||`已批量更新 ${ie.updatedCount} 条工单`);re(),await t(ie.updatedCount>0)}catch(ee){R(`批量修改失败：${ee.message}`)}finally{y.disabled=!1,y.textContent="应用批量修改"}})()}),{open:X,refresh:oe=>{W=oe,s.classList.contains("hidden")||(V?.setState({boardState:oe}),te())},close:re}}function va(e){return!Number.isFinite(e)||e<=0?"0":e>=1e6?`${(e/1e6).toFixed(1)}M`:e>=1e3?`${(e/1e3).toFixed(1)}k`:String(Math.round(e))}function Ss(e){return e==null||!Number.isFinite(e)?"-":`${Math.round(e*100)}%`}function ya(e){return e==="Repo"?'<span class="tag tag-branch">Repo</span>':e==="Global"?'<span class="tag tag-plan">Global</span>':'<span class="tag">Builtin</span>'}function ba(e){let t=(e||"").toLowerCase();return t==="builtin"?'<span class="tag tag-wf">builtin</span>':t==="verified"?'<span class="tag tag-ok">verified</span>':`<span class="tag tag-warn">${a(e||"draft")}</span>`}function wa(e){switch(e){case"Pending":return'<span class="tag tag-warn">待审批</span>';case"TrialApproved":return'<span class="tag tag-plan">已准试用</span>';case"Promoted":return'<span class="tag tag-ok">已晋升</span>';case"Rejected":return'<span class="tag tag-err">已拒绝</span>';default:return`<span class="tag">${a(e)}</span>`}}function ka(e){return e==="CheckPresetProposal"?'<span class="tag tag-warn">CheckPreset 提案</span>':'<span class="tag tag-wf">Draft Brick</span>'}function Vi(e,t){let n=e.replace(/\r\n/g,`
`).split(`
`),s=t.replace(/\r\n/g,`
`).split(`
`);if(n.length*s.length>16e4)return[...n.slice(0,120).map((c,m)=>({kind:"del",oldNo:m+1,text:c})),...s.slice(0,120).map((c,m)=>({kind:"add",newNo:m+1,text:c}))];let o=n.length,i=s.length,r=Array.from({length:o+1},()=>new Uint16Array(i+1));for(let c=o-1;c>=0;c--)for(let m=i-1;m>=0;m--)r[c][m]=n[c]===s[m]?r[c+1][m+1]+1:Math.max(r[c+1][m],r[c][m+1]);let d=[],g=0,u=0;for(;g<o&&u<i;)n[g]===s[u]?(d.push({kind:"ctx",oldNo:g+1,newNo:u+1,text:n[g]}),g++,u++):r[g+1][u]>=r[g][u+1]?(d.push({kind:"del",oldNo:g+1,text:n[g]}),g++):(d.push({kind:"add",newNo:u+1,text:s[u]}),u++);for(;g<o;)d.push({kind:"del",oldNo:g+1,text:n[g]}),g++;for(;u<i;)d.push({kind:"add",newNo:u+1,text:s[u]}),u++;return d}function _i(e,t){if(e===null)return`
      <div class="l4-diff-box mono">
        ${t.replace(/\r\n/g,`
`).split(`
`).map((r,d)=>`
          <div class="l4-diff-line is-add">
            <span class="l4-diff-no">${d+1}</span>
            <span class="l4-diff-sign">+</span>
            <span class="l4-diff-txt">${a(r)}</span>
          </div>
        `).join("")}
      </div>
    `;let n=Vi(e,t),s=n.filter(i=>i.kind==="add").length,o=n.filter(i=>i.kind==="del").length;return`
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
  `}function $a(e,t={}){let n=document.getElementById("brickDraftModal"),s=document.getElementById("closeBrickDraftModalBtn"),o=document.getElementById("brickDraftRefreshBtn"),i=document.getElementById("brickTabCatalogBtn"),r=document.getElementById("brickTabDraftsBtn"),d=document.getElementById("brickTabPromotionsBtn"),g=document.getElementById("brickDraftTabBadge"),u=document.getElementById("brickPromoTabBadge"),c=document.getElementById("brickDraftModalBody"),m="bricks",f=!1,v=[],A="",N="",T="",L=!1,E=!1,S=null,O=new Map,I=[],M="",P="",h=null,H="diff",F="repo",z=!1,K=null,$=[],B=null,k=0,D=0,y=()=>{i.classList.toggle("active",m==="bricks"),r.classList.toggle("active",m==="drafts"),d.classList.toggle("active",m==="promotions");let C=I.filter(x=>x.approvalStatus==="Pending").length;g.textContent=String(C),g.classList.toggle("hidden",C===0),t.onPendingCountChanged?.(C),u.textContent=String($.length),u.classList.toggle("hidden",$.length===0)},W=async C=>{if(O.has(C))return O.get(C);let x=k;try{let _=await e.getBrick(C);return x!==k?null:(O.set(C,_),_)}catch{return null}},l=()=>{let C=A.trim().toLowerCase(),x=[...new Set(v.map(G=>G.brick?.phase).filter(G=>!!G))].sort(),_=v.filter(G=>N&&G.layer!==N||T&&(G.brick?.phase||"")!==T?!1:C?[G.canonicalRef,G.bareId,G.name,G.description,G.brick?.phase||"",...G.brick?.tags||[],...G.brick?.capabilities||[]].join(" ").toLowerCase().includes(C):!0);S&&!_.some(G=>G.canonicalRef===S)?S=_[0]?.canonicalRef??null:!S&&_.length>0&&(S=_[0].canonicalRef);let Q=_.find(G=>G.canonicalRef===S)??null,se=Q?O.get(Q.canonicalRef)??null:null,j=_.length>0?_.map(G=>{let X=G.canonicalRef===S,re=G.analytics,Z=re?re.totalInputTokens+re.totalOutputTokens:0;return`
            <button type="button" class="wf-lib-item ${X?"is-selected":""}" data-brick-ref="${a(G.canonicalRef)}">
              <div class="wf-lib-item-top">
                <strong class="wf-lib-item-name">${a(G.name||G.bareId)}</strong>
                <span class="action-bar" style="gap:3px;">${ya(G.layer)}${ba(G.trustLevel)}</span>
              </div>
              <div class="wf-lib-item-ref mono">${a(G.canonicalRef)}</div>
              <div class="wf-lib-item-badges">
                ${G.brick?.phase?`<span class="tag tag-plan">${a(G.brick.phase)}</span>`:""}
                ${(G.brick?.capabilities||[]).slice(0,2).map(oe=>`<span class="tag tag-ok">⚡ ${a(oe)}</span>`).join("")}
                ${(G.brick?.tags||[]).slice(0,2).map(oe=>`<span class="tag">#${a(oe)}</span>`).join("")}
                ${G.shadowedBy?`<span class="tag tag-warn">被 ${a(G.shadowedBy)} 遮蔽</span>`:""}
                ${G.brick&&!G.brick.enabled?'<span class="tag tag-err">已禁用</span>':""}
              </div>
              <div class="l4-mini-metrics">
                <span>调用 <strong>${re?.invocationCount??0}</strong></span>
                <span>通过率 <strong>${re&&re.invocationCount>0?Ss(re.passRate):"-"}</strong></span>
                <span>均耗 <strong>${re?.averageDurationSeconds?ze(re.averageDurationSeconds):"-"}</strong></span>
                <span>Token <strong>${Z>0?va(Z):"-"}</strong></span>
              </div>
            </button>
          `}).join(""):'<div class="empty-col" style="padding:18px;">未匹配到符合条件的 Brick 积木。</div>',te='<div class="empty-col" style="padding:20px;">选择左侧一个 Brick 查看能力声明、契约参数、历史统计与 YAML 源码。</div>';if(Q){let G=se?.analytics??Q.analytics,X=Q.brick,re=G?G.totalInputTokens+G.totalOutputTokens:0,Z=Object.entries(Q.inputs||{});te=`
        <div class="l4-detail-head">
          <div style="min-width:0;flex:1;">
            <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
              <strong>${a(Q.name||Q.bareId)}</strong>
              ${ya(Q.layer)}
              ${ba(Q.trustLevel)}
              ${X?.phase?`<span class="tag tag-plan">阶段: ${a(X.phase)}</span>`:""}
              ${Q.hasCommandVerify?'<span class="tag tag-warn">含 verify(command)</span>':""}
            </div>
            <div class="mono text-faint" style="font-size:11px;margin-top:3px;">${a(Q.canonicalRef)} · sha:${a(ft(Q.sourceSha256))}</div>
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
            <strong class="l4-kpi-val">${G?`${G.invocationCount} / ${G.runCount}`:"0 / 0"}</strong>
          </div>
          <div class="l4-kpi-card">
            <span class="l4-kpi-label">通过率</span>
            <strong class="l4-kpi-val">${G&&G.invocationCount>0?Ss(G.passRate):"-"}</strong>
          </div>
          <div class="l4-kpi-card">
            <span class="l4-kpi-label">平均耗时</span>
            <strong class="l4-kpi-val">${G?.averageDurationSeconds?ze(G.averageDurationSeconds):"-"}</strong>
          </div>
          <div class="l4-kpi-card">
            <span class="l4-kpi-label">累计 Token / 费用</span>
            <strong class="l4-kpi-val">${re>0?va(re):"0"}${G&&G.totalEstimatedCostUsd>0?` · $${G.totalEstimatedCostUsd.toFixed(3)}`:""}</strong>
          </div>
        </div>

        <div class="section">
          <div class="section-head"><h3>能力声明与契约边界</h3></div>
          <div class="l4-meta-rows">
            <div class="l4-meta-row">
              <span class="l4-meta-k">能力声明 (capabilities)</span>
              <div class="l4-chip-wrap">${(X?.capabilities||[]).length>0?X.capabilities.map(oe=>`<span class="tag tag-ok">⚡ ${a(oe)}</span>`).join(""):'<span class="text-faint">无</span>'}</div>
            </div>
            <div class="l4-meta-row">
              <span class="l4-meta-k">标签 (tags)</span>
              <div class="l4-chip-wrap">${(X?.tags||[]).length>0?X.tags.map(oe=>`<span class="tag">#${a(oe)}</span>`).join(""):'<span class="text-faint">无</span>'}</div>
            </div>
            <div class="l4-meta-row">
              <span class="l4-meta-k">兼容载体 (carriers)</span>
              <div class="l4-chip-wrap">${(X?.compatibleCarriers||[]).length>0?X.compatibleCarriers.map(oe=>`<span class="tag tag-wf">${a(oe)}</span>`).join(""):'<span class="text-faint">默认全部</span>'}</div>
            </div>
            <div class="l4-meta-row">
              <span class="l4-meta-k">出口 (exits)</span>
              <div class="l4-chip-wrap">${(Q.exits||[]).length>0?Q.exits.map(oe=>`<span class="tag mono">${a(oe)}</span>`).join(""):'<span class="text-faint">无</span>'}</div>
            </div>
            ${X?.workspaceRequirement?`
              <div class="l4-meta-row">
                <span class="l4-meta-k">工作区要求</span>
                <span class="tag mono">${a(X.workspaceRequirement)}</span>
              </div>
            `:""}
            ${Z.length>0?`
              <div class="l4-meta-row">
                <span class="l4-meta-k">输入参数 (inputs)</span>
                <div class="l4-chip-wrap">${Z.map(([oe,ee])=>`<span class="tag mono" title="${a(ee.description||"")}">${a(oe)}${ee.required?"*":""}</span>`).join("")}</div>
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
      `}let J=c.querySelector("#brickCatalogList"),ae=c.querySelector("#brickCatalogInspector");if(!c.querySelector("#brickCatalogFilterBar")||!J||!ae){c.innerHTML=`
        <div class="l4-filter-bar" id="brickCatalogFilterBar">
          <input type="text" id="brickSearchInput" value="${a(A)}" placeholder="搜索 Brick 名称 / 标签 / 能力 / 阶段..." style="flex:1;min-width:180px;" />
          <select id="brickLayerSel" class="inline-select">
            <option value="">全部层级</option>
            <option value="Builtin" ${N==="Builtin"?"selected":""}>Builtin 内置</option>
            <option value="Global" ${N==="Global"?"selected":""}>Global 用户</option>
            <option value="Repo" ${N==="Repo"?"selected":""}>Repo 仓库</option>
          </select>
          <select id="brickPhaseSel" class="inline-select">
            <option value="">全部阶段</option>
            ${x.map(ee=>`<option value="${a(ee)}" ${T===ee?"selected":""}>${a(ee)}</option>`).join("")}
          </select>
          <label class="checkbox-inline" style="font-size:11.5px;">
            <input type="checkbox" id="brickShadowedCb" ${L?"checked":""} />
            <span>含被遮蔽</span>
          </label>
          <label class="checkbox-inline" style="font-size:11.5px;">
            <input type="checkbox" id="brickDisabledCb" ${E?"checked":""} />
            <span>含已禁用</span>
          </label>
        </div>
        <div class="wf-lib-split">
          <div class="wf-lib-sidebar">
            <div class="wf-lib-list" id="brickCatalogList"></div>
          </div>
          <div class="wf-lib-inspector" id="brickCatalogInspector"></div>
        </div>
      `;let G=c.querySelector("#brickSearchInput");G&&(G.oninput=()=>{A=G.value,l()});let X=c.querySelector("#brickLayerSel");X&&(X.onchange=()=>{N=X.value,l()});let re=c.querySelector("#brickPhaseSel");re&&(re.onchange=()=>{T=re.value,l()});let Z=c.querySelector("#brickShadowedCb");Z&&(Z.onchange=()=>{L=Z.checked,V()});let oe=c.querySelector("#brickDisabledCb");oe&&(oe.onchange=()=>{E=oe.checked,V()}),J=c.querySelector("#brickCatalogList"),ae=c.querySelector("#brickCatalogInspector")}else{let G=c.querySelector("#brickPhaseSel");if(G){let X=["",...x],re=Array.from(G.options).map(Z=>Z.value);(X.length!==re.length||X.some((Z,oe)=>Z!==re[oe]))&&(G.innerHTML=`<option value="">全部阶段</option>${x.map(Z=>`<option value="${a(Z)}" ${T===Z?"selected":""}>${a(Z)}</option>`).join("")}`),G.value=T}}if(J.innerHTML=j,ae.innerHTML=te,J.querySelectorAll("[data-brick-ref]").forEach(G=>{G.onclick=()=>{let X=G.dataset.brickRef||"";if(X&&(S=X,l(),!O.has(X))){let re=k;W(X).then(Z=>{Z&&re===k&&m==="bricks"&&S===X&&l()})}}}),Q&&!se){let G=Q.canonicalRef,X=k;W(G).then(re=>{re&&X===k&&m==="bricks"&&S===G&&l()})}ae.querySelector("#brickCopyRefBtn")?.addEventListener("click",()=>{Q&&Ne(Q.canonicalRef,"已复制 Brick 引用")}),ae.querySelector("#brickOpenStudioBtn")?.addEventListener("click",()=>{Q&&(b(),t.onOpenWorkflowStudio?.(Q.canonicalRef))}),ae.querySelector("#brickCopyYamlBtn")?.addEventListener("click",()=>{se?.yamlContent&&Ne(se.yamlContent,"已复制 Brick YAML")})},p=()=>{let C=I.filter(J=>!(M&&J.assetKind!==M||P&&J.approvalStatus!==P));h&&!C.some(J=>J.draftId===h)?h=C[0]?.draftId??null:!h&&C.length>0&&(h=C.find(J=>J.approvalStatus==="Pending")?.draftId??C[0].draftId);let x=C.find(J=>J.draftId===h)??null,_=x&&x.assetKind==="Brick"?v.find(J=>J.bareId===x.bareId&&!J.shadowedBy)??v.find(J=>J.bareId===x.bareId)??null:null,Q=_?O.get(_.canonicalRef)??null:null;_&&!Q&&W(_.canonicalRef).then(()=>{m==="drafts"&&h===x?.draftId&&p()});let se=K?`<div class="banner banner-err">${a(K)}</div>`:C.length>0?C.map(J=>{let ae=J.draftId===h,pe=J.approvalStatus==="Pending";return`
              <button type="button" class="wf-lib-item ${ae?"is-selected":""}${pe?" is-approval-item":""}" data-draft-id="${a(J.draftId)}">
                <div class="wf-lib-item-top">
                  <strong class="wf-lib-item-name">${a(J.bareId)}</strong>
                  ${wa(J.approvalStatus)}
                </div>
                <div class="wf-lib-item-ref mono">${a(J.draftId)}</div>
                <div class="wf-lib-item-badges">
                  ${ka(J.assetKind)}
                  ${J.sourceTaskId?`<span class="tag">#${J.sourceTaskId}</span>`:""}
                  <span class="text-faint mono" style="font-size:10px;">sha:${a(ft(J.contentSha256))}</span>
                </div>
              </button>
            `}).join(""):'<div class="empty-col" style="padding:18px;">暂无待审或历史草稿资产（Draft Brick / CheckPresetProposal）。</div>',j='<div class="empty-col" style="padding:20px;">选择左侧一条草稿资产查看内容 Diff 并进行轻量独立审批。</div>';if(x){let J=x.approvalStatus==="Pending",ae=x.approvalStatus==="Pending"||x.approvalStatus==="TrialApproved",pe=x.approvalStatus==="Pending"||x.approvalStatus==="TrialApproved",G=x.assetKind==="Brick",X=H==="diff";j=`
        <div class="l4-detail-head">
          <div style="min-width:0;flex:1;">
            <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
              <strong>${a(x.bareId)}</strong>
              ${ka(x.assetKind)}
              ${wa(x.approvalStatus)}
            </div>
            <div class="mono text-faint" style="font-size:11px;margin-top:3px;">
              ${a(x.draftId)} · SHA-256: <button type="button" class="btn btn-ghost btn-xs mono" id="draftCopyShaBtn" title="复制完整 SHA-256">${a(ft(x.contentSha256))}</button>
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
            ${G&&t.onOpenWorkflowStudio?'<button type="button" class="btn btn-xs" id="draftOpenPromotedBtn">在 Studio 打开</button>':""}
          </div>
        `:""}

        ${J||ae||pe?`
          <div class="l4-approval-strip">
            <div class="l4-approval-strip-info">
              <strong>轻量独立审批</strong>
              <span class="text-faint">校验内容指纹 <code>${a(ft(x.contentSha256))}</code>，点击即生效（无重型弹窗打断）。</span>
            </div>
            <div class="action-bar" style="gap:6px;flex-wrap:wrap;">
              ${J?`<button type="button" class="btn btn-sm" id="draftApproveTrialBtn" ${z?"disabled":""}>✓ 批准试用</button>`:""}
              ${ae?`
                ${G?`
                  <select id="draftTargetLayerSel" class="inline-select" title="晋升目标层" ${z?"disabled":""}>
                    <option value="repo" ${F==="repo"?"selected":""} ${f?"":"disabled"}>晋升至 Repo 层</option>
                    <option value="global" ${F==="global"||!f?"selected":""}>晋升至 Global 层</option>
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
                <button type="button" class="view-btn ${X?"active":""}" id="draftViewDiffBtn">差异对比</button>
                <button type="button" class="view-btn ${X?"":"active"}" id="draftViewRawBtn">原文</button>
              </div>
              <button type="button" class="btn btn-xs" id="draftCopyContentBtn">复制内容</button>
            </div>
          </div>
          ${X?_i(Q?.yamlContent??null,x.contentText):`<pre class="l4-code-pre mono">${a(x.contentText)}</pre>`}
        </div>
      `}if(c.innerHTML=`
      <div class="l4-filter-bar">
        <select id="draftKindSel" class="inline-select">
          <option value="">全部草稿类型</option>
          <option value="Brick" ${M==="Brick"?"selected":""}>Draft Brick</option>
          <option value="CheckPresetProposal" ${M==="CheckPresetProposal"?"selected":""}>CheckPresetProposal</option>
        </select>
        <select id="draftStatusSel" class="inline-select">
          <option value="">全部状态</option>
          <option value="Pending" ${P==="Pending"?"selected":""}>待审批 (Pending)</option>
          <option value="TrialApproved" ${P==="TrialApproved"?"selected":""}>已准试用 (TrialApproved)</option>
          <option value="Promoted" ${P==="Promoted"?"selected":""}>已晋升 (Promoted)</option>
          <option value="Rejected" ${P==="Rejected"?"selected":""}>已拒绝 (Rejected)</option>
        </select>
        <span class="text-faint" style="font-size:11.5px;margin-left:auto;">共 ${C.length} 条草稿</span>
      </div>
      <div class="wf-lib-split">
        <div class="wf-lib-sidebar">
          <div class="wf-lib-list">${se}</div>
        </div>
        <div class="wf-lib-inspector">${j}</div>
      </div>
    `,c.querySelector("#draftKindSel")?.addEventListener("change",J=>{M=J.target.value,p()}),c.querySelector("#draftStatusSel")?.addEventListener("change",J=>{P=J.target.value,p()}),c.querySelectorAll("[data-draft-id]").forEach(J=>{J.onclick=()=>{h=J.dataset.draftId||null,p()}}),!x)return;c.querySelector("#draftCopyShaBtn")?.addEventListener("click",()=>{Ne(x.contentSha256,"已复制草稿 SHA-256 指纹")}),c.querySelector("#draftCopyContentBtn")?.addEventListener("click",()=>{Ne(x.contentText,"已复制草稿内容")}),c.querySelector("#draftViewDiffBtn")?.addEventListener("click",()=>{H="diff",p()}),c.querySelector("#draftViewRawBtn")?.addEventListener("click",()=>{H="raw",p()}),c.querySelector("#draftOpenTaskBtn")?.addEventListener("click",()=>{x.sourceTaskId&&(b(),t.onOpenTaskDetail?.(x.sourceTaskId))}),c.querySelector("#draftOpenPromotedBtn")?.addEventListener("click",()=>{x.promotedTargetRef&&(b(),t.onOpenWorkflowStudio?.(x.promotedTargetRef))}),c.querySelector("#draftTargetLayerSel")?.addEventListener("change",J=>{F=J.target.value==="global"?"global":"repo"});let te=async(J,ae)=>{if(!z){z=!0,p();try{await ae(),Rt(),O.clear(),R(J),await V(),await t.onLibraryChanged?.()}catch(pe){R(`操作失败：${pe.message}`,{isError:!0})}finally{z=!1,n.classList.contains("hidden")||U()}}};c.querySelector("#draftApproveTrialBtn")?.addEventListener("click",()=>{te(`已批准试用草稿 ${x.bareId}`,()=>e.approveDraftForTrial(x.draftId,{expectedContentSha256:x.contentSha256}))}),c.querySelector("#draftPromoteBtn")?.addEventListener("click",()=>{let J=x.assetKind==="Brick"?f?F:"global":"repo";te(`已晋升 ${x.bareId} 至受信任库`,()=>e.promoteDraft(x.draftId,{expectedContentSha256:x.contentSha256,targetLayer:J}))}),c.querySelector("#draftRejectBtn")?.addEventListener("click",()=>{te(`已拒绝草稿 ${x.bareId}`,()=>e.rejectDraft(x.draftId))})},w=()=>{if(B){c.innerHTML=`<div class="banner banner-err">读取 Splice 沉淀建议失败：${a(B)}</div>`;return}if($.length===0){c.innerHTML=`
        <div class="empty-col" style="padding:28px;">
          <div style="font-weight:600;margin-bottom:4px;">暂无 Splice 沉淀建议（SplicePromotionCandidates）</div>
          <div class="text-faint" style="font-size:12px;">
            当某块 Brick 在运行期热插桩（wf splice）中高频出现且插桩后完成率较高时，系统会自动聚合推荐将其沉淀为固化模板或 Recipe（不污染文本经验表）。
          </div>
        </div>
      `;return}c.innerHTML=`
      <div class="l4-promo-list">
        ${$.map(C=>`
          <div class="l4-promo-card">
            <div class="l4-promo-head">
              <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                <span class="tag tag-wf mono">⚡ ${a(C.operation)}</span>
                <strong class="mono">${a(C.brickRef)}</strong>
                <span class="tag">锚点: <code>${a(C.anchorStepId)}${C.anchorExit?`:${a(C.anchorExit)}`:""}</code></span>
              </div>
              <div class="action-bar" style="gap:5px;">
                <span class="tag tag-ok">插桩后完成率 ${Ss(C.postSpliceCompletionRate)} (${C.postSpliceCompletedRunCount}/${C.distinctRunCount})</span>
                <span class="tag">${C.spliceCount} 次 / ${C.distinctTaskCount} 工单</span>
              </div>
            </div>
            <div class="l4-promo-rec">${a(C.recommendation)}</div>
            ${C.workflowIds.length>0?`
              <div class="l4-chip-wrap" style="margin-top:6px;">
                <span class="text-faint" style="font-size:11px;">关联模板：</span>
                ${C.workflowIds.map(x=>`<button type="button" class="btn btn-xs mono" data-promo-wf="${a(x)}">${a(x)}</button>`).join("")}
              </div>
            `:""}
            ${C.sampleReasons.length>0?`
              <div class="l4-promo-reasons">
                <span class="text-faint" style="font-size:11px;">典型插桩原因：</span>
                ${C.sampleReasons.map(x=>`<span class="tag">${a(x)}</span>`).join("")}
              </div>
            `:""}
          </div>
        `).join("")}
      </div>
    `,c.querySelectorAll("[data-promo-wf]").forEach(C=>{C.onclick=()=>{let x=C.dataset.promoWf;x&&(b(),t.onOpenWorkflowStudio?.(x))}})},U=()=>{y(),m==="bricks"?l():m==="drafts"?p():w()},V=async()=>{let C=++k,[x,_,Q]=await Promise.allSettled([e.listBricks({includeShadowed:L,includeDisabled:E}),e.listDrafts({limit:100}),e.getWorkflowAnalytics({carrier:"all",limit:100})]);if(C===k){if(x.status==="fulfilled"&&(v=Array.isArray(x.value?.bricks)?x.value.bricks:[],f=!!x.value?.hasRepoLibrary,f||(F="global")),_.status==="fulfilled")I=Array.isArray(_.value?.drafts)?_.value.drafts:[],K=null;else{I=[];let se=_.reason?.message||String(_.reason||"");K=se.includes("仓库")?"请先选择或关联一个仓库以管理仓外草稿审批。":se}Q.status==="fulfilled"?($=Array.isArray(Q.value?.splicePromotionCandidates)?Q.value.splicePromotionCandidates:[],B=null):($=[],B=Q.reason?.message||String(Q.reason||"")),U()}},b=()=>{Te("brickDraftModal")};return We({id:"brickDraftModal",onClose:b}),s.onclick=b,o.onclick=()=>{O.clear(),V()},i.onclick=()=>{m="bricks",U()},r.onclick=()=>{m="drafts",U()},d.onclick=()=>{m="promotions",U()},{async open(C){C&&(m=C),Re("brickDraftModal"),c.innerHTML='<div class="empty-col" style="padding:24px;">正在加载 Brick 目录、待审草稿与沉淀建议…</div>';try{await V()}catch(x){R(`打开 Brick 与草稿面板失败：${x.message}`)}},async refreshBadge(){let C=++D;try{let x=await e.listDrafts({status:"Pending",limit:50});if(C!==D)return;let _=Array.isArray(x?.drafts)?x.drafts.length:0;t.onPendingCountChanged?.(_)}catch{if(C!==D)return;t.onPendingCountChanged?.(0)}},async refreshIfOpen(){if(n.classList.contains("hidden"))await this.refreshBadge();else{if(z)return;let C=document.activeElement;if(C&&C.id==="brickSearchInput"){await this.refreshBadge();return}await V()}},resetCaches(){k++,D++,v=[],I=[],$=[],O.clear(),S=null,h=null,K=null,B=null},close:b}}function Sa(e,t){let n=(t||"").trim().replace(/^<|>$/g,"");if(!n||n.startsWith("#")||/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(n)||n.startsWith("//"))return null;let s=n.split("#")[0].split("?")[0].replace(/\\/g,"/");if(!s)return null;let o=(e||"").replace(/\\/g,"/").split("/").filter(Boolean);o.length>0&&o.pop();let i=s.startsWith("/")?s.slice(1).split("/"):[...o,...s.split("/")],r=[];for(let d of i)if(!(!d||d===".")){if(d===".."){if(r.length===0)return null;r.pop();continue}r.push(d)}return r.length>0?r.join("/"):null}function xa(e){let t=(e||"").trim();return/^https?:\/\//i.test(t)||/^mailto:/i.test(t)}function Zt(e,t){let n=[],s=e.replace(/`([^`\n]+)`/g,(i,r)=>{let d=n.length;return n.push(`<code>${a(r)}</code>`),`\0CODE${d}\0`}),o=[];return s=s.replace(/!\[([^\]]*)\]\(([^)\s]+)(?:\s+"([^"]*)")?\)/g,(i,r,d,g)=>{let u=o.length,c=Sa(t,d),m=a(r||""),f=g?` title="${a(g)}"`:"";return c?o.push(`<span class="md-img-wrap"><img class="md-img" data-md-rel-img="${a(c)}" alt="${m}"${f} loading="lazy" />${m?`<span class="md-img-caption">${m}</span>`:""}</span>`):xa(d)?o.push(`<span class="md-img-wrap"><img class="md-img" src="${a(d)}" alt="${m}"${f} loading="lazy" />${m?`<span class="md-img-caption">${m}</span>`:""}</span>`):o.push(`<span class="md-broken-ref">[图片: ${m||a(d)}]</span>`),`\0MEDIA${u}\0`}),s=s.replace(/\[([^\]]+)\]\(([^)\s]+)(?:\s+"([^"]*)")?\)/g,(i,r,d,g)=>{let u=o.length,c=a(r),m=g?` title="${a(g)}"`:"",f=Sa(t,d);return f?o.push(`<a href="#" class="md-rel-link" data-md-rel-link="${a(f)}"${m}>${c}</a>`):xa(d)?o.push(`<a href="${a(d)}" target="_blank" rel="noopener noreferrer"${m}>${c}</a>`):d.startsWith("#")?o.push(`<a href="${a(d)}"${m}>${c}</a>`):o.push(`<span class="md-file-ref"${m}>${c} <span class="text-faint mono">(${a(d)})</span></span>`),`\0MEDIA${u}\0`}),s=a(s),s=s.replace(/\*\*([^*\n]+)\*\*/g,"<strong>$1</strong>"),s=s.replace(/__([^_\n]+)__/g,"<strong>$1</strong>"),s=s.replace(/~~([^~\n]+)~~/g,"<del>$1</del>"),s=s.replace(/(^|[^*])\*([^*\n]+)\*(?!\*)/g,"$1<em>$2</em>"),s=s.replace(/\u0000MEDIA(\d+)\u0000/g,(i,r)=>o[Number(r)]||""),s=s.replace(/\u0000CODE(\d+)\u0000/g,(i,r)=>n[Number(r)]||""),s}function xs(e){return e.trim().replace(/^\|/,"").replace(/\|$/,"").split("|").map(n=>n.trim())}function Ta(e){let t=e.trim();if(!t.includes("|")||!t.includes("-"))return!1;let n=xs(t);return n.length>0&&n.every(s=>/^:?-{3,}:?$/.test(s))}function Vt(e,t={}){let n=t.currentRelativePath,s=(e||"").replace(/\r\n/g,`
`).split(`
`),o=[],i=0;for(;i<s.length;){let r=s[i];if(!r.trim()){i++;continue}let d=r.match(/^\s*(`{3,}|~{3,})\s*([^\s`]*)\s*$/);if(d){let c=d[1],m=d[2]||"",f=[];for(i++;i<s.length&&!new RegExp(`^\\s*${c[0]}{${c.length},}\\s*$`).test(s[i]);)f.push(s[i]),i++;i<s.length&&i++;let v=m?`<div class="md-code-head"><span>${a(m)}</span></div>`:"";o.push(`<div class="md-code-block">${v}<pre><code>${a(f.join(`
`))}</code></pre></div>`);continue}let g=r.match(/^(#{1,6})\s+(.+?)\s*#*$/);if(g){let c=g[1].length;o.push(`<h${c}>${Zt(g[2],n)}</h${c}>`),i++;continue}if(/^\s*(?:---+|\*\*\*+|___+)\s*$/.test(r)){o.push("<hr />"),i++;continue}if(/^\s*>\s?/.test(r)){let c=[];for(;i<s.length&&/^\s*>\s?/.test(s[i]);)c.push(s[i].replace(/^\s*>\s?/,"")),i++;let m=c[0]?.match(/^\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\]\s*(.*)$/i);if(m){let f=m[1].toUpperCase(),v={NOTE:"说明",TIP:"提示",IMPORTANT:"重要",WARNING:"注意",CAUTION:"警告"},A=[m[2],...c.slice(1)].filter(Boolean).join(`
`);o.push(`<div class="md-alert md-alert-${f.toLowerCase()}"><div class="md-alert-title">${v[f]||f}</div><div class="md-alert-body">${Vt(A,t)}</div></div>`)}else o.push(`<blockquote>${Vt(c.join(`
`),t)}</blockquote>`);continue}if(r.includes("|")&&i+1<s.length&&Ta(s[i+1])){let c=xs(r);i+=2;let m=[];for(;i<s.length&&s[i].trim()&&s[i].includes("|");)m.push(xs(s[i])),i++;let f=c.map(A=>`<th>${Zt(A,n)}</th>`).join(""),v=m.map(A=>`<tr>${c.map((N,T)=>`<td>${Zt(A[T]??"",n)}</td>`).join("")}</tr>`).join("");o.push(`<div class="md-table-wrap"><table class="md-table"><thead><tr>${f}</tr></thead><tbody>${v}</tbody></table></div>`);continue}if(/^\s*[-*+]\s+/.test(r)){let c=[];for(;i<s.length&&/^\s*[-*+]\s+/.test(s[i]);){let m=s[i].replace(/^\s*[-*+]\s+/,""),f=m.match(/^\[( |x|X)\]\s+(.*)$/);if(f){let v=f[1].toLowerCase()==="x";c.push(`<li class="md-task-item"><input type="checkbox" disabled ${v?"checked":""} /> <span>${Zt(f[2],n)}</span></li>`)}else c.push(`<li>${Zt(m,n)}</li>`);i++}o.push(`<ul>${c.join("")}</ul>`);continue}if(/^\s*\d+\.\s+/.test(r)){let c=[];for(;i<s.length&&/^\s*\d+\.\s+/.test(s[i]);){let m=s[i].replace(/^\s*\d+\.\s+/,"");c.push(`<li>${Zt(m,n)}</li>`),i++}o.push(`<ol>${c.join("")}</ol>`);continue}let u=[];for(;i<s.length&&s[i].trim()&&!/^\s*(`{3,}|~{3,})/.test(s[i])&&!/^#{1,6}\s+/.test(s[i])&&!/^\s*>\s?/.test(s[i])&&!/^\s*[-*+]\s+/.test(s[i])&&!/^\s*\d+\.\s+/.test(s[i])&&!/^\s*(?:---+|\*\*\*+|___+)\s*$/.test(s[i])&&!(s[i].includes("|")&&i+1<s.length&&Ta(s[i+1]));)u.push(s[i]),i++;o.push(`<p>${u.map(c=>Zt(c,n)).join("<br/>")}</p>`)}return o.join(`
`)}function en(e){return!Number.isFinite(e)||e<=0?"0":e>=1e6?`${(e/1e6).toFixed(1)}M`:e>=1e3?`${(e/1e3).toFixed(1)}k`:String(Math.round(e))}function zi(e){let t=new Map,n=[...e].sort((i,r)=>{let d=i.delegationDepth??0,g=r.delegationDepth??0;return d!==g?d-g:new Date(r.createdAtUtc).getTime()-new Date(i.createdAtUtc).getTime()});for(let i of n)t.set(i.runId,{run:i,depth:Math.max(0,i.delegationDepth??0),children:[]});let s=[];for(let i of t.values()){let r=i.run.parentRunId?.trim();r&&r!==i.run.runId&&t.has(r)?t.get(r).children.push(i):s.push(i)}let o=i=>{i.sort((r,d)=>new Date(d.run.createdAtUtc).getTime()-new Date(r.run.createdAtUtc).getTime());for(let r of i)o(r.children)};return o(s),s}function Ba(e,t=0){let n=[];for(let s of e)n.push({run:s.run,indent:t,childCount:s.children.length}),s.children.length>0&&n.push(...Ba(s.children,t+1));return n}function Ma(e){let t=(e||"").trim();return t?t.includes("degraded")?`<span class="tag tag-warn" title="委派调度已降级">${a(t)}</span>`:`<span class="tag tag-wf">${a(t)}</span>`:'<span class="tag">dispatch:default</span>'}function Ia(e){let t=(e||"").trim();return t?t.includes("best_effort")||t.includes("dirty")?`<span class="tag tag-warn" title="隔离降级为尽力而为">${a(t)}</span>`:`<span class="tag tag-ok">${a(t)}</span>`:'<span class="tag">isolation:default</span>'}function Ki(e){let t=Object.entries(e);return t.length===0?"":`
    <div class="l4-brief-kv-grid">
      ${t.map(([n,s])=>{let o="";return typeof s=="string"?o=`<div class="l4-brief-val">${a(s)}</div>`:typeof s=="number"||typeof s=="boolean"?o=`<div class="l4-brief-val mono">${a(String(s))}</div>`:Array.isArray(s)?o=s.length>0?`<ul class="l4-brief-list">${s.slice(0,12).map(i=>`<li>${a(typeof i=="string"?i:JSON.stringify(i))}</li>`).join("")}</ul>`:'<span class="text-faint">[]</span>':s&&typeof s=="object"?o=`<pre class="l4-brief-inline-json mono">${a(JSON.stringify(s,null,2))}</pre>`:o='<span class="text-faint">-</span>',`
          <div class="l4-brief-kv-card">
            <div class="l4-brief-k mono">${a(n)}</div>
            ${o}
          </div>
        `}).join("")}
    </div>
  `}function Gi(e,t){if(!e||!e.hasMarkdown&&!e.hasJson)return`
      <div class="section">
        <div class="section-head"><h3>Decision Brief 预览</h3></div>
        <div class="text-faint" style="font-size:11.5px;">该只读委派尚未产出 <code>decision-brief.md</code> 或 <code>decision-brief.json</code>。</div>
      </div>
    `;let n=t==="json"?e.hasJson?"json":"md":e.hasMarkdown?"md":"json",s=n==="md"&&e.markdownTruncated||n==="json"&&e.jsonTruncated?'<span class="tag tag-warn">已按安全上限截断预览</span>':"",o=e.parsedJson&&typeof e.parsedJson=="object"?Ki(e.parsedJson):"",i=n==="md"&&e.markdownPreview?`<div class="l4-brief-md">${Vt(e.markdownPreview)}</div>`:`<pre class="l4-code-pre mono">${a(e.jsonPreview||e.markdownPreview||"")}</pre>`;return`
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
  `}function Ea(e,t={}){let n=document.getElementById("delegatedWorkflowModal"),s=document.getElementById("closeDelegatedModalBtn"),o=document.getElementById("wfdRefreshBtn"),i=document.getElementById("wfdActiveOnlyCb"),r=document.getElementById("wfdTreeList"),d=document.getElementById("wfdDetailHost"),g=[],u=null,c=null,m="md",f=0,v=0,A=0,N=!1,T=M=>{let P=M.filter(h=>!h.isTerminal).length;t.onCountsChanged?.(P)},L=()=>{let M=i.checked?g.filter(h=>!h.isTerminal):g;if(M.length===0){r.innerHTML=`<div class="empty-col" style="padding:16px;">${i.checked?"暂无活跃的只读委派（wfd_*）。取消勾选“仅看活跃”可查看近期历史。":"暂无只读委派记录（wfd_*）。组长通过 <code>agentboard wf delegate</code> 发起探索与对抗评审后将在此展示。"}</div>`;return}let P=Ba(zi(M));r.innerHTML=P.map(({run:h,indent:H,childCount:F})=>{let z=Yt(h.status),K=u===h.runId,$=(h.totalInputTokens||0)+(h.totalOutputTokens||0),B=h.allocatedMaxTokens||0,k=B>0?`${en($)}/${en(B)}`:en($),D=Math.min(H,3)*14;return`
        <button type="button" class="wf-lib-item l4-wfd-tree-item ${K?"is-selected":""}" data-wfd-run="${a(h.runId)}" style="margin-left:${D}px;">
          <div class="wf-lib-item-top">
            <span style="display:flex;align-items:center;gap:4px;min-width:0;">
              ${H>0?'<span class="text-faint mono">└</span>':""}
              <span class="tag tag-wf mono">D${h.delegationDepth??0}</span>
              <strong class="wf-lib-item-name">${a(h.workflowName||vt(h.workflowId))}</strong>
            </span>
            <span class="tag ${z.cls}">${a(z.label)}</span>
          </div>
          <div class="wf-lib-item-ref mono">${a(h.runId)}${F>0?` · ${F} 子委派`:""}</div>
          <div class="wf-lib-item-badges">
            ${Ma(h.effectiveDispatchMode)}
            ${Ia(h.isolationGuarantee)}
            <span class="tag ${h.budgetExceededTriggered?"tag-err":""}" title="Token 用量">Tok ${a(k)}</span>
          </div>
        </button>
      `}).join(""),r.querySelectorAll("[data-wfd-run]").forEach(h=>{h.onclick=()=>{let H=h.dataset.wfdRun;H&&S(H)}})},E=()=>{if(!c?.run){d.innerHTML='<div class="empty-col" style="padding:22px;">选择左侧一条只读委派（wfd_*）查看多级树血缘、隔离担保、预算用量与 Decision Brief 预览。</div>';return}let M=c,P=M.run,h=Yt(P.status),H=(P.totalInputTokens||0)+(P.totalOutputTokens||0),F=P.totalCachedTokens||0,z=P.allocatedMaxTokens||0,K=z>0?Math.min(100,Math.round(H/z*100)):0,$=P.totalEstimatedCostUsd||0,B=P.allocatedMaxCostUsd||0,k=Array.isArray(M.executions)?M.executions:[],D=Array.isArray(M.descendants)?M.descendants:[],y=k.slice(-15).reverse().map(l=>{let p=yt(l.status),w=l.endedAtUtc?ze(Math.max(0,(new Date(l.endedAtUtc).getTime()-new Date(l.startedAtUtc).getTime())/1e3)):"进行中",U=l.error||l.summary||"";return`
        <div class="wf-exec-row">
          <span class="wf-exec-badge ${p.cls}">${p.icon} ${a(l.stepId)}</span>
          <span class="tag">${a(l.stepKind)}</span>
          ${l.model?`<span class="tag mono">${a(l.model)}</span>`:""}
          ${l.verdict?`<span class="tag tag-plan">结论:${a(l.verdict)}</span>`:""}
          <span class="text-faint wf-exec-dur">${a(w)}</span>
          ${U?`<div class="wf-exec-note">${a(U)}</div>`:""}
        </div>
      `}).join(""),W=D.length>0?`
        <div class="section">
          <div class="section-head"><h3>下级对抗/探索子委派 (${D.length})</h3></div>
          <div class="l4-descendant-list">
            ${D.map(l=>{let p=Yt(l.status),w=(l.totalInputTokens||0)+(l.totalOutputTokens||0);return`
                <button type="button" class="l4-descendant-row" data-jump-wfd="${a(l.runId)}">
                  <span class="tag tag-wf mono">D${l.delegationDepth??0}</span>
                  <strong class="mono">${a(l.runId)}</strong>
                  <span class="text-muted">${a(l.workflowName||vt(l.workflowId))}</span>
                  <span class="tag ${p.cls}" style="margin-left:auto;">${a(p.label)}</span>
                  <span class="text-faint mono" style="font-size:10.5px;">${en(w)} tok</span>
                </button>
              `}).join("")}
          </div>
        </div>
      `:"";d.innerHTML=`
      <div class="l4-detail-head">
        <div style="min-width:0;flex:1;">
          <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
            <span class="tag tag-wf mono">Depth ${M.delegationDepth??P.delegationDepth??0}</span>
            <strong>${a(P.workflowName||P.workflowId)}</strong>
            <span class="tag ${h.cls}">${a(h.label)}</span>
            <button type="button" class="btn btn-xs mono" id="wfdCopyIdBtn" title="复制 Run ID">${a(P.runId)}</button>
          </div>
          <div class="text-faint" style="font-size:11px;margin-top:4px;display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
            <span>模板: <code>${a(P.workflowId)}</code></span>
            ${M.rootRunId?`<span>Root: <button type="button" class="btn btn-ghost btn-xs mono" data-jump-wfd="${a(M.rootRunId)}">${a(M.rootRunId)}</button></span>`:""}
            ${M.parentRunId?`<span>Parent: <button type="button" class="btn btn-ghost btn-xs mono" data-jump-wfd="${a(M.parentRunId)}">${a(M.parentRunId)}</button></span>`:""}
            ${P.adapterName||P.model?`<span>执行器: <code>${a(P.adapterName||"")}${P.model?` / ${a(P.model)}`:""}</code></span>`:""}
          </div>
        </div>
        <div class="action-bar" style="flex-shrink:0;">
          ${t.onOpenWorkflowStudio?'<button type="button" class="btn btn-xs" id="wfdOpenTplBtn">查看模板</button>':""}
          ${P.isTerminal?"":`<button type="button" class="btn btn-danger btn-xs" id="wfdCancelRunBtn" ${N?"disabled":""}>✕ 取消委派</button>`}
        </div>
      </div>

      ${M.dirtyWorkspaceWarning?'<div class="banner banner-warn">⚠ 写忙诚实降级（dirtyWorkspaceWarning）：当前只读委派读取了含活跃写工单的 InPlaceBackup 工作区。</div>':""}
      ${P.budgetExceededTriggered?'<div class="banner banner-err">⚠ 已触发预算超支保护（budgetExceededTriggered），已广播级联取消。</div>':""}
      ${P.lastError?`<div class="banner banner-err">${a(P.lastError)}</div>`:""}
      ${P.outcomeSummary?`<div class="banner banner-info">${a(P.outcomeSummary)}</div>`:""}

      <div class="l4-kpi-grid">
        <div class="l4-kpi-card">
          <span class="l4-kpi-label">调度模式 (dispatchMode)</span>
          <div>${Ma(M.effectiveDispatchMode??P.effectiveDispatchMode)}</div>
        </div>
        <div class="l4-kpi-card">
          <span class="l4-kpi-label">隔离担保 (isolationGuarantee)</span>
          <div>${Ia(M.isolationGuarantee??P.isolationGuarantee)}</div>
        </div>
        <div class="l4-kpi-card">
          <span class="l4-kpi-label">Token 预算用量</span>
          <strong class="l4-kpi-val mono">${en(H)}${z>0?` / ${en(z)} (${K}%)`:""}</strong>
          ${z>0?`<div class="l4-budget-bar"><div class="l4-budget-fill ${K>=90?"is-danger":""}" style="width:${K}%;"></div></div>`:""}
          ${F>0?`<span class="text-faint" style="font-size:10px;">含缓存 ${en(F)}</span>`:""}
        </div>
        <div class="l4-kpi-card">
          <span class="l4-kpi-label">估算费用 / 步数</span>
          <strong class="l4-kpi-val mono">$${$.toFixed(4)}${B>0?` / $${B.toFixed(2)}`:""} · ${P.totalStepsExecuted}/${M.maxTotalSteps} 步</strong>
          <span class="text-faint" style="font-size:10px;">更新于 ${a(De(P.updatedAtUtc))}</span>
        </div>
      </div>

      <div class="l4-path-meta">
        ${M.workspacePath?`<div><span class="text-faint">只读工作区:</span> <code class="mono">${a(M.workspacePath)}</code></div>`:""}
        ${M.artifactsDirectory?`<div><span class="text-faint">产物目录:</span> <code class="mono">${a(M.artifactsDirectory)}</code></div>`:""}
      </div>

      ${Gi(M.decisionBrief,m)}
      ${W}

      <div class="section">
        <div class="section-head"><h3>执行历史 (${k.length})</h3></div>
        <div class="wf-exec-list">${y||'<div class="text-faint" style="font-size:11.5px;">暂无步骤执行记录</div>'}</div>
      </div>
    `,d.querySelector("#wfdCopyIdBtn")?.addEventListener("click",()=>{Ne(P.runId,"已复制 wfd_* Run ID")}),d.querySelector("#wfdOpenTplBtn")?.addEventListener("click",()=>{I(),t.onOpenWorkflowStudio?.(P.workflowId)}),d.querySelectorAll("[data-jump-wfd]").forEach(l=>{l.onclick=()=>{let p=l.dataset.jumpWfd;p&&p!==u&&S(p)}}),d.querySelector("#wfdBriefModeMdBtn")?.addEventListener("click",()=>{m="md",E()}),d.querySelector("#wfdBriefModeJsonBtn")?.addEventListener("click",()=>{m="json",E()}),d.querySelector("#wfdCopyBriefBtn")?.addEventListener("click",()=>{let l=m==="json"?M.decisionBrief?.jsonPreview||M.decisionBrief?.markdownPreview||"":M.decisionBrief?.markdownPreview||M.decisionBrief?.jsonPreview||"";l&&Ne(l,"已复制 Decision Brief 预览内容")}),d.querySelector("#wfdCancelRunBtn")?.addEventListener("click",()=>{(async()=>{if(await Fe(`确定取消只读委派 ${P.runId} 吗？取消将级联中止其全部活跃下级子委派。`,"取消只读委派","确认取消",!0)){N=!0,E();try{let p=await e.cancelDelegation(P.runId,"用户在只读委派观测抽屉取消");R(`已取消委派 ${P.runId}（共中止 ${p.cancelledCount||1} 条运行）`),await O(P.runId)}catch(p){R(`取消委派失败：${p.message}`,{isError:!0})}finally{N=!1,n.classList.contains("hidden")||E()}}})()})},S=async M=>{u=M;let P=f,h=++v;L();try{let H=await e.getDelegation(M);if(P!==f||h!==v||u!==M)return;c=H,E()}catch(H){P===f&&h===v&&u===M&&(d.innerHTML=`<div class="banner banner-err">加载只读委派详情失败：${a(H.message)}</div>`)}},O=async M=>{let P=++f;try{let h=await e.listDelegations({limit:100});if(P!==f)return;g=Array.isArray(h?.runs)?h.runs:[],T(g),L();let H=M||(u&&g.some(F=>F.runId===u)?u:null)||g.find(F=>!F.isTerminal)?.runId||g[0]?.runId||null;H?await S(H):(u=null,c=null,E())}catch(h){if(P!==f)return;r.innerHTML=`<div class="banner banner-err">${a(h.message)}</div>`}},I=()=>{Te("delegatedWorkflowModal")};return We({id:"delegatedWorkflowModal",onClose:I}),s.onclick=I,o.onclick=()=>{O()},i.onchange=L,{async open(M){Re("delegatedWorkflowModal"),await O(M)},async refreshBadge(){let M=++A;try{let P=await e.listDelegations({activeOnly:!0,limit:50});if(M!==A)return;T(Array.isArray(P?.runs)?P.runs:[])}catch{}},async refreshIfOpen(){if(n.classList.contains("hidden"))await this.refreshBadge();else{if(N)return;await O()}},resetCaches(){f++,v++,A++,g=[],u=null,c=null},close:I}}function Ji(e){if(!e||typeof e!="object")return!1;let t=e;if(t.code==="STALE_REVISION")return!0;let n=typeof t.message=="string"?t.message:"";return t.status===409&&/STALE_REVISION|修订号已过期|expectedRevision/i.test(n)}function Qi(e){if(!e||typeof e!="object")return!1;let t=e;if(t.code==="WORKSPACE_DIVERGED")return!0;let n=typeof t.message=="string"?t.message:"";return t.status===409&&/WORKSPACE_DIVERGED|工作区.*分叉|diverged/i.test(n)}async function ht(e,t){if(!Ji(e))return!1;let n=[];typeof e.expectedRevision=="number"&&n.push(`页面版本 r${e.expectedRevision}`),typeof e.currentRevision=="number"&&n.push(`当前最新 r${e.currentRevision}`);let s=n.length>0?`（${n.join(" → ")}）`:"",o=e.lastReason?`
最近变更原因：${e.lastReason}`:"",i=`「${t.actionLabel}」已被拦截：工单修订号已过期${s}。${o}

为防止覆盖并发修改或他人审批，系统禁止静默重试。请先刷新查看最新状态后再决定是否继续操作。`;return await Fe(i,"修订号冲突（409 STALE_REVISION）","刷新最新状态",!1)&&(await t.onRefresh(),R("已刷新至最新工单修订状态")),!0}async function Pa(e,t){if(!Qi(e))return!1;let n=Array.isArray(e.divergedFiles)?e.divergedFiles:[],s=n.slice(0,12),o=s.length>0?`

检测到分叉文件（${n.length} 个）：
${s.map(g=>`• ${g}`).join(`
`)}${n.length>s.length?`
… 以及其余 ${n.length-s.length} 个文件`:""}`:"",i=e.expectedFingerprint&&e.currentFingerprint?`
预期指纹：${e.expectedFingerprint.slice(0,12)} · 当前指纹：${e.currentFingerprint.slice(0,12)}`:"",r=`工作区在检查点 ${t.checkpointId} 之后存在未归属改动或人工修改（409 WORKSPACE_DIVERGED），默认已拒绝自动回滚以防误删。${i}${o}

如确认放弃上述分叉修改并强制回滚至 ${t.checkpointId}，请点击「强制回滚」。`;return await Fe(r,"工作区分叉冲突（409 WORKSPACE_DIVERGED）","强制回滚",!0)&&await t.onForceRollback(),!0}function Ca(e,t){return(t.priority??0)-(e.priority??0)||e.id-t.id}function La(e,t){if(e.length<=1)return{nodes:e.map(P=>({task:P,waveIndex:0,inSiblingDeps:[],indirectSiblingDeps:[],externalDeps:(P.dependencyIds||[]).filter(h=>h!==P.id),inCycle:!1})),waveCount:e.length>0?1:0,hasInternalDeps:!1,hasCycle:!1};let n=new Set(e.map(P=>P.id)),s=new Map(e.map(P=>[P.id,P])),o=new Map,i=new Map,r=new Map,d=new Map,g=new Map;for(let P of e)o.set(P.id,[]),i.set(P.id,[]),r.set(P.id,[]),d.set(P.id,0),g.set(P.id,[]);let u=new Map,c=(P,h)=>{let H=u.get(P);if(H)return H;if(h.has(P))return new Set;h.add(P);let F=new Set,z=t?.get(P);if(z)for(let K of z.dependencyIds||[])if(n.has(K))F.add(K);else for(let $ of c(K,h))F.add($);return h.delete(P),u.set(P,F),F},m=!1;for(let P of e){let h=new Set,H=o.get(P.id),F=i.get(P.id),z=r.get(P.id);for(let K of P.dependencyIds||[])if(K!==P.id){if(n.has(K))H.includes(K)||H.push(K),h.add(K);else if(z.includes(K)||z.push(K),t){let $=c(K,new Set);for(let B of $)B!==P.id&&!H.includes(B)&&!F.includes(B)&&(F.push(B),h.add(B))}}for(let K of h)m=!0,g.get(K).push(P.id),d.set(P.id,(d.get(P.id)||0)+1)}let f=new Map,v=[];for(let P of e)f.set(P.id,0),(d.get(P.id)||0)===0&&v.push(P);let A=()=>{v.sort((P,h)=>(f.get(P.id)||0)-(f.get(h.id)||0)||Ca(P,h))};A();let N=[];for(;v.length>0;){let P=v.shift();N.push(P.id);let h=f.get(P.id)||0,H=!1;for(let F of g.get(P.id)||[]){let z=Math.max(f.get(F)||0,h+1);f.set(F,z);let K=(d.get(F)||0)-1;d.set(F,K),K===0&&(v.push(s.get(F)),H=!0)}H&&A()}let T=new Set(N),L=N.reduce((P,h)=>Math.max(P,f.get(h)||0),0),E=e.filter(P=>!T.has(P.id)),S=E.length>0;S&&E.sort((P,h)=>(d.get(P.id)||0)-(d.get(h.id)||0)||Ca(P,h));let O=[];for(let P of N)O.push({task:s.get(P),waveIndex:f.get(P)||0,inSiblingDeps:o.get(P)||[],indirectSiblingDeps:i.get(P)||[],externalDeps:r.get(P)||[],inCycle:!1});let I=N.length>0?L+1:0;for(let P of E)O.push({task:P,waveIndex:I,inSiblingDeps:o.get(P.id)||[],indirectSiblingDeps:i.get(P.id)||[],externalDeps:r.get(P.id)||[],inCycle:!0});let M=O.length>0?Math.max(...O.map(P=>P.waveIndex))+1:0;return{nodes:O,waveCount:M,hasInternalDeps:m,hasCycle:S}}var Yi=25*1024*1024;function Cn(e){return!Number.isFinite(e)||e<0?"0 B":e<1024?`${e} B`:e<1024*1024?`${(e/1024).toFixed(1)} KB`:`${(e/(1024*1024)).toFixed(2)} MB`}function Da(e){if(e.isImage)return"🖼";let t=(e.fileName||"").toLowerCase();return t.endsWith(".pdf")?"📕":/\.(zip|7z|tar|gz|rar)$/.test(t)?"🗜":/\.(json|yaml|yml|xml|csv|md|txt)$/.test(t)?"📄":/\.(cs|ts|js|py|gd|gdshader|html|css)$/.test(t)?"🧾":/\.(mp3|wav|ogg|flac)$/.test(t)?"🎵":/\.(mp4|webm|mov)$/.test(t)?"🎬":"📎"}function Aa(e){let t=(e.name||"").trim();if(t&&t.toLowerCase()!=="image.png"&&t.toLowerCase()!=="blob")return e;let n=new Date,s=[n.getFullYear(),String(n.getMonth()+1).padStart(2,"0"),String(n.getDate()).padStart(2,"0"),"_",String(n.getHours()).padStart(2,"0"),String(n.getMinutes()).padStart(2,"0"),String(n.getSeconds()).padStart(2,"0")].join(""),o=Xi(e.type,t),i=e.type?.startsWith("image/")?"screenshot":"attachment";return new File([e],`${i}_${s}${o}`,{type:e.type||"application/octet-stream"})}function Xi(e,t){let n=t.lastIndexOf(".");return n>0&&n<t.length-1?t.slice(n):{"image/png":".png","image/jpeg":".jpg","image/gif":".gif","image/webp":".webp","image/bmp":".bmp","image/svg+xml":".svg","application/pdf":".pdf","text/plain":".txt","application/json":".json"}[(e||"").toLowerCase()]||""}function fn(e){if(!e)return[];let t=[];if(e.items&&e.items.length>0)for(let n=0;n<e.items.length;n++){let s=e.items[n];if(s.kind==="file"){let o=s.getAsFile();o&&o.size>0&&t.push(Aa(o))}}else if(e.files&&e.files.length>0)for(let n=0;n<e.files.length;n++){let s=e.files[n];s&&s.size>0&&t.push(Aa(s))}return t}function Zi(e){if(!e?.files||e.files.length===0)return[];let t=[];for(let n=0;n<e.files.length;n++){let s=e.files[n];s&&s.size>0&&t.push(s)}return t}async function Ln(e,t,n){let s=[],o=n?.maxCount??50,i=n?.currentCount??0;for(let r of e){if(i>=o){R(`最多可附带 ${o} 个附件，已忽略超出部分`,{isError:!0});break}if(r.size<=0){R(`已跳过空文件：${r.name}`,{isError:!0});continue}if(r.size>Yi){R(`文件 ${r.name} 超过 25 MB 上限`,{isError:!0});continue}let d=await t.uploadAttachment(r,{taskId:n?.taskId});s.push(d),i++}return s}function Ts(e,t,n){if(!e||e.length===0)return"";let s=e.filter(u=>u.isImage),o=e.filter(u=>!u.isImage),i=!!n?.canDelete,r=n?.compact?"att-gallery-compact":"",d=s.length>0?`
      <div class="att-image-grid ${r}">
        ${s.map(u=>{let c=t.getCachedAttachmentPreviewUrl(u),m=c?`src="${a(c)}"`:"";return`
            <div class="att-img-card" data-att-id="${a(u.id)}">
              <button type="button" class="att-img-thumb-btn" data-att-preview="${a(u.id)}" title="点击放大预览 ${a(u.fileName)}">
                <img class="att-img-thumb" data-att-img-id="${a(u.id)}" ${m} alt="${a(u.fileName)}" loading="lazy" />
                ${c?"":'<span class="att-img-loading">加载中...</span>'}
              </button>
              <div class="att-img-meta">
                <span class="att-name" title="${a(u.fileName)} (${Cn(u.sizeBytes)})">${a(u.fileName)}</span>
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
            <span class="att-file-icon">${Da(u)}</span>
            <div class="att-file-info">
              <span class="att-name" title="${a(u.fileName)}">${a(u.fileName)}</span>
              <span class="att-size">${Cn(u.sizeBytes)} · ${a(u.mimeType)}</span>
            </div>
            <span class="att-actions">
              <button type="button" class="btn btn-xs" data-att-copy-path="${a(u.id)}" title="复制本地绝对路径">复制路径</button>
              <button type="button" class="btn btn-xs" data-att-download="${a(u.id)}" title="下载文件">下载</button>
              ${i?`<button type="button" class="btn btn-xs btn-danger" data-att-delete="${a(u.id)}" title="移除附件">✕</button>`:""}
            </span>
          </div>
        `).join("")}
      </div>
    `:"";return`<div class="att-gallery">${d}${g}</div>`}function Zn(e,t){return!e||e.length===0?"":e.map(n=>{let s=n.isImage?t.getCachedAttachmentPreviewUrl(n):null,o=n.isImage?`<img class="att-pending-thumb" data-att-img-id="${a(n.id)}" ${s?`src="${a(s)}"`:""} alt="${a(n.fileName)}" />`:`<span class="att-pending-icon">${Da(n)}</span>`;return`
      <div class="att-pending-chip" title="${a(n.fileName)} (${Cn(n.sizeBytes)})">
        <button type="button" class="att-pending-preview-btn" data-att-preview="${a(n.id)}">
          ${o}
          <span class="att-pending-name">${a(n.fileName)}</span>
          <span class="att-pending-size">${Cn(n.sizeBytes)}</span>
        </button>
        <button type="button" class="att-pending-remove" data-att-remove-pending="${a(n.id)}" title="移除">✕</button>
      </div>
    `}).join("")}function er(e,t,n){if(!t||t.length===0)return;let s=new Map(t.map(o=>[o.id,o]));e.querySelectorAll("img[data-att-img-id]").forEach(o=>{let i=o.dataset.attImgId;if(!i)return;let r=s.get(i);if(!r||!r.isImage)return;let d=n.getCachedAttachmentPreviewUrl(r);if(d){o.getAttribute("src")!==d&&(o.src=d),o.parentElement?.querySelector(".att-img-loading")?.remove();return}o.dataset.loading!=="1"&&(o.dataset.loading="1",n.getAttachmentPreviewUrl(r).then(g=>{o.src=g,o.parentElement?.querySelector(".att-img-loading")?.remove()}).catch(()=>{let g=o.parentElement?.querySelector(".att-img-loading");g&&(g.textContent="预览失败")}))})}function mn(e,t,n,s){let o=new Map(t.map(i=>[i.id,i]));er(e,t,n),e.querySelectorAll("[data-att-preview]").forEach(i=>{i.onclick=r=>{r.stopPropagation();let d=o.get(i.dataset.attPreview||"");d&&(d.isImage?An(d,n):n.downloadAttachment(d).catch(g=>R(`下载失败：${g.message}`)))}}),e.querySelectorAll("[data-att-copy-path]").forEach(i=>{i.onclick=r=>{r.stopPropagation();let d=o.get(i.dataset.attCopyPath||"");d&&Ne(d.storagePath,"已复制附件本地路径")}}),e.querySelectorAll("[data-att-download]").forEach(i=>{i.onclick=r=>{r.stopPropagation();let d=o.get(i.dataset.attDownload||"");d&&n.downloadAttachment(d).catch(g=>R(`下载失败：${g.message}`))}}),s?.onDelete&&e.querySelectorAll("[data-att-delete]").forEach(i=>{i.onclick=r=>{r.stopPropagation();let d=o.get(i.dataset.attDelete||"");d&&Promise.resolve(s.onDelete(d)).catch(g=>R(`删除失败：${g.message}`))}}),s?.onRemovePending&&e.querySelectorAll("[data-att-remove-pending]").forEach(i=>{i.onclick=r=>{r.stopPropagation();let d=o.get(i.dataset.attRemovePending||"");d&&Promise.resolve(s.onRemovePending(d)).catch(g=>R(`移除失败：${g.message}`))}})}var Ra=!1;function An(e,t,n){let s=document.getElementById("imageLightbox"),o=document.getElementById("lightboxImage"),i=document.getElementById("lightboxTitle"),r=document.getElementById("lightboxPath"),d=document.getElementById("lightboxCopyPathBtn"),g=document.getElementById("lightboxDownloadBtn"),u=document.getElementById("closeLightboxBtn");if(!s||!o||!i||!r)return;i.textContent=`${e.fileName} (${Cn(e.sizeBytes)})`,r.textContent=e.storagePath,o.alt=e.fileName;let c=n||t.getCachedAttachmentPreviewUrl(e);c?o.src=c:(o.removeAttribute("src"),t.getAttachmentPreviewUrl(e).then(f=>{o.src=f}).catch(f=>{R(`加载图片预览失败：${f.message}`)}));let m=()=>{Te("imageLightbox")};Ra||(Ra=!0,We({id:"imageLightbox",onClose:m})),u&&(u.onclick=m),d&&(d.onclick=()=>Ne(e.storagePath,"已复制图片本地路径")),g&&(g.onclick=()=>{t.downloadAttachment(e).catch(f=>R(`下载失败：${f.message}`))}),Re("imageLightbox")}function _t(e,t){let n=0;e.ondragenter=s=>{s.preventDefault(),n++,e.classList.add("is-dragover")},e.ondragover=s=>{s.preventDefault(),s.dataTransfer&&(s.dataTransfer.dropEffect="copy")},e.ondragleave=s=>{s.preventDefault(),n=Math.max(0,n-1),n===0&&e.classList.remove("is-dragover")},e.ondrop=s=>{s.preventDefault(),n=0,e.classList.remove("is-dragover");let o=Zi(s.dataTransfer);o.length>0&&t(o)}}var Y={mountedTaskId:null,commitInspectCache:new Map,archivedSubtasksExpandedByParent:new Set,pendingMsgAttachmentsByTask:new Map,msgUploadingCount:0,workflowRunCache:new Map,workflowRunLastFetchAt:new Map,workflowAnalyticsCache:new Map,workflowAnalyticsError:new Map,workflowAnalyticsLastFetchAt:new Map,workflowPreviewCache:new Map,workflowApprovalCache:new Map,workflowApprovalError:new Map,workflowFetchInFlight:new Set,workflowApprovalDraftByRun:new Map,workflowRetryModeByTask:new Map,manualCompleteSummaryDraftByTask:new Map,manualCommitHashDraftByTask:new Map,manualAssistInstructionDraftByTask:new Map,manualAssistAdapterByTask:new Map,manualAssistExpandedByTask:new Set,governanceDetailCache:new Map,governanceFetchInFlight:new Set,checkpointsCache:new Map,checkpointsFetchInFlight:new Set,checkpointsOpenByTask:new Set,steeringCache:new Map,steeringFetchInFlight:new Set,steeringLastFetchAt:new Map,currentTaskRevisionById:new Map,lastRenderedHumanSlotKey:"",detailRuntimeCanvas:null,detailWfViewMode:"graph"};function Ms(e){Y.checkpointsOpenByTask.add(e),Y.checkpointsCache.delete(e)}function gn(){Y.detailRuntimeCanvas&&(Y.detailRuntimeCanvas.destroy(),Y.detailRuntimeCanvas=null)}function zt(e,t){return`${e}:${t?.run?.currentExecutionId||t?.run?.currentStepId||""}`}function hn(e){let t=`${e}:`;for(let s of[...Y.workflowApprovalCache.keys()])(s===e||s.startsWith(t))&&Y.workflowApprovalCache.delete(s);for(let s of[...Y.workflowApprovalError.keys()])(s===e||s.startsWith(t))&&Y.workflowApprovalError.delete(s);let n=Y.workflowRunCache.get(e);n&&n.pendingApproval&&Y.workflowRunCache.set(e,{...n,pendingApproval:null})}function Is(){Y.mountedTaskId=null,Y.msgUploadingCount=0,Y.lastRenderedHumanSlotKey="",gn()}function Bs(){Y.commitInspectCache.clear(),Y.archivedSubtasksExpandedByParent.clear(),Y.pendingMsgAttachmentsByTask.clear(),Y.workflowRunCache.clear(),Y.workflowRunLastFetchAt.clear(),Y.steeringCache.clear(),Y.steeringFetchInFlight.clear(),Y.steeringLastFetchAt.clear(),Y.workflowAnalyticsCache.clear(),Y.workflowAnalyticsError.clear(),Y.workflowAnalyticsLastFetchAt.clear(),Y.workflowPreviewCache.clear(),Y.workflowApprovalCache.clear(),Y.workflowApprovalError.clear(),Y.workflowApprovalDraftByRun.clear(),Y.workflowRetryModeByTask.clear(),Y.manualCompleteSummaryDraftByTask.clear(),Y.manualCommitHashDraftByTask.clear(),Y.manualAssistInstructionDraftByTask.clear(),Y.manualAssistAdapterByTask.clear(),Y.manualAssistExpandedByTask.clear(),Y.governanceDetailCache.clear(),Y.governanceFetchInFlight.clear(),Y.checkpointsCache.clear(),Y.checkpointsFetchInFlight.clear(),Y.checkpointsOpenByTask.clear(),Y.currentTaskRevisionById.clear(),Y.lastRenderedHumanSlotKey=""}function Es(){if(Y.mountedTaskId===null)return!1;if(Y.msgUploadingCount>0)return!0;let e=Y.pendingMsgAttachmentsByTask.get(Y.mountedTaskId);if(e&&e.length>0)return!0;let t=document.getElementById("msgContent");return!!(t&&t.value.trim().length>0)}function Kt(e,t,n){let s=document.getElementById("detailSlotCheckpoints");if(!s)return;let o=e.detail.task,i=Y.checkpointsOpenByTask.has(o.id),r=Y.checkpointsCache.get(o.id);i&&!r&&!Y.checkpointsFetchInFlight.has(o.id)&&(Y.checkpointsFetchInFlight.add(o.id),t.listCheckpoints(o.id).then(u=>{Y.checkpointsCache.set(o.id,Array.isArray(u?.checkpoints)?u.checkpoints:[]),Y.mountedTaskId===o.id&&Kt(e,t,n)}).catch(()=>{Y.checkpointsCache.set(o.id,[]),Y.mountedTaskId===o.id&&Kt(e,t,n)}).finally(()=>{Y.checkpointsFetchInFlight.delete(o.id)}));let d=r||[],g=o.executionMode==="PlanOnly";s.innerHTML=`
    <div class="section">
      <div class="section-head">
        <h3>📍 检查点（Checkpoints${r?` · ${d.length}`:""}）</h3>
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
        ${r?d.length===0?'<div class="text-muted" style="font-size:12px;">暂无检查点记录。</div>':`<div class="stack-sm">
                ${d.map(u=>`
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
  `,s.querySelector("#actToggleCheckpoints")?.addEventListener("click",()=>{Y.checkpointsOpenByTask.has(o.id)?Y.checkpointsOpenByTask.delete(o.id):Y.checkpointsOpenByTask.add(o.id),Kt(e,t,n)}),s.querySelector("#actRefreshCheckpoints")?.addEventListener("click",()=>{Y.checkpointsCache.delete(o.id),Kt(e,t,n)}),s.querySelector("#actSaveCheckpoint")?.addEventListener("click",()=>{let c=document.getElementById("detailCheckpointLabelInput")?.value.trim()||void 0;(async()=>{try{await t.saveCheckpoint(o.id,c),Y.checkpointsCache.delete(o.id),R(`工单 #${o.id} 已保存检查点`),Kt(e,t,n)}catch(m){R(`保存检查点失败：${m.message}`)}})()}),s.querySelectorAll("[data-rollback-cp]").forEach(u=>{u.addEventListener("click",()=>{let c=u.dataset.rollbackCp||"";c&&(u.disabled=!0,(async()=>{try{await t.rollbackCheckpoint(o.id,c,!1),Y.checkpointsCache.delete(o.id),R(`工单 #${o.id} 已回滚至检查点 ${c}`),await n.onRefresh()}catch(m){await Pa(m,{checkpointId:c,onForceRollback:async()=>{await t.rollbackCheckpoint(o.id,c,!0),Y.checkpointsCache.delete(o.id),R(`工单 #${o.id} 已强制回滚至检查点 ${c}`),await n.onRefresh()}})||await ht(m,{actionLabel:`回滚工单 #${o.id} 检查点 ${c}`,onRefresh:()=>n.onRefresh()})||R(`回滚检查点失败：${m.message}`),u.disabled=!1}})())})})}function Ha(e){if(!e)return"";if(e==="default")return' <span class="tag" title="跟随当前仓库/用户默认模型配置，默认项修改时未开始工单会自动同步">跟随默认</span>';if(e.startsWith("tier:")){let t=e.slice(5).toUpperCase();return` <span class="tag tag-plan" title="跟随用户 ${a(t)} 模型档位配置，档位修改时未开始工单会自动同步">${a(t)} 档位</span>`}return""}function Ps(e,t,n){let s=t.get(e);if(!s)return`<span class="dep-pill ${n?"dep-pill-ext":""}" data-dep-jump="${e}">${n?"↗ ":"← "}#${e}</span>`;let o=s.status==="Done",i=o?"dep-pill-done":n?"dep-pill-ext":"dep-pill-wait",r=o?"✓":n?"↗":"⏳";return`<span class="dep-pill ${i}" data-dep-jump="${s.id}" title="${a(`#${s.id} [${nt[s.status]||s.status}] ${s.title}`)}">${r} #${s.id}</span>`}function Wa(e){if(!e||e.length===0)return"";let t=Date.now(),n=e.map(r=>{let d=new Date(r.startedAtUtc).getTime(),g=r.endedAtUtc?new Date(r.endedAtUtc).getTime():t;return{span:r,sec:Math.max(.5,(g-d)/1e3)}}),s=n.reduce((r,d)=>r+d.sec,0)||1,o=n.map(({span:r,sec:d})=>{let g=d/s*100,u=dn[r.status]||"#64748b",c=`${nt[r.status]||r.status}（第${r.attempt}次）：${ze(d)}`;return`<div style="width:${g.toFixed(2)}%;background:${u};height:100%;" title="${a(c)}"></div>`}).join(""),i=n.map(({span:r,sec:d})=>`
    <div class="span-row">
      <span><i class="legend-dot" style="background:${dn[r.status]||"#64748b"};margin-right:5px;"></i>${a(nt[r.status]||r.status)} #${r.attempt}</span>
      <span class="text-muted">${De(r.startedAtUtc)} → ${r.endedAtUtc?De(r.endedAtUtc):"进行中"}</span>
      <strong class="mono">${ze(d)}</strong>
    </div>
  `).join("");return`
    <div class="section">
      <div class="section-head">
        <h3>阶段耗时分布（总计 ${ze(s)}）</h3>
      </div>
      <div class="mini-stage-bar">${o}</div>
      <div class="span-list">${i}</div>
    </div>
  `}function Cs(e){let t=Array.isArray(e?.dirtyFiles)?e.dirtyFiles:[],n=Array.isArray(e?.commits)?e.commits:[],s=t.length>0?`<div style="color:var(--warn);margin-top:6px;">未提交改动（${t.length}）：<pre class="event-detail">${a(t.join(`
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
  `}function Fa(e){if(!e||e.kind==="None")return"";let t=e.detail?` title="${a(e.detail)}"`:"";switch(e.kind){case"WaitingTest":return` <span class="tag tag-wait"${t}>⏳ 等待测试</span>`;case"WaitingMerge":return` <span class="tag tag-wait"${t}>⏳ 等待合入</span>`;case"WaitingCollab":return` <span class="tag tag-wait"${t}>⏳ 等待协作</span>`;case"WaitingDispatch":return` <span class="tag tag-wait"${t}>⏳ 等待派发</span>`;case"SubagentActive":return` <span class="tag tag-branch"${t}>🤖 子代理活跃${e.runningSubagentCount>0?`(${e.runningSubagentCount})`:""}</span>`;case"SuspectedStale":return` <span class="tag tag-err"${t}>⚠ 会话疑卡住</span>`;case"SessionNotFound":return` <span class="tag tag-err"${t}>⚠ 会话已失联</span>`;case"Active":return` <span class="tag tag-hash"${t}>● 活跃</span>`;default:return""}}function Oa(e){if(!e)return"";let t=!!(e.precheckCommand&&e.precheckCommand.trim()),n=e.lastPrecheckOutcome&&e.lastPrecheckOutcome!=="None";if(!t&&!n&&(e.healthySkipCount||0)<=0)return"";let s=Bn(e.lastPrecheckOutcome),o=e.lastPrecheckAtUtc?` · ${De(e.lastPrecheckAtUtc)}`:"",i=e.lastPrecheckSummary?`<div class="schedule-precheck-summary" style="margin-top:3px;">${a(e.lastPrecheckSummary)}</div>`:"";return`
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
  `}function Rn(e,t,n){let s=document.getElementById("detailSlotGovernance");if(!s)return;let o=e.detail.task,i=e.detail.governance,r=i?.pendingExpandCount??0;if(!!!(i&&(r>0||(i.scopeRevision??0)>0||(i.excludedScopeCount??0)>0||["Done","Cancelled","Failed"].includes(o.status)))){Y.governanceDetailCache.delete(o.id),s.innerHTML="";return}let g=Y.governanceDetailCache.get(o.id);!g&&!Y.governanceFetchInFlight.has(o.id)&&(Y.governanceFetchInFlight.add(o.id),t.getTaskGovernance(o.id).then(v=>{Y.governanceDetailCache.set(o.id,v),Y.mountedTaskId===o.id&&Rn(e,t,n)}).catch(()=>{}).finally(()=>{Y.governanceFetchInFlight.delete(o.id)}));let u=g?.scopeRevisions||[],c=g?g.pendingScopeRevisions&&g.pendingScopeRevisions.length>0?g.pendingScopeRevisions:u.filter(v=>v.status==="Pending"):[],m=u.filter(v=>v.status!=="Pending");if(r<=0&&c.length===0&&m.length===0){s.innerHTML="";return}let f=v=>{let A=la[v]||v;return`<span class="tag ${v==="Approved"?"tag-hash":v==="Pending"?"tag-warn":v==="Rejected"?"tag-err":""}">${a(A)}</span>`};s.innerHTML=`
    <div class="section" style="${r>0?"border-color:color-mix(in srgb, var(--warn) 60%, var(--border));":""}">
      <div class="section-head">
        <h3>${r>0?`⚠ 待审批扩范围申请（${r} · r${o.revision??1}）`:`🛡 范围变更与豁免记录（${m.length} · r${o.revision??1}）`}</h3>
        <button type="button" class="btn btn-xs" id="actRefreshGovScope">刷新申请</button>
      </div>
      ${r>0&&c.length===0?'<div class="text-muted" style="font-size:12px;">正在加载待审批扩范围明细…</div>':c.map(v=>`
            <div class="checkpoint-row" style="margin-top:4px;flex-direction:column;align-items:stretch;gap:6px;">
              <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;">
                <div style="min-width:0;flex:1;">
                  <div>
                    <strong>申请 #${v.id}</strong> ${f(v.status)}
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
      ${m.length>0?`
          <div style="margin-top:${c.length>0?"8px":"2px"};display:flex;flex-direction:column;gap:4px;">
            ${m.slice().reverse().map(v=>`
              <div class="checkpoint-row" style="margin-top:2px;">
                <div style="min-width:0;flex:1;font-size:12px;">
                  <div>
                    <strong>#${v.id}${v.revision>0?` · Rev.${v.revision}`:""}</strong>
                    ${f(v.status)}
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
  `,s.querySelector("#actRefreshGovScope")?.addEventListener("click",()=>{Y.governanceDetailCache.delete(o.id),Rn(e,t,n)}),s.querySelectorAll("[data-approve-scope-id]").forEach(v=>{v.addEventListener("click",()=>{let A=Number(v.dataset.approveScopeId),N=s.querySelector(`[data-override-scope-id="${A}"]`),T=s.querySelector(`[data-approval-text-id="${A}"]`),L=!!N?.checked,S=T?.value.trim()||""||(L?"人工在看板 UI 批准黑名单精确豁免":void 0);v.disabled=!0,(async()=>{try{await t.approveExpandScope(o.id,{pendingRevisionId:A,allowExcludedOverride:L,...S?{approvalText:S}:{},expectedRevision:o.revision}),Y.governanceDetailCache.delete(o.id),R(`工单 #${o.id} 扩范围申请 #${A} 已批准${L?"（含黑名单精确豁免）":""}`),await n.onRefresh()}catch(O){await ht(O,{actionLabel:`批准工单 #${o.id} 扩范围申请 #${A}`,onRefresh:async()=>{Y.governanceDetailCache.delete(o.id),await n.onRefresh()}})||R(`批准扩范围失败：${O.message}`),v.disabled=!1}})()})})}function es(e,t,n,s,o){let i=document.getElementById("detailSlotHuman");if(!i)return;let r=e.detail.task;if(r.executionMode!=="Manual"){i.innerHTML="",Y.lastRenderedHumanSlotKey="";return}let d=i.querySelector("#humanCompleteSummary");d&&Y.manualCompleteSummaryDraftByTask.set(r.id,d.value);let g=i.querySelector("#humanCompleteCommit");g&&Y.manualCommitHashDraftByTask.set(r.id,g.value);let u=i.querySelector("#humanAssistInstruction");u&&Y.manualAssistInstructionDraftByTask.set(r.id,u.value);let c=i.querySelector("#humanAssistAdapter");c&&Y.manualAssistAdapterByTask.set(r.id,c.value);let f=(Array.isArray(e.detail.prerequisites)?e.detail.prerequisites:[]).filter(w=>w.status!=="Done"&&w.status!=="Cancelled"),v=r.status==="Done"||r.status==="Cancelled",A=r.status==="Waiting"&&r.waitKind==="HumanAction",N=!v&&(A||r.status==="Failed"),T=Y.manualAssistExpandedByTask.has(r.id),L=s.adapters||[],E=JSON.stringify({id:r.id,status:r.status,waitKind:r.waitKind,desc:r.description,sessionId:r.sessionId||"",sessionTitle:r.sessionTitle||"",openHint:o||"",unmetIds:f.map(w=>w.taskId),assistExpanded:T,adapters:L.map(w=>`${w.name}:${w.isAvailable?1:0}`)});if(E===Y.lastRenderedHumanSlotKey&&i.children.length>0)return;Y.lastRenderedHumanSlotKey=E;let S=r.description?.trim()?Vt(r.description):'<p class="text-muted">（未填写操作说明，可点击上方「编辑工单」补充面向人类的 Markdown 指引）</p>',O=Y.manualCompleteSummaryDraftByTask.get(r.id)??"",I=Y.manualCommitHashDraftByTask.get(r.id)??"",M=Y.manualAssistInstructionDraftByTask.get(r.id)??"",P=Y.manualAssistAdapterByTask.get(r.id)??"",h=[`<option value=""${P?"":" selected"}>跟随当前仓库/用户默认环境</option>`,...L.map(w=>{let U=w.displayName||w.name;return`<option value="${a(w.name)}"${P===w.name?" selected":""}>${a(U)}（${w.isAvailable?"就绪":"未连"}）</option>`})].join(""),H=A?"👤 已就绪 · 等待您人工处理并确认完成":r.status==="Blocked"?`⏳ 等待前置完成（${f.map(w=>`#${w.taskId}`).join("、")||"前置未就绪"}）`:r.status==="Draft"?"📝 草稿状态 · 发布后按前置依赖自动流转":r.status==="Failed"?"⚠️ 当前处于需介入状态 · 可处理后确认完成或重新激活":"",F=r.sessionId?`
      <div class="text-muted" style="font-size:11.5px;display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
        <span>最近协助会话：<strong>${a(r.sessionTitle||r.sessionId)}</strong></span>
        ${o?`<code style="font-size:11px;">${a(o)}</code><button type="button" class="btn btn-xs" id="humanCopyAssistSessionBtn">复制</button>`:""}
      </div>
    `:"",z=v?"":`
      <div class="human-workbench-card ${r.status==="Blocked"?"is-blocked":""}" id="humanWorkbenchCard">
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
        ${N?`
          <div class="human-workbench-form">
            <label class="field">
              <span>处理备注 / 操作结果（可选，确认完成后会自动带入下游 AI 工单上下文）</span>
              <textarea id="humanCompleteSummary" rows="2" placeholder="例如：已审核通过并完成受保护分支推送 / 已在生产控制台完成密钥配置...">${a(O)}</textarea>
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
              <textarea id="humanAssistInstruction" rows="3" placeholder="例如：审核发现前置接口字段命名不规范，请帮我调整下游工单 #12 的描述并新增一个修复子单...">${a(M)}</textarea>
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
      <div class="md-body human-guide-body" id="humanGuideMarkdownBody">${S}</div>
    </div>
    ${z}
  `;let K=i.querySelector("#humanGuideMarkdownBody");K&&K.querySelectorAll("a.md-rel-link").forEach(w=>{w.onclick=U=>{U.preventDefault();let V=w.dataset.mdRelLink;V&&n.onOpenDocument({taskId:r.id,taskTitle:r.title,relativePath:V,readOnly:v||!!r.isArchived})}});let $=i.querySelector("#humanCompleteSummary");$&&($.oninput=()=>Y.manualCompleteSummaryDraftByTask.set(r.id,$.value));let B=i.querySelector("#humanCompleteCommit");B&&(B.oninput=()=>Y.manualCommitHashDraftByTask.set(r.id,B.value));let k=i.querySelector("#humanAssistInstruction");k&&(k.oninput=()=>Y.manualAssistInstructionDraftByTask.set(r.id,k.value));let D=i.querySelector("#humanAssistAdapter");D&&(D.onchange=()=>Y.manualAssistAdapterByTask.set(r.id,D.value));let y=i.querySelector("#humanCopyAssistSessionBtn");y&&o&&(y.onclick=()=>Ne(o,"已复制协助会话标识"));let W=i.querySelector("#humanAssistToggleBtn");W&&(W.onclick=()=>{Y.manualAssistExpandedByTask.has(r.id)?Y.manualAssistExpandedByTask.delete(r.id):Y.manualAssistExpandedByTask.add(r.id),es(e,t,n,s,o)});let l=i.querySelector("#humanCompleteBtn");l&&(l.onclick=()=>{(async()=>{let w=($?.value||"").trim()||"人工确认完成",U=(B?.value||"").trim()||void 0;l.disabled=!0,l.textContent="提交中...";try{await t.completeTask(r.id,w,U),Y.manualCompleteSummaryDraftByTask.delete(r.id),Y.manualCommitHashDraftByTask.delete(r.id),Y.manualAssistExpandedByTask.delete(r.id),Y.lastRenderedHumanSlotKey="",R(`人工参与工单 #${r.id} 已确认完成，已解锁下游工单`),await n.onRefresh()}catch(V){R(`确认完成失败：${V.message}`),l.disabled=!1,l.textContent="✓ 确认完成并解锁下游"}})()});let p=i.querySelector("#humanAssistLaunchBtn");p&&(p.onclick=()=>{(async()=>{let w=(k?.value||"").trim()||void 0,U=(D?.value||"").trim()||void 0;p.disabled=!0,p.textContent="正在拉起会话...";try{let V=await t.launchAssistSession(r.id,{instruction:w,adapterName:U});Y.manualAssistInstructionDraftByTask.delete(r.id),Y.lastRenderedHumanSlotKey="",R(`已拉起 AI 协助会话：${V.sessionTitle||V.sessionId}（${V.adapterName}）`),await n.onRefresh()}catch(V){R(`拉起 AI 协助会话失败：${V.message}`),p.disabled=!1,p.textContent="🚀 立即拉起 AI 协助会话"}})()})}function tr(e){return e.consumedAtUtc?e.deliveryChannel==="live_delivered"?'<span class="tag tag-hash">已即时投递</span>':`<span class="tag tag-hash">已消费${e.consumedByStepExecutionId?` · ${a(e.consumedByStepExecutionId)}`:""}</span>`:e.deliveryChannel==="degraded_to_step_boundary"?'<span class="tag tag-warn">已降级排队（下一步生效）</span>':'<span class="tag tag-warn">已排队（下一步生效）</span>'}function Na(e,t,n){let s=document.getElementById("steerTaskForm");s&&(s.onsubmit=o=>{o.preventDefault(),(async()=>{let i=document.getElementById("steerContent"),r=document.getElementById("steerLiveCheck"),d=i?.value.trim()||"";if(!d){R("请输入补充指令内容");return}try{let g=!!r?.checked,u=Y.currentTaskRevisionById.get(e),c=await t.steerTask(e,{content:d,live:g,deliveryMode:g?"LiveIfSupported":"NextStepBoundary",author:"human",expectedRevision:u});i&&(i.value=""),Y.steeringCache.delete(e),Y.steeringLastFetchAt.delete(e),c.liveDelivered?R(`补充指令 #${c.note.id} 已即时追发至活跃会话`):c.degradedToQueue?R(`即时追发已安全降级排队：${c.degradationReason||"将在下一步骤边界注入"}`):R(`补充指令 #${c.note.id} 已排队（r${c.revisionAfter}），将在下一步生效`),await n.onRefresh()}catch(g){if(await ht(g,{actionLabel:`向工单 #${e} 追加补充指令`,onRefresh:()=>n.onRefresh()}))return;R(`发送补充指令失败：${g.message}`)}})()})}function Ls(e,t){let n=document.getElementById("detailSteeringSection"),s=document.getElementById("detailSteeringHeading"),o=document.getElementById("detailSteeringMeta"),i=document.getElementById("detailSteeringCapHint"),r=document.getElementById("detailSteeringList"),d=document.getElementById("steerTaskForm");if(!n||!s||!o||!i||!r)return;let g=e.status==="Done"||e.status==="Cancelled"||!!e.isArchived,u=Y.steeringCache.get(e.id),c=Date.now(),m=Y.steeringLastFetchAt.get(e.id)??0;!Y.steeringFetchInFlight.has(e.id)&&(!u||c-m>=5e3)&&(Y.steeringFetchInFlight.add(e.id),Y.steeringLastFetchAt.set(e.id,c),t.listSteeringNotes(e.id).then(A=>{Y.steeringCache.set(e.id,A),Y.mountedTaskId===e.id&&Ls(e,t)}).catch(()=>{}).finally(()=>{Y.steeringFetchInFlight.delete(e.id)}));let f=u?.notes??[],v=u?.pendingCount??f.filter(A=>!A.consumedAtUtc).length;if(g&&f.length===0){n.classList.add("hidden");return}n.classList.remove("hidden"),s.textContent=v>0?`补充指令（下一步生效 · 待消费 ${v}）`:`补充指令（下一步生效 · 共 ${f.length}）`,o.textContent=u?.adapterName?`${u.adapterName}${u.supportsLiveSteering?" · 支持即时追发":" · 仅步骤边界安全排队"}`:"",u&&u.supportsLiveSteering===!1&&u.steeringDegradationReason?i.textContent=`ℹ ${u.steeringDegradationReason}`:u&&u.supportsLiveSteering?i.textContent="默认在下一步骤边界注入动态尾部（不破坏 Prefix Cache）；勾选即时追发可尝试原地投递活跃会话。":i.textContent="追加的纠偏指令默认在下一步骤边界自动注入动态尾部，无需取消或重启当前步骤。",d&&d.classList.toggle("hidden",g),r.innerHTML=f.length>0?f.map(A=>`
        <div class="msg-item ${A.consumedAtUtc?"":"msg-unread"}">
          <div class="msg-head">
            <span><strong>${a(A.author||"human")}</strong> · <span class="tag">#${A.id} · r${A.baseRevision}</span> ${tr(A)}</span>
            <span class="text-muted">${De(A.createdAtUtc)}</span>
          </div>
          <div class="msg-body">${a(A.content)}</div>
        </div>
      `).join(""):'<div class="text-muted">暂无运行中补充指令</div>'}function wt(e){let t=(e||"agent").trim().toLowerCase();return t==="approval"||t==="verify"||t==="decision"||t==="deliver"||t==="publish"||t==="subflow"||t==="parallel"?t:"agent"}function vn(e){return e==="$escalate"||e==="$fail"}function ts(e,t,n){if(n)return n;if(t)return t;switch(e){case"onApprove":case"OnApprove":return"批准";case"onReject":case"OnReject":return"驳回";case"onPass":case"OnPass":return"通过";case"onFail":case"OnFail":return"失败";case"onMergeFail":case"OnMergeFail":return"合入失败";case"onMaxIterations":case"OnMaxIterations":return"超限";case"onBudgetExceeded":case"OnBudgetExceeded":return"超预算";case"Skip":case"skip":return"跳过";default:return""}}function qa(e,t){let n=e.toLowerCase(),s=(t||"").toLowerCase();return n==="onreject"||n==="onfail"||n==="onmergefail"||s==="fail"?{isHappy:!1,isFail:!0}:n==="next"||n==="onapprove"||n==="onpass"||s==="pass"||n==="subflowexit"?{isHappy:!0,isFail:!1}:{isHappy:!1,isFail:!1}}function Ua(e){if(!e)return 0;let t=0;return e.exitConditions?.checks?.length&&(t+=e.exitConditions.checks.length),e.checks?.length&&(t+=e.checks.length),e.check?.checks?.length&&(t+=e.check.checks.length),t}function ja(e,t=[],n={}){let s=Array.isArray(e.steps)?e.steps:[],o=new Set(s.map(E=>E.id)),i=new Set((e.exits||[]).map(E=>E.trim()).filter(Boolean)),r=new Map,d=new Map;for(let E of t){if(!E.stepId)continue;let S=E.stepId.split("/")[0];E.isWarning?d.set(S,(d.get(S)||0)+1):r.set(S,(r.get(S)||0)+1)}let g=[],u=[],c=0,m=(E,S,O,I,M,P,h,H=!1)=>{let F=(O||"").trim();if(!F)return;if(vn(F)){E.escapeBadges.push({label:I==="onMaxIterations"?`超限→${F}`:`${ts(I,M,h)||I}→${F}`,target:F,kind:F==="$escalate"?"escalate":"fail"});return}if(e.kind?.toLowerCase()==="subflow"&&i.has(F)&&!o.has(F)){E.escapeBadges.push({label:`出口:${F}`,target:F,kind:"max_iter"});return}if(I==="onMaxIterations"){E.escapeBadges.push({label:`超限→${F}`,target:F,kind:"max_iter"});return}if(!o.has(F))return;let{isHappy:z,isFail:K}=qa(I,P);u.push({id:`e_${c++}_${S}_${F}`,from:S,to:F,kind:I,label:ts(I,M,h),branchName:M||null,exitName:h||null,isHappy:z,isFail:K,isLoopEdge:!1,maxIterations:E.maxIterations,startsNewRound:H})};for(let E of s){let S=wt(E.kind),O=(E.mode||"").trim().toLowerCase(),I=S==="parallel"?(E.parallelBranches||[]).map(P=>({id:P.id,compiledId:`${E.id}/${P.id}`,title:P.title||null,model:P.model||e.defaults?.model||null,adapter:P.adapter||e.defaults?.adapter||null,when:P.when||null})):void 0,M={id:E.id,label:E.title?.trim()||E.id,kind:S,isEntry:E.id===e.entry,isTerminal:S==="deliver",model:E.model||e.defaults?.model||null,workspace:E.workspace||e.defaults?.workspace||null,session:E.session||e.defaults?.session||null,skills:(E.skills&&E.skills.length>0?E.skills:e.defaults?.skills)||[],exitCheckCount:Ua(E),verifyMode:S==="verify"?E.verifyMode||O||"test_queue":null,deliverMode:S==="deliver"?E.deliverMode||O||"auto":null,publishMode:S==="publish"?E.publishMode||O||"push_branch":null,targetBranch:E.targetBranch||null,when:E.when||null,uses:E.uses||null,joinMode:S==="parallel"?E.joinMode||"all":null,parallelBranches:I,parallelBranchIds:I?.map(P=>P.compiledId),checkpoint:E.checkpoint&&E.checkpoint.toLowerCase()!=="none"?E.checkpoint:null,includeDiff:E.includeDiff&&E.includeDiff.toLowerCase()!=="none"?E.includeDiff:null,resourceLock:E.resourceLock?.trim()||null,maxIterations:E.maxIterations??null,onMaxIterations:E.onMaxIterations||null,escapeBadges:[],danglingEdges:n[E.id]||[],errorCount:r.get(E.id)||0,warningCount:d.get(E.id)||0};if(E.onMaxIterations&&m(M,E.id,E.onMaxIterations,"onMaxIterations"),S==="agent"||S==="parallel")m(M,E.id,E.next,"next");else if(S==="approval")m(M,E.id,E.onApprove,"onApprove"),m(M,E.id,E.onReject,"onReject");else if(S==="verify"||S==="publish")m(M,E.id,E.onPass,"onPass"),m(M,E.id,E.onFail,"onFail");else if(S==="decision")for(let P of E.branches||[])m(M,E.id,P.target,"decisionBranch",P.name,P.role,null,!!P.startsNewRound);else if(S==="deliver")m(M,E.id,E.onMergeFail,"onMergeFail");else if(S==="subflow"){for(let[P,h]of Object.entries(E.exits||{}))m(M,E.id,h,"subflowExit",null,P==="fail"?"fail":"pass",P);E.next&&Object.keys(E.exits||{}).length===0&&m(M,E.id,E.next,"next")}g.push(M)}let f=new Map;for(let E of u){let S=f.get(E.from)||[];S.push(E),f.set(E.from,S)}for(let E of f.values())E.sort((S,O)=>S.isHappy===O.isHappy?0:S.isHappy?-1:1);let v=new Set,A=new Set,N=[],T=new Map,L=E=>{v.add(E),A.add(E),N.push(E);for(let S of f.get(E)||[])if(A.has(S.to)){S.isLoopEdge=!0,S.isBoundedLoopEdge=!!S.maxIterations;let O=N.indexOf(S.to);if(O>=0){let I=new Set(N.slice(O));for(let M of I){let P=T.get(M)||new Set;for(let h of I)P.add(h);T.set(M,P)}}}else v.has(S.to)||L(S.to);N.pop(),A.delete(E)};e.entry&&o.has(e.entry)&&L(e.entry);for(let E of g)v.has(E.id)||L(E.id);return{entryId:e.entry||g[0]?.id||"",nodes:g,edges:u,subflowDomains:[],loopCycleMap:T}}function tn(e,t,n=[]){let s=new Map;for(let f of t?.steps||[])s.set(f.id,f);let o=new Map;for(let f of e.subflowDomains||[])o.set(f.domainId,f);let i=new Map,r=new Map;for(let f of n)f.stepId&&(f.isWarning?r.set(f.stepId,(r.get(f.stepId)||0)+1):i.set(f.stepId,(i.get(f.stepId)||0)+1));let d=new Map,g=[];for(let f of e.nodes||[]){let v=s.get(f.id)||(f.localStepId?s.get(f.localStepId):void 0),A=wt(f.kind),N=f.subflowDomainId?o.get(f.subflowDomainId):void 0,T=new Map((v?.parallelBranches||[]).map(O=>[O.id,O])),L=f.parallelBranchIds&&f.parallelBranchIds.length>0?f.parallelBranchIds:(v?.parallelBranches||[]).map(O=>`${f.id}/${O.id}`),E=A==="parallel"?L.map(O=>{let I=O.includes("/")?O.slice(O.lastIndexOf("/")+1):O,M=T.get(I);return{id:I,compiledId:O,title:M?.title||null,model:M?.model||t?.defaults?.model||null,adapter:M?.adapter||t?.defaults?.adapter||null,when:M?.when||null}}):void 0,S={id:f.id,label:f.title||f.label||f.localStepId||f.id,kind:A,isEntry:f.isEntry||f.id===e.entryStepId,isTerminal:f.isTerminal||A==="deliver",model:v?.model||t?.defaults?.model||null,workspace:f.workspace||v?.workspace||null,session:f.session||v?.session||null,skills:v?.skills||[],exitCheckCount:Ua(v),verifyMode:f.verifyMode||null,deliverMode:f.deliverMode||null,publishMode:f.publishMode||null,targetBranch:v?.targetBranch||null,when:f.when||v?.when||null,joinMode:A==="parallel"?f.joinMode||v?.joinMode||"all":null,parallelBranches:E,parallelBranchIds:A==="parallel"?L:void 0,checkpoint:f.checkpoint||(v?.checkpoint&&v.checkpoint.toLowerCase()!=="none"?v.checkpoint:null),includeDiff:f.includeDiff||(v?.includeDiff&&v.includeDiff.toLowerCase()!=="none"?v.includeDiff:null),resourceLock:f.resourceLock||v?.resourceLock||null,maxIterations:f.maxIterations??null,onMaxIterations:f.onMaxIterations||null,subflowDomainId:f.subflowDomainId||null,subflowRef:N?.subflowRef||null,escapeBadges:[],danglingEdges:[],errorCount:i.get(f.id)||0,warningCount:r.get(f.id)||0};g.push(S),d.set(S.id,S)}let u=[],c=0;for(let f of e.edges||[]){let v=d.get(f.fromStepId);if(!v)continue;let A=(f.kind||"").toLowerCase();if(A==="onmaxiterations"||A==="onbudgetexceeded"||vn(f.toStepId)){let L=f.toStepId,E=A==="onmaxiterations"?`超限→${L}`:A==="onbudgetexceeded"?`超预算→${L}`:`${ts(f.kind,f.branchName,f.sourceSubflowExit)||f.kind}→${L}`;v.escapeBadges.some(S=>S.label===E)||v.escapeBadges.push({label:E,target:L,kind:L==="$escalate"?"escalate":L==="$fail"?"fail":"max_iter"});continue}if(!d.has(f.toStepId))continue;let{isHappy:N,isFail:T}=qa(f.kind,f.decisionRole);u.push({id:`pe_${c++}_${f.fromStepId}_${f.toStepId}`,from:f.fromStepId,to:f.toStepId,kind:f.kind,label:ts(f.kind,f.branchName,f.sourceSubflowExit),branchName:f.branchName||null,exitName:f.sourceSubflowExit||null,isHappy:N,isFail:T,isLoopEdge:!!f.isLoopEdge,isBoundedLoopEdge:!!f.isBoundedLoopEdge,maxIterations:f.maxIterations??v.maxIterations,startsNewRound:!!f.startsNewRound})}let m=new Map;for(let f of e.loopBoundaries||[]){let v=new Set(f.cycleStepIds||[f.stepId]);for(let A of v){let N=m.get(A)||new Set;for(let T of v)N.add(T);m.set(A,N)}}return{entryId:e.entryStepId||g[0]?.id||"",nodes:g,edges:u,subflowDomains:e.subflowDomains||[],loopCycleMap:m}}function nr(e){let t=76;if(!!(e.model||e.skills&&e.skills.length>0||e.exitCheckCount&&e.exitCheckCount>0||e.targetBranch||e.verifyMode||e.deliverMode||e.publishMode||e.joinMode||e.checkpoint||e.includeDiff||e.resourceLock||e.uses||e.when)&&(t+=22),e.kind==="parallel"){let s=Math.min(6,e.parallelBranches?.length||e.parallelBranchIds?.length||0);s>0&&(t+=s*20+10)}return(e.escapeBadges.length>0||e.danglingEdges.length>0)&&(t+=20),t}function Va(e,t="TD"){let n=t==="TD"?224:210,s=t==="TD"?56:72,o=t==="TD"?42:34,i=36,r=36,d=e.nodes;if(d.length===0)return{direction:t,width:320,height:180,nodes:[],edges:[],subflowBoxes:[],nodeMap:new Map,loopCycleMap:e.loopCycleMap};let g=e.edges.filter(x=>!x.isLoopEdge&&x.from!==x.to),u=e.edges.filter(x=>x.isLoopEdge||x.from===x.to),c=new Map,m=new Map;for(let x of d)c.set(x.id,[]),m.set(x.id,[]);for(let x of g)c.get(x.from)?.push(x),m.get(x.to)?.push(x);let f=new Map;for(let x of d)f.set(x.id,(m.get(x.id)||[]).length);let v=new Map,A=[];e.entryId&&f.get(e.entryId)===0&&(A.push(e.entryId),v.set(e.entryId,0));for(let x of d)x.id!==e.entryId&&(f.get(x.id)||0)===0&&(A.push(x.id),v.set(x.id,0));if(A.length===0){let x=e.entryId||d[0].id;A.push(x),v.set(x,0)}let N=new Set,T=0;for(;T<A.length;){let x=A[T++];if(N.has(x))continue;N.add(x);let _=v.get(x)??0;for(let Q of c.get(x)||[]){let se=v.get(Q.to)??-1;_+1>se&&v.set(Q.to,_+1);let j=(f.get(Q.to)||1)-1;f.set(Q.to,j),j<=0&&!N.has(Q.to)&&A.push(Q.to)}}for(let x of d)if(!v.has(x.id)){let _=(m.get(x.id)||[]).map(Q=>v.get(Q.from)).filter(Q=>Q!==void 0);v.set(x.id,_.length>0?Math.max(..._)+1:0)}let L=new Set,E=e.entryId||d[0].id;for(;E&&!L.has(E);){L.add(E);let x=c.get(E)||[];E=(x.find(Q=>Q.isHappy)||x[0])?.to}let S=Math.max(0,...v.values()),O=Array.from({length:S+1},()=>[]);for(let x of d)O[v.get(x.id)??0].push(x);let I=new Map;for(let x=0;x<=S;x++){let _=O[x];_.sort((Q,se)=>{let j=L.has(Q.id)?0:1,te=L.has(se.id)?0:1;if(j!==te)return j-te;let J=pe=>{let G=(m.get(pe)||[]).map(X=>I.get(X.from)).filter(X=>X!==void 0);return G.length?G.reduce((X,re)=>X+re,0)/G.length:99},ae=J(Q.id)-J(se.id);return Math.abs(ae)>.01?ae:Q.id.localeCompare(se.id)}),_.forEach((Q,se)=>I.set(Q.id,se))}let M=new Map;for(let x of d)M.set(x.id,nr(x));let P=O.map(x=>x.reduce((_,Q)=>Math.max(_,t==="TD"?M.get(Q.id)||88:n),88)),h=[],H=t==="TD"?r:i;for(let x=0;x<=S;x++)h.push(H),H+=P[x]+s;let F=Math.max(1,...O.map(x=>x.length)),z=Array.from({length:F},()=>t==="TD"?n:96);if(t==="LR")for(let x of d){let _=I.get(x.id)||0;z[_]=Math.max(z[_],M.get(x.id)||92)}let K=[],$=t==="TD"?i:r;for(let x=0;x<F;x++)K.push($),$+=z[x]+o;let B=[],k=new Map;for(let x of d){let _=v.get(x.id)??0,Q=I.get(x.id)??0,se=M.get(x.id)||88,j=t==="TD"?K[Q]:h[_],te=t==="TD"?h[_]:K[Q],J={...x,x:j,y:te,w:n,h:se,layer:_,lane:Q};B.push(J),k.set(J.id,J)}let D=[];for(let x of e.subflowDomains){let _=x.stepIds.map(J=>k.get(J)).filter(J=>!!J);if(_.length===0)continue;let Q=Math.min(..._.map(J=>J.x))-14,se=Math.min(..._.map(J=>J.y))-26,j=Math.max(..._.map(J=>J.x+J.w))+14,te=Math.max(..._.map(J=>J.y+J.h))+14;D.push({domainId:x.domainId,subflowRef:x.subflowRef,x:Q,y:se,w:j-Q,h:te-se})}let y=[],W=new Map;for(let x of g){let _=W.get(x.from)||[];_.push(x),W.set(x.from,_)}for(let x of g){let _=k.get(x.from),Q=k.get(x.to);if(!_||!Q)continue;let se=W.get(x.from)||[x],j=se.indexOf(x),te=se.length>1?(j-(se.length-1)/2)*20:0;if(t==="TD"){let J=_.x+_.w/2+te,ae=_.y+_.h,pe=Q.x+Q.w/2,G=Q.y,X=Math.max(28,Math.abs(G-ae)*.48),re=`M ${J} ${ae} C ${J} ${ae+X}, ${pe} ${G-X}, ${pe} ${G}`;y.push({...x,path:re,labelX:(J+pe)/2+(Math.abs(J-pe)<12?0:pe>J?8:-8),labelY:(ae+G)/2})}else{let J=_.x+_.w,ae=_.y+_.h/2+te*.7,pe=Q.x,G=Q.y+Q.h/2,X=Math.max(28,Math.abs(pe-J)*.48),re=`M ${J} ${ae} C ${J+X} ${ae}, ${pe-X} ${G}, ${pe} ${G}`;y.push({...x,path:re,labelX:(J+pe)/2,labelY:(ae+G)/2-8})}}let l=Math.max(...B.map(x=>x.x+x.w)),p=Math.max(...B.map(x=>x.y+x.h)),w=[],U=[...u].sort((x,_)=>{let Q=k.get(x.from),se=k.get(x.to),j=k.get(_.from),te=k.get(_.to),J=Q&&se?Math.abs(Q.layer-se.layer):0,ae=j&&te?Math.abs(j.layer-te.layer):0;return J-ae}),V=t==="TD"?l:p;for(let x of U){let _=k.get(x.from),Q=k.get(x.to);if(!_||!Q)continue;let se=Math.min(_.layer,Q.layer),j=Math.max(_.layer,Q.layer),te=0;for(;te<w.length&&w[te].some(([ae,pe])=>!(j<ae||se>pe));)te++;if(w[te]||(w[te]=[]),w[te].push([se,j]),t==="TD"){let J=l+36+te*34;V=Math.max(V,J+34);let ae=_.x+_.w,pe=_.y+_.h*.62,G=Q.x+Q.w,X=Q.y+Q.h*.36,re=X<pe?-1:1,Z=Math.min(12,Math.abs(X-pe)/2),oe=pe===X?`M ${ae} ${pe} C ${J} ${pe-28}, ${J} ${X+28}, ${G} ${X}`:`M ${ae} ${pe} L ${J-Z} ${pe} Q ${J} ${pe} ${J} ${pe+re*Z} L ${J} ${X-re*Z} Q ${J} ${X} ${J-Z} ${X} L ${G} ${X}`;y.push({...x,path:oe,labelX:J,labelY:(pe+X)/2,loopTrack:te})}else{let J=p+34+te*30;V=Math.max(V,J+26);let ae=_.x+_.w*.62,pe=_.y+_.h,G=Q.x+Q.w*.36,X=Q.y+Q.h,re=G<ae?-1:1,Z=Math.min(12,Math.abs(G-ae)/2),oe=ae===G?`M ${ae} ${pe} C ${ae-28} ${J}, ${G+28} ${J}, ${G} ${X}`:`M ${ae} ${pe} L ${ae} ${J-Z} Q ${ae} ${J} ${ae+re*Z} ${J} L ${G-re*Z} ${J} Q ${G} ${J} ${G} ${J-Z} L ${G} ${X}`;y.push({...x,path:oe,labelX:(ae+G)/2,labelY:J-4,loopTrack:te})}}let b=Math.max(360,(t==="TD"?V:l)+i+20),C=Math.max(240,(t==="TD"?p:V)+r+20);return{direction:t,width:b,height:C,nodes:B,edges:y,subflowBoxes:D,nodeMap:k,loopCycleMap:e.loopCycleMap}}var ns={agent:{icon:"🤖",label:"Agent",cls:"wf-kind-agent"},parallel:{icon:"⑂",label:"并行",cls:"wf-kind-parallel"},approval:{icon:"🛡",label:"审批",cls:"wf-kind-approval"},verify:{icon:"✓",label:"验证",cls:"wf-kind-verify"},decision:{icon:"❖",label:"决策",cls:"wf-kind-decision"},publish:{icon:"↗",label:"发布",cls:"wf-kind-publish"},deliver:{icon:"🚀",label:"交付",cls:"wf-kind-deliver"},subflow:{icon:"⧉",label:"子流程",cls:"wf-kind-subflow"}};function sr(e){switch(e){case"approval":return[{portKind:"onApprove",label:"批准",cls:"is-happy"},{portKind:"onReject",label:"驳回",cls:"is-fail"}];case"verify":case"publish":return[{portKind:"onPass",label:"通过",cls:"is-happy"},{portKind:"onFail",label:"失败",cls:"is-fail"}];case"decision":return[{portKind:"decisionBranch",label:"+分支",cls:"is-happy"}];case"deliver":return[{portKind:"onMergeFail",label:"合入失败",cls:"is-fail"}];case"subflow":return[{portKind:"subflowExit",label:"出口",cls:"is-happy"}];case"parallel":default:return[{portKind:"next",label:"下一步",cls:"is-happy"}]}}function ar(e){if(!e)return"";let t=Xt(e);if(t==="pro")return'<span class="wf-chip wf-chip-pro">PRO</span>';if(t==="flash")return'<span class="wf-chip wf-chip-flash">FLASH</span>';if(t==="lite")return'<span class="wf-chip wf-chip-lite">LITE</span>';let n=e.length>16?`${e.slice(0,15)}…`:e;return`<span class="wf-chip wf-chip-model" title="${a(e)}">${a(n)}</span>`}function za(e){return e>=1e6?`${(e/1e6).toFixed(1)}M`:e>=1e3?`${(e/1e3).toFixed(1)}k`:String(e)}function _a(e){let t=new Map,n=new Map;if(!Array.isArray(e))return{byStepId:t,byDomainId:n};for(let s of e)if(s&&(s.insertedDomainId&&n.set(s.insertedDomainId,s),s.insertedEntryStepId&&t.set(s.insertedEntryStepId,s),Array.isArray(s.insertedStepIds)))for(let o of s.insertedStepIds)o&&t.set(o,s);return{byStepId:t,byDomainId:n}}function or(e,t){let n=t.executions.filter(S=>S.stepId===e.id),s=e.kind==="parallel"?t.executions.filter(S=>S.stepId.startsWith(`${e.id}/`)):[],o=n[n.length-1],i=t.run,r=!!(i?.currentStepId&&i.currentStepId===e.id&&!i.isTerminal),d=o?.status||"Pending";r&&(t.isApprovalWait||i?.waitingApproval||i?.status==="WaitingApproval")?d="WaitingApproval":r&&i?.status==="WaitingVerify"?(!o||o.status==="Pending"||o.status==="Running"||o.status==="WaitingVerify")&&(d="WaitingVerify"):r&&i?.status==="WaitingMerge"?(!o||o.status==="Pending"||o.status==="Running"||o.status==="WaitingMerge")&&(d="WaitingMerge"):r&&i?.status==="Running"&&(!o||o.status==="Pending"||o.status==="Running")&&(d="Running");let g="rt-pending",u="○",c="待执行";d==="Completed"||d==="Done"?(g="rt-done",u="✓",c="已完成"):d==="Running"?(g="rt-running",u="●",c="执行中"):d==="WaitingVerify"?(g="rt-running",u="🧪",c="验证中"):d==="WaitingMerge"?(g="rt-running",u="🔀",c="合入中"):d==="WaitingApproval"?(g="rt-approval",u="⏳",c="待审批"):d==="Skipped"?(g="rt-skipped",u="↷",c="已跳过"):d==="Failed"||d==="Escalated"?(g="rt-failed",u="✕",c=d==="Escalated"?"已升级":"失败"):d==="Cancelled"&&(g="rt-cancelled",u="⊘",c="已中止");let m,f;if(e.kind==="parallel"){let S=new Map((i?.activeParallelBranches||[]).map(M=>[M.compiledBranchId,M])),O=new Map;for(let M of s)O.set(M.stepId,M);let I=e.parallelBranches&&e.parallelBranches.length>0?e.parallelBranches:[...new Set([...e.parallelBranchIds||[],...s.map(M=>M.stepId),...(i?.activeParallelBranches||[]).filter(M=>M.compiledBranchId.startsWith(`${e.id}/`)).map(M=>M.compiledBranchId)])].map(M=>({id:M.includes("/")?M.slice(M.lastIndexOf("/")+1):M,compiledId:M,title:null,model:null,adapter:null}));if(I.length>0){f=I.map(h=>{let H=S.get(h.compiledId),F=O.get(h.compiledId),z=H?.status||F?.status||"Pending",K=yt(z);return{branchId:h.id,compiledId:h.compiledId,title:h.title,status:z,icon:K.icon,cls:K.cls,model:H?.model||F?.model||h.model||null,adapter:H?.adapterName||F?.adapterName||h.adapter||null,sessionId:H?.sessionId||null,verdict:H?.verdict||F?.verdict||null}});let M=f.filter(h=>h.status==="Completed"||h.status==="Done"||h.status==="Skipped").length,P=f.filter(h=>h.status==="Running").length;m=P>0?`⑂ ${M}/${f.length} (运行:${P})`:`⑂ ${M}/${f.length}`}}let v=0;if(i?.loopDomainIterations)for(let[S,O]of Object.entries(i.loopDomainIterations))(S===e.id||S.endsWith(`::${e.id}`))&&(v=Math.max(v,O));let A=i?.stepGlobalAttempts?.[e.id]||n.length,N="";e.maxIterations&&(v>0||A>1)?N=`↺ ${Math.max(v,A)}/${e.maxIterations}`:A>1&&(N=`↺ ×${A}`);let T=[];if(o?.startedAtUtc){let S=new Date(o.startedAtUtc).getTime(),O=o.endedAtUtc?new Date(o.endedAtUtc).getTime():Date.now(),I=Math.max(0,(O-S)/1e3);Number.isFinite(I)&&T.push(ze(I))}let E=[...n,...s].reduce((S,O)=>S+(O.inputTokens||0)+(O.outputTokens||0),0);return E>0&&T.push(`${za(E)} tok`),{statusCls:g,statusIcon:u,statusLabel:c,loopText:N,telemetryText:T.join(" · "),isCurrent:r,parallelSummary:m,parallelBranches:f}}function yn(e,t){let n=`wfc_${Math.random().toString(36).slice(2,8)}`,s=t.direction||"TD",o=!!t.readOnly,i="pan",r=null,d=new Set,g=null,u=null,c=!!t.initialViewport,m=t.initialViewport?{...t.initialViewport}:{tx:20,ty:20,scale:1};e.innerHTML=`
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
  `;let f=e.querySelector(".wf-dag-stage"),v=e.querySelector(".wf-canvas-world"),A=e.querySelector(".wf-svg-layer"),N=e.querySelector(".wf-html-layer"),T=e.querySelector(".wf-marquee-box"),L=e.querySelector(".wf-edge-floating-bar"),E=e.querySelector(".wf-runtime-step-detail"),S=null,O={x:0,y:0},I={tx:0,ty:0},M=null,P=null,h=!1,H=()=>{v.style.transform=`translate3d(${m.tx.toFixed(1)}px, ${m.ty.toFixed(1)}px, 0) scale(${m.scale.toFixed(3)})`,t.onViewportChange?.({...m})},F=(b,C)=>{let x=f.getBoundingClientRect();return{x:(b-x.left-m.tx)/m.scale,y:(C-x.top-m.ty)/m.scale}},z=()=>{if(!r||r.nodes.length===0)return;let b=f.getBoundingClientRect(),C=Math.max(240,b.width||f.clientWidth||640),x=Math.max(180,b.height||f.clientHeight||360),_=24,Q=(C-_*2)/Math.max(1,r.width),se=(x-_*2)/Math.max(1,r.height),j=Math.max(.32,Math.min(t.mode==="runtime"?1.05:1.12,Math.min(Q,se)));m={scale:j,tx:Math.max(_,(C-r.width*j)/2),ty:Math.max(_,(x-r.height*j)/2)},c=!0,H()},K=(b,C)=>{let x=f.getBoundingClientRect(),_=C?C.x-x.left:x.width/2,Q=C?C.y-x.top:x.height/2,se=m.scale,j=Math.max(.25,Math.min(2.2,se*b)),te=j/se;m={scale:j,tx:_-(_-m.tx)*te,ty:Q-(Q-m.ty)*te},H()},$=b=>{if(!r||b.length===0)return;let C=b.map(ae=>r.nodeMap.get(ae)).filter(ae=>!!ae);if(C.length===0)return;let x=Math.min(...C.map(ae=>ae.x)),_=Math.min(...C.map(ae=>ae.y)),Q=Math.max(...C.map(ae=>ae.x+ae.w)),se=Math.max(...C.map(ae=>ae.y+ae.h)),j=(x+Q)/2,te=(_+se)/2,J=f.getBoundingClientRect();m.tx=J.width/2-j*m.scale,m.ty=J.height/2-te*m.scale,H()},B=()=>{let b=g&&r&&r.edges.find(C=>C.id===g)||null;k(b),t.onSelectionChange?.([...d],b),t.mode==="runtime"&&W()},k=b=>{if(!b||t.mode!=="studio"||o||!t.onDeleteEdge){L.classList.add("hidden"),L.innerHTML="";return}L.classList.remove("hidden"),L.innerHTML=`
      <span class="mono" style="font-size:11px;">${a(b.from)} → ${a(b.to)} (${a(b.label||b.kind)})</span>
      <button type="button" class="btn btn-danger btn-xs" id="${n}_delEdge">删除连线</button>
    `,L.querySelector(`#${n}_delEdge`)?.addEventListener("click",C=>{C.stopPropagation(),t.onDeleteEdge?.(b)})},D=()=>{if(!r)return;let b=N.querySelectorAll(".wf-node-card"),C=A.querySelectorAll("g[data-edge-id]");if(!P){b.forEach(se=>{se.classList.remove("is-related","is-dimmed","is-loop-member")}),C.forEach(se=>{se.classList.remove("is-related","is-dimmed")});return}let x=new Set([P]),_=r.loopCycleMap.get(P)||new Set;for(let se of _)x.add(se);let Q=new Set;for(let se of r.edges)(se.from===P||se.to===P||_.has(se.from)&&_.has(se.to))&&(Q.add(se.id),x.add(se.from),x.add(se.to));b.forEach(se=>{let j=se.dataset.stepId||"";se.classList.toggle("is-related",x.has(j)),se.classList.toggle("is-loop-member",_.has(j)&&j!==P),se.classList.toggle("is-dimmed",!x.has(j))}),C.forEach(se=>{let j=se.dataset.edgeId||"";se.classList.toggle("is-related",Q.has(j)),se.classList.toggle("is-dimmed",!Q.has(j))})},y=()=>{N.querySelectorAll(".wf-node-card").forEach(b=>{b.classList.toggle("is-selected",d.has(b.dataset.stepId||""))}),A.querySelectorAll("g[data-edge-id]").forEach(b=>{b.classList.toggle("is-selected",b.dataset.edgeId===g)})},W=()=>{if(!E||t.mode!=="runtime")return;let b=[...d][0];if(!b||!r||!u){E.classList.add("hidden"),E.innerHTML="";return}let C=r.nodeMap.get(b);if(!C){E.classList.add("hidden");return}let x=u.executions.filter(G=>G.stepId===b||C.kind==="parallel"&&G.stepId.startsWith(`${b}/`)).slice().reverse(),_=new Map((u.run?.activeParallelBranches||[]).map(G=>[G.executionId,G])),Q=u.currentPrompt?.stepId===b&&!u.run?.isTerminal,se=ns[C.kind]||ns.agent,j=_a(u.run?.spliceHistory),te=j.byStepId.get(b)||(C.subflowDomainId?j.byDomainId.get(C.subflowDomainId):void 0),J=te?`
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
      `:"",ae=x.length>0?x.map(G=>{let X=G.startedAtUtc?ze(Math.max(0,((G.endedAtUtc?new Date(G.endedAtUtc).getTime():Date.now())-new Date(G.startedAtUtc).getTime())/1e3)):"-",re=(G.inputTokens||0)+(G.outputTokens||0),oe=G.stepId!==b&&G.stepId.startsWith(`${b}/`)?G.stepId.slice(b.length+1):G.parallelBranchId||"",ee=_.get(G.executionId),ue=yt(G.status);return`
            <div class="wf-rt-attempt">
              <div class="wf-rt-attempt-head">
                ${oe?`<span class="tag tag-wf mono">⑂ ${a(oe)}</span>`:""}
                <span class="tag">#${G.globalAttempt}${G.loopIteration>0?` / 环#${G.loopIteration}`:""}</span>
                <span class="tag ${ue.cls}">${ue.icon} ${a(ue.label)}</span>
                ${G.adapterName?`<span class="tag">${a(G.adapterName)}</span>`:""}
                ${G.model?`<span class="tag mono">${a(G.model)}</span>`:""}
                ${ee?.sessionId?`<span class="tag mono" title="会话 ID: ${a(ee.sessionId)}">sess:${a(ee.sessionId.slice(0,8))}</span>`:""}
                ${G.verdict?`<span class="tag tag-plan">结论: ${a(G.verdict)}</span>`:""}
                ${G.nextStepId?`<span class="tag">→ ${a(G.nextStepId)}</span>`:""}
                <span class="text-faint" style="margin-left:auto;">${a(X)}${re>0?` · ${za(re)} tok`:""} · ${a(De(G.startedAtUtc))}</span>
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
          `}).join(""):'<div class="text-faint" style="font-size:11.5px;">该步骤尚未产生执行记录。</div>',pe=Q&&(u.currentPrompt?.fullPrompt||u.currentPrompt?.prompt)?`
        <details class="wf-rt-prompt-box">
          <summary>查看当前步骤 Prompt</summary>
          <pre class="wf-local-prompt-pre">${a(u.currentPrompt.fullPrompt||u.currentPrompt.prompt||"")}</pre>
        </details>
      `:"";E.classList.remove("hidden"),E.innerHTML=`
      <div class="wf-rt-detail-head">
        <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
          <span>${se.icon}</span>
          <strong>${a(C.label)}</strong>
          <code class="text-muted">${a(C.id)}</code>
          <span class="tag">${a(se.label)}</span>
          ${te?`<span class="tag tag-splice">⚡ Splice v${te.graphVersionAfter}</span>`:""}
        </div>
        <button type="button" class="btn btn-ghost btn-xs" id="${n}_closeRtDetail">收起</button>
      </div>
      ${J}
      <div class="wf-rt-attempts">${ae}</div>
      ${pe}
    `,E.querySelector(`#${n}_closeRtDetail`)?.addEventListener("click",()=>{d.clear(),y(),E.classList.add("hidden")}),E.querySelectorAll("[data-open-artifact]").forEach(G=>{G.onclick=()=>{let X=G.dataset.openArtifact||"";X&&(u?.onOpenArtifact?u.onOpenArtifact(X):Ne(X,"已复制产物路径"))}})},l=b=>{r=Va(b,s),A.setAttribute("width",String(r.width)),A.setAttribute("height",String(r.height)),A.setAttribute("viewBox",`0 0 ${r.width} ${r.height}`),v.style.width=`${r.width}px`,v.style.height=`${r.height}px`;let C=u?.run&&!u.run.isTerminal?u.run.currentStepId:null,x=u?.executions[u.executions.length-1],_=_a(u?.run?.spliceHistory),Q=r.subflowBoxes.map(j=>{let te=_.byDomainId.get(j.domainId),J=te?" is-spliced-subflow":"",ae=te?`⚡[v${te.graphVersionAfter} Splice] `:"";return`
      <g class="wf-subflow-group${J}">
        <rect class="wf-subflow-box" x="${j.x}" y="${j.y}" width="${j.w}" height="${j.h}" rx="10" ry="10"></rect>
        <text class="wf-subflow-label" x="${j.x+10}" y="${j.y+16}">${ae}⧉ ${a(j.domainId)} (${a(j.subflowRef)})</text>
      </g>
    `}).join(""),se=r.edges.map(j=>{let te=j.id===g,J=!!(C&&(j.to===C&&x?.stepId===j.from||j.from===C)),ae=j.isLoopEdge?`${n}_arr_loop`:j.isFail?`${n}_arr_fail`:j.isHappy?`${n}_arr_happy`:`${n}_arr_def`,pe=["wf-edge-group",j.isLoopEdge?"is-loop":"",j.isFail?"is-fail":"",j.isHappy?"is-happy":"",te?"is-selected":"",J?"is-runtime-active":""].filter(Boolean).join(" "),G=j.isLoopEdge&&j.maxIterations?`${j.label||"回环"} ≤${j.maxIterations}`:j.label,X=j.startsNewRound?`${G?`${G} · `:""}↻新轮`:G,re=X?Math.max(32,X.length*10+14):0,Z=X?`<g class="wf-edge-label-g" transform="translate(${j.labelX.toFixed(1)}, ${j.labelY.toFixed(1)})">
             <rect class="wf-edge-label-bg" x="${(-re/2).toFixed(1)}" y="-9" width="${re}" height="18" rx="9"></rect>
             <text class="wf-edge-label-txt" text-anchor="middle" dominant-baseline="central">${a(X)}</text>
           </g>`:"";return`
        <g class="${pe}" data-edge-id="${a(j.id)}">
          <path class="wf-edge-path" d="${j.path}" marker-end="url(#${ae})"></path>
          <path class="wf-edge-hit" d="${j.path}"></path>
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
      ${Q}
      ${se}
      <path class="wf-edge-draft hidden" id="${n}_draftPath" d=""></path>
    `,N.innerHTML=r.nodes.map(j=>{let te=ns[j.kind]||ns.agent,J=d.has(j.id),ae=u?or(j,u):null,pe=_.byStepId.get(j.id)||(j.subflowDomainId?_.byDomainId.get(j.subflowDomainId):void 0),G=[];if(pe){let ee=`运行期热插桩 v${pe.graphVersionBefore}→v${pe.graphVersionAfter} · ${pe.operation} @ ${pe.anchorStepId}${pe.reason?` · ${pe.reason}`:""}`;G.push(`<span class="wf-chip wf-chip-splice" title="${a(ee)}">⚡ Splice v${pe.graphVersionAfter}</span>`)}if(j.kind==="agent"&&j.model&&G.push(ar(j.model)),j.skills&&j.skills.length>0){let ee=j.skills.slice(0,2).map(ue=>ue.replace(/^(repo|global|user|builtin):/i,""));for(let ue of ee)G.push(`<span class="wf-chip wf-chip-skill" title="Skill: ${a(ue)}">${a(ue)}</span>`);j.skills.length>2&&G.push(`<span class="wf-chip wf-chip-skill">+${j.skills.length-2}</span>`)}j.exitCheckCount&&j.exitCheckCount>0&&G.push(`<span class="wf-chip wf-chip-check" title="确定性门禁检查数">✓${j.exitCheckCount}</span>`),j.verifyMode&&G.push(`<span class="wf-chip">${a(j.verifyMode)}</span>`),j.publishMode&&G.push(`<span class="wf-chip wf-chip-branch">${a(j.publishMode)}</span>`),j.deliverMode&&G.push(`<span class="wf-chip wf-chip-branch">${a(j.deliverMode)}</span>`),j.kind==="parallel"&&j.joinMode&&G.push(`<span class="wf-chip wf-chip-join" title="并行汇合策略">join:${a(j.joinMode)}</span>`),ae?.parallelSummary&&G.push(`<span class="wf-chip wf-chip-tel" title="并行分支进度">${a(ae.parallelSummary)}</span>`),j.checkpoint&&G.push(`<span class="wf-chip wf-chip-cp" title="检查点策略: ${a(j.checkpoint)}">📌 ${a(j.checkpoint)}</span>`),j.includeDiff&&G.push(`<span class="wf-chip wf-chip-diff" title="自动注入 Diff: ${a(j.includeDiff)}">Δ ${a(j.includeDiff)}</span>`),j.resourceLock&&G.push(`<span class="wf-chip wf-chip-lock" title="宿主资源锁: ${a(j.resourceLock)}">🔒 ${a(j.resourceLock)}</span>`),j.targetBranch&&G.push(`<span class="wf-chip wf-chip-branch" title="目标分支">⎇ ${a(j.targetBranch)}</span>`),j.uses&&G.push(`<span class="wf-chip wf-chip-subflow" title="${a(j.uses)}">uses:${a(j.uses.replace(/^(builtin|global|repo):/i,""))}</span>`),j.when&&G.push(`<span class="wf-chip" title="when: ${a(j.when)}">when</span>`),j.maxIterations&&!ae?.loopText&&G.push(`<span class="wf-chip wf-chip-loop" title="最大循环次数">↺≤${j.maxIterations}</span>`),ae?.loopText&&G.push(`<span class="wf-chip wf-chip-loop">${a(ae.loopText)}</span>`),ae?.telemetryText&&G.push(`<span class="wf-chip wf-chip-tel">${a(ae.telemetryText)}</span>`);let X="";j.kind==="parallel"&&(ae?.parallelBranches&&ae.parallelBranches.length>0?X=`<div class="wf-parallel-branches">${ae.parallelBranches.map(ee=>`
            <div class="wf-parallel-branch-row ${ee.cls}" title="${a(`${ee.compiledId}${ee.sessionId?` · 会话 ${ee.sessionId}`:""}${ee.verdict?` · 结论 ${ee.verdict}`:""}`)}">
              <span class="wf-parallel-branch-dot">${ee.icon}</span>
              <span class="wf-parallel-branch-name mono">${a(ee.branchId)}</span>
              ${ee.verdict?`<span class="wf-parallel-branch-meta">${a(ee.verdict)}</span>`:ee.model?`<span class="wf-parallel-branch-meta">${a(ee.model.length>10?`${ee.model.slice(0,9)}…`:ee.model)}</span>`:""}
            </div>
          `).join("")}</div>`:j.parallelBranches&&j.parallelBranches.length>0&&(X=`<div class="wf-parallel-branches">${j.parallelBranches.map(ee=>`
            <div class="wf-parallel-branch-row" title="${a(`${ee.id}${ee.title?` (${ee.title})`:""}${ee.model?` · ${ee.model}`:""}`)}">
              <span class="wf-parallel-branch-dot">⑂</span>
              <span class="wf-parallel-branch-name mono">${a(ee.id)}</span>
              ${ee.model?`<span class="wf-parallel-branch-meta">${a(ee.model.length>10?`${ee.model.slice(0,9)}…`:ee.model)}</span>`:""}
            </div>
          `).join("")}</div>`));let re=[];for(let ee of j.escapeBadges)re.push(`<span class="wf-esc-badge is-${ee.kind}" title="${a(ee.label)}">⚡ ${a(ee.label)}</span>`);for(let ee of j.danglingEdges)re.push(`<span class="wf-esc-badge is-dangling" title="外部悬空边，请在右侧检查器重新连接">⚠ 待连线 (原→${a(ee.originalTarget)})</span>`);let Z=t.mode==="studio"&&!o?`<div class="wf-node-ports">
             ${sr(j.kind).map(ee=>`<button type="button" class="wf-port ${ee.cls}" data-port-from="${a(j.id)}" data-port-kind="${a(ee.portKind)}" title="拖拽连线：${a(ee.label)}">●</button>`).join("")}
           </div>`:"";return`
        <div class="${["wf-node-card",te.cls,J?"is-selected":"",j.isEntry?"is-entry":"",j.errorCount>0?"has-error":"",pe?"is-spliced-node":"",ae?ae.statusCls:"",ae?.isCurrent?"is-current-step":""].filter(Boolean).join(" ")}" data-step-id="${a(j.id)}" style="left:${j.x}px;top:${j.y}px;width:${j.w}px;min-height:${j.h}px;">
          <div class="wf-node-head">
            <span class="wf-node-icon">${ae?ae.statusIcon:te.icon}</span>
            <span class="wf-node-title" title="${a(j.label)}">${a(j.label)}</span>
            ${j.isEntry?'<span class="wf-node-entry-dot" title="入口步骤">IN</span>':""}
            ${j.errorCount>0?`<span class="wf-node-err-dot" title="${j.errorCount} 个校验错误">!${j.errorCount}</span>`:""}
          </div>
          <div class="wf-node-id mono">${a(j.id)} <span class="wf-node-kind-lbl">· ${a(te.label)}</span></div>
          ${G.length>0?`<div class="wf-node-chips">${G.join("")}</div>`:""}
          ${X}
          ${re.length>0?`<div class="wf-node-alerts">${re.join("")}</div>`:""}
          ${Z}
        </div>
      `}).join(""),N.querySelectorAll(".wf-node-card").forEach(j=>{let te=j.dataset.stepId||"";j.addEventListener("mouseenter",()=>{P=te,D()}),j.addEventListener("mouseleave",()=>{P===te&&(P=null,D())}),j.addEventListener("click",J=>{J.stopPropagation(),g=null,t.mode==="studio"&&(J.shiftKey||J.ctrlKey||J.metaKey)?d.has(te)?d.delete(te):d.add(te):d=new Set([te]),y(),B()}),j.addEventListener("dblclick",J=>{J.stopPropagation(),t.onNodeDoubleClick?.(te)})}),N.querySelectorAll(".wf-port").forEach(j=>{j.addEventListener("pointerdown",te=>{te.stopPropagation(),te.preventDefault();let J=j.dataset.portFrom||"",ae=j.dataset.portKind||"next",pe=F(te.clientX,te.clientY);S="connect",M={stepId:J,portKind:ae,x:pe.x,y:pe.y},f.classList.add("is-connecting")})}),A.querySelectorAll("g[data-edge-id]").forEach(j=>{j.addEventListener("click",te=>{te.stopPropagation();let J=j.dataset.edgeId||null;d.clear(),g=g===J?null:J,y(),B()})}),H(),t.mode==="runtime"&&W()},p=b=>{b.preventDefault();let C=b.deltaY<0?1.12:1/1.12;K(C,{x:b.clientX,y:b.clientY})},w=b=>{if(b.button!==0&&b.button!==1)return;let C=b.target;if(!(C?.closest(".wf-node-card")||C?.closest(".wf-runtime-mini-controls")||C?.closest(".wf-edge-floating-bar")))if(O={x:b.clientX,y:b.clientY},t.mode==="studio"&&(b.shiftKey||i==="select")&&b.button===0){S="marquee",T.classList.remove("hidden");let x=f.getBoundingClientRect();T.style.left=`${b.clientX-x.left}px`,T.style.top=`${b.clientY-x.top}px`,T.style.width="0px",T.style.height="0px"}else S="pan",I={tx:m.tx,ty:m.ty},f.classList.add("is-panning")},U=b=>{if(!(!S||h)){if(S==="pan")m.tx=I.tx+(b.clientX-O.x),m.ty=I.ty+(b.clientY-O.y),H();else if(S==="marquee"){let C=f.getBoundingClientRect(),x=Math.min(O.x,b.clientX)-C.left,_=Math.min(O.y,b.clientY)-C.top,Q=Math.abs(b.clientX-O.x),se=Math.abs(b.clientY-O.y);T.style.left=`${x}px`,T.style.top=`${_}px`,T.style.width=`${Q}px`,T.style.height=`${se}px`}else if(S==="connect"&&M){let C=F(b.clientX,b.clientY),x=A.querySelector(`#${n}_draftPath`);if(x){x.classList.remove("hidden");let _=M.x,Q=M.y,se=(C.x-_)*.45,j=(C.y-Q)*.45,te=s==="TD"?`M ${_} ${Q} C ${_} ${Q+j}, ${C.x} ${C.y-j}, ${C.x} ${C.y}`:`M ${_} ${Q} C ${_+se} ${Q}, ${C.x-se} ${C.y}, ${C.x} ${C.y}`;x.setAttribute("d",te)}}}},V=b=>{if(!S||h)return;let C=S;if(S=null,f.classList.remove("is-panning","is-connecting"),C==="pan")Math.hypot(b.clientX-O.x,b.clientY-O.y)<5&&(d.size>0||g)&&(d.clear(),g=null,y(),B());else if(C==="marquee"){if(T.classList.add("hidden"),r){let x=F(Math.min(O.x,b.clientX),Math.min(O.y,b.clientY)),_=F(Math.max(O.x,b.clientX),Math.max(O.y,b.clientY)),Q=b.shiftKey?new Set(d):new Set;for(let se of r.nodes)se.x<_.x&&se.x+se.w>x.x&&se.y<_.y&&se.y+se.h>x.y&&Q.add(se.id);d=Q,g=null,y(),B()}}else if(C==="connect"&&M){let x=A.querySelector(`#${n}_draftPath`);x&&x.classList.add("hidden");let Q=document.elementFromPoint(b.clientX,b.clientY)?.closest(".wf-node-card")?.dataset.stepId;Q&&Q!==M.stepId&&t.onConnectPort?.(M.stepId,M.portKind,Q),M=null}};return f.addEventListener("wheel",p,{passive:!1}),f.addEventListener("pointerdown",w),window.addEventListener("pointermove",U),window.addEventListener("pointerup",V),e.querySelectorAll("[data-rt-act]").forEach(b=>{b.onclick=C=>{C.stopPropagation();let x=b.dataset.rtAct;x==="fit"?z():x==="zoomIn"?K(1.18):x==="zoomOut"&&K(1/1.18)}}),{render(b,C={}){C.direction&&(s=C.direction),C.readOnly!==void 0&&(o=C.readOnly),C.selectedStepIds!==void 0&&(d=new Set(C.selectedStepIds)),C.selectedEdgeId!==void 0&&(g=C.selectedEdgeId),C.runtimeOverlay!==void 0&&(u=C.runtimeOverlay),l(b),C.fitIfFirst&&!c&&window.requestAnimationFrame(()=>{h||z()})},setInteractionTool(b){i=b,f.classList.toggle("is-select-tool",b==="select")},fitToView:z,zoomBy(b){K(b)},centerOnNodes:$,getViewport(){return{...m}},setViewport(b){m={...b},c=!0,H()},getLayout(){return r},destroy(){h=!0,f.removeEventListener("wheel",p),f.removeEventListener("pointerdown",w),window.removeEventListener("pointermove",U),window.removeEventListener("pointerup",V)}}}function ir(e){let t=new Map,n=e?.run?.spliceHistory;if(!Array.isArray(n))return t;for(let s of n)if(s&&(s.insertedEntryStepId&&t.set(s.insertedEntryStepId,s),Array.isArray(s.insertedStepIds)))for(let o of s.insertedStepIds)o&&t.set(o,s);return t}function rr(e){let t=e?.run;if(!t)return"";let n=Array.isArray(t.spliceHistory)?t.spliceHistory:[],s=Math.max(1,t.graphVersion??1);if(n.length===0&&s<=1)return"";let o=n.slice().reverse().map(i=>{let r=`${i.anchorStepId}${i.anchorExit?`:${i.anchorExit}`:""}${i.anchorBranch?`@${i.anchorBranch}`:""}`,d=(i.insertedStepIds||[]).map(g=>`<button type="button" class="btn btn-ghost btn-xs mono" data-focus-splice-step="${a(g)}" title="在拓扑图中定位此热插桩节点">${a(g)}</button>`).join("");return`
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
        ${d?`<div class="wf-splice-steps"><span class="text-faint" style="font-size:10.5px;">插入节点:</span>${d}</div>`:""}
      </div>
    `}).join("");return`
    <div class="wf-splice-box">
      <div class="wf-loop-head">
        <strong>⚡ 运行期热插桩历史（GraphVersion v${s} · ${n.length} 次）</strong>
        <span class="text-faint" style="font-size:11px;">高亮节点为运行期单调热插桩注入，点击节点 ID 可定位</span>
      </div>
      <div class="wf-splice-list">${o||'<div class="text-faint" style="font-size:11px;">暂无插桩明细</div>'}</div>
    </div>
  `}function lr(e,t,n){let s=Array.isArray(t?.executions)?t.executions:[],o=ir(t),i=new Map;for(let c of s)i.set(c.stepId,c);let r=[];if(n?.nodes?.length)for(let c of n.nodes)r.push({id:c.id,label:c.label||c.id,kind:c.kind||"step",parallelBranchIds:c.parallelBranchIds});else{let c=new Set;for(let m of s)m.stepId.includes("/")&&c.has(m.stepId.split("/")[0])||c.has(m.stepId)||(c.add(m.stepId),r.push({id:m.stepId,label:m.stepId,kind:m.stepKind}));t?.run?.currentStepId&&!c.has(t.run.currentStepId)&&r.push({id:t.run.currentStepId,label:t.run.currentStepId,kind:"step"})}if(r.length===0)return`
      <div class="text-muted" style="font-size:12px;">
        ${e.workflowRunId?"正在加载工作流步骤进度…":"工作流已绑定，等待调度器启动工作流实例后展示步骤进度。"}
      </div>
    `;let d=t?.run?.currentStepId||"",g=t?.run?.status||(e.status==="Queued"?"Pending":e.status);return`<div class="wf-progress-strip">${r.map((c,m)=>{let f=i.get(c.id),v=d===c.id,A=f?.status||"Pending";v&&e.status==="Waiting"&&e.waitKind==="WorkflowApproval"?A="WaitingApproval":v&&g==="WaitingVerify"?(!f||f.status==="Pending"||f.status==="Running"||f.status==="WaitingVerify")&&(A="WaitingVerify"):v&&g==="WaitingMerge"?(!f||f.status==="Pending"||f.status==="Running"||f.status==="WaitingMerge")&&(A="WaitingMerge"):v&&(g==="Running"||e.status==="Running")&&(!f||f.status==="Pending"||f.status==="Running")&&(A="Running");let N=yt(A),T=f&&(f.globalAttempt>1||f.loopIteration>0)?`<span class="wf-step-iter">#${f.globalAttempt}${f.loopIteration>0?`/L${f.loopIteration}`:""}</span>`:"",L="";if(c.kind.toLowerCase()==="parallel"){let O=c.parallelBranchIds?.length?c.parallelBranchIds:[...new Set(s.filter(I=>I.stepId.startsWith(`${c.id}/`)).map(I=>I.stepId))];O.length>0&&(L=`<span class="wf-step-iter">⑂${O.filter(M=>{let P=i.get(M);return P&&(P.status==="Completed"||P.status==="Done"||P.status==="Skipped")}).length}/${O.length}</span>`)}let E=o.get(c.id),S=E?`<span class="wf-step-iter wf-step-splice-badge" title="${a(`运行期热插桩 v${E.graphVersionAfter} · ${E.operation}`)}">⚡v${E.graphVersionAfter}</span>`:"";return`
      ${m>0?'<span class="wf-step-arrow" aria-hidden="true">→</span>':""}
      <div class="wf-step-pill ${N.cls}${v?" is-current":""}${E?" is-spliced-step":""}" title="${a(`${c.id} (${c.kind}) · ${N.label}${E?` · Splice v${E.graphVersionAfter}`:""}`)}">
        <span class="wf-step-icon">${N.icon}</span>
        <span class="wf-step-name">${a(c.label)}</span>
        <span class="wf-step-kind">${a(c.kind)}</span>
        ${S}
        ${L}
        ${T}
      </div>
    `}).join("")}</div>`}function dr(e){if(!e?.run)return"";let t=e.run.activeParallelBranches||[],n=e.run.currentStepId||"",s=Array.isArray(e.executions)?e.executions:[],o=n?s.filter(r=>r.stepId.startsWith(`${n}/`)):[];return t.length===0&&o.length===0?"":`
    <div class="wf-parallel-active-strip">
      <span class="text-muted" style="font-size:11px;font-weight:600;">并行分支状态：</span>
      ${(t.length>0?t.map(r=>{let d=yt(r.status);return`<span class="tag ${d.cls}" title="${a(`${r.compiledBranchId}${r.sessionId?` · 会话 ${r.sessionId}`:""}${r.error?` · ${r.error}`:""}`)}">${d.icon} ⑂ ${a(r.branchId)}${r.model?` (${a(r.model)})`:""}${r.sessionId?` · ${a(r.sessionId.slice(0,6))}`:""}</span>`}):o.map(r=>{let d=yt(r.status),g=r.stepId.slice(n.length+1);return`<span class="tag ${d.cls}" title="${a(`${r.stepId} · ${d.label}`)}">${d.icon} ⑂ ${a(g)}${r.model?` (${a(r.model)})`:""}${r.verdict?` · ${a(r.verdict)}`:""}</span>`})).join("")}
    </div>
  `}function cr(e,t){if(!e?.run)return"";let n=Object.entries(e.run.loopDomainIterations||{}),s=Array.isArray(t?.loopBoundaries)?t.loopBoundaries:[],o=Array.isArray(e.executions)?e.executions:[],i=n.map(([d,g])=>{let u=s.find(m=>m.loopKey===d||m.subflowDomainId===d||m.stepId===d),c=u?` / ${u.maxIterations} (超限→${u.onMaxIterations})`:"";return`<span class="tag tag-wf" title="循环域 ${a(d)}">🔁 ${a(d)}: ${g}${a(c)}</span>`});if(i.length===0&&o.length===0)return"";let r=o.slice(-12).reverse().map(d=>{let g=yt(d.status),u=d.transitionEdgeKind?`边:${d.transitionEdgeKind}`:"",c=d.verdict?`结论:${d.verdict}`:"",m=d.nextStepId?`→ ${d.nextStepId}`:"",f=d.loopIteration>0?`循环#${d.loopIteration}`:`第${d.globalAttempt}次`,v=d.error||d.summary||"",A=d.endedAtUtc?ze(Math.max(0,(new Date(d.endedAtUtc).getTime()-new Date(d.startedAtUtc).getTime())/1e3)):"进行中";return`
      <div class="wf-exec-row">
        <span class="wf-exec-badge ${g.cls}">${g.icon} ${a(d.stepId)}</span>
        <span class="tag">${a(d.stepKind)}</span>
        <span class="tag">${a(f)}</span>
        ${u?`<span class="tag tag-plan">${a(u)}</span>`:""}
        ${c?`<span class="tag">${a(c)}</span>`:""}
        ${m?`<span class="tag">${a(m)}</span>`:""}
        <span class="text-faint wf-exec-dur">${a(A)}</span>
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
  `}function Dt(e,t,n,s,o){let i=document.getElementById("detailSlotWorkflow");if(!i)return;let r=e.detail.task;if(!(r.executionMode==="Workflow"||!!(r.workflowId||r.workflowRunId))){gn(),i.innerHTML="",delete i.dataset.wfSig;return}let g=r.workflowRunId||"",u=g?Y.workflowRunCache.get(g):void 0,c=g?Y.workflowAnalyticsCache.get(g):void 0,m=g?Y.workflowAnalyticsError.get(g):void 0,f=Array.isArray(u?.executions)?u.executions:[],v=r.workflowId?Y.workflowPreviewCache.get(r.workflowId):void 0,A=u?.graphPreview||v?.preview||null,N=r.status==="Waiting"&&r.waitKind==="WorkflowApproval",T=g?zt(g,u):"",E=(T?Y.workflowApprovalCache.get(T):void 0)||u?.pendingApproval||null,S=T?Y.workflowApprovalError.get(T):void 0,O=u?.maxTotalSteps||A?.maxTotalSteps||50,I=Math.max(1,u?.run?.graphVersion??1),M=u?.run?.spliceCount??u?.run?.spliceHistory?.length??0,P=JSON.stringify({taskId:r.id,status:r.status,waitKind:r.waitKind,waitReason:r.waitReason,workflowId:r.workflowId,runId:g,runStatus:u?.run?.status,currentStepId:u?.run?.currentStepId,currentExecutionId:u?.run?.currentExecutionId,currentRound:u?.run?.currentRound,graphVersion:I,spliceCount:M,budgetExceeded:u?.run?.budgetExceededTriggered,activeBranches:u?.run?.activeParallelBranches?.map(y=>`${y.branchId}:${y.status}:${y.sessionId||""}`),totalSteps:u?.run?.totalStepsExecuted,maxSteps:O,execLen:f.length,lastExec:f[f.length-1]?.status,lastExecUpdated:f[f.length-1]?.endedAtUtc,previewNodeCount:A?.nodes?.length??0,hasLivePreview:!!u?.graphPreview?.nodes?.length,approvalStep:E?.stepId,approvalNonce:E?.approvalNonce||"",requireNoteOnReject:!!E?.requireNoteOnReject,approvalErr:S,analyticsRounds:c?.rounds?.length??-1,analyticsTokens:c?`${c.totalInputTokens}:${c.totalOutputTokens}:${c.totalCachedTokens}:${c.totalEstimatedCostUsd}`:"",analyticsErr:m||"",viewMode:Y.detailWfViewMode});if(i.dataset.wfSig===P)return;let h=document.getElementById("wfApprovalNote");h&&g&&Y.workflowApprovalDraftByRun.set(g,h.value),gn(),i.dataset.wfSig=P;let H="";if(N&&g){let y=E?.approvalNonce||"",W=E?.prompt||r.waitReason||"工作流执行至人工审批关卡，请审阅当前产物的质量与范围后决定批准继续或驳回修改。",l=Y.workflowApprovalDraftByRun.get(g)||"";H=`
      <div class="wf-approval-card">
        <div class="wf-approval-head">
          <span class="wf-approval-title">⚠ 工作流人工审批关卡</span>
          <span class="action-bar" style="gap:4px;">
            <span class="tag tag-warn">${a(E?.stepId||u?.run?.currentStepId||"approval")}</span>
            ${E?.requireNoteOnReject?'<span class="tag tag-warn">驳回必填说明</span>':""}
          </span>
        </div>
        <div class="wf-approval-prompt">${a(W)}</div>
        <textarea id="wfApprovalNote" rows="2" placeholder="${E?.requireNoteOnReject?"填写审批意见（驳回时必须填写原因说明）...":"填写审批意见或驳回修改指导（驳回时建议填写原因）..."}">${a(l)}</textarea>
        <div class="action-bar" style="justify-content:space-between;align-items:center;">
          <span class="text-faint" style="font-size:11px;">
            ${y?"审批凭证已就绪，点击批准或驳回将立即驱动工作流推进。":S?`获取审批凭证失败：${a(S)}`:"正在通过安全通道获取审批凭证 (approvalNonce)…"}
          </span>
          <div class="action-bar">
            ${y?"":'<button type="button" class="btn btn-sm" id="actWfRefreshApproval">刷新审批凭证</button>'}
            <button type="button" class="btn btn-danger btn-sm" id="actWfReject" ${y?"":"disabled"}>✕ 驳回</button>
            <button type="button" class="btn btn-success btn-sm" id="actWfApprove" ${y?"":"disabled"}>✓ 批准并继续</button>
          </div>
        </div>
      </div>
    `}let F=u?.run?.totalStepsExecuted??0,z=u?.run?.status||(r.workflowRunId?"加载中…":"待启动"),K=u?.run?.currentRound??(c?.rounds?.length||0),$=!!A?.nodes?.length,B=$&&Y.detailWfViewMode==="graph",k=u?.run?M>0?`<span class="tag tag-splice mono" title="运行期已发生 ${M} 次热插桩">⚡ v${I} · ${M} Splice</span>`:`<span class="tag mono" title="编译图版本">v${I}</span>`:"",D=g?Xn(c,{loading:!c&&!m,error:m,refreshBtnId:"actWfRefreshAnalytics",budgetExceededTriggered:u?.run?.budgetExceededTriggered}):"";if(i.innerHTML=`
    ${H}
    <div class="section wf-panel-section">
      <div class="section-head">
        <h3>工作流执行进度</h3>
        <div class="action-bar" style="gap:6px;">
          <span class="text-muted" style="font-size:11.5px;">
            <code>${a(r.workflowId||"Workflow")}</code>
            ${k}
            · 状态 <strong>${a(z)}</strong>
            · 步数 ${F}/${O}
            ${K>0?` · 轮次 <strong>R${K}</strong>`:""}
            ${u?.run?.currentStepId?` · 当前 <code>${a(u.run.currentStepId)}</code>`:""}
          </span>
          ${$?`<button type="button" class="btn btn-xs" id="actWfToggleViewMode" title="切换交互式运行态图与精简步骤条">${B?"精简条":"图视图"}</button>`:""}
        </div>
      </div>
      ${B?'<div id="detailWfGraphHost"></div>':lr(r,u,A)}
      ${dr(u)}
      ${rr(u)}
      ${cr(u,A)}
      ${D}
    </div>
  `,document.getElementById("actWfToggleViewMode")?.addEventListener("click",()=>{Y.detailWfViewMode=Y.detailWfViewMode==="graph"?"strip":"graph",delete i.dataset.wfSig,Dt(e,t,n,s,o)}),document.getElementById("actWfRefreshAnalytics")?.addEventListener("click",()=>{g&&(Y.workflowAnalyticsLastFetchAt.delete(g),Y.workflowAnalyticsError.delete(g),t.getWorkflowAnalytics({runId:g,includeRounds:!0}).then(y=>{Y.workflowAnalyticsCache.set(g,y),Y.workflowAnalyticsLastFetchAt.set(g,Date.now()),Y.mountedTaskId===r.id&&(delete i.dataset.wfSig,Dt(e,t,n,s,o))}).catch(y=>{Y.workflowAnalyticsError.set(g,y.message),Y.mountedTaskId===r.id&&(delete i.dataset.wfSig,Dt(e,t,n,s,o))}))}),B&&A){let y=document.getElementById("detailWfGraphHost");y&&(Y.detailRuntimeCanvas=yn(y,{mode:"runtime",direction:"LR",readOnly:!0}),Y.detailRuntimeCanvas.render(tn(A),{direction:"LR",readOnly:!0,fitIfFirst:!0,runtimeOverlay:{run:u?.run,executions:f,currentPrompt:u?.currentPrompt,isApprovalWait:N,onOpenArtifact:W=>{n.onOpenDocument({taskId:r.id,taskTitle:r.title,relativePath:W,mode:"preview"})}}}))}if(i.querySelectorAll("[data-focus-splice-step]").forEach(y=>{y.onclick=()=>{let W=y.dataset.focusSpliceStep;W&&(Y.detailWfViewMode!=="graph"&&$&&(Y.detailWfViewMode="graph",delete i.dataset.wfSig,Dt(e,t,n,s,o)),Y.detailRuntimeCanvas?.centerOnNodes([W]))}}),N&&g){let y=document.getElementById("wfApprovalNote");y&&(y.oninput=()=>{Y.workflowApprovalDraftByRun.set(g,y.value)});let W=()=>{hn(g);let V=zt(g,Y.workflowRunCache.get(g));t.getWorkflowApproval(g).then(b=>{Y.workflowApprovalCache.set(V,b),Y.workflowApprovalError.delete(V);try{Dt(e,t,n,s,o)}catch(C){R(`刷新工作流视图失败：${C.message}`)}}).catch(b=>{Y.workflowApprovalError.set(V,b.message);try{Dt(e,t,n,s,o)}catch{}})},l=document.getElementById("actWfRefreshApproval");l&&(l.onclick=W);let p=async V=>{let b=document.getElementById("actWfApprove"),C=document.getElementById("actWfReject");try{let x=Y.workflowRunCache.get(g),_=zt(g,x),Q=Y.workflowApprovalCache.get(_)||x?.pendingApproval,se=Q?.approvalNonce;if(!se){R("尚未获取到审批凭证 (approvalNonce)，请稍候或点击刷新审批凭证");return}let j=document.getElementById("wfApprovalNote"),te=j?.value.trim()||void 0;if(!V&&Q?.requireNoteOnReject&&!te){R("该审批步骤要求驳回时必须填写原因说明"),j?.focus();return}b&&(b.disabled=!0),C&&(C.disabled=!0),await t.resolveWorkflowApproval(g,{approved:V,approvalNonce:se,note:te,expectedTaskRevision:r.revision}),Y.workflowApprovalDraftByRun.delete(g),hn(g),Y.workflowRunLastFetchAt.delete(g),R(V?"已批准工作流审批，工作流将继续推进":"已驳回当前工作流步骤"),await n.onRefresh()}catch(x){await ht(x,{actionLabel:`工作流审批（工单 #${r.id}）`,onRefresh:()=>n.onRefresh()})||R(`工作流审批操作失败：${x.message}`),hn(g),Y.workflowRunLastFetchAt.delete(g),W(),b&&(b.disabled=!1),C&&(C.disabled=!1)}},w=document.getElementById("actWfApprove");w&&(w.onclick=()=>{p(!0)});let U=document.getElementById("actWfReject");U&&(U.onclick=()=>{p(!1)})}}async function Ka(e,t,n){let s=e.detail.task;if(!(s.executionMode==="Workflow"||!!(s.workflowId||s.workflowRunId)))return;let i=[];if(s.workflowId&&!Y.workflowPreviewCache.has(s.workflowId)){let d=`preview:${s.workflowId}`;Y.workflowFetchInFlight.has(d)||(Y.workflowFetchInFlight.add(d),i.push(t.validateWorkflow(s.workflowId).then(g=>(Y.workflowPreviewCache.set(s.workflowId,g),!0)).catch(()=>!1).finally(()=>{Y.workflowFetchInFlight.delete(d)})))}let r=!1;if(s.workflowRunId){let d=s.workflowRunId,g=Y.workflowRunCache.get(d),u=Y.workflowRunLastFetchAt.get(d)||0,c=["Done","Cancelled"].includes(s.status);if(!g||!c&&Date.now()-u>3e3){let T=`run:${d}`;Y.workflowFetchInFlight.has(T)||(Y.workflowFetchInFlight.add(T),Y.workflowRunLastFetchAt.set(d,Date.now()),i.push(t.getWorkflowRun(d).then(L=>{if(!L?.run)return!1;if(Y.workflowRunCache.set(d,L),L.run.status!=="WaitingApproval"&&!L.run.waitingApproval)hn(d);else if(L.pendingApproval?.approvalNonce){let E=zt(d,L);Y.workflowApprovalCache.set(E,L.pendingApproval),Y.workflowApprovalError.delete(E)}return r=!0,!0}).catch(()=>!1).finally(()=>{Y.workflowFetchInFlight.delete(T)})))}let f=Y.workflowAnalyticsCache.get(d),v=Y.workflowAnalyticsLastFetchAt.get(d)||0;if(!f||!c&&Date.now()-v>5e3){let T=`analytics:${d}`;Y.workflowFetchInFlight.has(T)||(Y.workflowFetchInFlight.add(T),Y.workflowAnalyticsLastFetchAt.set(d,Date.now()),i.push(t.getWorkflowAnalytics({runId:d,includeRounds:!0}).then(L=>(Y.workflowAnalyticsCache.set(d,L),Y.workflowAnalyticsError.delete(d),!0)).catch(L=>(Y.workflowAnalyticsError.set(d,L.message),!0)).finally(()=>{Y.workflowFetchInFlight.delete(T)})))}if(s.status==="Waiting"&&s.waitKind==="WorkflowApproval"){let T=Y.workflowRunCache.get(d),L=zt(d,T),E=!!(T?.pendingApproval?.approvalNonce||Y.workflowApprovalCache.get(L)?.approvalNonce),S=`approval:${L}`;!E&&!Y.workflowFetchInFlight.has(S)&&(Y.workflowFetchInFlight.add(S),i.push(t.getWorkflowApproval(d).then(O=>{let I=zt(d,Y.workflowRunCache.get(d));return Y.workflowApprovalCache.set(I,O),Y.workflowApprovalError.delete(I),!0}).catch(O=>{let I=zt(d,Y.workflowRunCache.get(d));return Y.workflowApprovalError.set(I,O.message),!0}).finally(()=>{Y.workflowFetchInFlight.delete(S)})))}else hn(d)}if(i.length!==0)try{let d=await Promise.all(i);if(Y.mountedTaskId!==s.id)return;d.some(Boolean)&&n(r)}catch(d){R(`同步工作流详情失败：${d.message}`)}}function ss(e){if(!e||e.length===0)return null;let t=0,n=0,s=0,o=0;for(let d of e)d.status==="Done"?t++:d.status==="Cancelled"?n++:d.status==="Failed"?s++:o++;let i=e.length-n,r=i>0?Math.round(t*1e3/i)/10:0;return{totalCount:e.length,effectiveTotalCount:i,completedCount:t,cancelledCount:n,activeCount:o,failedCount:s,completionPercent:r}}function as(e,t){if(!e||e.totalCount<=0)return"";let n=Math.max(0,Math.min(100,Math.round(e.completionPercent))),s=e.effectiveTotalCount>0&&e.completedCount>=e.effectiveTotalCount,o=e.failedCount>0,i=s?"subtask-progress-fill is-done":o?"subtask-progress-fill is-warn":"subtask-progress-fill",r=[`子单完成率 ${e.completedCount}/${e.effectiveTotalCount}（${n}%）`];e.activeCount>0&&r.push(`进行中/待执行 ${e.activeCount}`),e.failedCount>0&&r.push(`需介入 ${e.failedCount}`),e.cancelledCount>0&&r.push(`已撤销 ${e.cancelledCount}`);let d=r.join(" · "),g=o?`<span class="subtask-progress-fail">· ${e.failedCount}失败</span>`:"",u=e.effectiveTotalCount>0?`${e.completedCount}/${e.effectiveTotalCount}`:"0/0";if(t==="tree"||t==="row")return`
      <span class="subtask-progress-inline" title="${a(d)}">
        <span class="subtask-progress-label">子单</span>
        <span class="subtask-progress-track subtask-progress-track-sm">
          <span class="${i}" style="width:${n}%;"></span>
        </span>
        <span class="subtask-progress-text ${s?"is-done":""}">${a(u)} (${n}%)</span>
        ${g}
      </span>
    `;if(t==="detail"){let c=[`已完成 <strong>${e.completedCount}</strong> / 有效 <strong>${e.effectiveTotalCount}</strong>`];return e.activeCount>0&&c.push(`进行中/待办 ${e.activeCount}`),e.failedCount>0&&c.push(`<span class="subtask-progress-fail">需介入 ${e.failedCount}</span>`),e.cancelledCount>0&&c.push(`已撤销 ${e.cancelledCount}`),`
      <div class="subtask-progress-box subtask-progress-detail" title="${a(d)}">
        <div class="subtask-progress-head">
          <span>${c.join(" · ")}</span>
          <strong class="subtask-progress-pct ${s?"is-done":""}">${n}%</strong>
        </div>
        <div class="subtask-progress-track subtask-progress-track-lg">
          <div class="${i}" style="width:${n}%;"></div>
        </div>
      </div>
    `}return`
    <div class="subtask-progress-box" title="${a(d)}">
      <div class="subtask-progress-head">
        <span>子单 ${a(u)} ${g}</span>
        <strong class="subtask-progress-pct ${s?"is-done":""}">${n}%</strong>
      </div>
      <div class="subtask-progress-track">
        <div class="${i}" style="width:${n}%;"></div>
      </div>
    </div>
  `}function Ga(e){let t=new Map;if(!e)return t;for(let n of e.recentCompleted||[])t.has(n.taskId)||t.set(n.taskId,n);for(let n of e.queued||[])t.set(n.taskId,n);for(let n of e.running||[])t.set(n.taskId,n);return t}function Ja(e){let t=new Map;if(!e)return t;for(let n of e.queued||[])t.set(n.taskId,n);return t}function Qa(e){return e.kind==="MergeVerify"?"🔀 合并验证":e.kind==="Filtered"?"🧪 定向测试":"🧪 托管测试"}function Ya(e){if(e.status==="Succeeded")return{pct:100,basePct:100,spanPct:0,currentStepEstMs:0};if(e.status==="Queued")return{pct:0,basePct:0,spanPct:0,currentStepEstMs:0};let t=e.plannedSteps||[],n=e.totalStepCount||t.length||0,s=e.completedStepCount||0;if(n<=0)return{pct:e.status==="Running"?28:0,basePct:15,spanPct:70,currentStepEstMs:0};let o=s/n*100,i=1/n*100,d=t.find(u=>u.status==="Running")?.estimatedDurationMs||0;if(e.status==="Running"&&d>0&&e.currentStepStartedAtUtc){let u=Math.max(0,Date.now()-new Date(e.currentStepStartedAtUtc).getTime()),c=Math.min(.95,Math.max(.08,u/d));return{pct:Math.min(97,Math.max(5,Math.round(o+i*c))),basePct:o,spanPct:i,currentStepEstMs:d}}let g=e.status==="Running"&&s<n?s+.35:s;return{pct:Math.max(6,Math.min(97,Math.round(g/n*100))),basePct:o,spanPct:i,currentStepEstMs:d}}function Dn(e,t){if(!e)return"";let n=new Date(e).getTime();if(!Number.isFinite(n))return"";let s=t?new Date(t).getTime():Date.now();return ze(Math.max(0,(s-n)/1e3))}function ur(e){return!e||e.length===0?"":`
    <div class="step-chips">
      ${e.map(t=>{let n=t.status==="Succeeded"?"is-pass":t.status==="Running"?"is-run":t.status==="Failed"?"is-fail":"",s=t.status==="Succeeded"?"✓":t.status==="Running"?"●":t.status==="Failed"?"✕":"○",o=t.overrideMaxCpuCores&&t.overrideMaxCpuCores>0?` ${t.overrideMaxCpuCores}核`:"",i=t.actualDurationMs?` ${Ke(t.actualDurationMs)}`:t.estimatedDurationMs&&t.status!=="Running"?` ~${Ke(t.estimatedDurationMs)}`:"";return`<span class="step-chip ${n}" title="${a(t.command)}">${s} ${a(t.shortLabel)}${a(o)}${a(i)}</span>`}).join("")}
    </div>
  `}function os(e,t,n){if(e){let s=Math.max(1,e.totalStages||8),o=Math.min(s,Math.max(1,e.stageIndex||1)),i=Array.from({length:s},(c,m)=>`<span class="merge-stage-seg ${m+1<o?"is-done":m+1===o?"is-active":""}"></span>`).join(""),r=Dn(e.startedAtUtc),d=e.estimatedRemainingMs&&e.estimatedRemainingMs>0?` · 约剩 ${Ke(e.estimatedRemainingMs)}`:"",g=e.reusedVerifiedRunId?`<div class="test-progress-cmd" style="color:var(--ok);">⚡ 命中已验证结果 ${a(e.reusedVerifiedRunId)}，跳过重跑</div>`:e.detailNote?`<div class="test-progress-cmd">${a(e.detailNote)}</div>`:"",u=n&&n.status==="Running"?Hn(n,"MergeQueued",!0):"";return`
      <div class="test-progress-box is-merge-active">
        <div class="test-progress-head">
          <span>🔀 <strong>正在合入 · ${a(e.stageLabel)}</strong> (${o}/${s})</span>
          <span class="test-progress-meta" data-live-since="${a(e.startedAtUtc)}" data-live-suffix="${a(d)}">${a(r)}${a(d)}</span>
        </div>
        <div class="merge-stage-segs">${i}</div>
        ${g}
      </div>
      ${u}
    `}if(t){let s=t.likelyReusableVerification?'<span style="color:var(--ok);">⚡ 可复用验证</span>':"",o=t.blockedByMergeLock?'<span style="color:var(--warn);">🔒 等待冲突单解锁</span>':t.estimatedWaitMs!==null&&t.estimatedWaitMs!==void 0?t.estimatedWaitMs<=1e3?"即将轮到":`预计等 ~${Ke(t.estimatedWaitMs)}`:"排队等待合入";return`
      <div class="test-progress-box is-queued">
        <div class="test-progress-head">
          <span>⏳ 合并排队 <strong>第 ${t.queuePosition} 位</strong></span>
          <span class="test-progress-meta">${o}</span>
        </div>
        ${s?`<div class="test-progress-cmd">${s}</div>`:""}
      </div>
    `}return""}function Hn(e,t,n=!1){if(!e||(t==="Done"||t==="Cancelled")&&e.status!=="Running"&&e.status!=="Queued")return"";let o=Qa(e);if(e.status==="Running"){let i=Ya(e),r=e.totalStepCount||e.plannedSteps?.length||0,d=Math.min(e.currentStepIndex||(e.completedStepCount||0)+1,Math.max(1,r)),g=r>0?`${d}/${r}`:"执行中",c=e.plannedSteps?.find(T=>T.status==="Running")?.shortLabel||e.currentStepCommand||`预设 ${e.verifyPreset}`,m=e.startedAtUtc||"",f=e.estimatedTotalMs||0,v=Dn(m),A=e.estimatedRemainingMs&&e.estimatedRemainingMs>0?` · 约剩 ${Ke(e.estimatedRemainingMs)}`:"",N=e.kind==="MergeVerify"?"test-progress-fill is-merge":"test-progress-fill is-running";return`
      <div class="test-progress-box is-running" title="${a(`${o} ${g}
当前命令：${e.currentStepCommand||c}`)}">
        <div class="test-progress-head">
          <span>${a(o)} · <strong>${a(c)}</strong> (${a(g)})</span>
          <span class="test-progress-meta"
            data-live-since="${a(m)}"
            data-live-est-ms="${f>0?f:""}">${a(v)}${a(A)}</span>
        </div>
        <div class="subtask-progress-track">
          <div class="${N}"
            style="width:${i.pct}%;"
            data-live-bar-since="${a(e.currentStepStartedAtUtc||m)}"
            data-live-bar-est-ms="${i.currentStepEstMs}"
            data-live-bar-base-pct="${i.basePct.toFixed(1)}"
            data-live-bar-span-pct="${i.spanPct.toFixed(1)}"></div>
        </div>
        ${!n&&e.plannedSteps?.length?ur(e.plannedSteps):""}
      </div>
    `}if(e.status==="Queued"){let i=e.queuePosition>0?`第 ${e.queuePosition} 位`:"排队中",r=e.estimatedRemainingMs!==null&&e.estimatedRemainingMs!==void 0?e.estimatedRemainingMs<=1e3?"即将开跑":`预计等 ~${Ke(e.estimatedRemainingMs)}`:e.kind==="MergeVerify"?"合并高优插队":`预设 ${e.verifyPreset}`;return`
      <div class="test-progress-box is-queued" title="${a(`${o}排队 ${i}`)}">
        <div class="test-progress-head">
          <span>⏳ ${a(o)}排队 <strong>${a(i)}</strong></span>
          <span class="test-progress-meta">${a(r)}</span>
        </div>
      </div>
    `}if(e.status==="Succeeded"){let i=e.reusableForMerge?" · 合并可复用":"",r=Dn(e.startedAtUtc,e.completedAtUtc);return`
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
    `:""}function Xa(e,t){if(!e&&!t)return"";if(e){let n=Math.max(1,e.totalStages||8),s=Math.min(n,Math.max(1,e.stageIndex||1)),o=Array.from({length:n},(d,g)=>`<span class="merge-stage-seg ${g+1<s?"is-done":g+1===s?"is-active":""}"></span>`).join(""),i=Dn(e.startedAtUtc),r=e.estimatedRemainingMs&&e.estimatedRemainingMs>0?` · 约剩 ${Ke(e.estimatedRemainingMs)}`:"";return`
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
          <span class="test-progress-meta">${t.estimatedWaitMs?`预计等待 ~${Ke(t.estimatedWaitMs)}`:""}</span>
        </div>
        ${t.likelyReusableVerification?'<div class="text-muted" style="color:var(--ok);">⚡ 该工单已有通过的托管测试记录，变基无冲突时可直接跳过重跑验证</div>':""}
      </div>
    </div>
  `}function Za(e){if(!e)return"";let t=Qa(e),n=Ya(e),s=e.totalStepCount||e.plannedSteps?.length||e.steps?.length||0,o=e.completedStepCount||0,i=Dn(e.startedAtUtc,e.completedAtUtc),r=e.status==="Running"?"执行中":e.status==="Queued"?`排队第 ${e.queuePosition||1} 位`:e.status==="Yielded"?"已让路重排":e.status==="Succeeded"?"已通过":e.status==="Failed"?"未通过":"已取消",d=e.status==="Succeeded"?"test-progress-fill is-done":e.status==="Failed"?"test-progress-fill is-fail":e.kind==="MergeVerify"?"test-progress-fill is-merge":"test-progress-fill is-running",g=e.plannedSteps&&e.plannedSteps.length>0?e.plannedSteps:null,u=g?`
      <div class="test-step-list">
        ${g.map(m=>{let f=m.status==="Succeeded"?"is-pass":m.status==="Running"?"is-run":m.status==="Failed"?"is-fail":"is-pending",v=m.status==="Succeeded"?"✓":m.status==="Running"?"⟳":m.status==="Failed"?"✕":"○",A="";if(m.actualDurationMs)A=`${(m.actualDurationMs/1e3).toFixed(1)}s${m.exitCode!==null&&m.exitCode!==void 0&&m.exitCode!==0?` · exit=${m.exitCode}`:""}`;else if(m.status==="Running"){let N=m.estimatedDurationMs?` / 预计 ~${Ke(m.estimatedDurationMs)}`:"";A=`<span data-live-since="${a(e.currentStepStartedAtUtc||e.startedAtUtc||"")}" data-live-suffix="${a(N)}">进行中${a(N)}</span>`}else m.estimatedDurationMs?A=`预计 ~${Ke(m.estimatedDurationMs)}`:A=m.status==="Skipped"?"已跳过":"待执行";return`
            <div class="test-step-item ${f}" title="${a(m.command)}">
              <span>${v} [${m.index}] <strong>${a(m.shortLabel)}</strong> <span class="text-faint mono">${a(m.command)}</span></span>
              <span class="test-progress-meta">${A}</span>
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
      `:"",c=e.status==="Running"&&e.estimatedRemainingMs?` · 约剩 ${Ke(e.estimatedRemainingMs)}`:e.status==="Queued"&&e.estimatedRemainingMs?` · 预计等待 ~${Ke(e.estimatedRemainingMs)}`:"";return`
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
  `}function eo(e,t,n,s){if(!e?.detail?.task)throw new Error("工单详情数据不完整");let{detail:o,sessionOpenHint:i}=e,r=o.task,d=document.getElementById("detailBody"),g=r.status==="Waiting"&&r.waitKind==="WorkflowApproval",u=r.status==="Waiting"&&r.waitKind==="HumanAction",c=r.status==="Waiting"&&r.waitKind==="UserPaused",m=document.getElementById("detailId");m.textContent=`#${r.id}`,m.className=`task-key task-key-lg ${r.status==="Failed"?"task-key-err":r.status==="PlanReady"||g||u?"task-key-warn":""}`,m.onclick=()=>Ne(`#${r.id}`,"已复制工单编号");let f=document.getElementById("detailRevision");if(f){let S=r.revision??1;f.textContent=`r${S}`,f.title=`工单乐观并发修订号 r${S}`}let v=document.getElementById("detailStatus");v.textContent=Gn(r.status,r.waitKind),v.className=`status-badge st-${c?"UserPaused":u?"HumanAction":r.status}`,document.getElementById("detailTitle").textContent=r.title;let A=Y.mountedTaskId===r.id&&!!d.querySelector("#detailSlotTop");if(!A){gn(),Y.lastRenderedHumanSlotKey="",Y.mountedTaskId=r.id,d.innerHTML=`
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
    `;let S=Y.commitInspectCache.get(r.id);if(S){let O=document.getElementById("commitInspectArea");if(O)try{O.innerHTML=Cs(S)}catch{Y.commitInspectCache.delete(r.id)}}try{pr(r.id,t,n)}catch(O){throw Y.mountedTaskId=null,O}}let N=d.scrollTop,T=document.getElementById("detailMsgList"),L=T.scrollTop;try{As(e,t,n,s,i)}catch(S){throw A||(Y.mountedTaskId=null),S}d.scrollTop=N,T.scrollTop=L,document.getElementById("detailDrawer").classList.contains("hidden")&&Re("detailDrawer")}function As(e,t,n,s,o){let{detail:i,liveSessionState:r,waiterConnected:d,collabWaiterConnected:g,mergeWaiterConnected:u,pendingMergeRetry:c,isStaleSession:m,sessionActivity:f}=e,v=i.task,A=Array.isArray(i.subtasks)?i.subtasks:[],N=Array.isArray(i.prerequisites)?i.prerequisites:[],T=Array.isArray(i.dependents)?i.dependents:[],L=Array.isArray(i.events)?i.events:[],E=Array.isArray(i.messages)?i.messages:[],S=Array.isArray(i.tags)?i.tags:[],O=Array.isArray(i.stageSpans)?i.stageSpans:[],I=Array.isArray(i.attachments)?i.attachments:[],M=Array.isArray(i.workspaceFiles)?i.workspaceFiles:[],P=Array.isArray(s.schedules)?s.schedules:[],h=v.executionMode==="Manual",H=v.status==="Waiting"&&v.waitKind==="HumanAction",F=v.executionMode==="Workflow"||!!(v.workflowId||v.workflowRunId),z=v.status==="Waiting"&&v.waitKind==="WorkflowApproval",K=v.status==="Waiting"&&v.waitKind==="UserPaused",$=v.workflowRunId?Y.workflowRunCache.get(v.workflowRunId):void 0,B=Array.isArray($?.executions)?$.executions:[],D=(B.find(ce=>ce.stepId===$?.run?.currentStepId)||B[B.length-1])?.stepKind,y=F&&($?.run?.status==="WaitingVerify"||f?.kind==="WaitingTest"||D==="Verify"),W=F&&(z||y||$?.run?.status==="WaitingApproval"||D==="Deliver"||D==="Approval"||v.status==="Running"&&!v.sessionId),l=W||K?void 0:r,p=W||K||h?!1:m,w=(W||K||h)&&f&&(f.kind==="SuspectedStale"||f.kind==="SessionNotFound")?void 0:f,U=[];if(["Done","Cancelled"].includes(v.status)||U.push('<button type="button" class="btn btn-sm" id="actEdit">编辑工单</button>'),v.status==="Draft"&&U.push('<button type="button" class="btn btn-primary btn-sm" id="actPublish">发布工单</button>'),v.status==="Queued"&&!h){let ce=N.filter(At=>At.status!=="Done"&&At.status!=="Cancelled"),ut=ce.length>0,Ot=!!s.hibernateActive,kt=Ot?"当前仓库处于休眠冻结中，请先在顶栏点击「恢复全部」后再启动工单":ut?`前置依赖 ${ce.map(At=>`#${At.taskId}`).join("、")} 尚未完成`:"忽略暂停派发开关，在槽位不满时立即开始执行此工单";U.push(`<button type="button" class="btn btn-primary btn-sm" id="actStartNow" ${ut||Ot?"disabled":""} title="${a(kt)}">▶ 立即开始执行</button>`)}v.status==="Waiting"&&!z&&!K&&!H&&U.push('<button type="button" class="btn btn-warn btn-sm" id="actForceWake">⚡ 强制唤醒会话</button>'),!F&&!h&&v.dispatchMode==="WakeBoundSession"&&["Draft","Blocked","Queued","Failed"].includes(v.status)&&U.push('<button type="button" class="btn btn-sm" id="actSwitchNew">改由新会话启动</button>'),!F&&!h&&v.status==="PlanReady"&&U.push('<button type="button" class="btn btn-success btn-sm" id="actApprove">✓ 批准方案并开干</button>'),!F&&!h&&v.executionMode!=="ExternalSession"&&["Running","Waiting","Failed"].includes(v.status)&&U.push(`<button type="button" class="btn btn-sm" id="actMerge">${v.autoMerge?"手动送入合并队列":"手动标记分支交付"}</button>`),!F&&!h&&["Running","Planning","PlanReady","Waiting","MergeQueued","Failed"].includes(v.status)&&U.push('<button type="button" class="btn btn-success btn-sm" id="actComplete">标记已完成</button>');let V=!W&&!h&&v.executionMode!=="ExternalSession"&&["Running","Planning"].includes(v.status)&&!v.sessionId,b=l==="NotFound";if(!W&&!h&&v.executionMode!=="ExternalSession"&&["Running","Planning","Waiting"].includes(v.status)&&(p||V||b)&&U.push('<button type="button" class="btn btn-warn btn-sm" id="actRequeue">↻ 重置回排队</button>'),v.status==="Failed"||v.status==="Cancelled")if(F&&v.workflowRunId){let ce=Y.workflowRetryModeByTask.get(v.id)||"ResumeFailedStep";U.push(`
        <span class="wf-retry-group">
          <select id="wfRetryMode" class="inline-select" title="选择工作流重试模式">
            <option value="ResumeFailedStep" ${ce==="ResumeFailedStep"?"selected":""}>断点续跑失败步骤 (ResumeFailedStep)</option>
            <option value="RestartWorkflow" ${ce==="RestartWorkflow"?"selected":""}>从头重跑整条工作流 (RestartWorkflow)</option>
          </select>
          <button type="button" class="btn btn-primary btn-sm" id="actRetry">↻ 重试工作流</button>
        </span>
      `)}else U.push('<button type="button" class="btn btn-primary btn-sm" id="actRetry">↻ 重新激活</button>');F&&!["Done","Cancelled"].includes(v.status)&&U.push('<button type="button" class="btn btn-danger btn-sm" id="actWorkflowAbort" title="中止工作流运行并撤销该工单（保留现场与日志）">⛔ 强制中止工作流</button>'),U.push('<button type="button" class="btn btn-sm" id="actOpenStorageDir" title="在系统文件管理器中打开此工单的文件空间目录">📂 打开文件空间</button>'),U.push('<button type="button" class="btn btn-sm" id="actCreateSub">+ 派发子单</button>');let x=A.length>0;v.isArchived?(U.push('<button type="button" class="btn btn-sm" id="actUnarchive">📤 取消归档</button>'),x&&U.push(`<button type="button" class="btn btn-sm" id="actUnarchiveTree">📤 恢复含子单(${A.length})</button>`)):(U.push('<button type="button" class="btn btn-sm" id="actArchive">📦 归档</button>'),x&&U.push(`<button type="button" class="btn btn-sm" id="actArchiveTree">📦 归档含子单(${A.length})</button>`));let _=[];v.isArchived&&_.push(`<div class="banner banner-warn">📦 该工单已于 ${De(v.archivedAtUtc)} 归档（已收纳到归档箱，可随时点击上方“取消归档”恢复）。</div>`);let Q=v.status==="Failed"||v.lastError?Kn(v.lastError,L):null;v.status==="Failed"&&Q?.isTransientNetwork&&_.push(`<div class="banner banner-warn">🌐 <strong>${a(Q.label)}（区别于代码冲突/验证失败）</strong>：${a(Q.hint)}</div>`),c&&_.push('<div class="banner banner-warn">⏳ 合并/变基验证失败，修复指令已投递回原会话等待接取。</div>');let se=P.filter(ce=>ce.hasOverlapWarning&&ce.lastTaskId===v.id);for(let ce of se)_.push(`<div class="banner banner-err">⚠ ${a(ce.overlapWarningMessage||`该工单尚未完成，已阻塞定时任务「${ce.name}」创建新工单。`)}</div>`);V?_.push('<div class="banner banner-err">⚠ 该工单处于执行中但未绑定有效会话（可能因服务重启或派发中断导致），可点击上方“↻ 重置回排队”或等待自动巡检恢复。</div>'):b?_.push('<div class="banner banner-err">⚠ 检测到该工单关联会话在远端已不存在，可点击上方“↻ 重置回排队”重新拉起会话（原会话记录将保留供归档）。</div>'):p&&_.push('<div class="banner banner-err">⚠ 检测到该工单关联会话已持续空闲，疑似等待人工确认或忘记提交交付，请打开会话查看或点击“↻ 重置回排队”。</div>'),i.unreadMessageCount>0&&!g&&_.push(`<div class="banner banner-warn">✉ 当前有 ${i.unreadMessageCount} 条未读信箱消息（将在目标会话调用看板工具或交卷前送达）。</div>`);let j=s.activeMerge&&s.activeMerge.taskId===v.id?s.activeMerge:null,te=v.status==="MergeQueued"||j?Xa(j,s.mergeQueueEntry):"",J=Za(e.latestTestRun);document.getElementById("detailSlotTop").innerHTML=`
    <div class="action-bar">${U.join("")}</div>
    ${_.join("")}
    ${te}
    ${J}
  `,es(e,t,n,s,o),Dt(e,t,n,s,o),Rn(e,t,n),Kt(e,t,n);let ae=S.length?S.map(ce=>`<span class="tag tag-custom" style="border-color:${a(ce.color)};color:${a(ce.color)};">${a(ce.name)}</span>`).join(" "):'<span class="text-muted">未打标签</span>',pe=i.parentTask?`<button type="button" class="link-chip" data-jump-task="${i.parentTask.id}">↑ #${i.parentTask.id} [${a(nt[i.parentTask.status]||i.parentTask.status)}] ${a(i.parentTask.title)}</button>`:'<span class="text-muted">顶层工单</span>',G=v.status==="Waiting"?K?`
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
          `:H?`
              <div class="kv-k">人工参与</div>
              <div>
                <strong>👤 等待人工处理并确认完成</strong>（不占 AI 并发槽，AI 禁止自动完单）
              </div>
            `:`
            <div class="kv-k">协作等待</div>
            <div>
              目标：${v.waitingForTaskIds?.length?v.waitingForTaskIds.map(ce=>`#${ce}`).join(", "):"等待信箱消息"}（${a(v.waitMode||"All")}）<br/>
              倒计时：<strong>${a(Yn(v.waitTimeoutAtUtc))}</strong>（监听：${g?"在线":"离线"}）
              ${v.waitReason?`<br/>原因：${a(v.waitReason)}`:""}
            </div>
          `:"",X=v.scheduledTaskId?P.find(ce=>ce.id===v.scheduledTaskId):null,re=v.scheduledTaskId?`
      <div class="kv-k">来源定时</div>
      <div>
        <span class="tag tag-schedule">⏱ ${a(X?`${X.name} (#${X.id})`:`定时任务 #${v.scheduledTaskId}`)}</span>
        ${v.scheduledIssueKey?`<span class="tag tag-parent">问题类型：${a(v.scheduledIssueKey)}</span>`:""}
        ${Oa(X)}
      </div>
    `:"",Z=v.status==="MergeQueued"?`<div class="kv-k">合入回告</div><div>${u?'<span class="tag tag-hash">原会话在线等待合入结果</span>':'<span class="text-muted">合并完成后将自动同步原会话状态</span>'}</div>`:"",oe=Array.from(new Set([...v.sessionIds||[],...v.sessionId?[v.sessionId]:[]].filter(Boolean))),ee=oe.length>1?`<div class="text-muted" style="margin-top:4px;">共关联 ${oe.length} 个会话（归档时将一并归档）：${oe.map(ce=>`<code>${a(ce)}</code>`).join("、")}</div>`:"",ue=Wa(O),ie=i.storageDirPath||"",de=["Done","Cancelled"].includes(v.status),ke=!de&&!v.isArchived,we=v.walkthroughDocPath?M.find(ce=>ce.relativePath.toLowerCase()===v.walkthroughDocPath.toLowerCase()):M.find(ce=>ce.role==="walkthrough"),he=v.planDocPath?M.find(ce=>ce.relativePath.toLowerCase()===v.planDocPath.toLowerCase()):M.find(ce=>ce.role==="plan"),Se=i.governance,Ie=A.some(ce=>ce.status!=="Cancelled"),He=Se?.parentAuditRoundCount??0,Ge=Se?.latestParentAuditVerdict==="Passed"&&!Se?.parentAuditStale,Pe=Se?.latestParentAuditReportPath||null,$e=Ie&&!!(Se?.requireParentAuditRound||He>0)?`
      <div class="section">
        <div class="wt-banner-card ${Ge?"wt-ready":"wt-missing"}">
          <div style="min-width:0;flex:1;">
            <div style="font-weight:600;font-size:13px;">
              ${Ge?`✅ 父单独立审计已达成共识（第 ${He} 轮）`:He>0?Se?.parentAuditStale?`⚠️ 第 ${He} 轮独立审计已过期（出现新改动，须派新独立子代理重审）`:`🔄 第 ${He} 轮独立审计未达成共识（${a(Se?.latestParentAuditVerdict||"Pending")}，待修正并重审）`:"🛡️ 收尾前需完成独立子代理审计轮次（达成共识前禁止关闭）"}
            </div>
            <div class="text-muted mono" style="font-size:11.5px;margin-top:2px;">
              ${Se?.latestParentAuditorId?`最新审查：${a(Se.latestParentAuditorId)}${Pe?` · ${a(Pe)}`:""}`:"须派遣独立子代理审查完整改动并清理技术债与不干净的程序边界。"}
            </div>
          </div>
          <div class="action-bar">
            ${Pe?'<button type="button" class="btn btn-xs" id="detailReadParentAuditBtn">📖 阅读审计报告</button>':""}
            ${!de&&!v.isArchived&&!Ge?'<button type="button" class="btn btn-primary btn-xs" id="detailApproveParentAuditBtn">👤 人工确认审计通过</button>':""}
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
    `:"",q=M.filter(ce=>!ce.isImage),ne=q.length>0?`
      <div class="ws-file-list">
        ${q.map(ce=>{let ut=ce.role==="walkthrough"?'<span class="tag tag-hash">Walkthrough</span>':ce.role==="plan"?'<span class="tag tag-warn">方案</span>':ce.isMarkdown?'<span class="tag">MD</span>':ce.isText?'<span class="tag">文本</span>':'<span class="tag">文件</span>',Ot=ce.sizeBytes<1024?`${ce.sizeBytes} B`:`${(ce.sizeBytes/1024).toFixed(1)} KB`;return`
            <div class="ws-file-row">
              <div class="ws-file-main" data-ws-open="${a(ce.relativePath)}" data-ws-istext="${ce.isText?"1":"0"}" title="${a(ce.storagePath)}">
                ${ut}
                <span class="ws-file-path">${a(ce.relativePath)}</span>
                <span class="text-faint mono" style="font-size:11px;flex-shrink:0;">${Ot}</span>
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
    `:"",ve=I.filter(ce=>ce.isImage),ge=M.filter(ce=>ce.isImage&&!ve.some(ut=>ut.id===ce.attachmentId)),Le=I.filter(ce=>!ce.isImage&&!M.some(ut=>ut.attachmentId===ce.id)),je=[...ve,...Le],at=je.length>0?Ts(je,t,{canDelete:ke}):"",Qt=ge.length>0?`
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
    `:"",ct=Math.max(M.length,I.length),Vn=ct===0?`<div class="text-muted" style="font-size:12px;">${ke?"暂无文档或附件，可点击右上角“新建文档”或拖拽图片/文件到此处（文档内可用相对路径引用图片，归档后依然可查看）":"该工单存储空间内暂无文档或附件"}</div>`:"",ye=v.contextRefs||[],fe=v.excludedScopes||[],xe=v.changedFiles||[],Be=i.parentContext,Qe=!!Be?.sharedContextDocRelativePath||ye.length>0||fe.length>0?`
      <div class="section">
        <div class="section-head">
          <h3>上下文复用包</h3>
          ${Be?.sharedContextDocRelativePath?`<button type="button" class="btn btn-xs" id="detailReadParentContextBtn">📖 父单底稿（#${Be.parentTaskId}/${a(Be.sharedContextDocRelativePath)}）</button>`:""}
        </div>
        <div class="kv">
          ${Be?.sharedContextDocRelativePath?`<div class="kv-k">继承父单底稿</div><div class="mono">#${Be.parentTaskId} / ${a(Be.sharedContextDocRelativePath)}${Be.sharedContextTotalBytes?` <span class="text-muted">（${(Be.sharedContextTotalBytes/1024).toFixed(1)} KB${Be.sharedContextTruncated?"，派发时截取前段":""}）</span>`:""}</div>`:""}
          ${ye.length>0?`<div class="kv-k">代码锚点（${ye.length}）</div><div class="mono" style="white-space:pre-wrap;font-size:12px;">${ye.map(ce=>a(ce)).join(`
`)}</div>`:""}
          ${fe.length>0?`<div class="kv-k">已排除区域</div><div class="tag-row">${fe.map(ce=>`<span class="tag">${a(ce)}</span>`).join("")}</div>`:""}
        </div>
      </div>
    `:"",Ve=xe.length>0?`<div class="kv-k">实际改动文件（${xe.length}）</div><div class="mono" style="white-space:pre-wrap;font-size:12px;max-height:140px;overflow:auto;">${xe.map(ce=>a(ce)).join(`
`)}</div>`:"";document.getElementById("detailSlotInfo").innerHTML=`
    ${Ae}
    ${$e}
    ${h?"":`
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
      ${ie?`
        <div class="ws-dir-bar">
          <span class="mono text-muted" style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;" title="${a(ie)}">📁 ${a(ie)}</span>
          <div class="action-bar" style="flex-shrink:0;">
            <button type="button" class="btn btn-primary btn-xs" id="detailOpenStorageDirBtn" title="在系统文件管理器中打开工单文件空间">📂 打开文件空间</button>
            <button type="button" class="btn btn-xs" id="detailCopyStorageDirBtn">📋 复制目录</button>
          </div>
        </div>
      `:""}
      ${ne}
      <div id="detailTaskAttGallery">${at}</div>
      ${Qt}
      ${Vn}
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
        <div class="kv-k">模式 / 交付</div><div>${v.executionMode==="Manual"?"👤 人工参与（不自动调度 AI · 需人工确认完成）":`${v.executionMode==="PlanOnly"?"仅制定方案":v.executionMode==="ExternalSession"?"绑定现有会话":v.executionMode==="Workflow"?`工作流编排（${a(vt(v.workflowId)||v.workflowId||"默认")}）`:"自动开发"} · ${v.autoMerge?"验证合入主干":"仅分支交付"}`} · P${v.priority}${h?"":` · ${v.requireWalkthrough?"要求 Walkthrough":"不要求 Walkthrough"}`}</div>
        <div class="kv-k">${h?"协助环境":"环境 / 模型"}</div><div>${h?v.sessionId?`${a(v.adapterName)} / <strong>${a(v.model)}</strong>`:'<span class="text-muted">按需手动拉起 AI 协助会话</span>':`${a(v.adapterName)} / <strong>${a(v.model)}</strong>${Ha(v.modelSource)} · 验证：${a(v.verifyPreset)}`}</div>
        <div class="kv-k">派发方式</div><div>${v.dispatchMode==="WakeBoundSession"?`唤醒原会话（${d?"在线":"离线"}）`:"新开会话"}</div>
        ${Z}
        ${G}
        <div class="kv-k">关联会话</div>
        <div class="mono">
          ${a(v.sessionTitle||"-")}${l?` [${a(l)}]`:""}${Fa(w)}<br/>
          ${w?.lastUpdateTimeUtc?`<span class="text-muted">最近活跃：${a(De(w.lastUpdateTimeUtc))}</span><br/>`:""}
          ${o?`${a(o)} <button type="button" class="btn btn-xs" id="copySessionBtn">复制</button>`:"-"}
          ${ee}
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
        ${v.lastError?`<div class="kv-k">${Q?.isTransientNetwork?"网络故障说明":"最近异常"}</div><div style="color:${Q?.isTransientNetwork?"var(--warn)":"var(--err)"};white-space:pre-wrap;">${Q?`<span class="tag ${Q.isTransientNetwork?"tag-warn":"tag-err"}">${a(Q.label)}</span> `:""}${a(v.lastError)}</div>`:""}
      </div>
    </div>
    ${ue}
  `,Y.currentTaskRevisionById.set(v.id,v.revision??1),Ls(v,t),document.getElementById("detailMsgHeading").textContent=`工单信箱 / 紧急协调消息（${E.length}）`,document.getElementById("detailMsgAckWrap").innerHTML=E.some(ce=>!ce.ackedAtUtc)?'<button type="button" class="btn btn-sm" id="actAckMsgs">全部标为已确认</button>':"";let be=document.getElementById("detailMsgList"),Me=[];be.innerHTML=E.length>0?E.map(ce=>{let ut=ce.senderRole==="User"?"用户":ce.fromTaskId?`工单 #${ce.fromTaskId}`:ce.senderRole,Ot=ce.ackedAtUtc?'<span class="tag tag-hash">已确认</span>':ce.readAtUtc?'<span class="tag">已送达</span>':'<span class="tag tag-warn">未读</span>',kt=ce.attachments||[];kt.length>0&&Me.push(...kt);let At=kt.length>0?`<div class="msg-attachments">${Ts(kt,t,{canDelete:!1,compact:!0})}</div>`:"",rn=ce.content?`<div class="msg-body">${a(ce.content)}</div>`:kt.length>0?"":'<div class="msg-body text-muted">（空消息）</div>';return`
          <div class="msg-item ${ce.readAtUtc?"":"msg-unread"}">
            <div class="msg-head">
              <span><strong>${a(ut)}</strong> · <span class="tag">${a(da[ce.kind]||ce.kind)}</span> ${Ot}</span>
              <span class="text-muted">${De(ce.createdAtUtc)}</span>
            </div>
            ${rn}
            ${At}
          </div>
        `}).join(""):'<div class="text-muted">暂无工单信箱消息</div>',Me.length>0&&mn(be,Me,t);let tt=new Map(s.allTasksById);for(let ce of A)tt.set(ce.id,ce);let Ue=A.filter(ce=>!ce.isArchived),_e=A.filter(ce=>ce.isArchived),Lt=i.subtaskProgress||ss(A),Sn=as(Lt,"detail"),ea=ce=>{if(ce.length===0)return'<span class="text-muted">暂无活跃子工单</span>';let ut=La(ce,tt),Ot=ut.hasInternalDeps&&ut.waveCount>1,kt=new Map;for(let $t of ut.nodes)kt.set($t.waveIndex,(kt.get($t.waveIndex)||0)+1);let At=-1,rn=[];ut.hasCycle&&rn.push('<div class="banner banner-err">⚠ 子单存在依赖环，已兜底排到末尾。</div>');for(let $t of ut.nodes){if(Ot&&$t.waveIndex!==At){At=$t.waveIndex;let ln=kt.get($t.waveIndex)||1,Bi=$t.inCycle?"依赖环兜底":`第 ${$t.waveIndex+1} 批${ln>1?` · 可并行 ×${ln}`:""}`;rn.push(`<div class="wave-group-head"><span class="wave-pill">${a(Bi)}</span></div>`)}let St=$t.task,Ii=[...$t.inSiblingDeps.map(ln=>Ps(ln,tt,!1)),...$t.externalDeps.map(ln=>Ps(ln,tt,!0))].join("");rn.push(`
        <div class="subtask-row" data-jump-task="${St.id}">
          <span class="task-key task-key-sm">#${St.id}</span>
          <span class="status-badge st-${a(St.status)}">${a(nt[St.status]||St.status)}</span>
          <span style="flex:1;min-width:120px;">${a(St.title)}</span>
          ${Ii}
          ${St.mergedCommitHash?`<span class="tag tag-hash">${a(ft(St.mergedCommitHash))}</span>`:""}
          ${!St.mergedCommitHash&&St.deliveredBranchHash?`<span class="tag tag-branch">分支@${a(ft(St.deliveredBranchHash))}</span>`:""}
        </div>
      `)}return rn.join("")},ta=Y.archivedSubtasksExpandedByParent.has(v.id),Si=_e.length>0?`
      <button type="button" class="col-subhead col-subhead-sep col-subhead-toggle" id="toggleArchivedSubsBtn">
        <span>📦 已归档子单 (${_e.length})</span>
        <span>${ta?"▾":"▸"}</span>
      </button>
      ${ta?`<div class="stack-sm">${ea(_e)}</div>`:""}
    `:"",xi=N.length?N.map(ce=>`
        <div class="subtask-row" data-jump-task="${ce.taskId}">
          <span class="task-key task-key-sm">#${ce.taskId}</span>
          <span class="status-badge st-${a(ce.status)}">${a(nt[ce.status]||ce.status)}</span>
          <span>${a(ce.title)}</span>
          ${ce.mergedCommitHash?`<span class="tag tag-hash">${a(ft(ce.mergedCommitHash))}</span>`:""}
        </div>
      `).join(""):'<span class="text-muted">无前置任务</span>',Ti=T.length?T.map(ce=>`<button type="button" class="link-chip" data-jump-task="${ce.id}">#${ce.id} ${a(ce.title)}</button>`).join(" "):'<span class="text-muted">无下游任务</span>';document.getElementById("detailSlotRelations").innerHTML=`
    <div class="section">
      <div class="section-head">
        <h3>子工单（活跃 ${Ue.length}${_e.length>0?` · 已归档 ${_e.length}`:""}）</h3>
        <span class="text-faint">按前置依赖拓扑排序</span>
      </div>
      ${Sn}
      <div class="stack-sm">${ea(Ue)}</div>
      ${Si}
      <h3 style="margin-top:11px;">前置依赖</h3>
      <div class="stack-sm">${xi}</div>
      <h3 style="margin-top:11px;">下游依赖</h3>
      <div class="action-bar">${Ti}</div>
    </div>
  `;let na=v.status!=="Done"&&v.status!=="Cancelled",gs=document.getElementById("detailSlotCancel");na&&!gs.querySelector("#actCancel")?gs.innerHTML=`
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
    `:na||(gs.innerHTML="");let Mi=L.slice().reverse().map(ce=>`
    <div class="event-item">
      <div class="event-time">${De(ce.createdAtUtc)} · ${a(ce.kind)}</div>
      <div>${a(ce.message)}</div>
      ${ce.detail?`<pre class="event-detail">${a(ce.detail)}</pre>`:""}
    </div>
  `).join("");document.getElementById("detailSlotEvents").innerHTML=`
    <div class="section">
      <h3>事件记录（最近 ${L.length} 条）</h3>
      <div>${Mi}</div>
    </div>
  `,fr(v,o,t,n,e,s),Ka(e,t,ce=>{ce?As(e,t,n,s,o):(es(e,t,n,s,o),Dt(e,t,n,s,o),Rn(e,t,n),Kt(e,t,n))})}function pr(e,t,n){let s=document.getElementById("actInspectCommits");s&&(s.onclick=()=>{(async()=>{let N=document.getElementById("commitInspectArea");N.textContent="正在读取 Git 提交信息...";try{let T=await t.inspectCommits(e),L=Cs(T);Y.commitInspectCache.set(e,T),N.innerHTML=L}catch(T){N.innerHTML=`<div class="banner banner-err">${a(T.message)}</div>`}})()});let o=document.getElementById("sendMsgForm"),i=document.getElementById("msgComposerWrap"),r=document.getElementById("msgPendingAtts"),d=document.getElementById("msgContent"),g=document.getElementById("msgAddImgBtn"),u=document.getElementById("msgAddFileBtn"),c=document.getElementById("msgAttImageInput"),m=document.getElementById("msgAttFileInput"),f=()=>Y.pendingMsgAttachmentsByTask.get(e)||[],v=()=>{if(!r)return;let N=f();r.classList.toggle("hidden",N.length===0&&Y.msgUploadingCount===0);let T=Y.msgUploadingCount>0?`<span class="tag tag-wait">⏳ 正在上传 ${Y.msgUploadingCount} 个附件...</span>`:"";r.innerHTML=Zn(N,t)+T,mn(r,N,t,{onRemovePending:async L=>{let E=f().filter(S=>S.id!==L.id);Y.pendingMsgAttachmentsByTask.set(e,E),v(),await t.deleteAttachment(L.id).catch(()=>{})}})},A=async N=>{if(N.length!==0){Y.msgUploadingCount+=N.length,v();try{let T=f(),L=await Ln(N,t,{maxCount:10,currentCount:T.length});L.length>0&&(Y.pendingMsgAttachmentsByTask.set(e,[...T,...L]),R(`已附加 ${L.length} 个文件，点击发送即可发出`))}catch(T){R(`附件上传失败：${T.message}`)}finally{Y.msgUploadingCount=Math.max(0,Y.msgUploadingCount-N.length),v()}}};v(),g&&c&&(g.onclick=()=>{c.value="",c.click()},c.onchange=()=>{let N=c.files?Array.from(c.files):[];N.length>0&&A(N)}),u&&m&&(u.onclick=()=>{m.value="",m.click()},m.onchange=()=>{let N=m.files?Array.from(m.files):[];N.length>0&&A(N)}),i&&_t(i,N=>{A(N)}),d&&d.addEventListener("paste",N=>{let T=fn(N.clipboardData);T.length>0&&(N.preventDefault(),A(T))}),Na(e,t,n),o&&(o.onsubmit=N=>{N.preventDefault(),(async()=>{try{if(Y.msgUploadingCount>0){R("请等待附件上传完成后再发送");return}let T=document.getElementById("msgKind").value,L=document.getElementById("msgContent"),E=L.value.trim(),S=f();if(!E&&S.length===0){R("请输入消息内容或添加图片/文件附件");return}await t.sendMessage(e,E,T,S.map(O=>O.id)),L.value="",Y.pendingMsgAttachmentsByTask.delete(e),v(),R(S.length>0?`已发送消息（含 ${S.length} 个附件）`:"已写入工单信箱"),await n.onRefresh()}catch(T){R(`发送失败：${T.message}`)}})()})}function fr(e,t,n,s,o,i){let r=(D,y)=>{let W=document.getElementById(D);W&&(W.onclick=()=>{y().catch(l=>R(l.message))})},d=document.getElementById("actEdit");d&&(d.onclick=()=>s.onEditTask(e,o.detail.attachments||[]));let g=document.getElementById("detailTaskAttSection"),u=document.getElementById("detailTaskAttGallery"),c=o.detail.attachments||[];u&&c.length>0&&mn(u,c,n,{onDelete:async D=>{await n.deleteAttachment(D.id),R(`已移除附件：${D.fileName}`),await s.onRefresh()}});let f=!["Done","Cancelled"].includes(e.status)&&!e.isArchived,v=o.detail.workspaceFiles||[],A=e.walkthroughDocPath?v.find(D=>D.relativePath.toLowerCase()===e.walkthroughDocPath.toLowerCase()):v.find(D=>D.role==="walkthrough"),N=e.planDocPath?v.find(D=>D.relativePath.toLowerCase()===e.planDocPath.toLowerCase()):v.find(D=>D.role==="plan");document.querySelectorAll("#detailSlotTop [data-open-test-log]").forEach(D=>{D.onclick=()=>{let y=D.dataset.openTestLog;y&&s.onOpenTestLogFile(y)}});let T=document.getElementById("detailOpenTaskLogsBtn");T&&(T.onclick=()=>s.onOpenTaskLogs(e.id));let L=async()=>{let D=await n.openTaskStorageFolder(e.id);R(D.message||`已打开工单 #${e.id} 文件空间`)};r("actOpenStorageDir",L),r("detailOpenStorageDirBtn",L);let E=document.getElementById("detailCopyStorageDirBtn");E&&o.detail.storageDirPath&&(E.onclick=()=>Ne(o.detail.storageDirPath,"已复制工单存储空间目录"));let S=document.getElementById("detailReadWalkthroughBtn");S&&A&&(S.onclick=()=>s.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:A.relativePath,mode:"preview",readOnly:!f,onSaved:s.onRefresh}));let O=document.getElementById("detailEditWalkthroughBtn");O&&(O.onclick=()=>s.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:A?.relativePath||e.walkthroughDocPath||"walkthrough.md",mode:"edit",readOnly:!1,defaultMarkAsWalkthrough:!0,initialTemplate:"walkthrough",onSaved:s.onRefresh}));let I=o.detail.governance?.latestParentAuditReportPath||null,M=document.getElementById("detailReadParentAuditBtn");M&&I&&(M.onclick=()=>s.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:I,mode:"preview",readOnly:!0}));let P=document.getElementById("detailApproveParentAuditBtn");P&&(P.onclick=()=>{(async()=>{if(await Fe(`确认由人工签发父单 #${e.id} 的独立审计通过结论吗？（确认后将允许执行收尾关闭）`,"确认父单审计通过","确认通过")){P.disabled=!0;try{await n.recordParentAudit(e.id,{verdict:"Passed",auditorId:`user:ui-${Date.now()}`,summary:"人工在看板确认父单独立审计通过"}),R(`已记录父单 #${e.id} 审计通过`),await s.onRefresh()}catch(y){R(`记录父单审计失败：${y.message}`),P.disabled=!1}}})()});let h=document.getElementById("detailReadPlanBtn");h&&N&&(h.onclick=()=>s.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:N.relativePath,mode:"preview",readOnly:!f,onSaved:s.onRefresh}));let H=document.getElementById("detailReadParentContextBtn"),F=o.detail.parentContext;H&&F?.sharedContextDocRelativePath&&(H.onclick=()=>s.onOpenDocument({taskId:F.parentTaskId,taskTitle:F.parentTitle,relativePath:F.sharedContextDocRelativePath,mode:"preview",readOnly:!0}));let z=document.getElementById("detailNewDocBtn");if(z&&(z.onclick=()=>s.onOpenDocument({taskId:e.id,taskTitle:e.title,mode:"edit",readOnly:!1,initialTemplate:"plan",onSaved:s.onRefresh})),g&&(g.querySelectorAll("[data-ws-open]").forEach(D=>{D.onclick=()=>{let y=D.dataset.wsOpen||"",W=D.dataset.wsIstext==="1";y&&(W?s.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:y,mode:"preview",readOnly:!f,onSaved:s.onRefresh}):n.downloadTaskFile(e.id,y).catch(l=>R(`下载失败：${l.message}`)))}}),g.querySelectorAll("[data-ws-preview]").forEach(D=>{D.onclick=()=>{let y=D.dataset.wsPreview||"";y&&s.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:y,mode:"preview",readOnly:!f,onSaved:s.onRefresh})}}),g.querySelectorAll("[data-ws-edit]").forEach(D=>{D.onclick=()=>{let y=D.dataset.wsEdit||"";y&&s.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:y,mode:"edit",readOnly:!1,onSaved:s.onRefresh})}}),g.querySelectorAll("[data-ws-open-img]").forEach(D=>{D.onclick=()=>{let y=D.dataset.wsOpenImg||"",W=v.find(l=>l.relativePath===y);!y||!W||n.getTaskFileUrl(e.id,y,W.mimeType).then(l=>{let p={id:W.attachmentId||`file:${e.id}:${y}`,taskId:e.id,ownerKind:"Task",fileName:W.fileName,mimeType:W.mimeType,sizeBytes:W.sizeBytes,isImage:!0,storagePath:W.storagePath,relativePath:W.relativePath,createdAtUtc:W.updatedAtUtc,downloadUrl:l};An(p,n,l)}).catch(l=>R(`预览图片失败：${l.message}`))}}),g.querySelectorAll("[data-ws-download]").forEach(D=>{D.onclick=()=>{let y=D.dataset.wsDownload||"";y&&n.downloadTaskFile(e.id,y).catch(W=>R(`下载失败：${W.message}`))}}),g.querySelectorAll("[data-ws-delete]").forEach(D=>{D.onclick=()=>{let y=D.dataset.wsDelete||"";y&&n.deleteTaskFile(e.id,y).then(()=>(R(`已删除文件：${y}`),s.onRefresh())).catch(W=>R(`删除失败：${W.message}`))}})),f&&g){let D=async w=>{if(w.length!==0)try{let U=await Ln(w,n,{taskId:e.id,maxCount:50,currentCount:c.length});U.length>0&&(R(`已为工单 #${e.id} 添加 ${U.length} 个附件`),await s.onRefresh())}catch(U){R(`上传附件失败：${U.message}`)}};_t(g,w=>{D(w)});let y=document.getElementById("detailAddImgBtn"),W=document.getElementById("detailAddFileBtn"),l=document.getElementById("detailAttImgInput"),p=document.getElementById("detailAttFileInput");y&&l&&(y.onclick=()=>{l.value="",l.click()},l.onchange=()=>{let w=l.files?Array.from(l.files):[];w.length>0&&D(w)}),W&&p&&(W.onclick=()=>{p.value="",p.click()},p.onchange=()=>{let w=p.files?Array.from(p.files):[];w.length>0&&D(w)})}let K=document.getElementById("actCreateSub");K&&(K.onclick=()=>s.onCreateSubtask(e.id));let $=document.getElementById("copySessionBtn");$&&($.onclick=()=>Ne(t,"已复制会话标识"));let B=document.getElementById("toggleArchivedSubsBtn");B&&(B.onclick=()=>{Y.archivedSubtasksExpandedByParent.has(e.id)?Y.archivedSubtasksExpandedByParent.delete(e.id):Y.archivedSubtasksExpandedByParent.add(e.id),As(o,n,s,i,t)}),document.getElementById("detailBody").querySelectorAll("[data-jump-task]").forEach(D=>{D.onclick=()=>s.onSelectTask(Number(D.dataset.jumpTask))}),document.getElementById("detailBody").querySelectorAll("[data-dep-jump]").forEach(D=>{D.onclick=y=>{y.stopPropagation(),s.onSelectTask(Number(D.dataset.depJump))}}),r("actPublish",async()=>{await n.publishTask(e.id),R(`工单 #${e.id} 已发布`),await s.onRefresh()}),r("actStartNow",async()=>{await n.startTaskNow(e.id),R(`工单 #${e.id} 已手动开始执行`),await s.onRefresh()}),r("actForceWake",async()=>{await n.forceWake(e.id,"用户从详情抽屉点击强制唤醒"),R(`工单 #${e.id} 已强制唤醒`),await s.onRefresh()}),r("actSwitchNew",async()=>{await n.switchToNewSession(e.id),R(`工单 #${e.id} 已改由新会话启动`),await s.onRefresh()}),r("actApprove",async()=>{try{await n.approvePlan(e.id,!0,{expectedRevision:e.revision,expectedPlanSha256:e.currentPlanSha256??void 0}),R(`工单 #${e.id} 已批准并开工`),await s.onRefresh()}catch(D){if(!await ht(D,{actionLabel:`批准工单 #${e.id} 方案`,onRefresh:()=>s.onRefresh()}))throw D}}),r("actMerge",async()=>{let D=await n.submitForMerge(e.id,"人工手动触发交付",!0);D?.blockedByMissingTestVerification||D?.blockedByUnreadMessages?R(String(D.message||"提交被门禁拦截，请先完成未读消息确认或托管测试验证"),{isError:!0}):R(e.autoMerge?`工单 #${e.id} 已进入合并队列`:`工单 #${e.id} 已标记分支交付完成`),await s.onRefresh()}),r("actComplete",async()=>{await n.completeTask(e.id,"人工确认完成"),R(`工单 #${e.id} 已标记完成`),await s.onRefresh()});let k=document.getElementById("wfRetryMode");k&&(k.onchange=()=>{Y.workflowRetryModeByTask.set(e.id,k.value)}),r("actRetry",async()=>{let D=k?.value||Y.workflowRetryModeByTask.get(e.id);await n.retryTask(e.id,D),R(`工单 #${e.id} 已重新激活${D?` (${D})`:""}`),await s.onRefresh()}),r("actWorkflowAbort",async()=>{await Fe(`确定强制中止工单 #${e.id} 的工作流运行并撤销当前工单吗？仅中止当前工单及其运行实例，下游依赖工单将保持阻塞（不会连带取消），并保留工作树与日志供排查。`,"强制中止工作流","确认中止",!0)&&(await n.cancelTask(e.id,"KeepDependentsBlocked",!1,"用户在详情抽屉强制中止工作流"),R(`工单 #${e.id} 工作流已中止并撤销（下游依赖保持阻塞）`),await s.onRefresh())}),r("actRequeue",async()=>{await n.requeueTask(e.id,"用户在详情抽屉点击重置回排队"),R(`工单 #${e.id} 已重置回排队，等待调度器重新派发`),await s.onRefresh()}),r("actArchive",async()=>{let D=await n.archiveTask(e.id,!0,!1);R(D.message||`工单 #${e.id} 已归档`),s.onCloseDrawer(),await s.onRefresh()}),r("actArchiveTree",async()=>{let D=await n.archiveTask(e.id,!0,!0);R(D.message||`工单 #${e.id} 及子单已归档`),s.onCloseDrawer(),await s.onRefresh()}),r("actUnarchive",async()=>{let D=await n.archiveTask(e.id,!1,!1);R(D.message||`工单 #${e.id} 已取消归档`),await s.onRefresh()}),r("actUnarchiveTree",async()=>{let D=await n.archiveTask(e.id,!1,!0);R(D.message||`工单 #${e.id} 及子单已取消归档`),await s.onRefresh()}),r("actCancel",async()=>{let D=document.getElementById("cancelPolicy").value,y=document.getElementById("cancelCleanWt").checked,W=await n.cancelTask(e.id,D,y),l=Array.isArray(W?.cancelled)?W.cancelled.length:Array.isArray(W?.cancelledIds)?W.cancelledIds.length:1;R(l>1?`工单 #${e.id} 及关联的 ${l-1} 条工单已撤销`:`工单 #${e.id} 已撤销`),await s.onRefresh()}),r("actAckMsgs",async()=>{await n.ackMessages(e.id),R("已全部标为已确认"),await s.onRefresh()})}var is=`# 改动总结（Walkthrough）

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
`,to=`# 实现方案（Plan）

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
`;function no(e){let t=document.getElementById("docViewerModal"),n=document.getElementById("docViewerTitle"),s=document.getElementById("docViewerSub"),o=document.getElementById("docViewerPathInput"),i=document.getElementById("docViewerFileSelect"),r=document.getElementById("docModePreviewBtn"),d=document.getElementById("docModeEditBtn"),g=document.getElementById("docInsertWtTplBtn"),u=document.getElementById("docInsertImgBtn"),c=document.getElementById("docInsertImgInput"),m=document.getElementById("docMarkPlanCb"),f=document.getElementById("docMarkWtCb"),v=document.getElementById("docRoleFlagsWrap"),A=document.getElementById("docPreviewPane"),N=document.getElementById("docEditorPane"),T=document.getElementById("docEditorTextarea"),L=document.getElementById("docSaveBtn"),E=document.getElementById("docCopyPathBtn"),S=document.getElementById("docDownloadBtn"),O=document.getElementById("closeDocViewerBtn"),I=0,M="",P=null,h="preview",H=!1,F=!1,z="",K="",$,B=()=>t.classList.contains("hidden")||H||h!=="edit"?!1:T.value!==K||o.value.trim()!==z,k=async(b,C)=>{if(i)try{let _=((await e.listTaskFiles(b)).files||[]).filter(Q=>Q.isText||Q.isMarkdown);if(i.innerHTML=['<option value="">已有文档快选...</option>',..._.map(Q=>`<option value="${a(Q.relativePath)}">${a(Q.relativePath)}</option>`)].join(""),C&&_.some(Q=>Q.relativePath.toLowerCase()===C.toLowerCase())){let Q=_.find(se=>se.relativePath.toLowerCase()===C.toLowerCase());i.value=Q?.relativePath||""}else i.value=""}catch{i.innerHTML='<option value="">已有文档快选...</option>'}},D=(b,C)=>{b.querySelectorAll("img[data-md-rel-img]").forEach(x=>{let _=x.dataset.mdRelImg||"";_&&e.getTaskFileUrl(C,_).then(Q=>{x.src=Q,x.style.cursor="zoom-in",x.onclick=()=>{let se={id:`file:${C}:${_}`,ownerKind:"Task",fileName:_.split("/").pop()||_,mimeType:"image/png",sizeBytes:0,isImage:!0,storagePath:_,createdAtUtc:"",downloadUrl:Q};An(se,e,Q)}}).catch(()=>{x.alt=`[图片未找到: ${_}]`})}),b.querySelectorAll("a[data-md-rel-link]").forEach(x=>{x.onclick=_=>{_.preventDefault();let Q=x.dataset.mdRelLink||"";if(!Q)return;let se=Q.toLowerCase();/\.(md|markdown|txt|json|yaml|yml|xml|csv|cs|ts|js|css|log|sh|ps1)$/i.test(se)?U({taskId:C,taskTitle:M,relativePath:Q,mode:"preview",readOnly:H,onSaved:$}):e.downloadTaskFile(C,Q).catch(te=>R(`下载失败：${te.message}`))}})},y=()=>{let b=(o.value||P?.relativePath||"").trim(),C=T.value;!b||/\.(md|markdown)$/i.test(b)?(A.innerHTML=C.trim()?`<article class="md-body">${Vt(C,{currentRelativePath:b})}</article>`:'<div class="text-muted" style="padding:20px;text-align:center;">文档内容为空，可切换到“编辑”模式编写内容。</div>',D(A,I)):A.innerHTML=`<div class="md-code-block"><div class="md-code-head"><span>${a(b)}</span></div><pre><code>${a(C)}</code></pre></div>`},W=()=>{let b=!H;d.classList.toggle("hidden",!b),L.classList.toggle("hidden",!b||h!=="edit"),g.classList.toggle("hidden",!b||h!=="edit"),u.classList.toggle("hidden",!b||h!=="edit"),v.classList.toggle("hidden",!b||h!=="edit"),r.classList.toggle("active",h==="preview"),d.classList.toggle("active",h==="edit"),o.readOnly=!b||!F&&h==="preview",h==="preview"?(A.classList.remove("hidden"),N.classList.add("hidden"),y()):(A.classList.add("hidden"),N.classList.remove("hidden"),T.focus())},l=b=>{let C=T.selectionStart??T.value.length,x=T.selectionEnd??T.value.length,_=T.value.slice(0,C),Q=T.value.slice(x);T.value=`${_}${b}${Q}`;let se=C+b.length;T.selectionStart=se,T.selectionEnd=se,T.focus()},p=async b=>{if(!I||H||b.length===0)return;let C=(o.value||"").replace(/\\/g,"/").split("/").slice(0,-1).join("/");for(let x of b)try{let _=(x.name||`image_${Date.now()}.png`).replace(/[^\w.\-\u4e00-\u9fa5]/g,"_"),Q=C?`${C}/assets/${_}`:`assets/${_}`,se=await e.uploadAttachment(x,{taskId:I,relativePath:Q,overwrite:!0}),j=se.relativePath||Q,te=C&&j.startsWith(`${C}/`)?`./${j.slice(C.length+1)}`:`./${j}`,J=se.isImage?`
![${se.fileName}](${te})
`:`
[${se.fileName}](${te})
`;l(J),R(`已写入工单空间并插入相对路径：${j}`)}catch(_){R(`上传资源失败：${_.message}`)}},w=async()=>{let b=o.value.trim();if(!b){R("请输入工单相对路径（例如 plan.md 或 walkthrough.md）"),o.focus();return}L.disabled=!0;try{let C=await e.writeTaskTextFile(I,b,{content:T.value,markAsPlan:m.checked,markAsWalkthrough:f.checked});P=C.file,F=!1,o.value=C.file.relativePath,z=C.file.relativePath,K=T.value,s.textContent=C.file.storagePath,R(`已保存 ${C.file.relativePath}`),k(I,C.file.relativePath),$&&await $(),h="preview",W()}catch(C){R(`保存文档失败：${C.message}`)}finally{L.disabled=!1}},U=async b=>{try{if(I=b.taskId,M=b.taskTitle,H=!!b.readOnly,$=b.onSaved,P=null,n.textContent=`工单 #${b.taskId} 文档工作台 · ${b.taskTitle}`,m.checked=!!b.defaultMarkAsPlan,f.checked=!!b.defaultMarkAsWalkthrough,k(b.taskId,b.relativePath),b.relativePath){o.value=b.relativePath,s.textContent="加载中...",A.innerHTML='<div class="text-muted" style="padding:24px;text-align:center;">正在读取文档...</div>',Re("docViewerModal");try{let C=await e.readTaskTextFile(b.taskId,b.relativePath);if(!C?.file)throw new Error("文档元数据缺失");P=C.file,F=!1,o.value=C.file.relativePath,s.textContent=C.file.storagePath,T.value=C.content??"",z=C.file.relativePath,K=C.content??"",m.checked=b.defaultMarkAsPlan||C.file.role==="plan",f.checked=b.defaultMarkAsWalkthrough||C.file.role==="walkthrough",h=H?"preview":b.mode||"preview"}catch(C){!H&&b.mode==="edit"?(F=!0,T.value=b.initialTemplate==="walkthrough"?is:b.initialTemplate==="plan"?to:"",z=o.value.trim(),K=T.value,s.textContent="新建工单文档（保存后自动写入工单专属存储空间）",h="edit"):(A.innerHTML=`<div class="banner banner-err">读取文档失败：${a(C.message)}</div>`,h="preview")}}else F=!0,o.value=b.initialTemplate==="walkthrough"?"walkthrough.md":b.initialTemplate==="plan"?"plan.md":"docs/notes.md",T.value=b.initialTemplate==="walkthrough"?is:b.initialTemplate==="plan"?to:`# 文档标题

`,z=o.value.trim(),K=T.value,s.textContent="新建工单文档（支持相对路径子目录，如 docs/spec.md）",h=H?"preview":"edit",Re("docViewerModal");W()}catch(C){R(`打开文档失败：${C.message}`)}},V=()=>{Te("docViewerModal")};return We({id:"docViewerModal",onClose:V,hasUnsavedChanges:B,unsavedMessage:"文档存在未保存的编辑内容，已阻止误触关闭（Ctrl+S 可保存）"}),i&&(i.onchange=()=>{let b=i.value;if(!(!b||!I)){if(B()){R("当前文档有未保存修改，请先保存后再切换文件"),i.value=P?.relativePath||"";return}U({taskId:I,taskTitle:M,relativePath:b,mode:"preview",readOnly:H,onSaved:$})}}),r.onclick=()=>{h="preview",W()},d.onclick=()=>{H||(h="edit",W())},g.onclick=()=>{T.value.trim()&&!T.value.includes("## 一、核心结论")?l(`

${is}`):T.value.trim()||(T.value=is),f.checked=!0,o.value.trim()||(o.value="walkthrough.md")},u.onclick=()=>{c.value="",c.click()},c.onchange=()=>{let b=c.files?Array.from(c.files):[];b.length>0&&p(b)},_t(T,b=>{p(b)}),T.addEventListener("paste",b=>{let C=fn(b.clipboardData);C.length>0&&(b.preventDefault(),p(C))}),T.addEventListener("keydown",b=>{(b.ctrlKey||b.metaKey)&&b.key.toLowerCase()==="s"&&(b.preventDefault(),!H&&h==="edit"&&w())}),L.onclick=()=>{w()},E.onclick=()=>{let b=P?.storagePath||o.value.trim();b&&Ne(b,"已复制文档路径")},S.onclick=()=>{let b=P?.relativePath||o.value.trim();!b||!I||e.downloadTaskFile(I,b).catch(C=>R(`下载失败：${C.message}`))},O.onclick=V,{openDocument:U,close:V}}function ao(e){if(!e||e.type!=="object"||!e.properties)return{};let t={};for(let[n,s]of Object.entries(e.properties))s.default!==void 0?t[n]=structuredClone(s.default):s.type==="object"?t[n]=ao(s):s.type==="boolean"?t[n]=!1:s.type==="array"&&(t[n]=[]);return t}function mr(e,t){let n=e;for(let s of t){if(!n||typeof n!="object")return;n=n[s]}return n}function Wn(e,t,n){let s=e;for(let i=0;i<t.length-1;i++){let r=t[i];(!s[r]||typeof s[r]!="object"||Array.isArray(s[r]))&&(s[r]={}),s=s[r]}let o=t[t.length-1];n===void 0?delete s[o]:s[o]=n}function so(e,t){let n=e.replace(/[^A-Za-z0-9._-]/g,"_").slice(0,24),s=t.replace(/[^A-Za-z0-9._-]/g,"_").slice(0,16),o=Date.now().toString(36);return`ui_${n}_${s}_${o}`}function oo(e,t,n=[]){let s=e.properties||{},o=new Set(e.required||[]),i=Object.entries(s);return i.length===0?'<div class="text-muted" style="font-size:12px;">该命令无需额外参数。</div>':i.map(([r,d])=>{let g=[...n,r],u=g.join("."),c=o.has(r),m=d.title||r,f=c?' <span style="color:var(--danger);">*</span>':"",v=mr(t,g),A=d.description?`<span class="text-faint" style="font-size:11px;">${a(d.description)}</span>`:"";if(d.type==="object"&&d.properties)return`
        <fieldset style="border:1px solid var(--border);border-radius:8px;padding:10px;margin:0;display:flex;flex-direction:column;gap:8px;">
          <legend style="font-size:12px;font-weight:600;padding:0 6px;">${a(m)}${f}</legend>
          ${A}
          ${oo(d,t,g)}
        </fieldset>`;if(d.type==="boolean"){let T=!!(v??d.default??!1);return`
        <label class="checkbox-inline" style="font-size:12.5px;align-items:flex-start;">
          <input type="checkbox" data-ext-field="${a(u)}" data-ext-type="boolean" ${T?"checked":""} />
          <span><strong>${a(m)}</strong>${f}${d.description?` — <span class="text-muted">${a(d.description)}</span>`:""}</span>
        </label>`}if(Array.isArray(d.enum)&&d.enum.length>0){let T=v!==void 0?String(v):d.default!==void 0?String(d.default):"",L=d.enum.map(E=>{let S=String(E);return`<option value="${a(S)}" ${S===T?"selected":""}>${a(S)}</option>`}).join("");return`
        <label class="field">
          <span>${a(m)}${f} <code class="text-faint" style="font-size:10.5px;">(${a(d.type)})</code></span>
          <select data-ext-field="${a(u)}" data-ext-type="${a(d.type)}">
            ${!c&&d.default===void 0?'<option value="">— 未指定 —</option>':""}
            ${L}
          </select>
          ${A}
        </label>`}if(d.type==="integer"||d.type==="number"){let T=v!=null?String(v):"",L=[];d.minimum!==void 0&&L.push(`min=${d.minimum}`),d.maximum!==void 0&&L.push(`max=${d.maximum}`);let E=L.length>0?` [${L.join(", ")}]`:"";return`
        <label class="field">
          <span>${a(m)}${f} <code class="text-faint" style="font-size:10.5px;">${a(d.type)}${a(E)}</code></span>
          <input
            type="number"
            data-ext-field="${a(u)}"
            data-ext-type="${a(d.type)}"
            value="${a(T)}"
            ${d.minimum!==void 0?`min="${d.minimum}"`:""}
            ${d.maximum!==void 0?`max="${d.maximum}"`:""}
            step="${d.type==="integer"?"1":"any"}"
            placeholder="${d.default!==void 0?`默认 ${a(String(d.default))}`:""}"
          />
          ${A}
        </label>`}if(d.type==="array"){let T=Array.isArray(v)?v.map(String).join(`
`):"",L=d.items?.type||"string";return`
        <label class="field">
          <span>${a(m)}${f} <code class="text-faint" style="font-size:10.5px;">array&lt;${a(L)}&gt; (每行一项)</code></span>
          <textarea rows="3" data-ext-field="${a(u)}" data-ext-type="array" data-ext-item-type="${a(L)}" placeholder="每行输入一项">${a(T)}</textarea>
          ${A}
        </label>`}let N=v!=null?String(v):"";return`
      <label class="field">
        <span>${a(m)}${f} <code class="text-faint" style="font-size:10.5px;">string</code></span>
        <input
          type="text"
          data-ext-field="${a(u)}"
          data-ext-type="string"
          value="${a(N)}"
          ${d.minLength!==void 0?`minlength="${d.minLength}"`:""}
          ${d.maxLength!==void 0?`maxlength="${d.maxLength}"`:""}
          placeholder="${d.default!==void 0?`默认 ${a(String(d.default))}`:""}"
        />
        ${A}
      </label>`}).join("")}function io(e){let t=document.getElementById("extensionPanelBody"),n=document.getElementById("extTabRunBtn"),s=document.getElementById("extTabJobsBtn"),o=document.getElementById("extRefreshBtn"),i=document.getElementById("closeExtensionModalBtn"),r="run",d=null,g=null,u=[],c="",m="",f={},v="",A="",N="",T=null,L=null,E=null,S=null,O=null,I=()=>g?.extensions.find($=>$.ref===c)??g?.extensions[0]??null,M=$=>$?.commands.find(B=>B.name===m)??$?.commands[0]??null,P=$=>{let B=I();if(!B){c="",m="";return}c=B.ref;let k=M(B);if(!k){m="";return}m=k.name,$&&(f=ao(k.inputSchema),T=null,L=null,E=null,N=so(B.id,k.name))},h=async()=>{S="正在发现已启用扩展...",O=null,H();try{let[$,B]=await Promise.all([e.listExtensions(!1),d?.activeRepositoryId?e.listExtensionJobs({limit:30}).catch(()=>({protocol:"agentboard.extensions/1",count:0,jobs:[]})):Promise.resolve({protocol:"agentboard.extensions/1",count:0,jobs:[]})]);g=$,u=B.jobs||[];let k=!!(c&&g.extensions.some(D=>D.ref===c));P(!k)}catch($){O=$.message||"加载扩展清单失败"}finally{S=null,H()}},H=()=>{if(n.classList.toggle("active",r==="run"),s.classList.toggle("active",r==="jobs"),S&&!g){t.innerHTML=`<div class="empty-col" style="padding:28px;">${a(S)}</div>`;return}if(r==="jobs"){K();return}F()},F=()=>{let $=g?.extensions??[],B=I(),k=M(B),D=d?.snapshot?.tasks??[],y=g?.issues&&g.issues.length>0?`<div class="banner banner-warn" style="margin-bottom:10px;font-size:12px;">
          <strong>发现 ${g.issues.length} 个被拒绝/无效扩展清单：</strong>
          ${g.issues.map(w=>`<div><code>[${a(w.code)}]</code> ${a(w.message)}</div>`).join("")}
        </div>`:"",W=O?`<div class="banner banner-danger" style="margin-bottom:10px;font-size:12px;">${a(O)}</div>`:"",l=$.map(w=>`
      <button type="button" class="wf-lib-item ${w.ref===B?.ref?"active":""}" data-select-ext="${a(w.ref)}">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
          <strong style="font-size:12.5px;">${a(w.name)}</strong>
          <span class="tag-pill" style="font-size:10px;">${a(w.layer)}</span>
        </div>
        <div class="text-faint mono" style="font-size:10.5px;">${a(w.ref)} · v${a(w.version)}</div>
        <div class="text-muted" style="font-size:11px;margin-top:2px;">${a(w.kind)}</div>
      </button>
    `).join(""),p='<div class="empty-col" style="padding:24px;">未发现可用扩展。</div>';if(B&&k){let w=B.permissions.map(_=>`<span class="tag-pill" style="font-size:11px;">${a(_)}</span>`).join(" "),U=B.commands.map(_=>`<option value="${a(_.name)}" ${_.name===k.name?"selected":""}>${a(_.title||_.name)} (${a(_.name)})</option>`).join(""),V=D.slice(0,80).map(_=>`<option value="${_.id}" data-rev="${_.revision??1}" ${String(_.id)===v?"selected":""}>#${_.id} [r${_.revision??1}] ${a(_.title)}</option>`).join(""),b=T?`<div id="extPlanPreviewCard" style="border:1px solid var(--border);border-radius:8px;padding:10px;background:var(--surface-1);display:flex;flex-direction:column;gap:6px;">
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
                <input id="extRunKeyInput" type="text" value="${a(N)}" placeholder="例如 ui_audit_1" />
              </label>
              <button type="button" id="extExecuteRunBtn" class="btn btn-primary btn-sm" ${S?"disabled":""}>Step 2 执行计划 (Run)</button>
            </div>
          </div>`:"",C=L?`<div style="border:1px solid var(--border);border-radius:8px;padding:10px;background:var(--surface-1);display:flex;flex-direction:column;gap:6px;">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
              <strong style="font-size:12.5px;">执行结果：<code>${a(L.status)}</code> ${L.replayed?"(Replayed)":""}</strong>
              <button type="button" id="extVerifyJobBtn" class="btn btn-sm" ${S?"disabled":""}>Step 3 独立回读核验 (Verify)</button>
            </div>
            <div class="text-muted" style="font-size:12px;">${a(L.summary)}</div>
            <div class="text-faint mono" style="font-size:11px;">状态轨迹：${a((L.statusHistory||[]).join(" → "))}</div>
            ${L.artifacts.length>0?`
              <div style="font-size:11.5px;">
                <strong>产物清单（${L.artifacts.length}）：</strong>
                ${L.artifacts.map(_=>`
                  <div class="mono text-faint" style="font-size:10.5px;margin-top:2px;word-break:break-all;">
                    • ${a(_.relativePath||_.path)} (${_.size} B | sha256:${a(_.sha256.slice(0,16))}...)
                  </div>
                `).join("")}
              </div>`:""}
          </div>`:"",x=E?`<div class="banner ${E.verified?"banner-ok":"banner-danger"}" style="font-size:12px;display:flex;flex-direction:column;gap:4px;">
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
              <h3 style="margin:0;font-size:14px;">${a(B.name)} <span class="text-faint mono" style="font-size:11px;">v${a(B.version)}</span></h3>
              <div class="text-muted" style="font-size:12px;margin-top:2px;">${a(B.description||"")}</div>
            </div>
            <span class="tag-pill mono" style="font-size:10.5px;" title="Manifest SHA-256">sha256:${a(B.manifestSha256.slice(0,12))}</span>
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
              <input id="extIfRevisionInput" type="number" min="1" value="${a(A)}" placeholder="自动" />
            </label>
          </div>

          <div style="border:1px solid var(--border);border-radius:8px;padding:10px;display:flex;flex-direction:column;gap:8px;">
            <div style="font-size:12px;font-weight:600;">封闭 Schema 自动表单（additionalProperties: false）</div>
            <div id="extSchemaFormHost" class="stack-sm">
              ${oo(k.inputSchema,f)}
            </div>
            <div class="action-bar" style="justify-content:flex-end;margin-top:4px;">
              <button type="button" id="extGeneratePlanBtn" class="btn btn-primary btn-sm" ${S?"disabled":""}>
                ${S?a(S):"Step 1 预检生成计划 (Plan)"}
              </button>
            </div>
          </div>

          ${b}
          ${C}
          ${x}
        </div>`}t.innerHTML=`
      ${y}
      ${W}
      <div class="wf-lib-split">
        <div class="wf-lib-sidebar">
          <div class="wf-lib-list">${l||'<div class="empty-col">暂无扩展</div>'}</div>
        </div>
        <div class="wf-lib-inspector">${p}</div>
      </div>`,z(B,k)},z=($,B)=>{t.querySelectorAll("[data-select-ext]").forEach(b=>{b.onclick=()=>{c=b.dataset.selectExt||"",m="",O=null,P(!0),H()}});let k=document.getElementById("extCommandSelect");k&&(k.onchange=()=>{m=k.value,O=null,P(!0),H()});let D=()=>{if(!T)return;T=null;let b=document.getElementById("extPlanPreviewCard");b&&b.remove();let C=document.getElementById("extExecuteRunBtn");C&&(C.disabled=!0)},y=document.getElementById("extTaskSelect"),W=document.getElementById("extIfRevisionInput");y&&(y.onchange=()=>{v=y.value;let b=y.selectedOptions[0];v&&b?.dataset.rev?(A=b.dataset.rev,W&&(W.value=A)):(A="",W&&(W.value="")),D()}),W&&(W.oninput=()=>{A=W.value.trim(),D()}),t.querySelectorAll("[data-ext-field]").forEach(b=>{let C=(b.dataset.extField||"").split(".").filter(Boolean),x=b.dataset.extType||"string",_=b.dataset.extItemType||"string",Q=()=>{if(x==="boolean")Wn(f,C,b.checked);else if(x==="integer"){let se=b.value.trim();Wn(f,C,se===""?void 0:parseInt(se,10))}else if(x==="number"){let se=b.value.trim();Wn(f,C,se===""?void 0:Number(se))}else if(x==="array"){let j=b.value.split(/\r?\n/).map(te=>te.trim()).filter(Boolean).map(te=>_==="integer"?parseInt(te,10):_==="number"?Number(te):_==="boolean"?te==="true":te);Wn(f,C,j)}else{let se=b.value;Wn(f,C,se===""?void 0:se)}D()};b.onchange=Q,(b.tagName==="INPUT"||b.tagName==="TEXTAREA")&&(b.oninput=Q)});let l=document.getElementById("extGeneratePlanBtn");l&&$&&B&&(l.onclick=()=>{(async()=>{S="正在预检并签发计划...",O=null,H();try{let b=v?parseInt(v,10):void 0,C=A?parseInt(A,10):void 0;T=await e.planExtension({extensionRef:$.ref,command:B.name,input:f,taskId:Number.isFinite(b)?b:void 0,ifRevision:Number.isFinite(C)?C:void 0}),L=null,E=null,N=so($.id,B.name),R("扩展执行计划预检通过")}catch(b){O=b.message||"预检计划失败"}finally{S=null,H()}})()});let p=document.getElementById("extCopyPlanIdBtn");p&&T&&(p.onclick=()=>{Ne(T.planId,"planId")});let w=document.getElementById("extRunKeyInput");w&&(w.oninput=()=>{N=w.value.trim()});let U=document.getElementById("extExecuteRunBtn");U&&T&&(U.onclick=()=>{let b=T;if(!b){O="输入参数已变更，请先重新执行 Step 1 预检生成计划。",H();return}(async()=>{let C=N.trim();if(!C){O="请提供合法的幂等执行键 (key)。",H();return}S="正在执行扩展计划...",O=null,H();try{L=await e.runExtension({planId:b.planId,key:C}),E=null;let x=await e.listExtensionJobs({limit:30}).catch(()=>null);x&&(u=x.jobs||[]),R(`扩展作业已完成（${L.status}）`)}catch(x){O=x.message||"执行扩展计划失败"}finally{S=null,H()}})()});let V=document.getElementById("extVerifyJobBtn");V&&L&&(V.onclick=()=>{(async()=>{S="正在独立回读核验产物...",O=null,H();try{E=await e.verifyExtension({jobId:L.jobId}),R(E.verified?"产物独立回读核验通过":"产物核验失败：发现内容篡改或缺失")}catch(b){O=b.message||"产物核验失败"}finally{S=null,H()}})()})},K=()=>{let $=O?`<div class="banner banner-danger" style="margin-bottom:10px;font-size:12px;">${a(O)}</div>`:"";if(u.length===0){t.innerHTML=`${$}<div class="empty-col" style="padding:24px;">暂无扩展作业历史记录。</div>`;return}t.innerHTML=`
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
      </div>`,t.querySelectorAll("[data-verify-job]").forEach(B=>{B.onclick=()=>{let k=B.dataset.verifyJob||"";(async()=>{try{let D=await e.verifyExtension({jobId:k});E=D,R(`${k}: ${D.verified?"核验通过 ✓":"核验失败 ✕"}`),await h()}catch(D){R(`核验失败：${D.message}`)}})()}})};return n.onclick=()=>{r="run",H()},s.onclick=()=>{r="jobs",H()},o.onclick=()=>{h()},i.onclick=()=>Te("extensionModal"),We({id:"extensionModal"}),{async open($){d=$,r="run",Re("extensionModal"),await h()},reset(){g=null,u=[],c="",m="",f={},T=null,L=null,E=null,O=null},close(){Te("extensionModal")}}}var uo="agentboard.followAgent.enabled",gr=2400,hr=9e3,vr=12,yr=new Set(["agent","cli","workflow"]),br=new Set(["Shift","Control","Alt","Meta","CapsLock","NumLock","ScrollLock","AltGraph"]);function wr(){try{return window.localStorage.getItem(uo)==="1"}catch{return!1}}function ro(e){try{window.localStorage.setItem(uo,e?"1":"0")}catch{}}function Rs(e){return e instanceof Element?!!(e.closest("[data-follow-control]")||e.closest("#followAgentBtn")||e.closest("#followAgentPopover")||e.closest("#followAgentBanner")):!1}function lo(e){switch(e){case"agent":return"Agent";case"cli":return"CLI";case"workflow":return"Workflow";case"human":return"人工";default:return"系统"}}function kr(e){switch(e){case"plan":return"方案";case"scope":return"范围";case"review":return"评审";case"test":return"测试";case"workflow_step":return"工作流";case"file":return"文件";case"checkpoint":return"检查点";default:return"工单"}}function co(e){switch(e){case"Following":return{label:"跟随中",dotClass:"is-following"};case"Waiting":return{label:"待命跟随",dotClass:"is-following"};case"Paused":return{label:"已暂停",dotClass:"is-paused"};case"Connected":return{label:"跟随关",dotClass:"is-connected"};case"Connecting":return{label:"连接中",dotClass:"is-connecting"};case"Reconnecting":return{label:"重连中",dotClass:"is-reconnecting"};case"Disconnected":default:return{label:"已断开",dotClass:"is-disconnected"}}}function po(e){let t=document.getElementById("followAgentBtn"),n=document.getElementById("followAgentDot"),s=document.getElementById("followAgentText"),o=document.getElementById("followAgentPopover"),i=document.getElementById("followAgentBanner"),r=wr(),d=!1,g="",u="Connecting",c="",m=0,f=0,v=null,A=[],N,T,L=null,E=()=>u==="Connecting"?"Connecting":u==="Reconnecting"?"Reconnecting":u==="Disconnected"?"Disconnected":r?d?"Paused":v?"Following":"Waiting":"Connected",S=()=>{if(!t||!n||!s)return;let k=E(),{label:D,dotClass:y}=co(k);t.dataset.followState=k,t.classList.toggle("is-follow-active",k==="Following"||k==="Waiting"),t.classList.toggle("is-follow-paused",k==="Paused"),n.className=`live-dot follow-dot ${y}`,s.textContent=D,t.title=`跟随智能体 (${k}) · 仓库修订 r${m} · SSE #${f}`},O=()=>{T!==void 0&&(window.clearTimeout(T),T=void 0)},I=()=>{O(),L=null,i&&(i.classList.add("hidden"),i.innerHTML="")},M=(k,D=!1)=>{if(!i)return;L=k,O();let y=k.taskId?`#${k.taskId}`:"看板",W=k.revision?` · r${k.revision}`:"",l=lo(k.actorKind),p=kr(k.targetType);i.innerHTML=`
      <div class="follow-banner-main">
        <div class="follow-banner-head">
          <span class="tag tag-branch">${a(l)} · ${a(p)}</span>
          <strong class="mono">${a(y)}${a(W)}</strong>
          <span class="text-faint">${a(Jn(k.atUtc))}</span>
          ${D?'<span class="tag tag-warn">已暂停跟随（人工操作中）</span>':""}
        </div>
        <div class="follow-banner-summary">${a(k.summary||k.eventKind)}</div>
      </div>
      <div class="follow-banner-actions">
        ${D?'<button type="button" class="btn btn-primary btn-xs" id="followBannerResumeBtn" data-follow-control="1">继续跟随</button>':""}
        ${k.taskId?`<button type="button" class="btn btn-xs" id="followBannerLocateBtn" data-follow-control="1">${me("eye",12)}<span>定位</span></button>`:""}
        ${k.taskId?'<button type="button" class="btn btn-xs" id="followBannerDetailBtn" data-follow-control="1">查看详情</button>':""}
        ${k.taskId?'<button type="button" class="btn btn-warn btn-xs" id="followBannerRollbackBtn" data-follow-control="1">回滚检查点</button>':""}
        <button type="button" class="btn btn-ghost btn-xs" id="followBannerCloseBtn" data-follow-control="1" title="关闭提示">✕</button>
      </div>
    `,i.classList.remove("hidden"),i.querySelector("#followBannerResumeBtn")?.addEventListener("click",w=>{w.stopPropagation(),F()}),i.querySelector("#followBannerLocateBtn")?.addEventListener("click",w=>{w.stopPropagation(),k.taskId&&(e.onLocateTask(k.taskId,k.targetType),P(k.taskId))}),i.querySelector("#followBannerDetailBtn")?.addEventListener("click",w=>{w.stopPropagation(),k.taskId&&e.onOpenTaskDetail(k.taskId)}),i.querySelector("#followBannerRollbackBtn")?.addEventListener("click",w=>{w.stopPropagation(),k.taskId&&e.onRollbackCheckpoint(k.taskId)}),i.querySelector("#followBannerCloseBtn")?.addEventListener("click",w=>{w.stopPropagation(),I()}),T=window.setTimeout(()=>{I()},hr)},P=k=>{N!==void 0&&(window.clearTimeout(N),N=void 0),document.querySelectorAll("[data-agent-flash]").forEach(y=>{delete y.dataset.agentFlash});let D=()=>{let y=document.querySelector(`.task-row-card[data-task-id="${k}"]`);y&&(y.dataset.agentFlash="true");let W=document.getElementById("detailId"),l=document.getElementById("detailDrawer");if(l&&!l.classList.contains("hidden")&&W?.textContent===`#${k}`){let p=l.querySelector(".modal-detail-card");p&&(p.dataset.agentFlash="true")}};window.requestAnimationFrame(()=>{D(),window.setTimeout(D,160)}),N=window.setTimeout(()=>{document.querySelectorAll("[data-agent-flash]").forEach(y=>{delete y.dataset.agentFlash}),N=void 0},gr)},h=()=>{if(!o)return;let k=E(),{label:D,dotClass:y}=co(k),W=v?Jn(v.atUtc):"暂无",l=v?`${v.taskId?`#${v.taskId} `:""}${v.summary||v.eventKind}`:"等待 Agent / CLI / Workflow 活动事件…",p=A.length>0?A.slice(0,6).map(w=>`
          <button type="button" class="follow-event-row" data-follow-jump="${w.taskId??""}" data-follow-control="1">
            <div class="follow-event-top">
              <span class="tag">${a(lo(w.actorKind))}</span>
              <span class="mono">${w.taskId?`#${w.taskId}`:"全局"}${w.revision?` · r${w.revision}`:""}</span>
              <span class="text-faint" style="margin-left:auto;">${a(Jn(w.atUtc))}</span>
            </div>
            <div class="follow-event-summary">${a(w.summary||w.eventKind)}</div>
          </button>
        `).join(""):'<div class="text-muted" style="font-size:11.5px;padding:6px 2px;">尚无结构化活动记录</div>';o.innerHTML=`
      <div class="follow-pop-head" data-follow-control="1">
        <div style="display:flex;align-items:center;gap:7px;">
          <i class="live-dot follow-dot ${y}"></i>
          <strong>Follow Agent · ${a(D)}</strong>
          <span class="tag mono">${a(k)}</span>
        </div>
        <button type="button" class="btn btn-xs ${r?"btn-primary":""}" id="followPopToggleBtn" data-follow-control="1">
          ${r?"关闭跟随":"开启跟随"}
        </button>
      </div>
      ${d&&r?`
        <div class="banner banner-warn" style="margin:6px 0;padding:7px 9px;font-size:11.5px;" data-follow-control="1">
          <div>检测到人工操作${g?`（${a(g)}）`:""}，已自动暂停镜头跟随（后台仍实时同步）。</div>
          <div style="margin-top:6px;">
            <button type="button" class="btn btn-primary btn-xs" id="followPopResumeBtn" data-follow-control="1">▶ 继续跟随</button>
          </div>
        </div>
      `:""}
      <div class="follow-pop-meta" data-follow-control="1">
        <div class="kv-k">当前仓库</div><div class="mono">${a(c||"-")} · 修订合计 r${m}</div>
        <div class="kv-k">事件游标</div><div class="mono">SSE seq #${f}</div>
        <div class="kv-k">最近提交</div><div>${a(W)} · <span class="text-muted">${a(l)}</span></div>
      </div>
      <div class="action-bar" style="justify-content:space-between;margin:8px 0 6px;" data-follow-control="1">
        <span class="text-faint" style="font-size:11px;">人工点击/滚轮/按键即自动暂停，绝不抢焦点</span>
        <button type="button" class="btn btn-xs" id="followPopReconnectBtn" data-follow-control="1">${me("refresh",11)}<span>重连</span></button>
      </div>
      <div class="follow-event-list" data-follow-control="1">
        ${p}
      </div>
    `,o.querySelector("#followPopToggleBtn")?.addEventListener("click",w=>{w.stopPropagation(),z(!r)}),o.querySelector("#followPopResumeBtn")?.addEventListener("click",w=>{w.stopPropagation(),F()}),o.querySelector("#followPopReconnectBtn")?.addEventListener("click",w=>{w.stopPropagation(),e.onReconnect(),R("正在重新连接实时事件流...")}),o.querySelectorAll("[data-follow-jump]").forEach(w=>{w.addEventListener("click",U=>{U.stopPropagation();let V=Number(w.dataset.followJump);Number.isFinite(V)&&V>0&&(e.onLocateTask(V),P(V),e.onOpenTaskDetail(V))})})},H=(k="")=>{!r||d||(d=!0,g=k,S(),o&&!o.classList.contains("hidden")&&h(),L&&i&&!i.classList.contains("hidden")&&M(L,!0))},F=()=>{r=!0,d=!1,g="",ro(!0),S(),o&&!o.classList.contains("hidden")&&h(),v?.taskId?(e.onLocateTask(v.taskId,v.targetType),P(v.taskId),M(v,!1)):R("已恢复 Follow Agent 实时跟随")},z=k=>{r=k,d=!1,g="",ro(r),r||I(),S(),o&&!o.classList.contains("hidden")&&h(),R(r?"已开启「跟随智能体」模式（人工操作自动暂停）":"已关闭「跟随智能体」模式")},K=k=>{!r||d||Rs(k.target)||H("指针交互")},$=k=>{!r||d||Rs(k.target)||H("滚轮浏览")},B=k=>{!r||d||br.has(k.key)||Rs(k.target)||H("键盘输入")};return window.addEventListener("pointerdown",K,{capture:!0,passive:!0}),window.addEventListener("wheel",$,{capture:!0,passive:!0}),window.addEventListener("keydown",B,{capture:!0,passive:!0}),S(),{getState:E,isEnabled:()=>r,setEnabled:z,resume:F,pause:H,setConnectionState(k){u=k,S(),o&&!o.classList.contains("hidden")&&h()},setRepoMeta(k){k.repoName!==void 0&&(c=k.repoName),typeof k.boardRevision=="number"&&(m=k.boardRevision),typeof k.latestSeq=="number"&&k.latestSeq>f&&(f=k.latestSeq),S(),o&&!o.classList.contains("hidden")&&h()},handleActivity(k){typeof k.seq=="number"&&k.seq>f&&(f=k.seq),A=[k,...A.filter(y=>y.seq!==k.seq)].slice(0,vr);let D=yr.has((k.actorKind||"").toLowerCase());D&&(v=k),S(),o&&!o.classList.contains("hidden")&&h(),!(!r||!D)&&(d||(k.taskId&&(e.onLocateTask(k.taskId,k.targetType),P(k.taskId)),M(k,!1)))},handleResyncRequired(k){typeof k.latestSeq=="number"&&k.latestSeq>f&&(f=k.latestSeq),S(),o&&!o.classList.contains("hidden")&&h()},renderPopover:h,destroy(){window.removeEventListener("pointerdown",K,{capture:!0}),window.removeEventListener("wheel",$,{capture:!0}),window.removeEventListener("keydown",B,{capture:!0}),O(),N!==void 0&&window.clearTimeout(N)}}}var go="agentboard.theme",Ds=new Set,Gt=$r(),fo=null,mo=!1;function $r(){try{let e=window.localStorage.getItem(go);if(e==="light"||e==="dark"||e==="system")return e}catch{}return"system"}function Sr(e){try{window.localStorage.setItem(go,e)}catch{}}function ho(){return Gt}function Ws(){return Gt==="light"||Gt==="dark"?Gt:fo||(typeof window<"u"&&typeof window.matchMedia=="function"?window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light":"dark")}function Hs(){let e=Ws(),t=document.documentElement;t.dataset.theme=e,t.dataset.themePref=Gt,t.style.colorScheme=e;for(let n of Ds)n(e,Gt);return e}function vo(){if(!mo&&(mo=!0,Hs(),typeof window<"u"&&typeof window.matchMedia=="function")){let e=window.matchMedia("(prefers-color-scheme: dark)"),t=()=>{Gt==="system"&&Hs()};typeof e.addEventListener=="function"?e.addEventListener("change",t):typeof e.addListener=="function"&&e.addListener(t)}}function yo(e){return Gt=e,Sr(e),Hs()}function bo(e){return Ds.add(e),()=>Ds.delete(e)}function Fs(e,t){return e==="system"?`跟随系统（当前：${t==="light"?"米色茶韵":"工业深灰"}）`:e==="light"?"明亮 · 米色茶韵":"暗色 · 工业灰"}function wo(e,t,n=!1){return!e||e.length===0?'<div class="text-muted" style="font-size:11px;">暂未检测到已注册运行环境。</div>':`<div style="margin-top:6px;display:flex;flex-direction:column;gap:5px;">${[...e].sort((i,r)=>{let d=i.name===t?1:0,g=r.name===t?1:0;if(d!==g)return g-d;let u=i.isAvailable?1:0,c=r.isAvailable?1:0;return u!==c?c-u:i.name.localeCompare(r.name)}).map(i=>{let r=i.displayName?.trim()||i.name,d=!!(t&&i.name===t),g=!!i.capabilities?.supportsLiveProbe,u=!!i.capabilities?.supportsDynamicModelSync,c=!!i.capabilities?.supportsConnectionConfig,m=i.transportKind?`<span class="tag" style="font-size:10px;" title="传输方式">${a(i.transportKind)}</span>`:"",f=d?'<span class="tag" style="font-size:10px;border-color:var(--accent);color:var(--accent);">默认</span>':"",v=g||u||c?`<div style="display:flex;gap:4px;flex-shrink:0;flex-wrap:wrap;justify-content:flex-end;">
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
            ${f}
            ${m}
          </div>
          ${v}
        </div>
        ${i.statusSummary?`<div class="text-muted" style="font-size:10.5px;line-height:1.35;margin-top:4px;word-break:break-word;">${a(i.statusSummary)}</div>`:""}
      </div>
    `}).join("")}</div>`}function ko(e,t){e.querySelectorAll(".res-adapter-probe-btn").forEach(n=>{n.onclick=()=>{let s=n.dataset.adapterProbe||"";!s||!t.onProbeAdapter||(n.disabled=!0,n.textContent="探活中...",t.onProbeAdapter(s).finally(()=>{n.disabled=!1,n.textContent="探活"}))}}),e.querySelectorAll(".res-adapter-refresh-models-btn").forEach(n=>{n.onclick=()=>{let s=n.dataset.adapterRefreshModels||"";!s||!t.onRefreshAdapterModels||(n.disabled=!0,n.textContent="刷新中...",t.onRefreshAdapterModels(s).finally(()=>{n.disabled=!1,n.textContent="刷新模型"}))}})}function xr(e){let t=e.config?.antigravitySyncScriptPath?.trim();if(t)return t;let n=e.snapshot?.repositoryRoot?.trim()??"";if(!n)return"SyncAntigravity.ps1";let s=n.includes("\\")?"\\":"/";return`${n.replace(/[\\/]+$/,"")}${s}Tools${s}AgentBoard${s}SyncAntigravity.ps1`}function Tr(e){return`pwsh -File "${e}"`}function Mr(e){return`请帮我重新连接 AgentBoard：在当前 Antigravity 会话终端中执行同步脚本 "${e}"（例如 pwsh -File "${e}"，若本机未安装 pwsh 可改用 powershell -File "${e}"），完成后探活确认连接成功。`}function $o(e,t,n="auto"){let s=t.getBoundingClientRect(),o=window.innerWidth,i=window.innerHeight,r=10;e.style.left="0px",e.style.right="auto";let d=e.offsetWidth||320,g=e.offsetHeight||0,c=n==="left"||n==="auto"&&s.left+s.width/2<o/2?s.left:s.right-d,m=Math.max(r,o-d-r),f=Math.max(r,Math.min(c,m));e.style.left=`${Math.round(f)}px`,e.style.right="auto";let v=s.bottom+6,A=v;if(g>0&&v+g>i-r&&s.top-g-6>=r)A=s.top-g-6;else{let N=g>0?Math.min(g,i-r*2):Math.min(200,i-r*2),T=Math.max(r,i-N-r);A=Math.max(r,Math.min(v,T))}e.style.top=`${Math.round(A)}px`}function Os(e,t,n){let s=t.mergeQueue,o=t.testQueue,i=s?.active,r=s?.queued||[],d=o?.running||[],g=o?.queued||[],u=o?.maxConcurrentTestRuns??t.snapshot?.maxConcurrentTestRuns??1,c=!!(t.snapshot?.queuesPaused||s?.queuesPaused||o?.queuesPaused),m=!!t.snapshot?.hibernateActive,f=i?d.find(h=>h.taskId===i.taskId&&h.kind==="MergeVerify"):void 0,v=i?`<div class="queue-entry" data-pop-task="${i.taskId}">
         <div class="queue-entry-head">
           <span><span class="task-key task-key-sm">#${i.taskId}</span> <strong>${a(i.taskTitle)}</strong></span>
         </div>
         ${os(i,void 0,f)}
       </div>`:'<div class="empty-col" style="padding:10px;">当前没有正在合入的工单</div>',A=r.length>0?r.map(h=>`
        <div class="queue-entry" data-pop-task="${h.taskId}">
          <div class="queue-entry-head">
            <span><strong>#${h.queuePosition}</strong> <span class="task-key task-key-sm">#${h.taskId}</span> ${a(h.taskTitle)}</span>
          </div>
          <div class="card-meta">
            ${h.blockedByMergeLock?'<span class="tag tag-warn">🔒 等冲突单解锁</span>':""}
            ${h.likelyReusableVerification?'<span class="tag tag-hash">⚡ 可复用验证</span>':""}
            ${h.estimatedWaitMs?`<span class="text-muted">预计等 ~${Ke(h.estimatedWaitMs)}</span>`:""}
            <span class="tag tag-prio">P${h.priority}</span>
          </div>
        </div>
      `).join(""):"",N=d.length>0?d.map(h=>`
        <div class="queue-entry" data-pop-task="${h.taskId}">
          <div class="queue-entry-head">
            <span><span class="task-key task-key-sm">#${h.taskId}</span> <strong>${a(h.taskTitle)}</strong></span>
          </div>
          ${Hn(h,"Running",!1)}
        </div>
      `).join(""):'<div class="empty-col" style="padding:10px;">当前无运行中的托管测试</div>',T=g.length>0?g.map(h=>`
        <div class="queue-entry" data-pop-task="${h.taskId}">
          <div class="queue-entry-head">
            <span><strong>第 ${h.queuePosition} 位</strong> <span class="task-key task-key-sm">#${h.taskId}</span> ${a(h.taskTitle)}</span>
            <span class="test-progress-meta">${h.estimatedRemainingMs?`约等 ~${Ke(h.estimatedRemainingMs)}`:a(h.verifyPreset)}</span>
          </div>
        </div>
      `).join(""):"",L=c&&!m?`<div class="banner banner-warn" style="margin-bottom:10px;display:flex;justify-content:space-between;align-items:center;gap:8px;">
         <span>⏸ 合并与测试队列已暂停，排队中的合并与托管测试暂不拉取执行</span>
         <button type="button" class="btn btn-sm btn-primary" id="popResumeQueuesBtn">▶ 恢复队列</button>
       </div>`:"",E=s?.mergeLockTaskId?`<div class="banner banner-warn" style="margin-bottom:10px;display:flex;justify-content:space-between;align-items:center;gap:8px;">
         <span>🔒 工单 <strong>#${s.mergeLockTaskId}</strong> 正在修复合并冲突，已暂停拉取其他工单合入</span>
         <button type="button" class="btn btn-sm" id="popUnlockMergeBtn">手动解锁</button>
       </div>`:"",S=(o?.diagnostics||[]).filter(h=>h.severity==="Warning"||h.severity==="Error"),O=S.length>0?`<div class="banner banner-warn" style="margin-bottom:10px;display:flex;justify-content:space-between;align-items:center;gap:8px;">
         <span>⚠ 检测到 ${S.length} 项测试效能告警：${a(S[0].title)}</span>
         ${n.onOpenTestProfilerModal?'<button type="button" class="btn btn-xs" id="popBannerProfilerBtn">查看画像</button>':""}
       </div>`:"";e.innerHTML=`
    <div class="section-head" style="margin-bottom:10px;">
      <h3 style="margin:0;font-size:13px;color:var(--text);">🔀 合并与测试队列实况</h3>
      <div class="action-bar" style="gap:6px;">
        <span class="text-muted">共享并发上限 ${d.length}/${u}</span>
        <button type="button" class="btn btn-xs ${c?"btn-primary":""}" id="popToggleQueuesPausedBtn" ${m?"disabled":""}>${c?"▶ 恢复队列":"⏸ 暂停队列"}</button>
        ${n.onOpenTestProfilerModal?'<button type="button" class="btn btn-xs" id="popOpenProfilerBtn">🧪 测试画像</button>':""}
      </div>
    </div>
    ${L}
    ${E}
    ${O}
    <div class="queue-grid">
      <div class="queue-col">
        <div class="queue-col-head">
          <span>串行合并流水线</span>
          <span class="column-count">${(i?1:0)+r.length}</span>
        </div>
        ${v}
        ${A?`<div class="text-muted" style="margin-top:4px;">等待顺位（${r.length}）</div>${A}`:""}
      </div>
      <div class="queue-col">
        <div class="queue-col-head">
          <span>托管测试并发槽</span>
          <span class="column-count">${d.length}/${u} · 队 ${g.length}</span>
        </div>
        ${N}
        ${T?`<div class="text-muted" style="margin-top:4px;">排队名单（${g.length}）</div>${T}`:""}
      </div>
    </div>
  `,e.querySelectorAll("[data-pop-task]").forEach(h=>{h.onclick=()=>{e.classList.add("hidden"),n.onSelectTask(Number(h.dataset.popTask))}});let I=e.querySelector("#popToggleQueuesPausedBtn");I&&!m&&(I.onclick=()=>{n.onUpdateRuntime(void 0,void 0,void 0,void 0,void 0,!c)});let M=e.querySelector("#popResumeQueuesBtn");M&&(M.onclick=()=>{n.onUpdateRuntime(void 0,void 0,void 0,void 0,void 0,!1)});let P=e.querySelector("#popUnlockMergeBtn");if(P&&s?.mergeLockTaskId){let h=s.mergeLockTaskId;P.onclick=()=>{(async()=>await Fe(`确定手动解除工单 #${h} 的合并独占锁吗？`,"解除合并独占锁","确认解除")&&n.onUpdateRuntime(void 0,void 0,void 0,void 0,!0))()}}for(let h of["popOpenProfilerBtn","popBannerProfilerBtn"]){let H=e.querySelector(`#${h}`);H&&n.onOpenTestProfilerModal&&(H.onclick=()=>{e.classList.add("hidden"),n.onOpenTestProfilerModal?.()})}}function rs(e,t,n){let s=document.activeElement;if(s&&e.contains(s)&&s.closest("#resAntigravityForm"))return;let{snapshot:o,adapters:i,testQueue:r}=t,d=t.hasActiveRepository!==!1&&!!o,g=o?.maxConcurrency??8,u=r?.maxConcurrentTestRuns??o?.maxConcurrentTestRuns??1,c=Math.max(1,o?.totalLogicalProcessors??16),m=o?.testMaxCpuCores??0,f=m>0&&m<c?`${m}/${c}`:`不限(${c})`,v=(i||[]).find(y=>y.name==="antigravity"),A=e.dataset.antigravityConnectOpen==="1",N=xr(t),T=Tr(N),L=Mr(N),E=t.userConfig?.effectiveDefaultAdapter||t.config?.defaultAdapter||"",S=wo(i,E,A),O=d&&o?`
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
          <span class="stepper-val">${f}</span>
          <button type="button" class="btn btn-sm" id="resIncCores">+</button>
        </div>
      </div>
    `:'<div class="text-muted" style="font-size:11.5px;padding:4px 0 8px;">当前未选择 Git 仓库，添加或新建仓库后可调节该仓库的运行槽与验证并发。</div>';e.innerHTML=`
    <div class="section-head" style="margin-bottom:8px;">
      <h3 style="margin:0;font-size:13px;color:var(--text);">⚙ 并发与运行环境</h3>
      <span class="text-muted">${d&&o?`${a(o.repositoryName)} (${a(o.baseBranch)})`:"无仓库模式"}</span>
    </div>
    ${O}
    ${Ir(t)}
    <div style="margin-top:8px;padding-top:8px;border-top:1px solid var(--border-subtle);">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:6px;">
        <span class="text-muted">执行环境（Harness）</span>
        ${E?`<span class="text-muted" style="font-size:11px;">默认：${a(E)}</span>`:""}
      </div>
      ${S}
      ${v?`
      <div id="resAntigravityForm" class="${A?"":"hidden"}" style="margin-top:8px;padding:8px;border:1px solid var(--border-subtle);border-radius:6px;background:var(--surface-2);">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:6px;flex-wrap:wrap;">
          <span style="font-size:11px;font-weight:600;">Antigravity 连接配置（可选）</span>
          <div style="display:flex;gap:4px;">
            <button type="button" class="btn btn-xs" id="resCopyChatPromptBtn" title="${a(L)}">复制对话指令</button>
            <button type="button" class="btn btn-xs" id="resCopySyncCmdBtn" title="${a(T)}">复制脚本命令</button>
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
  `;let I=e.querySelector("#resDecConc");I&&(I.onclick=()=>{n.onUpdateRuntime(void 0,Math.max(1,g-1))});let M=e.querySelector("#resIncConc");M&&(M.onclick=()=>{n.onUpdateRuntime(void 0,Math.min(32,g+1))});let P=e.querySelector("#resDecTest");P&&(P.onclick=()=>{n.onUpdateRuntime(void 0,void 0,Math.max(1,u-1))});let h=e.querySelector("#resIncTest");h&&(h.onclick=()=>{n.onUpdateRuntime(void 0,void 0,Math.min(16,u+1))});let H=e.querySelector("#resDecCores");H&&(H.onclick=()=>{if(c<=1)return;let y=m<=0||m>=c?c-1:Math.max(1,m-1);n.onUpdateRuntime(void 0,void 0,void 0,y)});let F=e.querySelector("#resIncCores");F&&(F.onclick=()=>{if(m<=0||m>=c)return;let y=m+1>=c?0:m+1;n.onUpdateRuntime(void 0,void 0,void 0,y)}),e.querySelector("#resOpenPerfPlanBtn")?.addEventListener("click",()=>{n.onOpenPerformancePlanModal?.()}),e.querySelectorAll(".res-quick-preset-btn").forEach(y=>{y.onclick=()=>{let W=y.dataset.presetId||"";!W||!n.onApplyPerformancePreset||(y.disabled=!0,n.onApplyPerformancePreset(W).finally(()=>{y.disabled=!1}))}});let z=e.querySelector("#resProbeAntigravityBtn");z&&(z.onclick=()=>{n.onProbeAntigravity&&(z.disabled=!0,z.textContent="检测中...",n.onProbeAntigravity().finally(()=>{z.disabled=!1,z.textContent="重连检测"}))});let K=e.querySelector("#resToggleConnectBtn"),$=e.querySelector("#resAntigravityForm");K&&$&&(K.onclick=()=>{let y=$.classList.contains("hidden");e.dataset.antigravityConnectOpen=y?"1":"0",$.classList.toggle("hidden",!y),K.textContent=y?"收起配置":"连接配置"});let B=e.querySelector("#resCopyChatPromptBtn");B&&(B.onclick=()=>{navigator.clipboard?.writeText(L).then(()=>{n.onShowToast?.("已复制对话指令（含绝对路径），请粘贴发送到任意 Antigravity 对话执行")}).catch(()=>{n.onShowToast?.(`请复制发送到 Antigravity 对话：${L}`)})});let k=e.querySelector("#resCopySyncCmdBtn");k&&(k.onclick=()=>{navigator.clipboard?.writeText(T).then(()=>{n.onShowToast?.("已复制脚本命令（含绝对路径），需在具备 Antigravity 环境变量的会话终端执行")}).catch(()=>{n.onShowToast?.(`请手动执行：${T}`)})});let D=e.querySelector("#resAgSubmitBtn");D&&(D.onclick=()=>{if(!n.onConnectAntigravity)return;let y=e.querySelector("#resAgAddress")?.value.trim()??"",W=e.querySelector("#resAgToken")?.value.trim()??"",l=e.querySelector("#resAgProjectId")?.value.trim()??"";if(!y||!W){n.onShowToast?.("请填写服务地址和 CSRF 令牌");return}D.disabled=!0,D.textContent="连接中...",n.onConnectAntigravity({lsAddress:y,csrfToken:W,projectId:l||void 0}).then(p=>{p?.connected&&(e.dataset.antigravityConnectOpen="0")}).finally(()=>{D.disabled=!1,D.textContent="连接"})}),ko(e,n)}function Ir(e){let t=e.performancePlan;if(!t)return"";let n=t.currentMaxCpuPerformancePercent!==null&&t.currentMaxCpuPerformancePercent!==void 0?`${t.currentMaxCpuPerformancePercent}%`:t.cpuControlSupported?"未知":"不支持",s=t.nextTrigger?`下次：${t.nextTrigger.displayText} → ${t.nextTrigger.presetName}`:t.enabled?"暂无待触发规则":"自动计划已停用",o=(t.presets||[]).slice(0,6).map(i=>`<button type="button" class="btn btn-xs ${t.activePresetId===i.id?"btn-primary":""} res-quick-preset-btn" data-preset-id="${a(i.id)}" title="${a(i.description||i.name)}">${a(i.name)}</button>`).join("");return`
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
  `}var So=!1,Ce=null;function Fn(){return{modal:document.getElementById("pathPickerModal"),titleEl:document.getElementById("pathPickerTitle"),quickBarEl:document.getElementById("pathPickerQuickBar"),breadcrumbsEl:document.getElementById("pathPickerBreadcrumbs"),addressInput:document.getElementById("pathPickerAddressInput"),goBtn:document.getElementById("pathPickerGoBtn"),upBtn:document.getElementById("pathPickerUpBtn"),rootsBtn:document.getElementById("pathPickerRootsBtn"),refreshBtn:document.getElementById("pathPickerRefreshBtn"),hiddenCb:document.getElementById("pathPickerHiddenCb"),filterInput:document.getElementById("pathPickerFilterInput"),newFolderToggleBtn:document.getElementById("pathPickerNewFolderToggleBtn"),newFolderWrap:document.getElementById("pathPickerNewFolderWrap"),newFolderInput:document.getElementById("pathPickerNewFolderInput"),newFolderCreateBtn:document.getElementById("pathPickerNewFolderCreateBtn"),newFolderCancelBtn:document.getElementById("pathPickerNewFolderCancelBtn"),listEl:document.getElementById("pathPickerList"),noticeEl:document.getElementById("pathPickerNotice"),selectedPreviewEl:document.getElementById("pathPickerSelectedPreview"),confirmBtn:document.getElementById("pathPickerConfirmBtn"),cancelBtn:document.getElementById("pathPickerCancelBtn"),closeBtn:document.getElementById("closePathPickerBtn")}}function ls(e){if(!Ce)return;let t=Ce.resolve;Ce=null,Te("pathPickerModal"),t(e)}async function Mt(e){if(!Ce)return;let t=Fn();t.listEl.innerHTML='<div class="empty-col" style="padding:24px;">正在读取目录...</div>',t.noticeEl.classList.add("hidden");try{let n=await Ce.transport.browseFileSystem({path:e,mode:Ce.mode,includeHidden:Ce.includeHidden});if(!Ce)return;Ce.lastResult=n,Ce.currentPath=n.currentPath||"",Ce.mode==="directory"&&(Ce.selectedPath=n.currentPath||""),n.requestedPathMissing&&(t.noticeEl.textContent=n.currentPath?`原路径不存在，已自动定位到最近上级目录：${n.currentPath}`:"原路径不存在，已切换至磁盘根目录列表。",t.noticeEl.classList.remove("hidden")),qs()}catch(n){t.listEl.innerHTML=`<div class="banner banner-err">读取目录失败：${a(n.message)}</div>`}}function qs(){if(!Ce||!Ce.lastResult)return;let e=Fn(),t=Ce.lastResult;e.addressInput.value=t.currentPath||"",e.upBtn.disabled=t.isRootList&&!t.parentPath,e.newFolderToggleBtn.classList.toggle("hidden",!Ce.allowCreateFolder||!t.currentPath),t.currentPath||e.newFolderWrap.classList.add("hidden"),e.quickBarEl.innerHTML=(t.quickAccess||[]).map(i=>{let r=i.kind==="home"?"home":i.kind==="drive"?"hard-drive":i.kind==="repo"?"git-branch":"folder";return`<button type="button" class="path-quick-chip ${t.currentPath&&t.currentPath.toLowerCase()===i.fullPath.toLowerCase()?"is-active":""}" data-pp-jump="${a(i.fullPath)}" title="${a(i.fullPath)}">${me(r,12)}<span>${a(i.label)}</span></button>`}).join(""),e.quickBarEl.querySelectorAll("[data-pp-jump]").forEach(i=>{i.onclick=()=>{Mt(i.dataset.ppJump||"")}});let n=[`<button type="button" class="path-crumb-btn ${t.isRootList?"is-active":""}" data-pp-crumb="__roots__" title="磁盘与根目录">${me("hard-drive",12)}<span>根目录</span></button>`,...(t.breadcrumbs||[]).map((i,r,d)=>`<span class="path-crumb-sep">/</span><button type="button" class="path-crumb-btn ${r===d.length-1?"is-active":""}" data-pp-crumb="${a(i.fullPath)}" title="${a(i.fullPath)}">${a(i.label)}</button>`)].join("");e.breadcrumbsEl.innerHTML=n,e.breadcrumbsEl.querySelectorAll("[data-pp-crumb]").forEach(i=>{i.onclick=()=>{let r=i.dataset.ppCrumb||"";Mt(r==="__roots__"?"__roots__":r)}});let s=Ce.filterText.trim().toLowerCase(),o=(t.entries||[]).filter(i=>!s||i.name.toLowerCase().includes(s));o.length===0?e.listEl.innerHTML=`<div class="empty-col" style="padding:20px;">${s?"当前筛选无匹配目录或文件":"该目录下没有子文件夹"}</div>`:(e.listEl.innerHTML=o.map(i=>{let r=!!(Ce?.selectedPath&&Ce.selectedPath.toLowerCase()===i.fullPath.toLowerCase()),d=i.isDirectory?i.isGitRepository?"git-branch":"folder":"file-text",g=i.isGitRepository?'<span class="tag tag-hash">Git 仓库</span>':"",u=!i.isDirectory&&typeof i.sizeBytes=="number"?`<span class="text-faint mono">${i.sizeBytes<1024?`${i.sizeBytes} B`:`${(i.sizeBytes/1024).toFixed(1)} KB`}</span>`:"",c=i.isDirectory||Ce?.mode==="all"?`<button type="button" class="btn btn-xs ${r?"btn-primary":""}" data-pp-select="${a(i.fullPath)}">选中</button>`:"",m=i.isDirectory?'<span class="text-faint" style="font-size:10.5px;">进入</span>':"";return`
          <div class="path-entry-row ${r?"is-selected":""}" data-pp-row="${a(i.fullPath)}" data-pp-dir="${i.isDirectory?"1":"0"}">
            <div class="path-entry-main">
              <span class="path-entry-icon ${i.isGitRepository?"is-git":""}">${me(d,15)}</span>
              <span class="path-entry-name" title="${a(i.fullPath)}">${a(i.name)}</span>
              ${g}
            </div>
            <div class="path-entry-actions">
              ${u}
              ${m}
              ${c}
            </div>
          </div>
        `}).join(""),t.truncated&&e.listEl.insertAdjacentHTML("beforeend",'<div class="text-faint" style="padding:6px 10px;">目录内容超过 500 项，可使用上方过滤框快速定位。</div>'),e.listEl.querySelectorAll("[data-pp-row]").forEach(i=>{let r=i.dataset.ppRow||"",d=i.dataset.ppDir==="1";i.onclick=()=>{Ce&&(d?Mt(r):(Ce.selectedPath=r,Ns(),qs()))},i.ondblclick=()=>{Ce&&(!d||Ce.mode==="directory")&&ls(r)}}),e.listEl.querySelectorAll("[data-pp-select]").forEach(i=>{i.onclick=r=>{r.stopPropagation(),Ce&&(Ce.selectedPath=i.dataset.ppSelect||"",Ns(),e.listEl.querySelectorAll("[data-pp-row]").forEach(d=>{let g=(d.dataset.ppRow||"").toLowerCase()===Ce?.selectedPath.toLowerCase();d.classList.toggle("is-selected",g)}))}})),Ns()}function Ns(){if(!Ce)return;let e=Fn(),t=Ce.selectedPath||Ce.currentPath||"";e.selectedPreviewEl.textContent=t||"请进入或选择一个目录",e.confirmBtn.disabled=!t}function Br(){if(So)return;So=!0;let e=Fn();We({id:"pathPickerModal",onClose:()=>{if(Ce){let n=Ce.resolve;Ce=null,n(null)}}}),e.closeBtn.onclick=()=>ls(null),e.cancelBtn.onclick=()=>ls(null),e.confirmBtn.onclick=()=>{let n=Ce?.selectedPath||Ce?.currentPath||"";n&&ls(n)},e.goBtn.onclick=()=>{Mt(e.addressInput.value.trim()||"__roots__")},e.addressInput.addEventListener("keydown",n=>{n.key==="Enter"&&(n.preventDefault(),Mt(e.addressInput.value.trim()||"__roots__"))}),e.upBtn.onclick=()=>{Ce?.lastResult&&Mt(Ce.lastResult.parentPath||"__roots__")},e.rootsBtn.onclick=()=>{Mt("__roots__")},e.refreshBtn.onclick=()=>{Ce&&Mt(Ce.currentPath||"__roots__")},e.hiddenCb.onchange=()=>{Ce&&(Ce.includeHidden=e.hiddenCb.checked,Mt(Ce.currentPath||"__roots__"))},e.filterInput.oninput=()=>{Ce&&(Ce.filterText=e.filterInput.value,qs())},e.newFolderToggleBtn.onclick=()=>{let n=e.newFolderWrap.classList.contains("hidden");e.newFolderWrap.classList.toggle("hidden",!n),n&&(e.newFolderInput.value="",e.newFolderInput.focus())},e.newFolderCancelBtn.onclick=()=>{e.newFolderWrap.classList.add("hidden")};let t=async()=>{if(!Ce||!Ce.currentPath)return;let n=e.newFolderInput.value.trim();if(!n){R("请输入新文件夹名称"),e.newFolderInput.focus();return}e.newFolderCreateBtn.disabled=!0;try{let s=await Ce.transport.createDirectory(Ce.currentPath,n);e.newFolderWrap.classList.add("hidden"),R(`已创建目录：${s.name}`),await Mt(s.fullPath)}catch(s){R(`创建目录失败：${s.message}`)}finally{e.newFolderCreateBtn.disabled=!1}};e.newFolderCreateBtn.onclick=()=>{t()},e.newFolderInput.addEventListener("keydown",n=>{n.key==="Enter"&&(n.preventDefault(),t())})}function Er(e,t={}){Br(),Ce&&(Ce.resolve(null),Ce=null);let n=Fn();return n.titleEl.textContent=t.title||"选择本地目录路径",n.filterInput.value="",n.hiddenCb.checked=!1,n.newFolderWrap.classList.add("hidden"),new Promise(s=>{Ce={transport:e,mode:t.mode||"directory",allowCreateFolder:!!t.allowCreateFolder,currentPath:t.initialPath?.trim()||"",selectedPath:t.initialPath?.trim()||"",includeHidden:!1,filterText:"",lastResult:null,resolve:s},Re("pathPickerModal",{focusSelector:"#pathPickerAddressInput"}),Mt(t.initialPath?.trim()||void 0)})}function On(e,t,n={}){if(!e||e.dataset.pathPickerWired==="1")return;e.dataset.pathPickerWired="1";let s=document.createElement("div");s.className="path-input-group";let o=e.parentElement;o&&(o.insertBefore(s,e),s.appendChild(e));let i=document.createElement("button");i.type="button",i.className="btn btn-sm path-browse-btn",i.title=n.title||"浏览并选择路径",i.innerHTML=`${me("folder",13)}<span>选择路径</span>`,i.onclick=()=>{Er(t,{...n,initialPath:e.value.trim()||n.initialPath}).then(r=>{r&&(e.value=r,e.dispatchEvent(new Event("input",{bubbles:!0})),e.dispatchEvent(new Event("change",{bubbles:!0})))})},s.appendChild(i)}function Pr(e){return e.split(/[\r\n,，]+/).map(t=>t.trim()).filter(Boolean)}function xo(e){return e==="Svn"?'<span class="tag">SVN</span>':e==="Directory"?'<span class="tag">目录</span>':""}function To(e){if(e.effectiveIsolationMode==="InPlaceBackup"){let t=e.isolationModeReason||"仓库体量较大，已切换为原地受影响文件备份模式（串行执行与测试）";return`<span class="tag tag-warn" title="${a(t)}">原地备份</span>`}return""}function ds(e,t,n){let s=t.repositories||[],o=t.activeRepositoryId||null,i=s.length===0?'<div class="text-muted" style="padding:10px 4px;font-size:12px;">尚未登记任何 Git 仓库。可点击下方按钮添加已有仓库或新建一个仓库。</div>':s.map(r=>{let d=!!(o&&r.id===o),g=r.exists?r.loadError?'<span class="tag tag-warn">加载异常</span>':r.runningTaskCount>0||r.mergeQueuedCount>0?`<span class="tag tag-hash">运行 ${r.runningTaskCount}${r.mergeQueuedCount>0?` · 合并 ${r.mergeQueuedCount}`:""}</span>`:`<span class="tag">活跃 ${r.activeTaskCount}</span>`:'<span class="tag tag-warn">目录缺失</span>';return`
        <button type="button" class="repo-switcher-item ${d?"is-active":""}" data-switch-repo="${a(r.id)}" title="${a(r.path)}">
          <div class="repo-switcher-item-top">
            <span class="repo-switcher-name">${d?"✓ ":""}${a(r.name)} <span class="text-muted" style="font-weight:400;">· ${a(r.baseBranch||"main")}</span></span>
            <div style="display:flex;gap:4px;align-items:center;flex-shrink:0;">
              ${xo(r.vcsKind)}
              ${To(r)}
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
      <h3 style="margin:0;font-size:13px;color:var(--text);display:flex;align-items:center;gap:6px;">${me("folder",14)}<span>切换 Git 仓库</span></h3>
      <span class="text-muted">${s.length} 个已登记</span>
    </div>
    <div class="repo-switcher-list">${i}</div>
    <div class="repo-switcher-footer">
      <button type="button" class="btn btn-primary btn-sm" id="popAddRepoBtn">${me("plus",13)}<span>添加 / 新建仓库</span></button>
      <button type="button" class="btn btn-sm" id="popOpenUserConfigBtn">${me("sliders",13)}<span>用户配置</span></button>
    </div>
  `,e.querySelectorAll("[data-switch-repo]").forEach(r=>{r.onclick=()=>{let d=r.dataset.switchRepo||"";if(!d||d===o){e.classList.add("hidden");return}r.disabled=!0,n.onSwitchRepo(d).finally(()=>{e.classList.add("hidden")})}}),e.querySelector("#popAddRepoBtn").onclick=()=>{e.classList.add("hidden"),n.onOpenManager("repos")},e.querySelector("#popOpenUserConfigBtn").onclick=()=>{e.classList.add("hidden"),n.onOpenManager("user")}}function Mo(e,t,n,s){let o=t.adapters||[],i=t.userConfig,r=i?.defaultAdapter||"auto",d=i?.effectiveDefaultAdapter||t.config?.defaultAdapter||"",g=[`<option value="auto"${r==="auto"?" selected":""}>自动选择可用运行环境${d?`（当前：${a(d)}）`:""}</option>`,...o.map(T=>{let L=T.displayName||T.name,E=T.isAvailable?"就绪":"未连";return`<option value="${a(T.name)}"${r===T.name?" selected":""}>${a(L)} (${E})</option>`})].join(""),u=o.map(T=>`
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
          <h3>${me("folder",15)}<span>添加已有本地 Git 仓库</span></h3>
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
          <h3>${me("folder-plus",15)}<span>新建本地 Git 仓库</span></h3>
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
          <h3 style="margin:0;font-size:13px;">${me("bot",15)}<span>逐用户默认执行环境与模型档位（Harness）</span></h3>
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
          <h3 style="margin:0;font-size:13px;">${me("zap",15)}<span>无仓库工作流能力（Global / Builtin &amp; session_local）</span></h3>
          <div class="action-bar">
            <button type="button" id="emptyOpenSessionLocalBtn" class="btn btn-primary btn-sm">⚡ 轻量活跃流程 (session_local)</button>
            <button type="button" id="emptyOpenWorkflowLibBtn" class="btn btn-sm">打开流程库</button>
          </div>
        </div>
        <p class="text-muted" style="font-size:12px;margin:0;">无需关联 Git 仓库即可浏览与编辑全局/内置工作流模板，或启动并审批轻量级 session_local (wfl_*) 运行。</p>
      </div>
    </div>
  `,On(e.querySelector("#emptyAddRepoPath"),n,{title:"选择本地 Git 仓库目录",mode:"directory",allowCreateFolder:!1}),On(e.querySelector("#emptyCreateRepoPath"),n,{title:"选择或新建仓库目录",mode:"directory",allowCreateFolder:!0});let c=e.querySelector("#emptyAddRepoForm");c.onsubmit=T=>{T.preventDefault();let L=e.querySelector("#emptyAddRepoBtn"),E=e.querySelector("#emptyAddRepoPath").value.trim(),S=e.querySelector("#emptyAddRepoName").value.trim(),O=e.querySelector("#emptyAddRepoBranch").value.trim(),I=e.querySelector("#emptyAddInitGit").checked;E&&(L.disabled=!0,L.textContent="添加中...",n.addOrCreateRepository({path:E,name:S||void 0,baseBranch:O||void 0,createDirectory:!1,initializeGit:I,createInitialCommit:!0,activate:!0}).then(async M=>{R(`已添加仓库：${M.repository.name}`),await s.onRepositoryChanged()}).catch(M=>{R(`添加仓库失败：${M.message}`)}).finally(()=>{L.disabled=!1,L.textContent="添加并进入看板"}))};let m=e.querySelector("#emptyCreateRepoForm");m.onsubmit=T=>{T.preventDefault();let L=e.querySelector("#emptyCreateRepoBtn"),E=e.querySelector("#emptyCreateRepoPath").value.trim(),S=e.querySelector("#emptyCreateRepoName").value.trim(),O=e.querySelector("#emptyCreateRepoBranch").value.trim()||"main",I=e.querySelector("#emptyCreateInitCommit").checked;E&&(L.disabled=!0,L.textContent="创建中...",n.addOrCreateRepository({path:E,name:S||void 0,baseBranch:O,createDirectory:!0,initializeGit:!0,createInitialCommit:I,activate:!0}).then(async M=>{R(`已新建并切换到仓库：${M.repository.name}`),await s.onRepositoryChanged()}).catch(M=>{R(`新建仓库失败：${M.message}`)}).finally(()=>{L.disabled=!1,L.textContent="新建并进入看板"}))};let f=e.querySelector("#emptyUserPrefForm"),v=e.querySelector("#emptyPrefAdapter"),A=e.querySelector("#emptyPrefModelHost"),N=mt(A,{transport:n,boardState:t,adapterName:v.value,value:i?.defaultModel||"",allowEmpty:!0,emptyLabel:"（留空 / 按环境默认模型）",includeTierOptions:!0,allowCustom:!0});v.onchange=()=>{N.setState({adapterName:v.value})},f.onsubmit=T=>{T.preventDefault();let L=v.value,E=N.getValue();n.updateUserConfig({defaultAdapter:L,defaultModel:E}).then(async()=>{R("已保存逐用户默认执行环境配置"),await s.onUserConfigUpdated()}).catch(S=>{R(`保存失败：${S.message}`)})},e.querySelector("#emptyOpenSessionLocalBtn")?.addEventListener("click",()=>{s.onOpenSessionLocal?.()}),e.querySelector("#emptyOpenWorkflowLibBtn")?.addEventListener("click",()=>{s.onOpenWorkflowLibrary?.()})}function Io(e,t){let n=document.getElementById("repoManagerBody"),s=document.getElementById("repoMgrTabReposBtn"),o=document.getElementById("repoMgrTabUserBtn"),i="repos",r=null,d=[],g=null,u=null,c=[],m=()=>{for(let L of c)L.destroy();c=[]},f=()=>{m(),Te("repoManagerModal")};We({id:"repoManagerModal",onClose:f}),document.getElementById("closeRepoManagerBtn").onclick=f,s.onclick=()=>{i="repos";try{A()}catch(L){R(`渲染仓库配置面板失败：${L.message}`)}},o.onclick=()=>{i="user";try{A()}catch(L){R(`渲染仓库配置面板失败：${L.message}`)}};async function v(L){r=L;try{let E=await e.listRepositories();d=E.repositories||[],g=E.activeRepositoryId||null,u=E.userConfig||L?.userConfig||null}catch{d=L?.repositories||[],g=L?.activeRepositoryId||null,u=L?.userConfig||null}try{A()}catch(E){R(`渲染仓库配置面板失败：${E.message}`)}}function A(){s.classList.toggle("active",i==="repos"),o.classList.toggle("active",i==="user"),i==="repos"?N():T()}function N(){m();let L=r?.adapters||[],E=d.length===0?'<div class="text-muted" style="padding:12px 0;">当前尚未登记任何 Git 仓库，请在下方添加已有目录或新建仓库。</div>':d.map(I=>{let M=!!(g&&I.id===g),P=I.configuredDefaultAdapter||"",h=[`<option value=""${P?"":" selected"}>跟随用户默认${u?.effectiveDefaultAdapter?`（${a(u.effectiveDefaultAdapter)}）`:""}</option>`,...L.map(K=>{let $=K.displayName||K.name;return`<option value="${a(K.name)}"${P.toLowerCase()===K.name.toLowerCase()?" selected":""}>${a($)}（${K.isAvailable?"就绪":"未连"}）</option>`})].join(""),H=!!(I.configuredDefaultAdapter||I.configuredDefaultModel),F=I.effectiveDefaultAdapter||u?.effectiveDefaultAdapter||"-",z=I.effectiveDefaultModel||u?.effectiveDefaultModel||"-";return`
          <div class="repo-mgr-row ${M?"is-active":""}">
            <div style="min-width:0;flex:1;">
              <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                <strong>${a(I.name)}</strong>
                <span class="tag">${a(I.baseBranch||"main")}</span>
                ${xo(I.vcsKind)}
                ${To(I)}
                ${H?`<span class="tag tag-plan" title="仓库级模型覆写：${a(F)} / ${a(z)}">仓级模型</span>`:""}
                ${M?'<span class="tag tag-hash">当前活跃</span>':""}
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
              ${M?"":`<button type="button" class="btn btn-sm btn-primary" data-mgr-switch="${a(I.id)}">切换</button>`}
              <button type="button" class="btn btn-sm btn-danger" data-mgr-remove="${a(I.id)}" data-mgr-name="${a(I.name)}">移除</button>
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
    `;for(let I of d){let M=n.querySelector(`[data-mgr-default-adapter="${CSS.escape(I.id)}"]`),P=n.querySelector(`[data-mgr-default-model-host="${CSS.escape(I.id)}"]`),h=n.querySelector(`[data-mgr-save-model="${CSS.escape(I.id)}"]`),H=n.querySelector(`[data-mgr-reset-model="${CSS.escape(I.id)}"]`);if(!M||!P||!h)continue;let F=mt(P,{transport:e,boardState:r,adapterName:M.value||"auto",value:I.configuredDefaultModel||"",allowEmpty:!0,emptyLabel:"（跟随用户默认）",includeTierOptions:!0,allowCustom:!0});c.push(F),M.onchange=()=>{F.setState({adapterName:M.value||"auto"})},h.onclick=()=>{h.disabled=!0,h.textContent="保存中...",e.updateRepositorySettings(I.id,{defaultAdapter:M.value,defaultModel:F.getValue()}).then(async z=>{d=z.repositories||d;let K=z.syncedTaskCount??0,$=K>0?`（已同步更新 ${K} 个未开始工单）`:"";R(`已保存「${z.repository.name}」默认模型配置${$}`),await t.onUserConfigUpdated(),N()}).catch(z=>{R(`保存仓库模型配置失败：${z.message}`)}).finally(()=>{h.disabled=!1,h.textContent="保存模型"})},H&&(H.onclick=()=>{H.disabled=!0,e.updateRepositorySettings(I.id,{defaultAdapter:"",defaultModel:""}).then(async z=>{d=z.repositories||d;let K=z.syncedTaskCount??0,$=K>0?`（已同步更新 ${K} 个未开始工单）`:"";R(`已恢复「${z.repository.name}」跟随用户默认模型${$}`),await t.onUserConfigUpdated(),N()}).catch(z=>{R(`恢复默认失败：${z.message}`)}).finally(()=>{H.disabled=!1})})}n.querySelectorAll("[data-mgr-wt-toggle]").forEach(I=>{I.onchange=()=>{let M=I.dataset.mgrWtToggle||"";if(!M)return;let P=I.checked;I.disabled=!0,e.updateRepositorySettings(M,{requireWalkthrough:P}).then(async h=>{d=h.repositories||d,R(`已为仓库「${h.repository.name}」${P?"开启":"关闭"}默认 Walkthrough 要求`),await t.onUserConfigUpdated()}).catch(h=>{I.checked=!P,R(`更新仓库 Walkthrough 开关失败：${h.message}`)}).finally(()=>{I.disabled=!1})}}),n.querySelectorAll("[data-mgr-audit-toggle]").forEach(I=>{I.onchange=()=>{let M=I.dataset.mgrAuditToggle||"";if(!M)return;let P=I.checked;I.disabled=!0,e.updateRepositorySettings(M,{requireParentAuditRound:P}).then(async h=>{d=h.repositories||d,R(`已为仓库「${h.repository.name}」${P?"开启":"关闭"}父单收尾前独立审计轮次`),await t.onUserConfigUpdated()}).catch(h=>{I.checked=!P,R(`更新父单独立审计开关失败：${h.message}`)}).finally(()=>{I.disabled=!1})}}),n.querySelectorAll("[data-mgr-review-policy]").forEach(I=>{let M=I.dataset.mgrReviewPolicy||"",P=I.value;I.dataset.prev=P,I.onchange=()=>{if(!M)return;let h=I.value,H=I.dataset.prev||"Agent";I.disabled=!0,e.updateRepositorySettings(M,{reviewPolicy:h}).then(async F=>{d=F.repositories||d,I.dataset.prev=h,R(`已将「${F.repository.name}」最低审阅策略设为 ${h}`),await t.onUserConfigUpdated()}).catch(F=>{I.value=H,R(`更新审阅策略失败：${F.message}`)}).finally(()=>{I.disabled=!1})}}),n.querySelectorAll("[data-mgr-scope-mode]").forEach(I=>{let M=I.dataset.mgrScopeMode||"",P=I.value;I.dataset.prev=P,I.onchange=()=>{if(!M)return;let h=I.value,H=I.dataset.prev||"EnforceWhenDeclared";I.disabled=!0,e.updateRepositorySettings(M,{scopeEnforcement:h}).then(async F=>{d=F.repositories||d,I.dataset.prev=h,R(`已将「${F.repository.name}」范围校验模式设为 ${h}`),await t.onUserConfigUpdated()}).catch(F=>{I.value=H,R(`更新范围校验模式失败：${F.message}`)}).finally(()=>{I.disabled=!1})}}),n.querySelectorAll("[data-mgr-isolation-mode]").forEach(I=>{let M=I.dataset.mgrIsolationMode||"",P=I.value;I.dataset.prev=P,I.onchange=()=>{if(!M)return;let h=I.value,H=I.dataset.prev||"Auto";I.disabled=!0,e.updateRepositorySettings(M,{workspaceIsolationMode:h}).then(async F=>{d=F.repositories||d,I.dataset.prev=h,R(`已将「${F.repository.name}」隔离策略设为 ${h}`),await t.onUserConfigUpdated(),await v(r)}).catch(F=>{I.value=H,R(`更新隔离策略失败：${F.message}`)}).finally(()=>{I.disabled=!1})}}),n.querySelectorAll("[data-mgr-draft-approval-policy]").forEach(I=>{let M=I.dataset.mgrDraftApprovalPolicy||"",P=I.value;I.dataset.prev=P,I.onchange=()=>{if(!M)return;let h=I.value,H=I.dataset.prev||"AutoPromote";I.disabled=!0,e.updateRepositorySettings(M,{workflowDraftApprovalPolicy:h}).then(async F=>{d=F.repositories||d,I.dataset.prev=h,R(`已将「${F.repository.name}」工作流草稿审批策略设为 ${h}`),await t.onUserConfigUpdated()}).catch(F=>{I.value=H,R(`更新工作流草稿审批策略失败：${F.message}`)}).finally(()=>{I.disabled=!1})}}),n.querySelectorAll("[data-mgr-self-expand]").forEach(I=>{I.onchange=()=>{let M=I.dataset.mgrSelfExpand||"";if(!M)return;let P=I.checked;I.disabled=!0,e.updateRepositorySettings(M,{allowAgentSelfExpandScope:P}).then(async h=>{d=h.repositories||d,R(`已为「${h.repository.name}」${P?"允许":"禁止"}代理自批扩范围`),await t.onUserConfigUpdated()}).catch(h=>{I.checked=!P,R(`更新自批扩范围开关失败：${h.message}`)}).finally(()=>{I.disabled=!1})}}),n.querySelectorAll("[data-mgr-save-scopes]").forEach(I=>{let M=I.dataset.mgrSaveScopes||"",P=n.querySelector(`[data-mgr-scopes-input="${CSS.escape(M)}"]`),h=()=>{if(!M||!P)return;let H=Pr(P.value);I.disabled=!0,I.textContent="保存中...",e.updateRepositorySettings(M,{defaultAllowedScopes:H}).then(async F=>{d=F.repositories||d;let z=F.repository.defaultAllowedScopes||[];P.value=z.join(", "),R(z.length>0?`已保存「${F.repository.name}」默认允许范围（${z.length} 条）`:`已清空「${F.repository.name}」默认修改范围限制`),await t.onUserConfigUpdated()}).catch(F=>{R(`保存默认范围失败：${F.message}`)}).finally(()=>{I.disabled=!1,I.textContent="保存范围"})};I.onclick=h,P&&(P.onkeydown=H=>{H.key==="Enter"&&(H.preventDefault(),h())})}),n.querySelectorAll("[data-mgr-switch]").forEach(I=>{I.onclick=()=>{let M=I.dataset.mgrSwitch||"";M&&(I.disabled=!0,e.switchRepository(M).then(async P=>{R(`已切换仓库：${P.repository.name}`),f(),await t.onRepositoryChanged()}).catch(P=>{R(`切换失败：${P.message}`),I.disabled=!1}))}}),n.querySelectorAll("[data-mgr-remove]").forEach(I=>{I.onclick=()=>{let M=I.dataset.mgrRemove||"",P=I.dataset.mgrName||M;M&&(async()=>{if(await Fe(`确定将仓库「${P}」从 AgentBoard 看板列表中移除吗？（不会删除磁盘上的代码目录和历史数据库，后续可随时重新添加）`,"移除仓库登记","确认移除",!0))try{await e.removeRepository(M,!1),R(`已移除仓库登记：${P}`),await t.onRepositoryChanged(),await v(r)}catch(H){let F=H.message;if(F.includes("force=true"))try{if(!await Fe(`${F}

是否强制从看板列表移除？`,"强制移除仓库","强制移除",!0))return;await e.removeRepository(M,!0),R(`已强制移除仓库登记：${P}`),await t.onRepositoryChanged(),await v(r)}catch(z){R(`强制移除失败：${z.message}`)}else R(`移除失败：${F}`)}})()}});let S=n.querySelector("#mgrRepoPath");On(S,e,{title:"选择或新建仓库目录",mode:"directory",allowCreateFolder:!0});let O=n.querySelector("#mgrAddRepoForm");O.onsubmit=I=>{I.preventDefault();let M=n.querySelector("#mgrAddRepoSubmitBtn"),P=n.querySelector("#mgrRepoPath").value.trim(),h=n.querySelector("#mgrRepoName").value.trim(),H=n.querySelector("#mgrRepoBranch").value.trim(),F=n.querySelector("#mgrVcsKind")?.value||"Auto",z=n.querySelector("#mgrIsolationMode")?.value||"Auto",K=n.querySelector("#mgrCreateDir").checked,$=n.querySelector("#mgrInitGit").checked||K&&(F==="Auto"||F==="Git"),B=n.querySelector("#mgrInitCommit").checked;P&&(M.disabled=!0,M.textContent="处理中...",e.addOrCreateRepository({path:P,name:h||void 0,baseBranch:H||void 0,vcsKind:F,workspaceIsolationMode:z,createDirectory:K,initializeGit:$,createInitialCommit:B,activate:!0}).then(async k=>{R(`已登记并切换到仓库：${k.repository.name}`),f(),await t.onRepositoryChanged()}).catch(k=>{R(`登记仓库失败：${k.message}`)}).finally(()=>{M.disabled=!1,M.textContent="+ 登记并切换"}))}}function T(){m();let L=u,E=r?.adapters||[],S=L?.defaultAdapter||"auto",O=L?.effectiveDefaultAdapter||r?.config?.defaultAdapter||"",I=[`<option value="auto"${S==="auto"?" selected":""}>自动选择可用运行环境${O?`（当前生效：${a(O)}）`:""}</option>`,...E.map($=>{let B=$.displayName||$.name;return`<option value="${a($.name)}"${S===$.name?" selected":""}>${a(B)}（${$.isAvailable?"就绪":"未连"}）</option>`})].join(""),M=$=>[`<option value=""${!$||$==="auto"?" selected":""}>跟随默认执行环境${O?`（${a(O)}）`:""}</option>`,...E.map(B=>{let k=B.displayName||B.name;return`<option value="${a(B.name)}"${$.toLowerCase()===B.name.toLowerCase()?" selected":""}>${a(k)}（${B.isAvailable?"就绪":"未连"}）</option>`})].join(""),P=pn.map($=>{let k=L?.modelTiers?.[$.key]?.adapterName||"";return`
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
              <select id="ucTierAdapter_${$.key}">${M(k)}</select>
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
          <div class="text-muted mono" style="font-size:11px;margin-top:4px;word-break:break-all;">配置目录：${a(L?.userHomeDirectory||"~/.agentboard")}</div>
          <div class="text-muted mono" style="font-size:11px;word-break:break-all;">配置文件：${a(L?.configFilePath||"~/.agentboard/user-config.json")}</div>
        </div>

        <div class="tier-config-section">
          <div class="section-head" style="margin-bottom:6px;">
            <h3 style="margin:0;font-size:13px;">${me("bot",14)}<span>用户级模型档位映射（Pro / Flash / Lite）</span></h3>
          </div>
          <div class="text-muted" style="font-size:11.5px;margin-bottom:8px;">
            为 Pro / Flash / Lite 分别绑定实际的运行环境（Harness）与模型。工单、标签、定时任务或 Agent 拆单使用对应档位时会自动路由至此配置。
          </div>
          <div class="stack-sm">${P}</div>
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
          <input id="ucDefaultWorktreeRoot" type="text" value="${a(L?.defaultWorktreeRoot||"")}" placeholder="留空按项目默认 ../.agentboard-worktrees" />
        </label>
        <div class="field-row">
          <label class="field">
            <span>默认监听主机（重启服务生效）</span>
            <input id="ucServerHost" type="text" value="${a(L?.serverHost||"127.0.0.1")}" />
          </label>
          <label class="field">
            <span>默认监听端口（重启服务生效）</span>
            <input id="ucServerPort" type="number" min="1024" max="65535" value="${L?.serverPort||18490}" />
          </label>
        </div>
        <label class="field">
          <span>自定义更新源 URL（可选，预编译包模式生效）</span>
          <input id="ucUpdateFeedUrl" type="text" class="mono" value="${a(L?.updateFeedUrl||"")}" placeholder="留空默认使用 GitHub Releases，可填自定义 manifest.json 或镜像前缀" />
          <span class="text-muted mono" style="font-size:11px;word-break:break-all;">当前实际生效地址：${a(L?.effectiveUpdateFeedUrl||"默认 GitHub Releases")}</span>
        </label>
        <div class="field" style="margin-top:4px;">
          <span>桌面系统通知（本机偏好）</span>
          <label class="checkbox-inline" style="margin-top:4px;font-size:12px;color:var(--text);">
            <input id="ucNotifyHumanAction" type="checkbox" ${L?.notifyOnHumanActionReady!==!1?"checked":""} />
            <span>当【人工参与】工单前置完成、进入待人工处理状态时发送系统桌面通知（默认开启）</span>
          </label>
        </div>
        <div class="action-bar" style="justify-content:flex-end;margin-top:8px;">
          <button type="submit" id="ucSaveBtn" class="btn btn-primary btn-sm">保存用户配置</button>
        </div>
      </form>
    `;let h=n.querySelector("#ucDefaultAdapter"),H=mt(n.querySelector("#ucDefaultModelHost"),{transport:e,boardState:r,adapterName:h.value,value:L?.defaultModel||"",allowEmpty:!0,emptyLabel:"（留空 / 使用各环境默认模型）",includeTierOptions:!0,allowCustom:!0});c.push(H);let F={};for(let $ of pn){let B=n.querySelector(`#ucTierAdapter_${$.key}`),k=n.querySelector(`#ucTierModelHost_${$.key}`),D=L?.modelTiers?.[$.key],y=B.value||h.value||"auto",W=mt(k,{transport:e,boardState:r,adapterName:y,value:D?.model||"",allowEmpty:!0,emptyLabel:`（留空 / 跟随 ${$.label} 环境默认）`,includeTierOptions:!1,allowCustom:!0});c.push(W),F[$.key]={adapterSelect:B,modelSelector:W},B.onchange=()=>{let p=B.value||h.value||"auto",w=p==="auto"?L?.effectiveDefaultAdapter||r?.config?.defaultAdapter||"":p,U=r?.modelsByAdapter?.[w]||[],V=W.getValue(),b=!V||U.some(C=>C.modelId.toLowerCase()===V.toLowerCase());W.setState({adapterName:p,value:b?V:U[0]?.modelId||""})};let l=n.querySelector(`[data-clear-tier="${$.key}"]`);l&&(l.onclick=()=>{B.value="",W.setState({adapterName:h.value||"auto",value:""})})}h.onchange=()=>{H.setState({adapterName:h.value});for(let $ of pn){let B=F[$.key];B.adapterSelect.value||B.modelSelector.setState({adapterName:h.value||"auto"})}};let z=n.querySelector("#ucDefaultWorktreeRoot");On(z,e,{title:"选择默认 Worktree 根目录",mode:"directory",allowCreateFolder:!0});let K=n.querySelector("#userConfigForm");K.onsubmit=$=>{$.preventDefault();let B=n.querySelector("#ucSaveBtn"),k=h.value,D=H.getValue(),y=n.querySelector("#ucDefaultWorktreeRoot").value.trim(),W=n.querySelector("#ucServerHost").value.trim(),l=Number(n.querySelector("#ucServerPort").value)||18490,p=n.querySelector("#ucUpdateFeedUrl").value,w=n.querySelector("#ucNotifyHumanAction").checked,U={pro:{adapterName:F.pro.adapterSelect.value,model:F.pro.modelSelector.getValue()},flash:{adapterName:F.flash.adapterSelect.value,model:F.flash.modelSelector.getValue()},lite:{adapterName:F.lite.adapterSelect.value,model:F.lite.modelSelector.getValue()}};B.disabled=!0,e.updateUserConfig({defaultAdapter:k,defaultModel:D,modelTiers:U,defaultWorktreeRoot:y,serverHost:W,serverPort:l,updateFeedUrl:p.trim(),notifyOnHumanActionReady:w}).then(async V=>{u=V,r&&(r.userConfig=V);let b=V.syncedTaskCount??0,C=b>0?`（已同步更新 ${b} 个未开始工单）`:"";R(`逐用户配置与模型档位已保存${C}`),await t.onUserConfigUpdated(),T()}).catch(V=>{R(`保存失败：${V.message}`)}).finally(()=>{B.disabled=!1})}}return{open(L,E="repos"){i=E,Re("repoManagerModal"),v(L)},close:f}}function Bo(e){let t=null,n=!1,s,o=document.getElementById("systemAlertBar"),i=document.getElementById("repoPopover"),r=document.getElementById("followAgentPopover"),d=document.getElementById("queuePopover"),g=document.getElementById("resourcePopover"),u=document.getElementById("toolsMenuPopover"),c=document.getElementById("filterPopover"),m=document.getElementById("repoBadge"),f=document.getElementById("followAgentBtn"),v=document.querySelector(".view-switch"),A=document.getElementById("queuePillBtn"),N=document.getElementById("resourcePillBtn"),T=document.getElementById("toolsMenuBtn"),L=document.getElementById("moreFilterBtn"),E=document.getElementById("refreshBtn"),S=document.getElementById("createBtn"),O=document.querySelector(".filterbar"),I=document.getElementById("filterTimePreset"),M=document.getElementById("customTimeWrap"),P=document.getElementById("filterCustomFrom"),h=document.getElementById("filterCustomTo"),H=document.getElementById("filterTerminalOnly"),F=document.getElementById("filterTagSelect"),z=document.getElementById("filterIncludeChildTags"),K=document.getElementById("filterSearch"),$=document.getElementById("filterCountBadge"),B=document.getElementById("clearFilterBtn"),k=document.getElementById("activeFilterCount"),D=document.getElementById("archiveBoxBtn"),y=()=>{E.innerHTML=`${me("refresh",13)}<span>刷新</span>`,S.innerHTML=`${me("plus",13)}<span>新建</span>`,u.querySelectorAll("[data-menu-icon]").forEach(C=>{let x=C.dataset.menuIcon;if(x){let _=C.textContent||"";C.innerHTML=`${me(x,14)}<span>${a(_)}</span>`}});let b={system:"monitor",light:"sun",dark:"moon"};u.querySelectorAll("[data-theme-pref]").forEach(C=>{let x=C.dataset.themePref,_=C.textContent||"";C.innerHTML=`${me(b[x],12)}<span>${a(_)}</span>`})},W=()=>{let b=ho(),C=Ws();u.querySelectorAll("[data-theme-pref]").forEach(x=>{x.classList.toggle("active",x.dataset.themePref===b)}),T.title=`外观主题（${Fs(b,C)}）、调度管理、仓库与维护`};y(),W(),bo(()=>{W(),e.onTimelineThemeChanged()}),u.querySelectorAll("[data-theme-pref]").forEach(b=>{b.onclick=()=>{let C=b.dataset.themePref,x=yo(C);R(`已切换主题：${Fs(C,x)}`)}});let l=b=>{for(let C of[i,r,d,g,u,c])C!==b&&C.classList.add("hidden")},p=(b,C,x,_="auto")=>{let Q=b.classList.contains("hidden");if(l(b),!Q){b.classList.add("hidden");return}x&&x(),b.classList.remove("hidden"),$o(b,C,_)};m.onclick=b=>{b.stopPropagation(),p(i,m,()=>{let C=e.getBoardState();C&&ds(i,C,e.repoSwitcherCallbacks)},"left")},f.onclick=b=>{b.stopPropagation(),p(r,f,()=>{e.onRenderFollowAgentPopover()},"right")},A.onclick=b=>{b.stopPropagation();let C=e.getBoardState();if(!Ye(C)){e.onOpenRepoManager(C,"repos");return}p(d,A,()=>{let x=e.getBoardState();x&&Os(d,x,e.popoverCallbacks)},"right")},N.onclick=b=>{b.stopPropagation(),p(g,N,()=>{let C=e.getBoardState();C&&rs(g,C,e.popoverCallbacks)},"right")},T.onclick=b=>{b.stopPropagation(),p(u,T,void 0,"right")},L.onclick=b=>{b.stopPropagation(),p(c,L,void 0,"left")},window.addEventListener("resize",()=>l()),document.addEventListener("click",b=>{let C=b.target;!i.contains(C)&&!r.contains(C)&&!d.contains(C)&&!g.contains(C)&&!u.contains(C)&&!c.contains(C)&&l()});let{filterState:w}=e;I.onchange=()=>{w.timePreset=I.value,M.classList.toggle("hidden",w.timePreset!=="custom"),e.onRefreshAll(!1,!0)},P.onchange=()=>{w.customFrom=P.value,e.onRefreshAll(!1,!0)},h.onchange=()=>{w.customTo=h.value,e.onRefreshAll(!1,!0)},H.onchange=()=>{w.filterTerminalOnly=H.checked,e.onRefreshAll(!1,!0)},F.onchange=()=>{w.selectedTagId=F.value?Number(F.value):null,e.onRefreshAll(!1,!0)},z.onchange=()=>{w.includeChildTags=z.checked,e.onRefreshAll(!1,!0)},K.oninput=()=>{w.search=K.value,window.clearTimeout(s),s=window.setTimeout(()=>{e.onRefreshAll(!0,!0)},250)},B.onclick=()=>{w.timePreset="all",w.customFrom="",w.customTo="",w.filterTerminalOnly=!0,w.search="",w.selectedTagId=null,w.includeChildTags=!0,I.value="all",M.classList.add("hidden"),P.value="",h.value="",H.checked=!0,F.value="",z.checked=!0,K.value="",e.onRefreshAll(!1,!0)};function U(b){if(e.isUpdateReconnecting()){o.classList.add("is-reconnecting"),o.classList.remove("hidden"),o.innerHTML=`
        <div class="alert-strip-items">
          <span class="alert-chip alert-chip-info" style="cursor:default;">
            ${me("refresh",12)}<span>${a(e.getUpdateReconnectMessage()||"新版服务正在重启，预计 2~10 秒自动重连...")}</span>
          </span>
        </div>
        <button type="button" class="btn btn-xs" id="alertOpenUpdateModalBtn">查看更新进度</button>
      `;let ae=o.querySelector("#alertOpenUpdateModalBtn");ae&&(ae.onclick=()=>e.onOpenUpdateModal());return}let C=e.getSystemLifecycleMode();if(C==="restarting"){o.classList.add("is-reconnecting"),o.classList.remove("hidden"),o.innerHTML=`
        <div class="alert-strip-items">
          <span class="alert-chip alert-chip-info" style="cursor:default;">
            ${me("refresh",12)}<span>${a(e.getSystemLifecycleMessage()||"AgentBoard 服务正在重启，预计 2~10 秒自动重连...")}</span>
          </span>
        </div>
        <button type="button" class="btn btn-xs" id="alertOpenSystemModalBtn">查看系统状态</button>
      `;let ae=o.querySelector("#alertOpenSystemModalBtn");ae&&(ae.onclick=()=>e.onOpenSystemModal());return}if(C==="stopped"){o.classList.remove("is-reconnecting"),o.classList.remove("hidden"),o.innerHTML=`
        <div class="alert-strip-items">
          <span class="alert-chip alert-chip-warn" style="cursor:default;">
            ${me("power",12)}<span>${a(e.getSystemLifecycleMessage()||"AgentBoard 后台服务已关闭，自动同步已暂停。")}</span>
          </span>
        </div>
        <div class="action-bar">
          <button type="button" class="btn btn-xs" id="alertOpenSystemModalBtn">系统控制</button>
          <button type="button" class="btn btn-primary btn-xs" id="alertReconnectSystemBtn">重新连接</button>
        </div>
      `;let ae=o.querySelector("#alertOpenSystemModalBtn");ae&&(ae.onclick=()=>e.onOpenSystemModal());let pe=o.querySelector("#alertReconnectSystemBtn");pe&&(pe.onclick=()=>{e.onReconnectSystem()});return}o.classList.remove("is-reconnecting");let x=e.getBoardState();if(!x||!Ye(x)){o.classList.add("hidden"),o.innerHTML="";return}let{snapshot:_}=x,Q=[];!!(_.queuesPaused||x.mergeQueue?.queuesPaused||x.testQueue?.queuesPaused)&&!_.hibernateActive&&Q.push(`
        <button type="button" class="alert-chip alert-chip-warn" id="alertResumeQueuesBtn" title="点击立即恢复当前仓库的合并与测试队列">
          ${me("pause",12)}<span>合并与测试队列已暂停（点击恢复）</span>
        </button>
      `),_.mergeLockTaskId&&Q.push(`
        <button type="button" class="alert-chip alert-chip-warn" data-alert-unlock-lock="${_.mergeLockTaskId}" title="点击查看或手动解除合并独占锁">
          ${me("lock",12)}<span>合并独占中 #${_.mergeLockTaskId}（点击解锁）</span>
        </button>
      `);for(let ae of b)Q.push(`
        <button type="button" class="alert-chip" data-alert-schedule-task="${ae.lastTaskId||0}" title="${a(ae.overlapWarningMessage||"")}">
          ${me("alert",12)}<span>定时「${a(ae.name)}」阻塞（跳 ${ae.skippedCount} 次）</span>
        </button>
      `);let j=_.staleSessionTaskIds||[];if(j.length>0&&Q.push(`
        <button type="button" class="alert-chip" data-alert-jump-task="${j[0]}" title="关联会话持续空闲，疑似等待人工确认">
          ${me("alert",12)}<span>${j.length} 个会话空闲疑卡住（#${j.slice(0,3).join(", #")}${j.length>3?"…":""}）</span>
        </button>
      `),Q.length===0){o.classList.add("hidden"),o.innerHTML="";return}o.classList.remove("hidden"),o.innerHTML=`
      <div class="alert-strip-items">${Q.join("")}</div>
      ${b.length>0?'<button type="button" class="btn btn-xs" id="alertOpenScheduleBtn">管理定时任务</button>':""}
    `;let te=o.querySelector("#alertResumeQueuesBtn");te&&(te.onclick=()=>{e.popoverCallbacks.onUpdateRuntime(void 0,void 0,void 0,void 0,void 0,!1)}),o.querySelectorAll("[data-alert-unlock-lock]").forEach(ae=>{ae.onclick=()=>{let pe=Number(ae.dataset.alertUnlockLock);(async()=>await Fe(`确定手动解除工单 #${pe} 的合并独占锁，放行其他排队工单合入吗？`,"解除合并独占锁","确认解除")&&e.popoverCallbacks.onUpdateRuntime(void 0,void 0,void 0,void 0,!0))()}}),o.querySelectorAll("[data-alert-schedule-task]").forEach(ae=>{ae.onclick=()=>{let pe=Number(ae.dataset.alertScheduleTask);if(pe>0)e.onOpenDetail(pe);else{let G=e.getBoardState();G&&e.onOpenScheduleModal(G)}}}),o.querySelectorAll("[data-alert-jump-task]").forEach(ae=>{ae.onclick=()=>{e.onOpenDetail(Number(ae.dataset.alertJumpTask))}});let J=o.querySelector("#alertOpenScheduleBtn");J&&(J.onclick=()=>{let ae=e.getBoardState();ae&&e.onOpenScheduleModal(ae)})}function V(){let b=e.getBoardState();if(!b)return;let C=e.getActiveView(),x=b.repositories||[],_=document.getElementById("menuRepoMgrMeta");_&&(_.textContent=x.length>0?`${x.length} 仓库`:"未添加");let Q=document.getElementById("menuPerfPlanMeta");if(Q){let ge=b.performancePlan;ge?ge.enabled?ge.nextTrigger?Q.textContent=`下次 ${ge.nextTrigger.displayText}`:Q.textContent=(ge.presets||[]).length>0?`${ge.presets.length} 预设`:"":Q.textContent="已停用":Q.textContent=""}if(!Ye(b)){m.textContent=x.length>0?`选择仓库 (${x.length}) ▾`:"+ 添加 / 新建仓库 ▾",v.classList.remove("hidden"),O.classList.add("hidden"),document.getElementById("viewBoardBtn").classList.toggle("active",C==="board"),document.getElementById("viewTimelineBtn").classList.toggle("active",C==="timeline"),document.getElementById("viewWorkflowsBtn").classList.toggle("active",C==="workflows"),e.isUpdateReconnecting()||e.getSystemLifecycleMode()!=="normal"?U([]):o.classList.add("hidden"),document.getElementById("slotLiveDot").className="live-dot";let ge=(b.adapters||[]).filter(Le=>Le.isAvailable).length;document.getElementById("resourcePillText").textContent=`运行环境 ${ge}/${(b.adapters||[]).length}`,document.getElementById("queueLiveDot").className="live-dot",document.getElementById("queuePillText").textContent="无仓库",A.classList.remove("is-active","is-test-running","is-warn"),document.getElementById("pauseDispatchBtn").classList.add("hidden"),document.getElementById("createBtn").classList.add("hidden"),document.getElementById("menuScheduleMeta").textContent="",document.getElementById("toolsAlertBadge").classList.add("hidden"),D.textContent="已归档 (0)",D.classList.add("hidden"),e.onRenderHibernateControlsAndBanner(),g.classList.contains("hidden")||rs(g,b,e.popoverCallbacks),i.classList.contains("hidden")||ds(i,b,e.repoSwitcherCallbacks);return}v.classList.remove("hidden"),O.classList.toggle("hidden",C==="workflows"),document.getElementById("createBtn").classList.remove("hidden");let{snapshot:se,testQueue:j,mergeQueue:te}=b;m.textContent=`${se.repositoryName} · ${se.baseBranch} ▾`;let J=Math.max(1,se.totalLogicalProcessors??16),ae=se.testMaxCpuCores??0,pe=ae>0&&ae<J?`${ae}核`:"满核",G=document.getElementById("slotLiveDot");G.className=se.dispatchPaused?"live-dot is-warn":se.activeSlotCount>0?"live-dot is-run":"live-dot";let X=b.performancePlan?.currentMaxCpuPerformancePercent,re=X!=null&&X<100?` · CPU ${X}%`:"";document.getElementById("resourcePillText").textContent=`槽位 ${se.activeSlotCount}/${se.maxConcurrency} · ${pe}${re}`;let Z=b.performancePlan?.recentEvents?.[0];n?Z&&Z.eventId!==t&&(t=Z.eventId,Z.triggerSource==="schedule"&&R(`性能计划已自动触发「${Z.presetName}」：${Z.summary}`)):(n=!0,t=Z?.eventId||null);let oe=te?.active,ee=te?.queued?.length??0,ue=j?.running||[],ie=j?.queued?.length??0,de=document.getElementById("queueLiveDot"),ke=document.getElementById("queuePillText");A.classList.remove("is-active","is-test-running","is-warn");let we=!!(se.queuesPaused||te?.queuesPaused||j?.queuesPaused);if(oe){A.classList.add("is-active"),de.className="live-dot is-merge";let ge=ee+ie;ke.textContent=`合入 #${oe.taskId} ${oe.stageLabel}${ge>0?` (+${ge})`:""}`}else if(ue.length>0){A.classList.add("is-test-running"),de.className="live-dot is-test";let ge=ue[0],Le=(ge.totalStepCount||0)>0?` ${Math.min(ge.currentStepIndex||(ge.completedStepCount||0)+1,ge.totalStepCount)}/${ge.totalStepCount}`:"",je=ge.estimatedRemainingMs?` ~${Ke(ge.estimatedRemainingMs)}`:"",at=Math.max(0,ue.length-1)+ie+ee;ke.textContent=`测试 #${ge.taskId}${Le}${je}${at>0?` (+${at})`:""}`}else if(we&&!se.hibernateActive){A.classList.add("is-warn"),de.className="live-dot is-warn";let ge=ee+ie;ke.textContent=ge>0?`队列已暂停 (${ge})`:"队列已暂停"}else ee>0||ie>0?(A.classList.add("is-warn"),de.className="live-dot is-warn",ke.textContent=`队列等待 ${ee+ie}`):(de.className="live-dot",ke.textContent="验证空闲");e.onRenderHibernateControlsAndBanner();let he=se.scheduledTasks||[],Se=he.filter(ge=>ge.hasOverlapWarning),Ie=he.filter(ge=>ge.enabled).length;document.getElementById("menuScheduleMeta").textContent=Se.length>0?`⚠ ${Se.length} 告警`:Ie>0?`${Ie} 启用`:"";let He=document.getElementById("toolsAlertBadge");Se.length>0?(He.textContent=String(Se.length),He.classList.remove("hidden")):He.classList.add("hidden");let Ge=se.archivedTaskCount??0;D.textContent=`已归档 (${Ge})`,D.classList.toggle("hidden",C!=="board");let Pe=Tt(se.tags||[]),pt=w.selectedTagId!==null?String(w.selectedTagId):"";F.innerHTML=['<option value="">全部标签</option>',...Pe.map(ge=>`<option value="${ge.tag.id}">${"　".repeat(ge.depth)}${a(ge.tag.name)}</option>`)].join(""),F.value=pt;let $e=0;w.timePreset!=="all"&&$e++,w.filterTerminalOnly||$e++,w.includeChildTags||$e++,k.textContent=String($e),k.classList.toggle("hidden",$e===0);let Ae=$e>0||!!w.search.trim()||w.selectedTagId!==null;B.classList.toggle("hidden",!Ae);let q=Array.isArray(se.tasks)?se.tasks:[],ne=se.activeTotalTaskCount??q.filter(ge=>!ge.isArchived).length,ve=q.filter(ge=>!ge.isArchived).length;$.textContent=ve===ne?`活跃 ${ne} 条`:`显示 ${ve} / ${ne} 条`,document.getElementById("viewBoardBtn").classList.toggle("active",C==="board"),document.getElementById("viewTimelineBtn").classList.toggle("active",C==="timeline"),document.getElementById("viewWorkflowsBtn").classList.toggle("active",C==="workflows"),U(Se),e.onRenderBatchActionBar(),d.classList.contains("hidden")||Os(d,b,e.popoverCallbacks),g.classList.contains("hidden")||rs(g,b,e.popoverCallbacks),i.classList.contains("hidden")||ds(i,b,e.repoSwitcherCallbacks)}return{closeAllPopovers:l,renderHeaderAndPopovers:V,renderSystemAlertBar:U,resetFilterInputs(){F.value="",K.value=""},hideCustomTimeWrap(){I.value="all",M.classList.add("hidden")},focusSearch(){K.focus(),K.select()}}}function Eo(e,t){let n=null,s=null,o=null,i=!1,r=document.getElementById("hibernateBanner"),d=document.getElementById("hibernateBtn"),g=document.getElementById("pauseDispatchBtn"),u=document.getElementById("hibernateReportBody"),c=document.getElementById("closeHibernateReportBtn");function m(){return s||n?.lastSuspendReport||null}function f(){let S=t.getBoardState(),O=Ye(S)?S.snapshot:null,I=!!O?.hibernateActive,M=O?.userPausedTaskCount??0,P=!!n?.hibernateActive,h=n?.userPausedTaskCount??0,H=I||P,F=Math.max(M,h),z=H?m():null,K=H?n?.manualStopRequired!==void 0?n.manualStopRequired:z?.manualStopRequired||[]:[],$=H?n?.pendingMerges!==void 0?n.pendingMerges:z?.pendingMerges||[]:[],B=H&&z?z.errors||[]:[],k=n?n.activeMergeCount:O?.activeMergeTaskId?1:0,D=n?n.activeTestCount:S?.testQueue?.running?.length??0,y=n?n.runningTaskCount:(O?.tasks||[]).filter(p=>!p.isArchived&&p.executionMode!=="ExternalSession"&&(p.status==="Running"||p.status==="Planning")).length,W=[];K.length>0&&W.push(`${K.length} 个会话需人工停止`),($.length>0||k>0)&&W.push(`${Math.max($.length,k)} 个原子合并进行中`),D>0&&W.push(`${D} 个测试仍在运行`),H&&y>0&&W.push(`${y} 个运行中工单未挂起`);let l=H&&W.length===0&&(n?n.safeToShutdown:!0);return{activeRepo:O,isHibernated:H,userPausedCount:F,report:z,manualStops:K,pendingMerges:$,errors:B,activeMerges:k,activeTests:D,runningTasks:y,unsafeReasons:W,safeToShutdown:l,hibernatedRepoCount:n?.hibernatedRepoCount??(I?1:0),totalRepoCount:n?.totalRepoCount??(S?.repositories?.length||(O?1:0))}}function v(){let S=f(),I=S.totalRepoCount>0||!!S.activeRepo||S.isHibernated||S.userPausedCount>0;if(d.classList.toggle("hidden",!I),d.disabled=o!==null,o==="suspend"?(d.innerHTML=`${me("moon",12)}<span>休眠中…</span>`,d.className="btn btn-hibernate-active btn-sm"):o==="resume"?(d.innerHTML=`${me("play",12)}<span>恢复中…</span>`,d.className="btn btn-hibernate-active btn-sm"):S.isHibernated||S.userPausedCount>0?(d.innerHTML=`${me("play",12)}<span>恢复全部</span>`,d.className="btn btn-hibernate-active btn-sm",d.title=`一键恢复全部已休眠仓库与 ${S.userPausedCount} 个已挂起会话`):(d.innerHTML=`${me("moon",12)}<span>休眠</span>`,d.className="btn btn-sm",d.title="一键休眠全部仓库与运行中 AI 会话（保留工作区，支持关机续跑）"),!S.activeRepo||S.activeRepo.hibernateActive?g.classList.add("hidden"):(g.classList.remove("hidden"),g.disabled=o!==null,g.innerHTML=S.activeRepo.dispatchPaused?`${me("play",12)}<span>恢复派发</span>`:`${me("pause",12)}<span>仅停派发</span>`,g.className=S.activeRepo.dispatchPaused?"btn btn-warn btn-sm":"btn btn-ghost btn-sm",g.title=S.activeRepo.dispatchPaused?"恢复当前仓库自动派发新任务":"仅暂停当前仓库自动派发新任务（不中断正在运行的会话）"),!(S.isHibernated||S.userPausedCount>0||S.manualStops.length>0||S.pendingMerges.length>0)){r.classList.add("hidden"),r.innerHTML="";return}let P=S.manualStops.length+S.pendingMerges.length+S.errors.length;r.classList.remove("hidden"),r.classList.toggle("is-unsafe",S.isHibernated&&!S.safeToShutdown);let h=S.totalRepoCount>1?`（${S.hibernatedRepoCount}/${S.totalRepoCount} 仓库已冻结）`:"",H=S.isHibernated?S.safeToShutdown?'<span class="hibernate-safe-pill is-safe">✓ 可安全关机（工作区与进度已完整保留）</span>':`<span class="hibernate-safe-pill is-unsafe">⚠ 暂不可关机：${a(S.unsafeReasons.join("；")||"请刷新确认")}</span>`:'<span class="hibernate-safe-pill is-safe">将按并发槽上限自动续跑</span>',F=S.isHibernated?`💤 全局休眠中${h}`:"💤 存在待续跑的休眠会话";r.innerHTML=`
      <div class="hibernate-banner-info">
        <span class="hibernate-banner-title">${a(F)}</span>
        <span>已挂起 <strong>${S.userPausedCount}</strong> 个会话</span>
        ${H}
      </div>
      <div class="hibernate-banner-actions">
        ${P>0?`<button type="button" id="hibernateBannerDetailBtn" class="btn btn-warn btn-xs">查看待处理清单 (${P})</button>`:S.report||n?'<button type="button" id="hibernateBannerDetailBtn" class="btn btn-xs">休眠详情</button>':""}
        <button type="button" id="hibernateBannerRefreshBtn" class="btn btn-ghost btn-xs" title="重新检测休眠与关机安全状态">刷新状态</button>
        <button type="button" id="hibernateBannerResumeBtn" class="btn btn-primary btn-xs" ${o!==null?"disabled":""}>▶ 一键恢复全部</button>
      </div>
    `;let z=r.querySelector("#hibernateBannerDetailBtn");z&&(z.onclick=()=>N());let K=r.querySelector("#hibernateBannerRefreshBtn");K&&(K.onclick=()=>{T(!1)});let $=r.querySelector("#hibernateBannerResumeBtn");$&&($.onclick=()=>{E()})}function A(){let S=f(),O=S.report,I=n,M=document.getElementById("hibernateReportSub");M&&(M.textContent=S.isHibernated?S.safeToShutdown?"全部仓库与运行中会话已安全挂起，工作区/分支/备份已完整保留，可安全关机":"存在需人工确认或正在排空的事项，处理完毕后再关机":"休眠状态总览与最近一次休眠报告");let P=`
      <div class="hibernate-report-section" style="display:flex;gap:12px;flex-wrap:wrap;align-items:center;justify-content:space-between;">
        <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
          <span class="tag">冻结仓库：${I?`${I.hibernatedRepoCount}/${I.totalRepoCount}`:O?.pausedRepoCount??S.hibernatedRepoCount}</span>
          <span class="tag tag-paused">已挂起会话：${S.userPausedCount}</span>
          ${O?`<span class="tag">已中止测试：${O.cancelledTestRunCount}</span>`:""}
          ${O?`<span class="tag">已排空合并：${O.drainedMergeCount}</span>`:""}
        </div>
        <span class="hibernate-safe-pill ${S.safeToShutdown?"is-safe":"is-unsafe"}">
          ${S.safeToShutdown?"✓ 可安全关机":"⚠ 暂不可关机"}
        </span>
      </div>
    `,h=S.manualStops.length>0?`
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
      `:"",F=S.errors.length>0?`
        <div class="hibernate-report-section is-err">
          <div style="font-weight:700;color:var(--err);margin-bottom:6px;">⚠ 休眠过程异常（${S.errors.length}）</div>
          ${S.errors.map(y=>`<div style="font-size:12px;margin-bottom:4px;">• ${a(y)}</div>`).join("")}
        </div>
      `:"",z=O?.suspendedTasks||[],K=z.length>0?`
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
      `:"",$=!h&&!H&&!F&&!K?'<div class="hibernate-report-section"><div class="text-muted" style="font-size:12px;">当前无待处理的异常或人工停止项。工作区、分支与备份已完整保留。</div></div>':"";u.innerHTML=`
      ${P}
      ${h}
      ${H}
      ${F}
      ${K}
      ${$}
      <div class="action-bar" style="justify-content:flex-end;margin-top:12px;">
        <button type="button" id="hibModalRefreshBtn" class="btn btn-sm">刷新检测状态</button>
        ${S.isHibernated||S.userPausedCount>0?`<button type="button" id="hibModalResumeBtn" class="btn btn-primary btn-sm" ${o!==null?"disabled":""}>▶ 一键恢复全部</button>`:""}
        <button type="button" id="hibModalCloseBtn" class="btn btn-sm">关闭</button>
      </div>
    `,u.querySelectorAll(".hib-copy-sid-btn").forEach(y=>{y.onclick=()=>{let W=y.dataset.sid||"";W&&Ne(W,"已复制会话 ID")}});let B=u.querySelector("#hibModalRefreshBtn");B&&(B.onclick=()=>{T(!1).then(()=>A())});let k=u.querySelector("#hibModalResumeBtn");k&&(k.onclick=()=>{Te("hibernateReportModal"),E()});let D=u.querySelector("#hibModalCloseBtn");D&&(D.onclick=()=>Te("hibernateReportModal"))}function N(){A(),Re("hibernateReportModal")}We({id:"hibernateReportModal",onClose:()=>Te("hibernateReportModal")}),c.onclick=()=>Te("hibernateReportModal");async function T(S=!0){if(i)return n;i=!0;try{let O=await e.getHibernateStatus({scope:"all"});if(n=O,s=O.hibernateActive?O.lastSuspendReport??null:null,v(),!S){let I=f();R(O.hibernateActive?I.safeToShutdown?`休眠状态已刷新：已挂起 ${O.userPausedTaskCount} 个会话，当前可安全关机`:`休眠状态已刷新：暂不可关机（${I.unsafeReasons.join("；")||"仍有待处理事项"}）`:"休眠状态已刷新：当前处于正常运行状态")}return O}catch(O){return S||R(`查询休眠状态失败：${O.message}`,{isError:!0}),null}finally{i=!1}}async function L(){if(!(o||!await Fe("将冻结全部仓库派发与队列、等待在途原子合并安全落盘、中止运行中托管测试并挂起所有运行中的托管 AI 会话（工作区、分支与备份完整保留，支持电脑关机后恢复续跑）。确定立即一键休眠吗？","💤 全局一键休眠","确认休眠全部",!1))){o="suspend",v();try{let O=await e.hibernateAll({scope:"all",reason:"用户点击顶栏一键休眠"});if(s=O,await Promise.all([T(!0),t.onRefreshAll(!1,!0)]),(O.manualStopRequired?.length??0)>0||(O.pendingMerges?.length??0)>0||(O.errors?.length??0)>0||!O.safeToShutdown)R(`已休眠 ${O.suspendedTaskCount} 个会话，存在 ${(O.manualStopRequired?.length??0)+(O.pendingMerges?.length??0)} 项待处理提醒`,{isError:!1,durationMs:5e3}),N();else{let M=O.cancelledTestRunCount>0?`、中止 ${O.cancelledTestRunCount} 个测试`:"",P=O.drainedMergeCount>0?`、排空 ${O.drainedMergeCount} 个合并`:"";R(`💤 已全局休眠：挂起 ${O.suspendedTaskCount} 个会话${M}${P}，当前可安全关机`,{durationMs:5e3})}}catch(O){R(`全局休眠失败：${O.message}`,{isError:!0})}finally{o=null,v()}}}async function E(){if(!o){o="resume",v();try{let S=await e.resumeAll({scope:"all",reason:"用户点击顶栏一键恢复"});s=null,await Promise.all([T(!0),t.onRefreshAll(!1,!0)]);let O=[];S.resumedInPlaceCount>0&&O.push(`原地续跑 ${S.resumedInPlaceCount}`),S.resumedFreshSessionCount>0&&O.push(`新会话续跑 ${S.resumedFreshSessionCount}`),S.deferredByConcurrencyCount>0&&O.push(`并发延后 ${S.deferredByConcurrencyCount}`);let I=O.length>0?`（${O.join("、")}）`:"";S.errors?.length>0?R(`已恢复 ${S.resumedRepoCount} 个仓库${I}，但有 ${S.errors.length} 项错误：${S.errors[0]}`,{isError:!0,durationMs:6e3}):R(`▶ 已恢复 ${S.resumedRepoCount} 个仓库${I}`,{durationMs:4500})}catch(S){R(`恢复休眠失败：${S.message}`,{isError:!0})}finally{o=null,v()}}}return d.onclick=()=>{let S=f();S.isHibernated||S.userPausedCount>0?E():L()},g.onclick=()=>{let S=t.getBoardState();if(!Ye(S))return;let O=!S.snapshot.dispatchPaused;t.onToggleDispatchPaused(O).then(()=>{R(O?"已暂停自动派发新任务（不中断现有会话）":"已恢复自动派发")}).catch(I=>{R(`更新派发状态失败：${I.message}`)})},{renderControlsAndBanner:v,syncStatus:T,isTrackingActive:()=>!!n?.hibernateActive||(n?.userPausedTaskCount??0)>0}}var Po=null;function Co(){Po===null&&(Po=window.setInterval(nn,1e3))}function nn(){let e=Date.now();document.querySelectorAll("[data-live-since]").forEach(t=>{let n=t.dataset.liveSince;if(!n)return;let s=new Date(n).getTime();if(!Number.isFinite(s))return;let o=Math.max(0,(e-s)/1e3),i=t.dataset.livePrefix||"",r=t.dataset.liveSuffix||"",d=Number(t.dataset.liveEstMs||0);if(d>0){let g=d/1e3,u=Math.max(0,g-o);o>g*1.5?(t.classList.add("is-overtime"),t.textContent=`${i}${ze(o)} · 高于平时(~${ze(g)})${r}`):u>=2?(t.classList.remove("is-overtime"),t.textContent=`${i}${ze(o)} · 约剩 ${ze(u)}${r}`):(t.classList.remove("is-overtime"),t.textContent=`${i}${ze(o)} · 即将完成${r}`)}else t.textContent=`${i}${ze(o)}${r}`}),document.querySelectorAll("[data-live-bar-since]").forEach(t=>{let n=t.dataset.liveBarSince,s=Number(t.dataset.liveBarEstMs||0),o=Number(t.dataset.liveBarBasePct||0),i=Number(t.dataset.liveBarSpanPct||0);if(!n||s<=0||i<=0)return;let r=new Date(n).getTime();if(!Number.isFinite(r))return;let d=Math.min(.95,Math.max(.08,(e-r)/s)),g=Math.min(97,Math.max(4,Math.round(o+i*d)));t.style.width=`${g}%`})}function Lo(e){let t=document.getElementById("logViewerModal"),n=document.getElementById("logTabLiveBtn"),s=document.getElementById("logTabFilesBtn"),o=document.getElementById("logLivePanel"),i=document.getElementById("logFilesPanel"),r=document.getElementById("logLevelSelect"),d=document.getElementById("logTaskIdInput"),g=document.getElementById("logSearchInput"),u=document.getElementById("logAutoRefreshCb"),c=document.getElementById("logRefreshLiveBtn"),m=document.getElementById("logLiveMeta"),f=document.getElementById("logLiveList"),v=document.getElementById("logFileKindSelect"),A=document.getElementById("logFileSelect"),N=document.getElementById("logTailLinesSelect"),T=document.getElementById("logRefreshFileBtn"),L=document.getElementById("logCopyPathBtn"),E=document.getElementById("logFileMeta"),S=document.getElementById("logFileContent"),O=document.getElementById("closeLogViewerBtn"),I="live",M=null,P=[],h="",H=()=>{M!==null&&(window.clearInterval(M),M=null)},F=()=>{H(),!t.classList.contains("hidden")&&I==="live"&&u.checked&&(M=window.setInterval(()=>{$()},3e3))},z=l=>{I=l,n.classList.toggle("active",l==="live"),s.classList.toggle("active",l==="files"),o.classList.toggle("hidden",l!=="live"),i.classList.toggle("hidden",l!=="files"),F()},K=l=>{if(l.length===0){f.innerHTML='<div class="text-muted" style="padding:18px;text-align:center;">当前筛选条件下暂无运行日志</div>';return}let p=[...l].reverse();f.innerHTML=p.map(w=>{let U=(w.level||"Information").toLowerCase(),V=U==="error"||U==="critical"?"log-lvl-err":U==="warning"?"log-lvl-warn":U==="debug"||U==="trace"?"log-lvl-dbg":"log-lvl-inf",b=(w.category||"").split(".").slice(-2).join(".");return`
        <div class="log-entry-row ${V}">
          <div class="log-entry-head">
            <span class="mono text-faint">${a(De(w.timestampUtc))}</span>
            <span class="log-lvl-pill">${a(w.level)}</span>
            <span class="mono text-muted" title="${a(w.category)}">${a(b)}</span>
            ${w.taskId?`<span class="tag tag-parent">#${w.taskId}</span>`:""}
          </div>
          <div class="log-entry-msg">${a(w.message)}</div>
          ${w.exception?`<details class="log-exc-details"><summary>异常堆栈</summary><pre class="log-exc-pre">${a(w.exception)}</pre></details>`:""}
        </div>
      `}).join("")},$=async()=>{try{let l=d.value.trim().replace(/^#/,""),p=l&&/^\d+$/.test(l)?Number(l):void 0,w=await e.queryLogs({level:r.value||void 0,search:g.value.trim()||void 0,taskId:p,limit:300});m.textContent=`共 ${w.count} 条 · 服务端日志目录：${w.logsDirectory}`,K(w.entries||[])}catch(l){m.textContent=`读取日志失败：${l.message}`}},B=async(l,p)=>{try{let w=v.value||"all",U=await e.listLogFiles(w);if(P=U.files||[],P.length===0){A.innerHTML='<option value="">（暂无日志文件）</option>',E.textContent=`服务端目录：${U.logsDirectory} · 测试日志目录：${U.testLogsDirectory}`,S.textContent="暂无可查看的日志文件。";return}if(A.innerHTML=P.map(V=>{let b=(V.sizeBytes/1024).toFixed(1),C=V.kind==="test"?"[测试]":"[服务]",x=`${V.kind}::${V.fileName}`;return`<option value="${a(x)}">${a(C)} ${a(V.fileName)} (${b} KB)</option>`}).join(""),l&&p){let V=`${l}::${p}`,b=P.find(C=>`${C.kind}::${C.fileName}`.toLowerCase()===V.toLowerCase());b&&(A.value=`${b.kind}::${b.fileName}`)}await k()}catch(w){E.textContent=`加载日志文件列表失败：${w.message}`}},k=async()=>{let l=A.value;if(!l||!l.includes("::"))return;let[p,w]=l.split("::"),U=Number(N.value)||400;S.textContent="正在读取日志...";try{let V=await e.readLogFileTail(p==="test"?"test":"server",w,U);h=V.file.fullPath,E.textContent=`${V.file.fullPath} · 共 ${V.totalLines} 行${V.truncated?`（仅展示最后 ${U} 行）`:""}`,S.textContent=V.content||"（日志文件为空）",S.scrollTop=S.scrollHeight}catch(V){S.textContent=`读取日志文件失败：${V.message}`}},D=async l=>{d.value=l?String(l):"",Re("logViewerModal"),z("live"),await $()},y=async(l,p)=>{v.value=l,Re("logViewerModal"),z("files"),await B(l,p)},W=()=>{H(),Te("logViewerModal")};return We({id:"logViewerModal",onClose:W}),n.onclick=()=>{z("live"),$()},s.onclick=()=>{z("files"),B()},r.onchange=()=>{$()},c.onclick=()=>{$()},u.onchange=F,g.addEventListener("keydown",l=>{l.key==="Enter"&&$()}),d.addEventListener("keydown",l=>{l.key==="Enter"&&$()}),v.onchange=()=>{B()},A.onchange=()=>{k()},N.onchange=()=>{k()},T.onclick=()=>{k()},L.onclick=()=>{h?Ne(h,"已复制日志路径"):R("当前没有选中的日志文件")},O.onclick=W,{openLiveLogs:D,openLogFile:y,close:W}}function Ao(e,t,n){let s=document.getElementById("maintModal"),o=document.getElementById("maintModelAdapter"),i=document.getElementById("maintRefreshModelsBtn"),r=document.getElementById("maintOpenTierConfigBtn"),d=document.getElementById("maintModelList"),g=document.getElementById("maintModelForm"),u=document.getElementById("maintModelId"),c=document.getElementById("maintModelName"),m=document.getElementById("maintModelDesc"),f=document.getElementById("maintWorktreeList"),v=document.getElementById("scanWorktreesBtn"),A=document.getElementById("cleanAllWorktreesBtn"),N=document.getElementById("cleanDeleteBranches"),T=null,L=[],E=()=>{if(!T)return;let I=o.value||et(T),M=T.adapters?.find(h=>h.name===I);if(i){let h=!!M?.capabilities?.supportsDynamicModelSync;i.classList.toggle("hidden",!h)}let P=T.modelsByAdapter?.[I]||[];d.innerHTML=P.length>0?P.map(h=>`
          <div class="tag-tree-row">
            <div class="tag-tree-info">
              <strong>${a(h.displayName)}</strong>
              <span class="tag mono">${a(h.modelId)}</span>
              <span class="tag">${a(h.source)}</span>
              ${h.description?`<span class="task-id">${a(h.description)}</span>`:""}
            </div>
            ${h.isCustom?`<button type="button" class="btn btn-danger btn-sm" data-del-model="${a(h.modelId)}">删除</button>`:'<span class="task-id">内置/配置</span>'}
          </div>
        `).join(""):'<div class="task-id">暂无模型项</div>',d.querySelectorAll("[data-del-model]").forEach(h=>{h.onclick=()=>{let H=h.dataset.delModel;(async()=>{try{await e.deleteModel(I,H),R(`已移除自定义模型 ${H}`),await t()}catch(F){R(`删除失败：${F.message}`)}})()}})},S=()=>{if(L.length===0){f.innerHTML='<div class="task-id" style="padding:6px;">未发现残留的已终结或无主 Worktree。</div>';return}f.innerHTML=L.map((I,M)=>`
      <div class="tag-tree-row">
        <div>
          <div class="mono" style="font-size:11px;">${a(I.worktreePath)}</div>
          <div class="task-id">${a(I.branchName||"(无分支)")} · ${a(I.reason)}</div>
        </div>
        <button type="button" class="btn btn-danger btn-sm" data-clean-idx="${M}">清理</button>
      </div>
    `).join(""),f.querySelectorAll("[data-clean-idx]").forEach(I=>{I.onclick=()=>{let M=L[Number(I.dataset.cleanIdx)];M&&(async()=>{try{let P=await e.cleanupOrphanWorktrees([M.worktreePath],N.checked);R(`已清理 ${P.cleaned} 个工作树`),await O()}catch(P){R(`清理失败：${P.message}`)}})()}})},O=async()=>{f.innerHTML='<div class="task-id" style="padding:6px;">正在扫描工作树目录...</div>';try{let I=await e.listOrphanWorktrees();L=Array.isArray(I)?I:[],S()}catch(I){f.innerHTML=`<div style="color:var(--err);padding:6px;">扫描失败：${a(I.message)}</div>`}};return We({id:"maintModal",onClose:()=>Te("maintModal")}),document.getElementById("closeMaintModalBtn").onclick=()=>Te("maintModal"),o.onchange=E,i&&(i.onclick=()=>{let I=o.value||et(T);I&&(i.disabled=!0,i.textContent="刷新中...",(async()=>{try{let M=await e.refreshAdapterModels(I);R(`已刷新 ${I} 模型列表（${(M.models||[]).length} 个）`),await t()}catch(M){R(`刷新模型失败：${M.message}`)}finally{i.disabled=!1,i.textContent="刷新模型"}})())}),r&&n&&(r.onclick=()=>{Te("maintModal"),n()}),v.onclick=()=>{O()},A.onclick=()=>{(async()=>{try{let I=await e.cleanupOrphanWorktrees([],N.checked);R(`共清理 ${I.cleaned} 个残留工作树`),await O()}catch(I){R(`批量清理失败：${I.message}`)}})()},g.addEventListener("submit",I=>{I.preventDefault(),(async()=>{try{let M=o.value||et(T);await e.saveModel(M,u.value.trim(),c.value.trim(),m.value.trim()),g.reset(),R("模型选项已保存"),await t()}catch(M){R(`保存失败：${M.message}`)}})()}),{open(I){T=I;let M=et(I);o.innerHTML=(I.adapters||[]).map(P=>`<option value="${a(P.name)}" ${P.name===M?"selected":""}>${a(P.displayName||P.name)}</option>`).join(""),E(),Re("maintModal"),O()},refresh(I){T=I,s.classList.contains("hidden")||E()}}}var Cr=[{value:1,label:"周一"},{value:2,label:"周二"},{value:3,label:"周三"},{value:4,label:"周四"},{value:5,label:"周五"},{value:6,label:"周六"},{value:0,label:"周日"}],Ht=null,bn=!1,Wt=null,wn=!1;function Lr(e){let t=Array.isArray(e)?e:[],n=[...new Set(t)].sort((r,d)=>r-d),s=n.join(",");if(s==="0,1,2,3,4,5,6")return"每天";if(s==="1,2,3,4,5")return"工作日 (周一至周五)";if(s==="0,6")return"周末 (周六、周日)";let o=[1,2,3,4,5,6,0],i={0:"周日",1:"周一",2:"周二",3:"周三",4:"周四",5:"周五",6:"周六"};return o.filter(r=>n.includes(r)).map(r=>i[r]).join("、")}function Ar(e){let t=[];return e.dispatchPaused===!0?t.push('<span class="tag tag-warn">⏸ 停止派发</span>'):e.dispatchPaused===!1&&t.push('<span class="tag tag-ok">▶ 恢复派发</span>'),e.suspendActiveSessions===!0?t.push('<span class="tag tag-paused">💤 连带休眠会话</span>'):e.suspendActiveSessions===!1&&t.push('<span class="tag tag-ok">▶ 恢复休眠会话</span>'),e.maxCpuPerformancePercent!==null&&e.maxCpuPerformancePercent!==void 0&&t.push(`<span class="tag">CPU ${e.maxCpuPerformancePercent}%</span>`),e.testMaxCpuCores!==null&&e.testMaxCpuCores!==void 0&&t.push(`<span class="tag">测试 ${e.testMaxCpuCores===0?"满核":`${e.testMaxCpuCores} 核`}</span>`),e.maxConcurrency!==null&&e.maxConcurrency!==void 0&&t.push(`<span class="tag">AI 槽位 ${e.maxConcurrency}</span>`),e.maxConcurrentTestRuns!==null&&e.maxConcurrentTestRuns!==void 0&&t.push(`<span class="tag">测试并发 ${e.maxConcurrentTestRuns}</span>`),t.join("")}function dt(e,t){let n=document.getElementById("perfPlanModalBody"),s=document.getElementById("perfPlanHeaderSub");if(!n)return;let o=e.currentMaxCpuPerformancePercent!==null&&e.currentMaxCpuPerformancePercent!==void 0?`${e.currentMaxCpuPerformancePercent}%`:e.cpuControlSupported?"未知":"当前系统不支持",i=e.nextTrigger?`下次自动触发：${e.nextTrigger.displayText} → ${e.nextTrigger.presetName}`:e.enabled?"暂无已启用的定时规则":"性能计划总开关已暂停";s&&(s.textContent=`当前最大 CPU 性能：${o} · ${i}`);let r=Array.isArray(e?.presets)?e.presets:[],d=Array.isArray(e?.rules)?e.rules:[],g=Array.isArray(e?.recentEvents)?e.recentEvents:[],u=Ht&&r.find($=>$.id===Ht)||null,c=Wt&&d.find($=>$.id===Wt)||null,m=r.length>0?r.map($=>{let B=e.activePresetId===$.id;return`
          <div class="maint-row" style="align-items:flex-start;padding:10px;border:1px solid ${B?"var(--accent)":"var(--border-subtle)"};border-radius:8px;margin-bottom:8px;background:var(--surface-2);">
            <div style="flex:1;min-width:0;">
              <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:4px;">
                <strong style="font-size:13px;">${a($.name)}</strong>
                ${B?'<span class="tag tag-ok">当前生效</span>':""}
              </div>
              ${$.description?`<div class="text-muted" style="font-size:12px;margin-bottom:6px;">${a($.description)}</div>`:""}
              <div class="card-meta">${Ar($)}</div>
            </div>
            <div class="action-bar" style="flex-shrink:0;gap:4px;">
              <button type="button" class="btn btn-primary btn-xs perf-apply-preset-btn" data-preset-id="${a($.id)}">▶ 立即应用</button>
              <button type="button" class="btn btn-xs perf-edit-preset-btn" data-preset-id="${a($.id)}">编辑</button>
              <button type="button" class="btn btn-danger btn-xs perf-del-preset-btn" data-preset-id="${a($.id)}">删除</button>
            </div>
          </div>
        `}).join(""):'<div class="empty-col" style="padding:14px;">尚未创建性能预设。可点击右上角「载入推荐作息模板」快速体验，或点击「+ 新增预设」。</div>',f=new Map(r.map($=>[$.id,$])),v=d.length>0?d.map($=>{let B=f.get($.presetId),k=$.timeOfDay==="00:00"?"00:00 (午夜/24:00)":$.timeOfDay;return`
          <div class="maint-row" style="align-items:center;padding:8px 10px;border:1px solid var(--border-subtle);border-radius:8px;margin-bottom:6px;opacity:${$.enabled?"1":"0.6"};">
            <div style="flex:1;min-width:0;">
              <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                <span class="mono" style="font-weight:700;font-size:13px;color:var(--accent);">${a(k)}</span>
                <span class="tag">${a(Lr($.daysOfWeek))}</span>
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
        `}).join(""):'<div class="empty-col" style="padding:14px;">尚未配置定时计划规则。</div>',A=g.length>0?g.slice(0,10).map($=>`
        <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;padding:6px 0;border-bottom:1px solid var(--border-subtle);font-size:12px;">
          <div style="min-width:0;">
            <span class="tag ${$.triggerSource==="schedule"?"tag-branch":""}">${$.triggerSource==="schedule"?"定时触发":"手动应用"}</span>
            <strong>${a($.presetName)}</strong>
            <span class="text-muted"> · ${a($.summary)}</span>
            ${$.errorMessage?`<div style="color:var(--err);font-size:11px;margin-top:2px;">⚠ ${a($.errorMessage)}</div>`:""}
          </div>
          <span class="text-muted mono" style="flex-shrink:0;font-size:11px;">${De($.triggeredAtUtc)}</span>
        </div>
      `).join(""):'<div class="text-muted" style="font-size:12px;padding:6px 0;">暂无执行记录。</div>',N=u?.dispatchPaused===!0?"pause":u?.dispatchPaused===!1?"resume":"keep",T=u?.suspendActiveSessions===!0?"suspend":u?.suspendActiveSessions===!1?"resume":"keep",L=bn?`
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
  `:"",E=c?.daysOfWeek||[1,2,3,4,5],S=wn?`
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
          ${Cr.map($=>`
            <label class="checkbox-inline">
              <input type="checkbox" class="perf-rule-day-cb" value="${$.value}" ${E.includes($.value)?"checked":""} />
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
      ${m}
      ${L}
    </div>

    <div class="section">
      <div class="section-head">
        <h3>定时计划规则（按本地时间自动触发）</h3>
        <button type="button" id="perfAddRuleBtn" class="btn btn-primary btn-sm" ${r.length===0?'disabled title="请先创建至少一个性能预设"':""}>+ 新增定时规则</button>
      </div>
      ${v}
      ${S}
    </div>

    <div class="section">
      <div class="section-head">
        <h3>最近执行记录</h3>
      </div>
      ${A}
    </div>
  `;let O=n.querySelector("#perfPlanGlobalEnabled");O&&(O.onchange=()=>{t.onSetEnabled(O.checked).then($=>{t.onShowToast($.enabled?"已启用自动性能计划":"已暂停自动性能计划"),dt($,t)}).catch($=>t.onShowToast(`切换失败：${$.message}`))});let I=n.querySelector("#perfApplyTemplateBtn");I&&(I.onclick=async()=>{try{let $=r.length>0||d.length>0,B=!1;if($){if(!await t.onConfirm("载入推荐作息模板","将补充（不删除已有项）以下典型规则：工作日 20:00 暂停派发、每天 00:00 恢复派发并设 CPU 75% / 测试 8 核、工作日 09:00 满负荷 CPU 100% / 测试 12 核、周末 09:00 暂停派发。是否继续？","载入模板",!1))return;B=!1}let k=await t.onApplyTemplate(B);t.onShowToast("已载入推荐作息预设与定时规则，可按需微调"),dt(k,t)}catch($){t.onShowToast(`载入模板失败：${$.message}`)}});let M=n.querySelector("#perfAddPresetBtn");M&&(M.onclick=()=>{Ht=null,bn=!0,dt(e,t)});let P=n.querySelector("#perfCancelPresetFormBtn");P&&(P.onclick=()=>{Ht=null,bn=!1,dt(e,t)});let h=n.querySelector("#perfPresetForm");h&&(h.onsubmit=async $=>{$.preventDefault();let B=(n.querySelector("#perfPresetName")?.value||"").trim(),k=(n.querySelector("#perfPresetDesc")?.value||"").trim(),D=n.querySelector("#perfPresetDispatch")?.value||"keep",y=n.querySelector("#perfPresetSessions")?.value||"keep",W=(n.querySelector("#perfPresetCpu")?.value||"").trim(),l=(n.querySelector("#perfPresetCores")?.value||"").trim(),p=(n.querySelector("#perfPresetConc")?.value||"").trim(),w=(n.querySelector("#perfPresetTestConc")?.value||"").trim(),U={id:Ht||"",name:B,description:k,dispatchPaused:D==="pause"?!0:D==="resume"?!1:null,suspendActiveSessions:y==="suspend"?!0:y==="resume"?!1:null,maxCpuPerformancePercent:W!==""?Number(W):null,testMaxCpuCores:l!==""?Number(l):null,maxConcurrency:p!==""?Number(p):null,maxConcurrentTestRuns:w!==""?Number(w):null};try{let V=await t.onSavePreset(U);Ht=null,bn=!1,t.onShowToast(`已保存性能预设「${B}」`),dt(V,t)}catch(V){t.onShowToast(`保存预设失败：${V.message}`)}}),n.querySelectorAll(".perf-apply-preset-btn").forEach($=>{$.onclick=async()=>{let B=$.dataset.presetId||"";$.disabled=!0;try{let k=await t.onApplyPreset(B,!1);t.onShowToast(k.record.succeeded?`已应用预设「${k.record.presetName}」：${k.record.summary}`:`预设「${k.record.presetName}」部分失败：${k.record.errorMessage||k.record.summary}`),dt(k.snapshot,t)}catch(k){t.onShowToast(`应用预设失败：${k.message}`)}finally{$.disabled=!1}}}),n.querySelectorAll(".perf-edit-preset-btn").forEach($=>{$.onclick=()=>{Ht=$.dataset.presetId||null,bn=!0,dt(e,t)}}),n.querySelectorAll(".perf-del-preset-btn").forEach($=>{$.onclick=async()=>{try{let B=$.dataset.presetId||"",k=r.find(W=>W.id===B);if(!await t.onConfirm("删除性能预设",`确定要删除预设「${k?.name||B}」吗？`,"删除",!0))return;let y=await t.onDeletePreset(B);Ht===B&&(Ht=null,bn=!1),t.onShowToast("已删除性能预设"),dt(y,t)}catch(B){t.onShowToast(`删除失败：${B.message}`)}}});let H=n.querySelector("#perfAddRuleBtn");H&&(H.onclick=()=>{Wt=null,wn=!0,dt(e,t)});let F=n.querySelector("#perfCancelRuleFormBtn");F&&(F.onclick=()=>{Wt=null,wn=!1,dt(e,t)});let z=$=>{n.querySelectorAll(".perf-rule-day-cb").forEach(B=>{B.checked=$.includes(Number(B.value))})};n.querySelector("#perfDaysDailyBtn")?.addEventListener("click",()=>z([0,1,2,3,4,5,6])),n.querySelector("#perfDaysWorkdayBtn")?.addEventListener("click",()=>z([1,2,3,4,5])),n.querySelector("#perfDaysWeekendBtn")?.addEventListener("click",()=>z([0,6]));let K=n.querySelector("#perfRuleForm");K&&(K.onsubmit=async $=>{$.preventDefault();let B=(n.querySelector("#perfRuleTime")?.value||"").trim(),k=n.querySelector("#perfRulePreset")?.value||"",D=(n.querySelector("#perfRuleName")?.value||"").trim(),y=n.querySelector("#perfRuleNotify")?.checked??!0,W=Array.from(n.querySelectorAll(".perf-rule-day-cb")).filter(l=>l.checked).map(l=>Number(l.value));try{let l=await t.onSaveRule({id:Wt||"",name:D,enabled:c?.enabled??!0,presetId:k,daysOfWeek:W,timeOfDay:B,notifyOnTrigger:y});Wt=null,wn=!1,t.onShowToast("已保存定时计划规则"),dt(l,t)}catch(l){t.onShowToast(`保存规则失败：${l.message}`)}}),n.querySelectorAll(".perf-toggle-rule-btn").forEach($=>{$.onclick=async()=>{let B=$.dataset.ruleId||"",k=$.dataset.nextEnabled==="1";try{let D=await t.onToggleRule(B,k);t.onShowToast(k?"已启用定时规则":"已停用定时规则"),dt(D,t)}catch(D){t.onShowToast(`操作失败：${D.message}`)}}}),n.querySelectorAll(".perf-edit-rule-btn").forEach($=>{$.onclick=()=>{Wt=$.dataset.ruleId||null,wn=!0,dt(e,t)}}),n.querySelectorAll(".perf-del-rule-btn").forEach($=>{$.onclick=async()=>{let B=$.dataset.ruleId||"";if(await t.onConfirm("删除定时规则","确定要删除这条定时性能计划规则吗？","删除",!0))try{let D=await t.onDeleteRule(B);Wt===B&&(Wt=null,wn=!1),t.onShowToast("已删除定时规则"),dt(D,t)}catch(D){t.onShowToast(`删除失败：${D.message}`)}}})}function Ro(e,t,n,s){let o=document.getElementById("scheduleModal"),i=document.getElementById("scheduleList"),r=document.getElementById("scheduleForm"),d=document.getElementById("scheduleFormTitle"),g=document.getElementById("schName"),u=document.getElementById("schKind"),c=document.getElementById("schIntervalWrap"),m=document.getElementById("schCronWrap"),f=document.getElementById("schIntervalMinutes"),v=document.getElementById("schCronExpr"),A=document.getElementById("schCronPreset"),N=document.getElementById("schPrecheckCommand"),T=document.getElementById("schPrecheckTimeout"),L=document.getElementById("schTitleTemplate"),E=document.getElementById("schDesc"),S=document.getElementById("schPriority"),O=document.getElementById("schMode"),I=document.getElementById("schWorkflowWrap"),M=document.getElementById("schWorkflowId"),P=document.getElementById("schWorkflowMeta"),h=document.getElementById("schWorkflowInputsHost"),H=document.getElementById("schAutoMerge"),F=document.getElementById("schTierShortcutHost"),z=document.getElementById("schAdapter"),K=document.getElementById("schModelSelectorHost"),$=document.getElementById("schPreset"),B=document.getElementById("schTagPicker"),k=document.getElementById("schEnabled"),D=document.getElementById("schPublish"),y=null,W=null,l=new Set,p=null,w=[],U=[],V={},b=0,C=()=>{let X=u.value==="Cron";c.classList.toggle("hidden",X),m.classList.toggle("hidden",!X)},x=async(X,re=!0)=>{try{let Z=O.value==="Workflow";if(I.classList.toggle("hidden",!Z),!Z){P.textContent="",h.classList.add("hidden"),h.innerHTML="";return}let oe=++b;V=re?{...V,...gt(h)}:{};let ee=X!==void 0?X||"":M.value;ee&&!Array.from(M.options).some(ie=>ie.value===ee)&&(M.innerHTML=`<option value="">— 请选择工作流模板 —</option><option value="${a(ee)}">${a(ee)}</option>`,M.value=ee);try{w=await Et(e,y?.activeRepositoryId)}catch{w=[]}if(oe!==b)return;M.innerHTML=Bt(w,ee),M.value=ee;let ue=w.find(ie=>ie.canonicalRef===ee);if(P.textContent=ue?[ue.description,ue.hasCommandVerify?"含 command 验证":""].filter(Boolean).join(" · "):"",!ee){U=[],h.classList.add("hidden"),h.innerHTML="";return}h.classList.remove("hidden"),h.innerHTML='<div class="text-faint" style="font-size:11px;">正在加载工作流参数定义…</div>';try{U=await Pt(e,ee)}catch{U=[]}if(oe!==b)return;h.innerHTML=qt(U,V,!1,"sch")}catch{}},_=()=>{jt(F,y,{adapterName:z.value,model:p?.getValue()||""},{onSelectTier:(X,re)=>{if(z.value==="auto")Q("auto",X);else if(re.isConfigured){let Z=(y?.adapters||[]).find(oe=>oe.name.toLowerCase()===re.adapterName.toLowerCase());Z&&(z.value=Z.name),Q(z.value,re.model)}else Q(z.value,X),R(`${X.toUpperCase()} 档位尚未自定义，可在「用户配置」中绑定实际 Harness 与模型`);_()},onOpenTierConfig:s})},Q=(X,re)=>{if(!y)return;let Z=X==="auto",oe=Z?et(y):X,ee=y.modelsByAdapter?.[oe]||[],ue=re??(Z?"flash":y.config.defaultModel||ee[0]?.modelId||"pro");p?p.setState({boardState:y,adapterName:X,value:ue,includeTierOptions:Z}):p=mt(K,{transport:e,boardState:y,adapterName:X,value:ue,allowEmpty:!1,includeTierOptions:Z,allowCustom:!0,onChange:()=>_()}),_()},se=(X,re,Z)=>{if(!y)return;let oe=et(y),ee=y.adapters||[],ue=[`<option value="auto">自动（跟随用户档位 / 默认环境：${a(oe)}）</option>`,...ee.map(we=>`<option value="${a(we.name)}">${a(we.displayName||we.name)} (${we.isAvailable?"就绪":"未连"})</option>`)];X&&X!=="auto"&&!ee.some(we=>we.name===X)&&ue.push(`<option value="${a(X)}">${a(X)}</option>`),z.innerHTML=ue.join("");let ie=X||oe;z.value=ie,Q(ie,re);let de=[...new Set(["default",...y.config?.verifyPresets||[],"skip"])];$.innerHTML=de.map(we=>`<option value="${a(we)}">${we==="default"?"默认验证":we==="skip"?"跳过验证":a(we)}</option>`).join(""),$.value=Z||"default";let ke=Tt(y.snapshot?.tags||[]);if(ke.length===0){B.innerHTML='<div class="empty-col">暂无标签</div>';return}B.innerHTML=ke.map(({tag:we,depth:he})=>`
      <label class="picker-row" style="padding-left:${he*14+4}px;">
        <input type="checkbox" data-sch-tag="${we.id}" ${l.has(we.id)?"checked":""} />
        <span class="color-dot" style="background:${a(we.color)};"></span>
        <span class="picker-text">${a(we.name)}</span>
      </label>
    `).join(""),B.querySelectorAll("[data-sch-tag]").forEach(we=>{we.onchange=()=>{let he=Number(we.dataset.schTag);we.checked?l.add(he):l.delete(he)}})},j=()=>{W=null,l=new Set,d.textContent="新建定时任务",r.reset(),u.value="Interval",f.value="60",v.value="0 9 * * *",A.value="",N.value="",T.value="0",S.value="50",O.value="AutoImplement",M.innerHTML='<option value="">— 请选择工作流模板 —</option>',M.value="",U=[],V={},H.value=y?.config.autoMergeByDefault===!1?"false":"true",k.checked=!0,D.checked=!0,C(),x("",!1),se()},te=X=>{if(W=X.id,l=new Set(X.tagIds||[]),d.textContent=`编辑定时任务 #${X.id}：${X.name}`,g.value=X.name,u.value=X.scheduleKind,f.value=String(X.intervalMinutes||60),v.value=X.cronExpression||"0 9 * * *",A.value="",N.value=X.precheckCommand||"",T.value=String(typeof X.precheckTimeoutSeconds=="number"&&X.precheckTimeoutSeconds>=0?X.precheckTimeoutSeconds:0),L.value=X.taskTitleTemplate,E.value=X.taskDescription||"",S.value=String(X.priority),!Array.from(O.options).some(Z=>Z.value===X.executionMode)&&X.executionMode){let Z=document.createElement("option");Z.value=X.executionMode,Z.textContent=X.executionMode,Z.hidden=!0,O.appendChild(Z)}O.value=X.executionMode||"AutoImplement";let re=X.workflowId||"";M.innerHTML=re?`<option value="">— 请选择工作流模板 —</option><option value="${a(re)}">${a(re)}</option>`:'<option value="">— 请选择工作流模板 —</option>',M.value=re,H.value=X.autoMerge?"true":"false",k.checked=X.enabled,D.checked=X.publishImmediately,V=X.workflowInputs?{...X.workflowInputs}:{},C(),x(re,!0),se(X.adapterName,X.model,X.verifyPreset)},J=X=>{if(X.scheduleKind==="Cron")return`Cron: ${X.cronExpression||"-"}`;let re=X.intervalMinutes;return re%1440===0?`每 ${re/1440} 天`:re%60===0?`每 ${re/60} 小时`:`每 ${re} 分钟`},ae=X=>{let re=!!(X.precheckCommand&&X.precheckCommand.trim()),Z=X.lastPrecheckOutcome&&X.lastPrecheckOutcome!=="None";if(!re&&!Z&&(X.healthySkipCount||0)<=0)return"";let oe=Bn(X.lastPrecheckOutcome),ee=X.precheckTimeoutSeconds>0?`${X.precheckTimeoutSeconds}s`:"不限时",ue=X.lastPrecheckAtUtc?`<span class="text-muted">最近检查：${a(De(X.lastPrecheckAtUtc))}</span>`:"",ie=re?`<div class="schedule-precheck-cmd" title="${a(X.precheckCommand)}">命令 (${ee})：${a(X.precheckCommand)}</div>`:"",de=X.lastPrecheckSummary?`<div class="schedule-precheck-summary" title="${a(X.lastPrecheckSummary)}">${a(X.lastPrecheckSummary)}</div>`:"";return`
      <div class="schedule-precheck-box ${oe.boxClass}">
        <div class="schedule-precheck-head">
          <span>
            <span class="tag ${oe.tagClass}">${a(oe.label)}</span>
            <span class="tag">健康跳过 ${X.healthySkipCount||0} 次</span>
          </span>
          ${ue}
        </div>
        ${ie}
        ${de}
      </div>
    `},pe=()=>{if(!y)return;let X=y.snapshot?.scheduledTasks||[];if(X.length===0){i.innerHTML='<div class="empty-col" style="padding:14px;">暂无定时任务。可在右侧创建定时巡检、每日构建检查等自动建单规则。</div>';return}i.innerHTML=X.map(Z=>{let oe=Z.lastTaskStatus?nt[Z.lastTaskStatus]||Z.lastTaskStatus:"已移除",ee=!!(Z.lastTaskId&&Z.lastTaskStatus&&!["Done","Cancelled"].includes(Z.lastTaskStatus)),ue=!!(Z.precheckCommand&&Z.precheckCommand.trim()),ie=Bn(Z.lastPrecheckOutcome),de=Z.lastTaskId?`<button type="button" class="link-chip" data-jump-sch-task="${Z.lastTaskId}">上次工单 #${Z.lastTaskId} [${a(oe)}]</button>`:'<span class="task-id">尚未触发建单</span>',ke=ae(Z),we=Z.hasOverlapWarning?`
          <div class="banner banner-err" style="margin-top:6px;">
            <div><strong>⚠ 上次工单未完成，已拦截创建</strong></div>
            <div style="margin-top:3px;">${a(Z.overlapWarningMessage||"检测到上次工单未完成，已跳过本次触发。")}</div>
            <div class="action-bar" style="margin-top:6px;">
              ${Z.lastTaskId?`<button type="button" class="btn btn-sm" data-jump-sch-task="${Z.lastTaskId}">查看阻塞工单 #${Z.lastTaskId}</button>`:""}
              <button type="button" class="btn btn-sm" data-clear-sch-warn="${Z.id}">消除警告</button>
            </div>
          </div>
        `:"",he=ue||Z.lastPrecheckOutcome&&Z.lastPrecheckOutcome!=="None"?`<span class="tag ${ie.tagClass}">${a(ie.label)}</span>`:"",Se=ue||(Z.healthySkipCount||0)>0?` · 健康跳过 ${Z.healthySkipCount||0} 次`:"";return`
        <div class="schedule-card ${Z.hasOverlapWarning||Z.lastPrecheckOutcome==="Failed"?"schedule-card-warn":""}">
          <div class="card-top">
            <div>
              <strong>${a(Z.name)}</strong>
              <span class="tag ${Z.enabled?"tag-hash":""}">${Z.enabled?"运行中":"已停用"}</span>
              <span class="tag tag-schedule">${a(J(Z))}</span>
              ${Z.executionMode==="Workflow"||Z.workflowId?`<span class="tag tag-wf">WF:${a(vt(Z.workflowId)||"Workflow")}</span>`:""}
              ${he}
              ${!ue&&ee?'<span class="tag tag-warn">上个工单进行中</span>':""}
            </div>
            <span class="task-id">#${Z.id} · 建单 ${Z.triggerCount} 次${Se}</span>
          </div>
          <div class="task-id" style="margin-bottom:5px;">
            默认标题：${a(Z.taskTitleTemplate)} · ${a(Z.model)} · P${Z.priority}
          </div>
          <div class="task-id" style="margin-bottom:6px;">
            下次触发：<strong>${Z.enabled?a(De(Z.nextRunAtUtc)):"已停用"}</strong>
            ${Z.lastTriggeredAtUtc?` · 上次建单：${a(De(Z.lastTriggeredAtUtc))}`:""}
          </div>
          ${ke}
          <div class="action-bar" style="justify-content:space-between;">
            <div>${de}</div>
            <div class="action-bar">
              <button type="button" class="btn btn-sm" data-toggle-sch="${Z.id}" data-next-enabled="${Z.enabled?"false":"true"}">${Z.enabled?"停用":"启用"}</button>
              <button type="button" class="btn btn-sm" data-trigger-sch="${Z.id}">${ue?"立即体检":"立即触发"}</button>
              <button type="button" class="btn btn-sm" data-edit-sch="${Z.id}">编辑</button>
              <button type="button" class="btn btn-danger btn-sm" data-del-sch="${Z.id}">删除</button>
            </div>
          </div>
          ${we}
        </div>
      `}).join("");let re=new Map(X.map(Z=>[Z.id,Z]));i.querySelectorAll("[data-jump-sch-task]").forEach(Z=>{Z.onclick=()=>{Te("scheduleModal"),n(Number(Z.dataset.jumpSchTask))}}),i.querySelectorAll("[data-toggle-sch]").forEach(Z=>{Z.onclick=()=>{let oe=Number(Z.dataset.toggleSch),ee=Z.dataset.nextEnabled==="true";(async()=>{try{await e.toggleSchedule(oe,ee),R(ee?"定时任务已启用":"定时任务已停用"),await t()}catch(ue){R(`切换失败：${ue.message}`)}})()}}),i.querySelectorAll("[data-trigger-sch]").forEach(Z=>{Z.onclick=()=>{let oe=Number(Z.dataset.triggerSch),ee=Z.textContent||"立即触发";Z.disabled=!0,Z.textContent="执行中…",(async()=>{try{let ue=await e.triggerScheduleNow(oe);R(ue.message||(ue.created?"已触发创建工单":"检查完成")),await t()}catch(ue){R(`触发失败：${ue.message}`)}finally{Z.disabled=!1,Z.textContent=ee}})()}}),i.querySelectorAll("[data-clear-sch-warn]").forEach(Z=>{Z.onclick=()=>{let oe=Number(Z.dataset.clearSchWarn);(async()=>{try{await e.clearScheduleWarning(oe),R("警告标识已消除"),await t()}catch(ee){R(`消除失败：${ee.message}`)}})()}}),i.querySelectorAll("[data-edit-sch]").forEach(Z=>{Z.onclick=()=>{let oe=re.get(Number(Z.dataset.editSch));oe&&te(oe)}}),i.querySelectorAll("[data-del-sch]").forEach(Z=>{Z.onclick=()=>{let oe=Number(Z.dataset.delSch);(async()=>{try{await e.deleteSchedule(oe),R("定时任务已删除"),W===oe&&j(),await t()}catch(ee){R(`删除失败：${ee.message}`)}})()}})};u.onchange=C,O.onchange=()=>{x(void 0,!0)},M.onchange=()=>{V={},x(M.value,!1)},z.onchange=()=>{let X=z.value,re=p?.getValue()||"",Z=X==="auto"?et(y):X,oe=y?.modelsByAdapter?.[Z]||[],ee=X==="auto"||oe.some(ue=>ue.modelId.toLowerCase()===re.toLowerCase());Q(X,ee?re:oe[0]?.modelId||re)},A.onchange=()=>{A.value&&(v.value=A.value)};let G=()=>{p?.destroy(),p=null,Te("scheduleModal")};return We({id:"scheduleModal",onClose:G}),document.getElementById("closeScheduleModalBtn").onclick=G,document.getElementById("resetScheduleFormBtn").onclick=()=>j(),r.addEventListener("submit",X=>{X.preventDefault(),(async()=>{try{if(O.value==="Workflow"&&!M.value){R("选择工作流编排模式时请选择工作流模板");return}let re;if(O.value==="Workflow"&&M.value){let ie={...V,...gt(h)};for(let de of U)if(de.required&&!(ie[de.name]??"").trim()){R(`请填写工作流必填参数：${de.name}`);return}re=Ut(ie)}let Z=N.value.trim(),oe=Number(T.value),ee=Number.isFinite(oe)&&T.value.trim()!==""?Math.max(0,Math.round(oe)):0,ue={name:g.value.trim(),enabled:k.checked,scheduleKind:u.value,intervalMinutes:Number(f.value)||60,cronExpression:u.value==="Cron"?v.value.trim():null,taskTitleTemplate:L.value.trim(),taskDescription:E.value.trim(),priority:Number(S.value)||50,executionMode:O.value,workflowId:O.value==="Workflow"?M.value:null,clearWorkflowId:W!==null&&O.value!=="Workflow",...O.value==="Workflow"&&re?{workflowInputs:re}:{},clearWorkflowInputs:W!==null&&(O.value!=="Workflow"||!re),autoMerge:H.value==="true",adapterName:z.value,model:p?.getValue()||"pro",verifyPreset:$.value,tagIds:[...l],publishImmediately:D.checked,precheckCommand:Z||null,clearPrecheckCommand:W!==null&&!Z,precheckTimeoutSeconds:ee};W!==null?(await e.updateSchedule(W,ue),R("定时任务已更新")):(await e.createSchedule(ue),R("定时任务已创建")),j(),await t()}catch(re){R(`保存定时任务失败：${re.message}`)}})()}),{open(X){y=X,j(),pe(),Re("scheduleModal",{focusSelector:"#schName"})},refresh(X){y=X,o.classList.contains("hidden")||(p?.setState({boardState:X}),_(),pe())}}}function Rr(e){return e.length===0?'<div class="text-faint" style="font-size:11px;">该工作流未声明额外 inputs 参数，可直接启动。</div>':`<div class="wf-inputs-grid">${e.map(n=>{let s=n.defaultValue??"",o=n.required?' <span style="color:var(--err);">*</span>':"",i=n.description?`<span class="text-faint" style="font-size:11px;">${a(n.description)}</span>`:"";return`
      <label class="field">
        <span>${a(n.name)}${o} <code class="text-faint">(${a(n.type||"string")})</code></span>
        <input type="text" data-wf-input="${a(n.name)}" value="${a(s)}" placeholder="${a(n.defaultValue??`输入 ${n.name}`)}" />
        ${i}
      </label>
    `}).join("")}</div>`}function Do(e,t={}){let n=document.getElementById("sessionLocalModal"),s=document.getElementById("closeSessionLocalModalBtn"),o=document.getElementById("wfLocalRefreshBtn"),i=document.getElementById("wfLocalActiveOnly"),r=document.getElementById("wfLocalToggleLaunchBtn"),d=document.getElementById("wfLocalLaunchWrap"),g=document.getElementById("wfLocalLaunchForm"),u=document.getElementById("wfLocalLaunchWfId"),c=document.getElementById("wfLocalLaunchMeta"),m=document.getElementById("wfLocalLaunchInputsHost"),f=document.getElementById("wfLocalLaunchSubmitBtn"),v=document.getElementById("wfLocalRunList"),A=document.getElementById("wfLocalDetailHost"),N=[],T=null,L=null,E=new Map,S=new Map,O=new Map,I=new Map,M=new Map,P=new Map,h=[],H=[],F=0,z=null,K="graph",$=()=>{z&&(z.destroy(),z=null)},B=(V,b)=>`${V}:${b?.run?.currentExecutionId||b?.run?.currentStepId||""}`,k=V=>{let b=`${V}:`;for(let C of[...E.keys()])(C===V||C.startsWith(b))&&E.delete(C);for(let C of[...S.keys()])(C===V||C.startsWith(b))&&S.delete(C)},D=V=>{let b=V.filter(x=>!x.isTerminal).length,C=V.filter(x=>x.waitingApproval||x.status==="WaitingApproval").length;t.onCountsChanged?.(b,C)},y=async V=>{let b=++F,C=V!==void 0?V:u.value;try{h=await Et(e,null)}catch{h=[]}if(b!==F)return;let x=h.filter(Q=>(!Q.kind||Q.kind==="Workflow")&&!Q.hasCommandVerify);u.innerHTML=Bt(x,C,"— 选择可轻量运行的工作流 —"),u.value=C;let _=x.find(Q=>Q.canonicalRef===C);if(c.textContent=_?.description||"",!C){H=[],m.innerHTML="",m.classList.add("hidden");return}m.classList.remove("hidden"),m.innerHTML='<div class="text-faint" style="font-size:11px;">正在加载参数定义…</div>';try{H=await Pt(e,C)}catch{H=[]}b===F&&(m.innerHTML=Rr(H))},W=()=>{let V=i.checked?N.filter(b=>!b.isTerminal):N;if(V.length===0){v.innerHTML=`<div class="empty-col" style="padding:14px;">${i.checked?"暂无进行中的轻量流程（可取消勾选“仅看活跃”查看历史记录，或点击“+ 启动轻量流程”）。":"暂无 session_local 轻量流程记录。无需关联 Git 仓库即可随时启动。"}</div>`;return}v.innerHTML=V.map(b=>{let C=Yt(b.status),x=T===b.runId,_=b.waitingApproval||b.status==="WaitingApproval";return`
        <button type="button" class="wf-lib-item ${x?"is-selected":""}${_?" is-approval-item":""}" data-local-run="${a(b.runId)}">
          <div class="wf-lib-item-top">
            <strong class="wf-lib-item-name">${a(b.workflowName||vt(b.workflowId))}</strong>
            <span class="tag ${C.cls}">${a(C.label)}</span>
          </div>
          <div class="wf-lib-item-ref mono">${a(b.runId)}</div>
          <div class="wf-lib-item-badges">
            <span class="tag">步数 ${b.totalStepsExecuted}</span>
            ${b.currentStepId?`<span class="tag tag-plan">当前: ${a(b.currentStepId)}</span>`:""}
            <span class="text-faint" style="font-size:10.5px;">${a(De(b.updatedAtUtc))}</span>
          </div>
        </button>
      `}).join(""),v.querySelectorAll("[data-local-run]").forEach(b=>{b.onclick=()=>{let C=b.dataset.localRun;C&&p(C)}})},l=()=>{let V=document.getElementById("wfLocalApprovalNote");if(V&&T&&O.set(T,V.value),!L?.run){A.dataset.wfLocalSig!=="__empty__"&&($(),A.dataset.wfLocalSig="__empty__",A.innerHTML='<div class="empty-col" style="padding:20px;">选择左侧一条轻量工作流运行以查看步骤进度、提示词或执行人工审批。</div>');return}let{run:b,currentPrompt:C}=L,x=Array.isArray(L.executions)?L.executions:[],_=b.waitingApproval||b.status==="WaitingApproval",Q=B(b.runId,L),se=L.pendingApproval||E.get(Q)||null,j=S.get(Q),te=I.get(b.runId),J=M.get(b.runId),ae=P.get(b.workflowId),pe=Yt(b.status),G=L.maxTotalSteps||ae?.preview?.maxTotalSteps||50,X=JSON.stringify({runId:b.runId,status:b.status,isTerminal:b.isTerminal,waitingApproval:_,currentStepId:b.currentStepId,currentExecutionId:b.currentExecutionId,totalStepsExecuted:b.totalStepsExecuted,maxSteps:G,lastError:b.lastError,outcomeSummary:b.outcomeSummary,execLen:x.length,lastExecStatus:x[x.length-1]?.status,lastExecEnded:x[x.length-1]?.endedAtUtc,loopDomains:b.loopDomainIterations,hasPreview:!!ae?.preview?.nodes?.length,approvalStep:se?.stepId,approvalNonce:se?.approvalNonce||"",requireNoteOnReject:!!se?.requireNoteOnReject,approvalErr:j,analyticsRounds:te?.rounds?.length??-1,analyticsTokens:te?`${te.totalInputTokens}:${te.totalOutputTokens}:${te.totalCachedTokens}:${te.totalEstimatedCostUsd}`:"",analyticsErr:J||"",promptStep:C?.stepId,promptText:C?.fullPrompt||C?.prompt||"",viewMode:K});if(A.dataset.wfLocalSig===X)return;$(),A.dataset.wfLocalSig=X;let re="";if(_){let he=se?.approvalNonce||"",Se=se?.prompt||C?.prompt||"工作流暂停在人工审批关卡，请审阅当前阶段输出后批准或驳回。",Ie=O.get(b.runId)||"";re=`
        <div class="wf-approval-card">
          <div class="wf-approval-head">
            <span class="wf-approval-title">⚠ 人工审批关卡 (${a(se?.stepId||b.currentStepId||"approval")})</span>
            ${se?.requireNoteOnReject?'<span class="tag tag-warn">驳回必填说明</span>':""}
          </div>
          <div class="wf-approval-prompt">${a(Se)}</div>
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
      `}let Z=new Map(x.map(he=>[he.stepId,he])),oe=ae?.preview?.nodes?.length?ae.preview.nodes.map(he=>({id:he.id,label:he.label||he.id,kind:he.kind,parallelBranchIds:he.parallelBranchIds})):x.reduce((he,Se)=>(Se.stepId.includes("/")&&he.some(Ie=>Ie.id===Se.stepId.split("/")[0])||he.some(Ie=>Ie.id===Se.stepId)||he.push({id:Se.stepId,label:Se.stepId,kind:Se.stepKind}),he),[]),ee=oe.length>0?`<div class="wf-progress-strip">${oe.map((he,Se)=>{let Ie=Z.get(he.id),He=b.currentStepId===he.id,Ge=Ie?.status||"Pending";He&&_?Ge="WaitingApproval":He&&b.status==="WaitingVerify"&&(!Ie||Ie.status==="Pending"||Ie.status==="Running")?Ge="WaitingVerify":He&&b.status==="WaitingMerge"&&(!Ie||Ie.status==="Pending"||Ie.status==="Running")?Ge="WaitingMerge":He&&b.status==="Running"&&(!Ie||Ie.status==="Pending")&&(Ge="Running");let Pe=yt(Ge),pt=Ie&&(Ie.globalAttempt>1||Ie.loopIteration>0)?`<span class="wf-step-iter">#${Ie.globalAttempt}${Ie.loopIteration>0?`/L${Ie.loopIteration}`:""}</span>`:"",$e="";if(he.kind.toLowerCase()==="parallel"){let Ae=he.parallelBranchIds?.length?he.parallelBranchIds:[...new Set(x.filter(q=>q.stepId.startsWith(`${he.id}/`)).map(q=>q.stepId))];Ae.length>0&&($e=`<span class="wf-step-iter">⑂${Ae.filter(ne=>{let ve=Z.get(ne);return ve&&(ve.status==="Completed"||ve.status==="Done"||ve.status==="Skipped")}).length}/${Ae.length}</span>`)}return`
            ${Se>0?'<span class="wf-step-arrow">→</span>':""}
            <div class="wf-step-pill ${Pe.cls}${He?" is-current":""}">
              <span>${Pe.icon}</span>
              <span class="wf-step-name">${a(he.label)}</span>
              <span class="wf-step-kind">${a(he.kind)}</span>
              ${$e}
              ${pt}
            </div>
          `}).join("")}</div>`:'<div class="text-faint" style="font-size:11.5px;">暂无步骤节点数据</div>',ie=Object.entries(b.loopDomainIterations||{}).map(([he,Se])=>`<span class="tag tag-wf">🔁 ${a(he)}: ${Se}</span>`).join(" "),de=x.slice(-15).reverse().map(he=>{let Se=yt(he.status),Ie=he.error||he.summary||"";return`
        <div class="wf-exec-row">
          <span class="wf-exec-badge ${Se.cls}">${Se.icon} ${a(he.stepId)}</span>
          <span class="tag">${a(he.stepKind)}</span>
          <span class="tag">${he.loopIteration>0?`循环#${he.loopIteration}`:`第${he.globalAttempt}次`}</span>
          ${he.verdict?`<span class="tag">结论:${a(he.verdict)}</span>`:""}
          ${he.nextStepId?`<span class="tag">→ ${a(he.nextStepId)}</span>`:""}
          ${Ie?`<div class="wf-exec-note">${a(Ie)}</div>`:""}
        </div>
      `}).join(""),ke=!!ae?.preview?.nodes?.length,we=ke&&K==="graph";if(A.innerHTML=`
      <div class="wf-local-detail-head">
        <div>
          <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
            <strong>${a(b.workflowName||b.workflowId)}</strong>
            <span class="tag ${pe.cls}">${a(pe.label)}</span>
            <button type="button" class="btn btn-xs" id="wfLocalCopyIdBtn" title="复制 Run ID">${a(b.runId)}</button>
          </div>
          <div class="text-faint" style="font-size:11px;margin-top:3px;">
            模板: <code>${a(b.workflowId)}</code> · 步数 ${b.totalStepsExecuted}/${G}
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
      ${re}

      <div class="section">
        <div class="section-head">
          <h3>步骤进度</h3>
          <div class="action-bar" style="gap:6px;">
            <div class="wf-loop-domains">${ie||'<span class="text-faint">无循环迭代</span>'}</div>
            ${ke?`<button type="button" class="btn btn-xs" id="wfLocalToggleGraphBtn">${we?"精简条":"图视图"}</button>`:""}
          </div>
        </div>
        ${we?'<div id="wfLocalGraphHost"></div>':ee}
      </div>

      ${C&&!b.isTerminal?`
        <div class="section">
          <div class="section-head">
            <h3>当前步骤提示词 (${a(C.stepId||"")})</h3>
            ${C.effectiveSessionMode?`<span class="tag">${a(C.effectiveSessionMode)}</span>`:""}
          </div>
          <pre class="wf-local-prompt-pre">${a(C.fullPrompt||C.prompt||"（当前步骤为服务端自动执行或等待中）")}</pre>
        </div>
      `:""}

      <div class="section">
        <div class="section-head">
          <h3>执行历史 (${x.length})</h3>
        </div>
        <div class="wf-exec-list">${de||'<div class="text-faint" style="font-size:11.5px;">暂无执行记录</div>'}</div>
      </div>

      ${Xn(te,{loading:!te&&!J,error:J,refreshBtnId:"wfLocalRefreshAnalyticsBtn",budgetExceededTriggered:b.budgetExceededTriggered})}
    `,document.getElementById("wfLocalToggleGraphBtn")?.addEventListener("click",()=>{K=K==="graph"?"strip":"graph",delete A.dataset.wfLocalSig,l()}),document.getElementById("wfLocalRefreshAnalyticsBtn")?.addEventListener("click",()=>{e.getWorkflowAnalytics({runId:b.runId,includeRounds:!0}).then(he=>{I.set(b.runId,he),M.delete(b.runId),T===b.runId&&(delete A.dataset.wfLocalSig,l())}).catch(he=>{M.set(b.runId,he.message),T===b.runId&&(delete A.dataset.wfLocalSig,l())})}),we&&ae?.preview){let he=document.getElementById("wfLocalGraphHost");he&&(z=yn(he,{mode:"runtime",direction:"LR",readOnly:!0}),z.render(tn(ae.preview),{direction:"LR",readOnly:!0,fitIfFirst:!0,runtimeOverlay:{run:b,executions:x,currentPrompt:C,isApprovalWait:_}}))}if(document.getElementById("wfLocalCopyIdBtn")?.addEventListener("click",()=>{Ne(b.runId,"已复制 session_local Run ID")}),document.getElementById("wfLocalViewTplBtn")?.addEventListener("click",()=>{U(),t.onOpenLibrary?.(b.workflowId)}),document.getElementById("wfLocalCancelRunBtn")?.addEventListener("click",()=>{(async()=>{if(await Fe(`确定取消轻量流程 ${b.runId} 吗？`,"取消轻量流程","确认取消",!0))try{await e.cancelSessionLocalWorkflow(b.runId,"用户在轻量流程面板取消运行"),R(`已取消 ${b.runId}`),await w(b.runId)}catch(Se){R(`取消失败：${Se.message}`)}})()}),_){let he=document.getElementById("wfLocalApprovalNote");he&&(he.oninput=()=>O.set(b.runId,he.value)),document.getElementById("wfLocalRefreshNonceBtn")?.addEventListener("click",()=>{k(b.runId),delete A.dataset.wfLocalSig,p(b.runId)});let Se=async Ie=>{try{let He=L?.pendingApproval||E.get(B(b.runId,L)),Ge=He?.approvalNonce;if(!Ge){R("尚未获取到审批凭证 (approvalNonce)");return}let Pe=document.getElementById("wfLocalApprovalNote"),pt=Pe?.value.trim()||void 0;if(!Ie&&He?.requireNoteOnReject&&!pt){R("该审批步骤要求驳回时必须填写原因说明"),Pe?.focus();return}await e.resolveWorkflowApproval(b.runId,{approved:Ie,approvalNonce:Ge,note:pt}),O.delete(b.runId),k(b.runId),delete A.dataset.wfLocalSig,R(Ie?"已批准轻量流程继续执行":"已驳回轻量流程当前步骤"),await w(b.runId)}catch(He){R(`审批失败：${He.message}`),k(b.runId),delete A.dataset.wfLocalSig,await p(b.runId)}};document.getElementById("wfLocalApproveBtn")?.addEventListener("click",()=>{Se(!0)}),document.getElementById("wfLocalRejectBtn")?.addEventListener("click",()=>{Se(!1)})}},p=async V=>{try{T=V,W();let b=await e.getWorkflowRun(V);if(T!==V)return;if(!b?.run)throw new Error("工作流运行详情数据不完整");L=b;let C=b.run.waitingApproval||b.run.status==="WaitingApproval",x=B(V,b);if(!C)k(V);else if(b.pendingApproval?.approvalNonce)E.set(x,b.pendingApproval),S.delete(x);else if(!E.get(x)?.approvalNonce)try{let _=await e.getWorkflowApproval(V);T===V&&(E.set(x,_),S.delete(x))}catch(_){S.set(x,_.message)}if(b.run.workflowId&&!P.has(b.run.workflowId))try{let _=await e.validateWorkflow(b.run.workflowId);P.set(b.run.workflowId,_)}catch{}try{let _=await e.getWorkflowAnalytics({runId:V,includeRounds:!0});T===V&&(I.set(V,_),M.delete(V))}catch(_){T===V&&M.set(V,_.message)}T===V&&l()}catch(b){$(),delete A.dataset.wfLocalSig,A.innerHTML=`<div class="banner banner-err">读取运行详情失败：${a(b.message)}</div>`}},w=async V=>{try{N=(await e.listWorkflowRuns({carrier:"session_local",limit:50})).runs||[],D(N),W();let C=V||(T&&N.some(x=>x.runId===T)?T:null)||N.find(x=>!x.isTerminal)?.runId||N[0]?.runId||null;C?await p(C):(T=null,L=null,l())}catch(b){v.innerHTML=`<div class="banner banner-err">${a(b.message)}</div>`}},U=()=>{$(),Te("sessionLocalModal")};return We({id:"sessionLocalModal",onClose:U}),s.onclick=U,o.onclick=()=>{w()},i.onchange=W,r.onclick=()=>{let V=d.classList.contains("hidden");d.classList.toggle("hidden",!V),V&&y()},u.onchange=()=>{y(u.value)},g.addEventListener("submit",V=>{V.preventDefault(),(async()=>{let b=u.value;if(!b){R("请选择要启动的工作流模板");return}let C=gt(m);for(let x of H)if(x.required&&!(C[x.name]??"").trim()){R(`请填写必填参数：${x.name}`);return}f.disabled=!0,f.textContent="启动中…";try{let _=(await e.startSessionLocalWorkflow({workflowId:b,inputs:Object.keys(C).length>0?C:void 0})).run?.runId;d.classList.add("hidden"),R(_?`已启动轻量流程 ${_}`:"已启动轻量流程"),await w(_)}catch(x){R(`启动失败：${x.message}`)}finally{f.disabled=!1,f.textContent="启动 wfl_* 运行"}})()}),{async open(V){Re("sessionLocalModal");try{V?(d.classList.remove("hidden"),await y(V)):d.classList.add("hidden"),await w()}catch(b){R(`打开轻量流程面板失败：${b.message}`)}},async refreshBadge(){try{let V=await e.listWorkflowRuns({carrier:"session_local",activeOnly:!0,limit:30});D(Array.isArray(V?.runs)?V.runs:[])}catch{}},async refreshIfOpen(){try{n.classList.contains("hidden")?await this.refreshBadge():await w()}catch{}},resetCaches(){$(),P.clear(),E.clear(),S.clear(),O.clear(),I.clear(),M.clear(),T=null,L=null,N=[],delete A.dataset.wfLocalSig},close:U}}var Dr=600,Hr=18e4,sn=new Set(["Checking","Downloading","Verifying","Extracting","Pulling","Draining","Switching"]),Wr=new Set(["Downloading","Verifying","Extracting","Pulling","Draining"]);function st(e){let t=(e||"").trim();return t?/^v\d/i.test(t)?t:/^\d/.test(t)?`v${t}`:t:"dev"}function cs(e){if(e==null||!Number.isFinite(e)||e<0)return"-";if(e<1024)return`${Math.round(e)} B`;let t=e/1024;if(t<1024)return`${t.toFixed(1)} KB`;let n=t/1024;return n<1024?`${n.toFixed(1)} MB`:`${(n/1024).toFixed(2)} GB`}function Fr(e){return e==null||!Number.isFinite(e)||e<=0?"":`${cs(e)}/s`}function Or(e,t){if(t||e.state==="Switching")return{title:e.stageMessage||"正在切换新版服务并自动重连...",meta:"切换中",percent:null,indeterminate:!0};switch(e.state){case"Checking":return{title:e.stageMessage||"正在检查更新...",meta:"检查中",percent:null,indeterminate:!0};case"Downloading":{let n=e.progressPercent!==null&&Number.isFinite(e.progressPercent)?Math.max(0,Math.min(100,e.progressPercent)):null,s=cs(e.downloadedBytes),o=e.totalBytes?` / ${cs(e.totalBytes)}`:"",i=Fr(e.bytesPerSecond);return{title:[n!==null?`下载中 ${Math.round(n)}%`:"下载中",`${s}${o}${i?` (${i})`:""}`].join(" · "),meta:n!==null?`${Math.round(n)}%`:s,percent:n,indeterminate:n===null}}case"Verifying":return{title:e.stageMessage||"校验 SHA256...",meta:"校验中",percent:null,indeterminate:!0};case"Extracting":return{title:e.stageMessage||"解压发行包...",meta:"解压中",percent:null,indeterminate:!0};case"Pulling":return{title:e.stageMessage||"拉取最新源码...",meta:"拉取中",percent:null,indeterminate:!0};case"Draining":return{title:e.stageMessage||"等待在途队列排空...",meta:"排空中",percent:null,indeterminate:!0};default:return{title:e.stageMessage||"处理中...",meta:"",percent:e.progressPercent,indeterminate:e.progressPercent===null}}}function Ho(e,t){let n=document.getElementById("updateModalBody"),s=document.getElementById("closeUpdateModalBtn"),o=null,i=!1,r=!1,d=!1,g=!1,u=!1,c=null,m=!1,f=null,v=null,A=!1,N=null,T=null,L,E=!1,S=!1,O=(l,p)=>{if(!l)return!1;if(p!==null&&l.finishedAtUtc){let w=Date.parse(l.finishedAtUtc);if(Number.isFinite(w)&&w<p-5e3)return!1}return!0},I=()=>{Te("updateModal")};We({id:"updateModal",onClose:I}),s.onclick=I;let M=(l,p)=>{A===l&&!p||(A=l,l&&N===null?N=Date.now():l||(N=null),t.onReconnectingChange(l,p))},P=()=>{L!==void 0&&(window.clearTimeout(L),L=void 0)},h=()=>{P(),L=window.setTimeout(()=>{z()},Dr)},H=l=>{o=l,c=null,t.onStatusLoaded?.(l)},F=l=>{let p=v,w=O(l.lastResult,p)?l.lastResult:null,U=w?l:{...l,lastResult:null};if(P(),m=!1,f=null,v=null,T=null,M(!1),H(U),W(),w&&(w.rolledBack||!w.succeeded)){let b=w.message||(w.rolledBack?`更新失败并已自动回滚至 ${st(w.fromVersion)}`:`更新未成功（${st(w.fromVersion)} → ${st(w.toVersion)}）`);R(b,{isError:!0,durationMs:12e3});return}let V=st(w?.toVersion||U.currentVersion);e.mode==="web"?(e.dismissUpdateResult().catch(()=>{}),R(`已热更新至 ${V}，正在加载最新界面...`),window.setTimeout(()=>{window.location.reload()},800)):(t.onUpdateCompleted?.(U),R(`已更新至 ${V}，重新打开看板面板可加载最新界面`,{durationMs:8e3}))};async function z(){if(!E){E=!0;try{let l=await e.getUpdateStatus();if(m&&f&&l.bootId&&l.bootId!==f){F(l);return}if(H(l),l.state==="Switching"){m=!0,f||(f=l.bootId),v===null&&(v=Date.now()),M(!0,"新版服务正在重启，预计 2~10 秒自动重连..."),W(),h();return}if(sn.has(l.state)){W(),h();return}P();let p=m;m=!1,f=null,v=null,M(!1),W(),p&&l.state==="Failed"&&l.errorMessage&&R(`更新失败：${l.errorMessage}`,{isError:!0})}catch{if(m||A||o?.state==="Switching"){if(A||M(!0,"新版服务正在重启，预计 2~10 秒自动重连..."),(N?Date.now()-N:0)>=Hr){P(),m=!1,M(!1),T="等待新版服务重连超时（180 秒）。请检查本地 AgentBoard 服务进程状态或查看运行日志。",W(),R(T,{isError:!0});return}W(),h()}else P()}finally{E=!1}}}function K(){P(),h()}async function $(){i=!0,c=null,xt("updateModal")&&W();try{let l=await e.getUpdateStatus();return H(l),sn.has(l.state)&&(l.state!=="Checking"&&(m=!0,f||(f=l.bootId),v===null&&(v=Date.now())),l.state==="Switching"&&M(!0,"新版服务正在重启，预计 2~10 秒自动重连..."),K()),l}catch(l){return c=l.message||"读取更新状态失败",null}finally{i=!1,xt("updateModal")&&W()}}async function B(){if(!(r||m||A)){r=!0,T=null,c=null,W();try{let l=await e.checkForUpdates();H(l),l.state==="Failed"&&l.errorMessage?R(`检查更新失败：${l.errorMessage}`,{isError:!0}):l.lastCheck&&(l.lastCheck.hasUpdate?R(`发现新版本 ${st(l.lastCheck.latestVersion)}`):R("当前已是最新版本"))}catch(l){let p=l.message||"检查更新失败";c=p,R(`检查更新失败：${p}`,{isError:!0})}finally{r=!1,W()}}}async function k(){if(!o||!o.lastCheck?.canApply||m||A)return;let l=o.activeMergeCount>0||o.activeTestCount>0;if(!(u&&l&&!await Fe(`当前仍有 ${o.activeMergeCount} 个在途合并与 ${o.activeTestCount} 个在途测试。强制立即切换将中断正在运行的队列任务，确认继续吗？`,"确认强制立即切换","强制切换并更新",!0))){f=o.bootId,m=!0,v=Date.now(),T=null,c=null,W();try{let p=await e.applyUpdate(u);if(H(p),p.bootId&&f&&p.bootId!==f){F(p);return}p.state==="Switching"&&M(!0,"新版服务正在重启，预计 2~10 秒自动重连..."),sn.has(p.state)?(W(),K()):(m=!1,f=null,v=null,W(),p.state==="Failed"&&p.errorMessage&&R(`启动热更新失败：${p.errorMessage}`,{isError:!0}))}catch(p){let w=p.message||"触发更新失败";m=!1,f=null,v=null,c=w,W(),R(`触发更新失败：${w}`,{isError:!0})}}}async function D(){if(!d){d=!0,W();try{let l=await e.cancelUpdate();H(l),sn.has(l.state)||(P(),m=!1,f=null,v=null,M(!1)),R("已请求取消更新")}catch(l){R(`取消更新失败：${l.message}`,{isError:!0})}finally{d=!1,W()}}}async function y(){if(!g){g=!0,W();try{let l=await e.dismissUpdateResult();H(l)}catch(l){R(`关闭更新结果提示失败：${l.message}`,{isError:!0})}finally{g=!1,W()}}}function W(){if(!xt("updateModal"))return;if(i&&!o){n.innerHTML='<div class="text-muted" style="padding:18px 4px;text-align:center;font-size:12px;">正在读取当前版本与更新状态...</div>';return}if(!o){n.innerHTML=`
        <div class="banner banner-err">${a(c||"暂时无法获取更新状态")}</div>
        <div class="action-bar" style="justify-content:flex-end;">
          <button type="button" id="updateRetryLoadBtn" class="btn btn-primary btn-sm">重新读取</button>
        </div>
      `;let ie=n.querySelector("#updateRetryLoadBtn");ie&&(ie.onclick=()=>{$()});return}let l=o,p=l.installMode==="ReleaseBundle",w=p?'<span class="tag tag-hash">预编译自包含包</span>':'<span class="tag">Git 源码模式</span>',U=ft(l.currentCommit),V=r||A||sn.has(l.state),b=A||sn.has(l.state),C=!A&&Wr.has(l.state),x=p?`
        <div class="update-feed-row">
          <div style="min-width:0;flex:1;">
            <span class="text-muted" style="font-size:11px;">当前更新源：</span>
            <span class="mono" style="font-size:11px;word-break:break-all;">${a(l.effectiveFeedUrl||l.defaultFeedUrl||"默认 GitHub Releases")}</span>
          </div>
          <button type="button" id="updateEditFeedBtn" class="btn btn-xs" ${V?"disabled":""}>修改更新源</button>
        </div>
      `:`
        <div class="update-feed-row">
          <div style="min-width:0;flex:1;font-size:11.5px;">
            <span class="text-muted">当前分支与上游：</span>
            <span class="mono">${a(l.gitBranch||"未知分支")}${l.gitUpstream?` → ${a(l.gitUpstream)}`:"（未配置追踪上游）"}</span>
          </div>
        </div>
      `,_="";if(l.lastResult){let ie=l.lastResult,ke=ie.rolledBack||!ie.succeeded?"banner-err":"banner-ok",we=ie.rolledBack?`上次更新失败，已自动回滚至 ${st(ie.fromVersion)}`:ie.succeeded?`已成功更新：${st(ie.fromVersion)} → ${st(ie.toVersion)}`:`上次更新未成功（${st(ie.fromVersion)} → ${st(ie.toVersion)}）`;_=`
        <div class="banner ${ke} update-result-banner">
          <div style="min-width:0;flex:1;">
            <div><strong>${a(we)}</strong></div>
            ${ie.message?`<div style="margin-top:3px;line-height:1.45;word-break:break-word;">${a(ie.message)}</div>`:""}
            <div style="margin-top:3px;font-size:11px;opacity:0.85;">时间：${a(De(ie.finishedAtUtc))}</div>
          </div>
          <button type="button" id="updateDismissResultBtn" class="btn btn-xs" ${g?"disabled":""}>知道了</button>
        </div>
      `}let Q=T||c||(l.state==="Failed"?l.errorMessage:null),se=Q?`<div class="banner banner-err">${a(Q)}</div>`:"",j="";if(b){let ie=Or(l,A),de=ie.percent!==null?`${Math.max(2,Math.min(100,ie.percent))}%`:"100%",ke=A||l.state==="Switching"?"test-progress-fill is-merge":"test-progress-fill is-running",we=A||l.state==="Switching"?"test-progress-box test-progress-detail is-merge-active":"test-progress-box test-progress-detail is-running",he=A||l.state==="Switching"?`<div class="text-muted" style="font-size:11.5px;">新版服务正在重启，预计 2~10 秒自动重连${l.installMode==="GitSource"?"（源码模式需重新编译，耗时较长请耐心等待）":""}...</div>`:"";j=`
        <div class="${we}">
          <div class="test-progress-head">
            <span><strong>${a(ie.title)}</strong></span>
            <span class="test-progress-meta">${a(ie.meta)}</span>
          </div>
          <div class="subtask-progress-track subtask-progress-track-lg">
            <span class="${ke}" style="width:${de};"></span>
          </div>
          ${he}
          ${C?`
            <div class="action-bar" style="justify-content:flex-end;margin-top:4px;">
              <button type="button" id="updateCancelBtn" class="btn btn-xs" ${d?"disabled":""}>${d?"取消中...":"取消更新"}</button>
            </div>
          `:""}
        </div>
      `}let te="",J=l.lastCheck;if(J&&!A&&l.state!=="Switching")if(!J.hasUpdate)te=`
          <div class="banner banner-ok">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
              <span>✓ 当前已是最新版本（<span class="mono">${a(st(J.currentVersion))}</span>）</span>
              <span style="font-size:11px;opacity:0.85;">检查于 ${a(De(J.checkedAtUtc))}</span>
            </div>
          </div>
        `;else{let ie=[];J.assetSizeBytes&&ie.push(`<span class="tag">包体积 ${a(cs(J.assetSizeBytes))}</span>`),J.latestCommit&&ie.push(`<span class="tag mono">${a(ft(J.latestCommit))}</span>`),!p&&J.behindCount>0&&ie.push(`<span class="tag tag-hash">落后 ${J.behindCount} 提交</span>`),!p&&J.aheadCount>0&&ie.push(`<span class="tag tag-warn">领先 ${J.aheadCount} 提交</span>`),!p&&J.dirtyFileCount>0&&ie.push(`<span class="tag tag-warn">未提交改动 ${J.dirtyFileCount} 项</span>`),J.publishedAtUtc&&ie.push(`<span class="text-muted" style="font-size:11px;">发布于 ${a(De(J.publishedAtUtc))}</span>`);let de=l.activeMergeCount>0||l.activeTestCount>0?`
            <div class="info-callout" style="font-size:11.5px;margin-top:8px;">
              当前有 <strong>${l.activeMergeCount}</strong> 个在途合并、<strong>${l.activeTestCount}</strong> 个在途测试，默认将等待当前在途任务排空后切换。
            </div>
          `:"",ke=J.canApply?"":`
            <div class="banner banner-warn" style="margin-top:8px;">
              ⚠ 暂不可自动热更新：${a(J.blockedReason||"当前环境状态不满足自动更新条件")}
            </div>
          `,we=J.canApply&&!b?`
            <label class="checkbox-inline" style="margin-top:10px;font-size:12px;color:var(--text);">
              <input type="checkbox" id="updateForceDuringMergeCb" ${u?"checked":""} />
              <span>强制立即切换（不等待在途合并/测试排空）</span>
            </label>
          `:"";te=`
          <div class="section">
            <div class="section-head">
              <h3>发现新版本</h3>
              <span class="text-muted" style="font-size:11px;">检查于 ${a(De(J.checkedAtUtc))}</span>
            </div>
            <div class="update-compare-bar">
              <span class="mono">${a(st(J.currentVersion))}</span>
              <span class="text-muted">→</span>
              <strong class="mono" style="color:var(--accent);">${a(st(J.latestVersion))}</strong>
              ${ie.join("")}
            </div>
            ${J.releaseNotes?`<pre class="update-notes-pre">${a(J.releaseNotes)}</pre>`:""}
            ${de}
            ${ke}
            ${we}
          </div>
        `}else!J&&!b&&(te=`
        <div class="text-muted" style="font-size:12px;padding:4px 2px;">
          AgentBoard 不会在后台静默访问外网检查更新；请点击下方「检查更新」手动查询最新版本。
        </div>
      `);let ae=!!(J?.hasUpdate&&J?.canApply&&!V),pe=!!J?.hasUpdate;n.innerHTML=`
      <div class="section">
        <div class="update-info-head">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            <span class="update-version-pill">${a(st(l.currentVersion))}</span>
            ${U?`<span class="tag mono" title="${a(l.currentCommit)}">${a(U)}</span>`:""}
            ${w}
          </div>
          ${l.builtAtUtc?`<span class="text-muted" style="font-size:11px;">构建于 ${a(De(l.builtAtUtc))}</span>`:""}
        </div>
        ${l.installDirectory?`<div class="text-muted mono" style="font-size:11px;margin-top:5px;word-break:break-all;">安装目录：${a(l.installDirectory)}</div>`:""}
        ${x}
      </div>

      ${_}
      ${se}
      ${j}
      ${te}

      <div class="update-footer-bar">
        <button type="button" id="updateCheckBtn" class="btn btn-sm" ${V?"disabled":""}>
          ${me("refresh",13)}<span>${r?"检查中...":"检查更新"}</span>
        </button>
        <div class="action-bar">
          ${pe?`
            <button type="button" id="updateApplyBtn" class="btn btn-primary btn-sm" ${ae?"":"disabled"}>
              ${me("download",13)}<span>一键下载并热更新</span>
            </button>
          `:""}
          <button type="button" id="updateCloseFootBtn" class="btn btn-sm">关闭</button>
        </div>
      </div>
    `;let G=n.querySelector("#updateEditFeedBtn");G&&(G.onclick=()=>{I(),t.onOpenUpdateFeedSettings()});let X=n.querySelector("#updateDismissResultBtn");X&&(X.onclick=()=>{y()});let re=n.querySelector("#updateCancelBtn");re&&(re.onclick=()=>{D()});let Z=n.querySelector("#updateForceDuringMergeCb");Z&&(Z.onchange=()=>{u=Z.checked});let oe=n.querySelector("#updateCheckBtn");oe&&(oe.onclick=()=>{B()});let ee=n.querySelector("#updateApplyBtn");ee&&(ee.onclick=()=>{k()});let ue=n.querySelector("#updateCloseFootBtn");ue&&(ue.onclick=I)}return{open(){Re("updateModal"),W(),$()},close:I,async loadInitialStatus(){try{let l=await e.getUpdateStatus();if(H(l),sn.has(l.state)&&(l.state!=="Checking"&&(m=!0,f=l.bootId,v===null&&(v=Date.now())),l.state==="Switching"&&M(!0,"新版服务正在重启，预计 2~10 秒自动重连..."),K()),!S&&l.lastResult){S=!0;let p=l.lastResult;p.rolledBack?R(`上次更新失败，已自动回滚至 ${st(p.fromVersion)}${p.message?`：${p.message}`:""}`,{isError:!0,durationMs:12e3}):p.succeeded?R(`已成功热更新至 ${st(p.toVersion)}`,{durationMs:6e3}):R(`上次更新未完成：${p.message||"请打开软件更新查看详情"}`,{isError:!0,durationMs:1e4})}return l}catch{return null}}}}var Nr=600,Wo=6e4;function qr(e){if(!e)return"-";let t=Date.parse(e);if(!Number.isFinite(t))return"-";let n=Math.max(0,Math.floor((Date.now()-t)/1e3));if(n<60)return`${n} 秒`;let s=Math.floor(n/60);if(s<60)return`${s} 分钟`;let o=Math.floor(s/60),i=s%60;if(o<24)return i>0?`${o} 小时 ${i} 分钟`:`${o} 小时`;let r=Math.floor(o/24),d=o%24;return d>0?`${r} 天 ${d} 小时`:`${r} 天`}function Fo(e,t){let n=document.getElementById("systemModalBody"),s=document.getElementById("closeSystemModalBtn"),o=null,i=!1,r=null,d=null,g="normal",u=null,c=null,m=null,f,v=!1,A=()=>{Te("systemModal")};We({id:"systemModal",onClose:A}),s.onclick=A;let N=()=>{f!==void 0&&(window.clearTimeout(f),f=void 0)},T=(H,F)=>{g=H,t.onLifecycleModeChange(H,F)},L=()=>{N(),f=window.setTimeout(()=>{E()},Nr)};async function E(){if(!(v||g!=="restarting")){v=!0;try{let H=await e.getSystemStatus();if(u&&H.bootId&&H.bootId!==u){N(),o=H,r=null,m=null,u=null,c=null,d=null,T("normal"),e.resumeAutoSync(),xt("systemModal")&&h(),R(`AgentBoard 已重启完成（PID ${H.pid}）`),await t.onRestartCompleted();return}if((c?Date.now()-c:0)>=Wo){N(),m="等待 AgentBoard 重启超时（60 秒），请检查本地服务进程或运行日志。",T("normal"),xt("systemModal")&&h(),R(m,{isError:!0});return}L()}catch{if((c?Date.now()-c:0)>=Wo){N(),m="等待 AgentBoard 重新上线超时（60 秒），请检查本地服务进程状态。",T("normal"),xt("systemModal")&&h(),R(m,{isError:!0});return}L()}finally{v=!1}}}async function S(){if(g!=="restarting"){i=!0,r=null,xt("systemModal")&&h();try{o=await e.getSystemStatus(),r=null,m=null,g==="stopped"&&(T("normal"),e.resumeAutoSync(),await t.onRestartCompleted())}catch(H){r=H.message||"无法连接到 AgentBoard 服务"}finally{i=!1,xt("systemModal")&&h()}}}function O(H){if(!H)return"";let F=[];return H.runningTaskCount>0&&F.push(`${H.runningTaskCount} 个进行中工单`),H.activeMergeCount>0&&F.push(`${H.activeMergeCount} 个在途合并`),H.activeTestCount>0&&F.push(`${H.activeTestCount} 个在途测试`),F.join("、")}async function I(){if(d||g==="restarting")return;let H=O(o),F=H?`当前仍有 ${H}。重启会优雅停止服务并重新拉起（外部 AI 会话不会被强制中止，但本机在途合并/测试将被中断）。确定立即重启 AgentBoard 吗？`:"确定要重启 AgentBoard 后台服务吗？服务将在数秒内重新上线并自动恢复连接。";if(await Fe(F,"重启 AgentBoard","确认重启",!1)){d="restart",r=null,m=null,u=o?.bootId||null,h();try{let K=await e.restartSystem();!u&&K.bootId&&(u=K.bootId),d=null,c=Date.now(),T("restarting","AgentBoard 服务正在重启，预计 2~10 秒自动重连..."),h(),L()}catch(K){d=null;let $=K.message||"发起重启失败";r=$,h(),R(`重启失败：${$}`,{isError:!0})}}}async function M(){if(d||g==="restarting")return;let H=O(o),F=H?`当前仍有 ${H}。关闭后 AgentBoard 服务将完全停止，看板将变为离线状态，本机在途合并/测试队列将被中断。确定要关闭 AgentBoard 吗？`:"确定要关闭 AgentBoard 后台服务吗？关闭后看板将离线，直到您再次手动启动或通过客户端拉起服务。";if(await Fe(F,"关闭 AgentBoard","确认关闭",!0)){d="shutdown",r=null,m=null,h();try{await e.shutdownSystem(),d=null,N(),e.stopAutoSync(),T("stopped","AgentBoard 服务已关闭，已暂停自动同步。"),h(),R("已发送关闭指令，AgentBoard 服务正在停止")}catch(K){d=null;let $=K.message||"发起关闭失败";r=$,h(),R(`关闭失败：${$}`,{isError:!0})}}}async function P(){if(!i){i=!0,r=null,h();try{let H=await e.getSystemStatus();o=H,T("normal"),e.resumeAutoSync(),R(`已重新连接到 AgentBoard（PID ${H.pid}）`),await t.onRestartCompleted()}catch(H){r=H.message||"服务尚未启动，暂时无法连接",R("AgentBoard 服务尚未运行",{isError:!0})}finally{i=!1,xt("systemModal")&&h()}}}function h(){let H=o,F=g==="restarting",z=g==="stopped",K=!!H?.isUpdating,$=F||z||K||d!==null,B=H?`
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
              <span title="启动于 ${a(De(H.startedAtUtc))}">${a(qr(H.startedAtUtc))}</span>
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
      `:i?'<div class="detail-card text-muted" style="font-size:12px;">正在读取 AgentBoard 系统运行状态...</div>':"",k="";if(F)k=`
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
      `;else if(z)k=`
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
      `;else if(K)k=`
        <div class="banner banner-warn">
          当前正在执行软件更新，为避免中断更新流程，已暂时锁定重启与关闭操作。
        </div>
      `;else{let U=O(H);U&&(k=`
          <div class="banner banner-warn">
            当前检测到活跃负载：<strong>${a(U)}</strong>。重启或关闭不会中止外部 AI 会话，但会中断本机在途合并/测试队列。
          </div>
        `)}let D=m||r,y=D?`<div class="banner banner-err">${a(D)}</div>`:"";n.innerHTML=`
      <div class="stack-sm">
        ${B}
        ${k}
        ${y}

        <div class="system-action-grid">
          <div class="system-action-card">
            <div class="system-action-title">${me("refresh",14)}<span>重启 AgentBoard</span></div>
            <p class="system-action-desc">
              优雅停止当前服务进程并以相同监听地址重新启动后台守护进程，界面将自动重连。
            </p>
            <button type="button" id="systemRestartBtn" class="btn btn-primary btn-sm" ${$?"disabled":""}>
              ${me("refresh",13)}<span>${d==="restart"?"正在重启...":"重启服务"}</span>
            </button>
          </div>

          <div class="system-action-card system-action-card-danger">
            <div class="system-action-title">${me("power",14)}<span>关闭 AgentBoard</span></div>
            <p class="system-action-desc">
              优雅停止本地 AgentBoard 后台服务进程并暂停看板自动轮询，彻底释放端口与资源。
            </p>
            <button type="button" id="systemShutdownBtn" class="btn btn-danger btn-sm" ${$?"disabled":""}>
              ${me("power",13)}<span>${d==="shutdown"?"正在关闭...":"关闭服务"}</span>
            </button>
          </div>
        </div>

        <div class="update-footer-bar">
          <span class="text-muted" style="font-size:11px;">
            ${z?"服务当前处于已关闭状态":"仅本机回环地址允许执行系统控制操作"}
          </span>
          <div class="action-bar">
            <button type="button" id="systemRefreshBtn" class="btn btn-sm" ${i||F?"disabled":""}>
              ${me("refresh",12)}<span>${i?"刷新中...":"刷新状态"}</span>
            </button>
          </div>
        </div>
      </div>
    `;let W=n.querySelector("#systemRestartBtn");W&&(W.onclick=()=>{I()});let l=n.querySelector("#systemShutdownBtn");l&&(l.onclick=()=>{M()});let p=n.querySelector("#systemRefreshBtn");p&&(p.onclick=()=>{S()});let w=n.querySelector("#systemReconnectBtn");w&&(w.onclick=()=>{P()})}return{open(){Re("systemModal"),h(),g!=="restarting"&&g!=="stopped"&&S()},reconnect(){return P()},getMode(){return g}}}var an=["#b83232","#d14b3e","#c86428","#b47b2b","#7c5a3c","#2e8555","#1b7a78","#2b6cb0","#6a4ca8","#a63a6e","#5d6670","#8c7b68"];function Oo(e,t="#b83232"){let n=e.trim();if(/^#[0-9a-fA-F]{6}$/.test(n))return n.toLowerCase();if(/^#[0-9a-fA-F]{3}$/.test(n)){let s=n[1],o=n[2],i=n[3];return`#${s}${s}${o}${o}${i}${i}`.toLowerCase()}return t}function No(e,t={}){let n=Oo(t.initialColor||an[0]);e.innerHTML=`
    <div class="color-picker-widget">
      <div class="color-picker-top">
        <label class="color-swatch-trigger" title="打开系统取色盘">
          <span class="color-swatch-preview" style="background:${a(n)};"></span>
          <input type="color" class="color-native-input" value="${a(n)}" aria-label="系统取色器" />
          <span class="color-trigger-icon">${me("palette",13)}</span>
        </label>
        <input type="text" class="color-hex-input mono" value="${a(n)}" maxlength="7" spellcheck="false" aria-label="十六进制颜色值" placeholder="#b83232" />
      </div>
      <div class="color-preset-grid" role="group" aria-label="预设色板">
        ${an.map(g=>`
          <button type="button" class="color-preset-dot ${g.toLowerCase()===n?"is-active":""}" data-preset-color="${g}" style="background:${g};" title="${g}" aria-label="选择颜色 ${g}"></button>
        `).join("")}
      </div>
    </div>
  `;let s=e.querySelector(".color-native-input"),o=e.querySelector(".color-swatch-preview"),i=e.querySelector(".color-hex-input"),r=Array.from(e.querySelectorAll("[data-preset-color]")),d=(g,u)=>{n=Oo(g,n),s.value=n,i.value=n,o.style.background=n;for(let c of r)c.classList.toggle("is-active",(c.dataset.presetColor||"").toLowerCase()===n);u&&t.onChange?.(n)};s.addEventListener("input",()=>{d(s.value,!0)}),i.addEventListener("input",()=>{let g=i.value.trim();/^#[0-9a-fA-F]{6}$/.test(g)&&d(g,!0)}),i.addEventListener("blur",()=>{d(i.value,!0)});for(let g of r)g.onclick=()=>{d(g.dataset.presetColor||n,!0)};return{getValue:()=>n,setValue:g=>d(g,!1)}}function qo(e,t){let n=document.getElementById("tagModal"),s=document.getElementById("tagTreeList"),o=document.getElementById("tagForm"),i=document.getElementById("tagFormTitle"),r=document.getElementById("tagName"),d=document.getElementById("tagParent"),g=document.getElementById("tagColorPickerHost"),u=document.getElementById("tagDesc"),c=document.getElementById("tagDefaultModelHost"),m=document.getElementById("tagDefaultPreset"),f=document.getElementById("tagDefaultWalkthrough"),v=document.getElementById("tagDefaultWorkflowId"),A=document.getElementById("tagWorkflowMeta"),N=document.getElementById("tagWorkflowInputsHost"),T=document.getElementById("tagPromptHint"),L=document.getElementById("tagSortOrder"),E=document.getElementById("tagDeletePolicy"),S=No(g,{initialColor:an[0]}),O=null,I=null,M=null,P=[],h=[],H={},F=0,z=async(y=!0,W)=>{try{let l=++F;H=y?{...H,...gt(N)}:{};let p=W!==void 0?W||"":v.value;p&&!Array.from(v.options).some(U=>U.value===p)&&(v.innerHTML=`<option value="">（不指定 / 继承父级或默认）</option><option value="${a(p)}">${a(p)}</option>`,v.value=p);try{P=await Et(e,O?.activeRepositoryId)}catch{P=[]}if(l!==F)return;v.innerHTML=Bt(P,p,"（不指定 / 继承父级或默认）"),v.value=p;let w=P.find(U=>U.canonicalRef===p);if(A.textContent=w?[w.description,w.hasCommandVerify?"含 command 验证":""].filter(Boolean).join(" · "):"",!p){h=[],N.classList.add("hidden"),N.innerHTML="";return}N.classList.remove("hidden"),N.innerHTML='<div class="text-faint" style="font-size:11px;">正在加载工作流参数定义…</div>';try{h=await Pt(e,p)}catch{h=[]}if(l!==F)return;N.innerHTML=qt(h,H,!1,"tag")}catch{}},K=(y,W="")=>{if(!O)return;let l=Tt(O.snapshot?.tags||[]);d.innerHTML=['<option value="">（根级标签）</option>',...l.filter(U=>U.tag.id!==y).map(U=>`<option value="${U.tag.id}">${"　".repeat(U.depth)}${a(U.tag.name)}</option>`)].join("");let p=et(O);M?M.setState({boardState:O,adapterName:p,value:W,includeTierOptions:!0}):M=mt(c,{transport:e,boardState:O,adapterName:p,value:W,allowEmpty:!0,emptyLabel:"（不指定 / 继承父级或全局默认）",includeTierOptions:!0,allowCustom:!0});let w=[...new Set(["default",...O.config?.verifyPresets||[],"skip"])];m.innerHTML=['<option value="">（不指定 / 继承父级或默认）</option>',...w.map(U=>`<option value="${a(U)}">${U==="default"?"默认验证":U==="skip"?"跳过验证":a(U)}</option>`)].join("")},$=(y=null)=>{I=null,i.textContent=y?`新建子标签（父标签 #${y}）`:"新建标签",o.reset(),S.setValue(an[0]),L.value="0",f.value="",H={},v.innerHTML='<option value="">（不指定 / 继承父级或默认）</option>',v.value="",K(null,""),d.value=y?String(y):"",z(!1,"")},B=y=>{I=y.id,i.textContent=`编辑标签 #${y.id}：${y.name}`,K(y.id,y.defaultModel||""),r.value=y.name,d.value=y.parentId?String(y.parentId):"",S.setValue(y.color||an[0]),u.value=y.description||"",m.value=y.defaultVerifyPreset||"",f.value=y.defaultRequireWalkthrough===!0?"true":y.defaultRequireWalkthrough===!1?"false":"",H=y.defaultWorkflowInputs?{...y.defaultWorkflowInputs}:{},T.value=y.promptHint||"",L.value=String(y.sortOrder||0),z(!0,y.defaultWorkflowId||"")},k=()=>{if(!O)return;let y=O.snapshot?.tags||[],W=Tt(y);if(W.length===0){s.innerHTML='<div class="empty-col" style="padding:14px;">暂无标签。可在右侧创建如“总单 / 架构 / 策划 / 编码 / 资产”等树形分类。</div>';return}s.innerHTML=W.map(({tag:p,depth:w})=>`
      <div class="tag-tree-row" style="padding-left:${w*16+8}px;">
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
    `).join("");let l=new Map((O.snapshot?.tags||[]).map(p=>[p.id,p]));s.querySelectorAll("[data-add-child]").forEach(p=>{p.onclick=()=>$(Number(p.dataset.addChild))}),s.querySelectorAll("[data-edit-tag]").forEach(p=>{p.onclick=()=>{let w=l.get(Number(p.dataset.editTag));w&&B(w)}}),s.querySelectorAll("[data-del-tag]").forEach(p=>{p.onclick=()=>{let w=Number(p.dataset.delTag);(async()=>{try{await e.deleteTag(w,E.value),R("标签已移除"),I===w&&$(),await t()}catch(U){R(`删除失败：${U.message}`)}})()}})},D=()=>{M?.destroy(),M=null,Te("tagModal")};return We({id:"tagModal",onClose:D}),document.getElementById("closeTagModalBtn").onclick=D,document.getElementById("resetTagFormBtn").onclick=()=>$(),v.onchange=()=>{H={},z(!1,v.value)},document.getElementById("seedDefaultTagsBtn").onclick=()=>{(async()=>{try{let y=await e.seedDefaultTags();R(y.createdCount>0?`已补充导入 ${y.createdCount} 个默认标签`:"默认标签已全部存在，无需重复导入"),await t()}catch(y){R(`导入默认标签失败：${y.message}`)}})()},o.addEventListener("submit",y=>{y.preventDefault(),(async()=>{try{let W=d.value?Number(d.value):null,l={name:r.value.trim(),color:S.getValue()||an[0],description:u.value.trim(),sortOrder:Number(L.value)||0},p=M?.getValue()||"",w=v.value?Ut({...H,...gt(N)}):void 0;I!==null?(W!==null?l.parentId=W:l.clearParentId=!0,p?l.defaultModel=p:l.clearDefaultModel=!0,m.value?l.defaultVerifyPreset=m.value:l.clearDefaultVerifyPreset=!0,f.value==="true"?l.defaultRequireWalkthrough=!0:f.value==="false"?l.defaultRequireWalkthrough=!1:l.clearDefaultRequireWalkthrough=!0,v.value?(l.defaultWorkflowId=v.value,w?l.defaultWorkflowInputs=w:l.clearDefaultWorkflowInputs=!0):(l.clearDefaultWorkflowId=!0,l.clearDefaultWorkflowInputs=!0),T.value.trim()?l.promptHint=T.value.trim():l.clearPromptHint=!0,await e.updateTag(I,l),R("标签已更新")):(W!==null&&(l.parentId=W),p&&(l.defaultModel=p),m.value&&(l.defaultVerifyPreset=m.value),f.value==="true"?l.defaultRequireWalkthrough=!0:f.value==="false"&&(l.defaultRequireWalkthrough=!1),v.value&&(l.defaultWorkflowId=v.value,w&&(l.defaultWorkflowInputs=w)),T.value.trim()&&(l.promptHint=T.value.trim()),await e.createTag(l),R("标签已创建")),$(),await t()}catch(W){R(`保存标签失败：${W.message}`)}})()}),{open(y){O=y,$(),k(),Re("tagModal",{focusSelector:"#tagName"})},refresh(y){O=y,n.classList.contains("hidden")||(M?.setState({boardState:y}),k())}}}function Uo(e,t,n){let s=document.getElementById("taskModal"),o=document.getElementById("taskModalTitle"),i=document.getElementById("taskForm"),r=document.getElementById("inTitle"),d=document.getElementById("inDesc"),g=document.getElementById("inPriority"),u=document.getElementById("inMode"),c=document.getElementById("taskAutoMergeWrap"),m=document.getElementById("taskManualNotice"),f=document.getElementById("taskAiConfigWrap"),v=document.getElementById("taskWalkthroughWrap"),A=document.getElementById("taskWorkflowLockNotice"),N=document.getElementById("taskWorkflowWrap"),T=document.getElementById("inWorkflowId"),L=document.getElementById("inWorkflowMeta"),E=document.getElementById("inWorkflowInputsHost"),S=document.getElementById("inAutoMerge"),O=document.getElementById("inParentTask"),I=document.getElementById("taskTierShortcutHost"),M=document.getElementById("inAdapter"),P=document.getElementById("inModelSelectorHost"),h=document.getElementById("inPreset"),H=document.getElementById("inRequireWalkthrough"),F=document.getElementById("publishFieldWrap"),z=document.getElementById("inPublish"),K=document.getElementById("tagPicker"),$=document.getElementById("depSearchInput"),B=document.getElementById("depShowDone"),k=document.getElementById("depSelectedChips"),D=document.getElementById("depPicker"),y=document.getElementById("submitTaskBtn"),W=document.getElementById("taskAddImgBtn"),l=document.getElementById("taskAddFileBtn"),p=document.getElementById("taskAttImageInput"),w=document.getElementById("taskAttFileInput"),U=document.getElementById("taskAttDropZone"),V=document.getElementById("taskAttEmptyHint"),b=document.getElementById("taskAttList"),C=null,x=null,_=new Set,Q=new Set,se=[],j=new Set,te=0,J=!1,ae=!1,pe=!1,G=!1,X=!1,re=null,Z=!0,oe="",ee=null,ue=[],ie=[],de={},ke=0;H.onchange=()=>{pe=!0};let we=()=>!!x?.workflowRunId,he=()=>!!(x&&(x.workflowRunId||!["Draft","Blocked","Queued"].includes(x.status))),Se=d.placeholder||"",Ie=()=>{let ye=u.value==="Manual";m.classList.toggle("hidden",!ye),c.classList.toggle("hidden",ye),f.classList.toggle("hidden",ye),v.classList.toggle("hidden",ye),d.placeholder=ye?`面向人类的操作指引（支持 Markdown 标题、列表、代码块、勾选框等），例如：
## 操作步骤
1. 审核上游改动与数据库迁移脚本
2. 在控制台完成配置或推送受保护分支
3. 完成后点击「确认完成」并备注结果`:Se},He=async(ye=!0,fe)=>{try{let xe=u.value==="Workflow",Be=we();if(A.classList.toggle("hidden",!Be),u.disabled=he(),T.disabled=Be,Ie(),N.classList.toggle("hidden",!xe),!xe){L.textContent="",E.classList.add("hidden"),E.innerHTML="";return}let Ee=++ke;de=ye?{...de,...gt(E)}:{};let Ve=fe!==void 0?fe||"":T.value||x?.workflowId||"";Ve&&!Array.from(T.options).some(Me=>Me.value===Ve)&&(T.innerHTML=`<option value="">— 请选择工作流模板 —</option><option value="${a(Ve)}">${a(Ve)}</option>`,T.value=Ve);try{ue=await Et(e,C?.activeRepositoryId)}catch{ue=[]}if(Ee!==ke)return;T.innerHTML=Bt(ue,Ve),T.value=Ve;let be=ue.find(Me=>Me.canonicalRef===Ve);if(L.textContent=be?[be.description,be.hasCommandVerify?"含 command 验证":""].filter(Boolean).join(" · "):Ve?"":"请选择要执行的工作流模板",!Ve){ie=[],E.classList.add("hidden"),E.innerHTML="";return}E.classList.remove("hidden"),E.innerHTML='<div class="text-faint" style="font-size:11px;">正在加载工作流参数定义…</div>';try{ie=await Pt(e,Ve)}catch{ie=[]}if(Ee!==ke)return;E.innerHTML=qt(ie,de,Be,"task")}catch{}},Ge=()=>{jt(I,C,{adapterName:M.value,model:re||ee?.getValue()||""},{onSelectTier:(fe,xe)=>{if(J=!0,Z=!1,re=fe,xe.isConfigured){if(C?.adapters?.some(Be=>Be.name.toLowerCase()===xe.adapterName.toLowerCase())){let Be=C.adapters.find(Ee=>Ee.name.toLowerCase()===xe.adapterName.toLowerCase()).name;M.value=Be}q(M.value,xe.model)}else q(M.value,fe),R(`${fe.toUpperCase()} 档位尚未自定义，可在「用户配置」中绑定专属 Harness 与模型`);Ge()},onOpenTierConfig:n?()=>{n()}:void 0});let ye=I.querySelector(".tier-shortcut-bar");if(ye&&C){let fe=et(C),xe=C.config?.defaultModel||"pro",Be=document.createElement("button");Be.type="button",Be.className=`btn btn-xs${Z?" btn-primary":""}`,Be.title=`跟随当前默认配置（${fe} / ${xe}），默认配置变更时未开始工单会自动同步`,Be.textContent=Z?"✓ 跟随默认":"跟随默认",Be.onclick=()=>{J=!0,Z=!0,re=null,M.value=fe,q(fe,xe)},ye.appendChild(Be)}},Pe=()=>JSON.stringify({title:r.value,desc:d.value,priority:g.value,mode:u.value,workflowId:T.value,workflowInputs:u.value==="Workflow"?{...de,...gt(E)}:{},autoMerge:S.value,parent:O.value,adapter:M.value,model:ee?.getValue()||"",preset:h.value,walkthrough:H.checked,publish:z.checked,deps:[..._].sort((ye,fe)=>ye-fe),tags:[...Q].sort((ye,fe)=>ye-fe),attIds:se.map(ye=>ye.id)}),pt=()=>s.classList.contains("hidden")?!1:te>0||j.size>0?!0:Pe()!==oe,$e=()=>{V.classList.toggle("hidden",se.length>0||te>0);let ye=te>0?`<span class="tag tag-wait">⏳ 正在上传 ${te} 个附件...</span>`:"";b.innerHTML=Zn(se,e)+ye,mn(b,se,e,{onRemovePending:async fe=>{se=se.filter(xe=>xe.id!==fe.id),$e(),j.has(fe.id)&&(j.delete(fe.id),await e.deleteAttachment(fe.id).catch(()=>{}))}})},Ae=async ye=>{if(ye.length!==0){te+=ye.length,$e();try{let fe=await Ln(ye,e,{maxCount:50,currentCount:se.length});for(let xe of fe)se.push(xe),j.add(xe.id);fe.length>0&&R(`已添加 ${fe.length} 个附件`)}catch(fe){R(`上传附件失败：${fe.message}`)}finally{te=Math.max(0,te-ye.length),$e()}}};W.onclick=()=>{p.value="",p.click()},l.onclick=()=>{w.value="",w.click()},p.onchange=()=>{let ye=p.files?Array.from(p.files):[];ye.length>0&&Ae(ye)},w.onchange=()=>{let ye=w.files?Array.from(w.files):[];ye.length>0&&Ae(ye)},_t(U,ye=>{Ae(ye)}),_t(d,ye=>{Ae(ye)}),d.addEventListener("paste",ye=>{let fe=fn(ye.clipboardData);fe.length>0&&(ye.preventDefault(),Ae(fe))});let q=(ye,fe)=>{if(!C)return;let xe=C.modelsByAdapter?.[ye]||[],Be=fe||xe[0]?.modelId||"";ee?ee.setState({boardState:C,adapterName:ye,value:Be}):ee=mt(P,{transport:e,boardState:C,adapterName:ye,value:Be,allowEmpty:!1,includeTierOptions:!1,allowCustom:!0,allowSaveCustom:!0,onChange:()=>{J=!0,Z=!1,re=null,Ge()}}),Ge()},ne=()=>{if(!C)return;let ye=Tt(C.snapshot.tags||[]);if(ye.length===0){K.innerHTML='<span class="task-id">暂无标签（可在顶部“标签管理”创建类型标签）</span>';return}K.innerHTML=ye.map(({tag:fe,depth:xe})=>{let Be=Q.has(fe.id)?"checked":"",Ee=[fe.defaultModel?`模型:${fe.defaultModel}`:"",fe.defaultVerifyPreset?`验证:${fe.defaultVerifyPreset}`:"",fe.defaultWorkflowId?`工作流:${fe.defaultWorkflowId}`:"",fe.defaultRequireWalkthrough===!0?"需WT":fe.defaultRequireWalkthrough===!1?"免WT":""].filter(Boolean).join(" · ");return`
        <label class="picker-row" style="padding-left:${xe*14+4}px;">
          <input type="checkbox" value="${fe.id}" ${Be} />
          <span class="color-dot" style="background:${a(fe.color)};"></span>
          <span>${a(fe.name)}</span>
          ${Ee?`<span class="task-id">(${a(Ee)})</span>`:""}
        </label>
      `}).join(""),K.querySelectorAll('input[type="checkbox"]').forEach(fe=>{fe.onchange=()=>{let xe=Number(fe.value);fe.checked?Q.add(xe):Q.delete(xe),!x&&C&&ve(C.snapshot?.tags||[])}})},ve=ye=>{let fe=new Map(ye.map(be=>[be.id,be])),xe=null,Be=null,Ee=null,Qe=null,Ve=null;for(let be of Q){let Me=be,tt=new Set;for(;Me&&!tt.has(Me);){tt.add(Me);let Ue=fe.get(Me);if(!Ue)break;!xe&&Ue.defaultModel&&(xe=Ue.defaultModel),!Be&&Ue.defaultVerifyPreset&&(Be=Ue.defaultVerifyPreset),!Qe&&Ue.defaultWorkflowId?(Qe=Ue.defaultWorkflowId,Ue.defaultWorkflowInputs&&Object.keys(Ue.defaultWorkflowInputs).length>0&&(Ve={...Ue.defaultWorkflowInputs})):!Ve&&Ue.defaultWorkflowInputs&&Object.keys(Ue.defaultWorkflowInputs).length>0&&(Ve={...Ue.defaultWorkflowInputs}),Ee===null&&typeof Ue.defaultRequireWalkthrough=="boolean"&&(Ee=Ue.defaultRequireWalkthrough),Me=Ue.parentId}}if(!J&&xe){let be=Xt(xe);if(be&&C){Z=!1,re=be;let Me=Pn(C,be);if(Me.isConfigured){let tt=(C.adapters||[]).find(Ue=>Ue.name.toLowerCase()===Me.adapterName.toLowerCase());tt&&(M.value=tt.name),q(M.value,Me.model)}else q(M.value,xe)}else Z=!1,re=null,q(M.value,xe)}else if(!J&&!xe&&C){Z=!0,re=null;let be=et(C);M.value=be,q(be,C.config?.defaultModel||"pro")}if(!ae&&Be&&(h.value=Be),!pe){let be=!!O.value;H.checked=be?!1:Ee!==null?Ee:!!C?.config?.requireWalkthroughByDefault}!G&&!X&&(Qe?(u.value="Workflow",de=Ve?{...Ve}:{},He(!0,Qe)):u.value==="Workflow"&&(u.value="AutoImplement",T.value="",de={},He(!1,"")))},ge=()=>{if(!C)return;let ye=C.snapshot?.tasks||[],fe=new Map((C.snapshot?.tags||[]).map(be=>[be.id,be])),xe=new Map(ye.map(be=>[be.id,be])),Be=$.value.trim().toLowerCase(),Ee=B.checked,Qe=x?.id??-1;_.size===0?k.innerHTML='<span class="task-id">未选择前置工单</span>':(k.innerHTML=[..._].map(be=>{let Me=xe.get(be),tt=Me?`#${Me.id} ${Me.title}`:`#${be}`;return`<span class="chip">#${be} ${a(Me?Me.title.slice(0,22):"")}<button type="button" class="chip-x" data-remove-dep="${be}" title="${a(tt)}">×</button></span>`}).join(""),k.querySelectorAll("[data-remove-dep]").forEach(be=>{be.onclick=()=>{_.delete(Number(be.dataset.removeDep)),ge()}}));let Ve=ye.filter(be=>!be.isArchived&&be.id!==Qe&&be.status!=="Cancelled").filter(be=>Ee||be.status!=="Done"||_.has(be.id)).filter(be=>{if(!Be)return!0;let Me=Be.startsWith("#")?Be.slice(1):Be,tt=(be.tagIds||[]).map(Ue=>fe.get(Ue)?.name||"").join(" ").toLowerCase();return String(be.id).includes(Me)||be.title.toLowerCase().includes(Be)||(nt[be.status]||be.status).toLowerCase().includes(Be)||tt.includes(Be)}).sort((be,Me)=>{let tt=be.status==="Done"?1:0,Ue=Me.status==="Done"?1:0;return tt!==Ue?tt-Ue:Me.id-be.id});D.innerHTML=Ve.length>0?Ve.slice(0,80).map(be=>{let Me=_.has(be.id)?"checked":"";return`
            <label class="picker-row">
              <input type="checkbox" value="${be.id}" ${Me} />
              <span class="status-badge st-${a(be.status)}">${a(nt[be.status]||be.status)}</span>
              <span class="task-key task-key-sm">#${be.id}</span>
              <span class="picker-text">${a(be.title)}</span>
            </label>
          `}).join(""):'<span class="task-id" style="padding:4px;">无匹配的前置工单</span>',D.querySelectorAll('input[type="checkbox"]').forEach(be=>{be.onchange=()=>{let Me=Number(be.value);be.checked?_.add(Me):_.delete(Me),ge()}})};M.onchange=()=>{J=!0,Z=!1,re=null;let ye=M.value,fe=ee?.getValue()||"",xe=C?.modelsByAdapter?.[ye]||[],Be=xe.some(Ee=>Ee.modelId.toLowerCase()===fe.toLowerCase());q(ye,Be?fe:xe[0]?.modelId||fe)},h.onchange=()=>{ae=!0},u.onchange=()=>{G=!0,He(!0)},T.onchange=()=>{X=!0,de={},He(!1,T.value)},O.onchange=()=>{!x&&C&&ve(C.snapshot?.tags||[])},$.oninput=ge,B.onchange=ge;let Le=(ye,fe,xe,Be,Ee,Qe)=>{C=ye,M.innerHTML=(ye.adapters||[]).map(Me=>`<option value="${a(Me.name)}">${a(Me.displayName||Me.name)} (${Me.isAvailable?"就绪":"未连"})</option>`).join(""),M.value=Be;let Ve=[...new Set(["default",...ye.config?.verifyPresets||[],"skip"])];h.innerHTML=Ve.map(Me=>`<option value="${a(Me)}">${Me==="default"?"默认验证":Me==="skip"?"跳过验证":a(Me)}</option>`).join(""),h.value=Ve.includes(Qe)?Qe:"default";let be=(ye.snapshot?.tasks||[]).filter(Me=>!Me.isArchived&&Me.id!==fe&&Me.status!=="Cancelled");O.innerHTML=['<option value="">（无父工单 / 顶层工单）</option>',...be.map(Me=>`<option value="${Me.id}">#${Me.id} [${a(nt[Me.status]||Me.status)}] ${a(Me.title)}</option>`)].join(""),O.value=xe?String(xe):"",q(Be,Ee),$.value="",B.checked=!1,ne(),ge()},je=(ye,fe=null,xe)=>{x=null,J=!1,ae=!1,pe=!1,G=!1,X=!1,Z=!0,re=null,_=new Set,Q=new Set,se=[],j=new Set,te=0,ie=[],de={},o.textContent=fe?`派发子工单（父工单 #${fe}）`:"新建工单",y.textContent="创建工单",F.classList.remove("hidden"),i.reset(),g.value="50",u.value="AutoImplement",u.disabled=!1,T.disabled=!1,T.innerHTML='<option value="">— 请选择工作流模板 —</option>',T.value="",S.value=ye.config.autoMergeByDefault?"true":"false",H.checked=fe?!1:!!ye.config.requireWalkthroughByDefault,z.checked=!0,Le(ye,null,fe,et(ye),ye.config.defaultModel||"pro","default"),He(!1,""),$e(),xe?.title&&(r.value=xe.title),xe?.description&&(d.value=xe.description),oe=Pe(),Re("taskModal",{focusSelector:"#inTitle"})},at=(ye,fe,xe)=>{if(x=fe,J=!1,ae=!0,pe=!0,G=!0,X=!!fe.workflowId,ie=[],de=fe.workflowInputs?{...fe.workflowInputs}:{},Z=fe.modelSource==="default",re=fe.modelSource?.startsWith("tier:")?Xt(fe.modelSource.slice(5)):null,_=new Set(fe.dependencyIds||[]),Q=new Set(fe.tagIds||[]),se=xe?[...xe]:[],j=new Set,te=0,o.textContent=`编辑工单 #${fe.id} · r${fe.revision??1}`,y.textContent="保存修改",F.classList.add("hidden"),r.value=fe.title,d.value=fe.description,g.value=String(fe.priority),!Array.from(u.options).some(Qe=>Qe.value===fe.executionMode)&&fe.executionMode){let Qe=document.createElement("option");Qe.value=fe.executionMode,Qe.textContent=fe.executionMode,Qe.hidden=!0,u.appendChild(Qe)}u.value=fe.executionMode||"AutoImplement";let Ee=fe.workflowId||"";if(T.innerHTML=Ee?`<option value="">— 请选择工作流模板 —</option><option value="${a(Ee)}">${a(Ee)}</option>`:'<option value="">— 请选择工作流模板 —</option>',T.value=Ee,S.value=fe.autoMerge?"true":"false",H.checked=!!fe.requireWalkthrough,Le(ye,fe.id,fe.parentTaskId??null,fe.adapterName,fe.model,fe.verifyPreset),He(!0,Ee),$e(),oe=Pe(),Re("taskModal",{focusSelector:"#inTitle"}),!xe){let Qe=fe.id;e.getTask(Qe).then(Ve=>{if(x?.id===Qe&&Ve?.detail?.attachments){let be=se.filter(Me=>j.has(Me.id));se=[...Ve.detail.attachments,...be],$e(),oe=Pe()}}).catch(()=>{})}},Qt=()=>{let ye=[...j];j.clear();for(let fe of ye)e.deleteAttachment(fe).catch(()=>{})},ct=()=>{Qt(),ee?.destroy(),ee=null,Te("taskModal"),x=null,se=[]};return We({id:"taskModal",onClose:ct,hasUnsavedChanges:pt,unsavedMessage:"工单表单存在未保存的修改或附件，已阻止误触关闭（可点“取消”放弃）"}),document.getElementById("closeTaskModalBtn").onclick=ct,document.getElementById("cancelTaskModalBtn").onclick=ct,i.addEventListener("submit",ye=>{ye.preventDefault(),(async()=>{try{let fe=M.value,xe=ee?.getValue()||"",Be=u.value==="Manual",Ee=!!ee?.isCustomValue(),Qe=!!ee?.shouldSaveCustom();if(!Be&&!xe){R("请选择或输入有效的模型 ID");return}if(!Be&&Ee&&Qe&&await e.saveModel(fe,xe,xe,"开单时保存的自定义模型"),te>0){R("请等待附件上传完成后再提交");return}let Ve=O.value,be=Ve?Number(Ve):void 0,Me=se.map(Lt=>Lt.id),tt=we();if(u.value==="Workflow"&&!T.value&&!tt){R("选择工作流编排模式时必须指定工作流模板");return}let Ue;if(!tt&&u.value==="Workflow"&&T.value){let Lt={...de,...gt(E)};for(let Sn of ie)if(Sn.required&&!(Lt[Sn.name]??"").trim()){R(`请填写工作流必填参数：${Sn.name}`);return}Ue=Ut(Lt)}let _e={title:r.value.trim(),description:d.value.trim(),priority:Number(g.value),executionMode:u.value,autoMerge:S.value==="true",requireWalkthrough:H.checked,verifyPreset:h.value,dependencyIds:[..._],tagIds:[...Q],attachmentIds:Me};if(x)tt||he()?delete _e.executionMode:u.value==="Workflow"&&T.value?(_e.workflowId=T.value,Ue?_e.workflowInputs=Ue:x.workflowInputs&&Object.keys(x.workflowInputs).length>0&&(_e.clearWorkflowInputs=!0)):(x.workflowId&&(_e.clearWorkflowId=!0),x.workflowInputs&&Object.keys(x.workflowInputs).length>0&&(_e.clearWorkflowInputs=!0)),J&&(Z?_e.useDefaultModel=!0:re?(_e.adapterName="auto",_e.model=re):(_e.adapterName=fe,_e.model=xe)),be?_e.parentTaskId=be:_e.clearParentTaskId=!0,["Draft","Blocked","Queued","Failed"].includes(x.status)||x.executionMode==="Manual"&&x.status==="Waiting"&&x.waitKind==="HumanAction"||delete _e.dependencyIds,typeof x.revision=="number"&&x.revision>0&&(_e.expectedRevision=x.revision),await e.updateTask(x.id,_e),j.clear(),R(`工单 #${x.id} 已保存修改`);else{Z||(re?(_e.adapterName="auto",_e.model=re):J&&(_e.adapterName=fe,_e.model=xe)),be&&(_e.parentTaskId=be),u.value==="Workflow"&&T.value&&(_e.workflowId=T.value,Ue&&(_e.workflowInputs=Ue)),_e.publishImmediately=z.checked;let Lt=await e.createTask(_e);j.clear(),R(`已创建工单 #${Lt.id}`)}ct(),await t()}catch(fe){await ht(fe,{actionLabel:x?`保存工单 #${x.id}`:"保存工单",onRefresh:async()=>{ct(),await t()}})||R(`操作失败：${fe.message}`)}})()}),{openCreate:je,openEdit:at,refresh:ye=>{C=ye,s.classList.contains("hidden")||(ee?.setState({boardState:ye}),Ge())},close:ct}}function jo(e,t){let n=document.getElementById("testProfilerBody"),s=document.getElementById("profTabRadarBtn"),o=document.getElementById("profTabSlowBtn"),i=document.getElementById("profTabSmartBtn"),r=document.getElementById("profRefreshBtn"),d=document.getElementById("closeTestProfilerBtn"),g="radar",u=null,c=null,m=null,f="",v="",A=!1,N="Tools/Testing/SmartTest.json",T=!1,L=()=>{s.classList.toggle("active",g==="radar"),o.classList.toggle("active",g==="slow"),i.classList.toggle("active",g==="smart")},E=()=>{if(L(),T&&!u&&g!=="smart"){n.innerHTML='<div class="empty-col" style="padding:28px;">正在加载测试性能画像与瓶颈诊断...</div>';return}g==="radar"?S():g==="slow"?O():I()},S=()=>{if(!u){n.innerHTML='<div class="empty-col" style="padding:24px;">暂无历史性能画像，运行一次托管测试后将自动采集 .trx / JUnit / go-json 数据。</div>';return}let F=u.latestProfile,z=u.activeDiagnostics||[],K=u.recentRuns||[],$=(u.flakyTests||[]).filter(V=>V.flakyTransitions>0).length,B=F?`${Number(F.effectiveParallelism??0).toFixed(2)}x (${Math.round(Number(F.parallelismEfficiencyRatio??0)*100)}%)`:"-",k=F?Ke(F.wallDurationMs):"-",D=F?`${F.totalCases} 项（${F.failedCases} 失败）`:"暂无明细",y=z.length>0?z.map(V=>`
            <div class="prof-diag-card ${V.severity==="Error"?"prof-diag-err":V.severity==="Warning"?"prof-diag-warn":"prof-diag-info"}">
              <div class="prof-diag-head">
                <span class="tag">${a(V.code)}</span>
                <strong>${a(V.title)}</strong>
              </div>
              <div class="prof-diag-msg">${a(V.message)}</div>
              ${V.suggestion?`<div class="prof-diag-sug">💡 ${a(V.suggestion)}</div>`:""}
            </div>
          `).join(""):'<div class="banner" style="margin-bottom:10px;">✓ 当前未发现明显的分片失衡、串行瓶颈或耗时回归告警。</div>',W=Array.isArray(F?.stepProfiles)?F.stepProfiles:[],l=F&&W.length>0?`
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
              ${W.map(V=>`
                <tr class="${V.isSerialBottleneck?"is-bottleneck-row":""}">
                  <td title="${a(V.stepCommand)}">${V.isSerialBottleneck?"⚠ ":""}${a(V.shortLabel)}</td>
                  <td>${a(Ke(V.wallDurationMs))}</td>
                  <td>${V.cumulativeCaseDurationMs>0?a(Ke(V.cumulativeCaseDurationMs)):"-"}</td>
                  <td>${V.allocatedCores} 核</td>
                  <td>${(V.effectiveParallelism??0)>0?`${Number(V.effectiveParallelism??0).toFixed(2)}x`:"-"}</td>
                  <td>${V.totalCases>0?`${V.totalCases}${V.failedCases>0?` (${V.failedCases}失)`:""}`:"-"}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      `:"",p=Math.max(1,...K.map(V=>V.wallDurationMs)),w=K.length>0?`
        <div class="prof-section-head" style="margin-top:12px;"><span>近期运行耗时趋势（近 ${K.length} 次）</span></div>
        <div class="prof-trend-list">
          ${K.slice().reverse().map(V=>{let b=Math.max(4,Math.round(V.wallDurationMs/p*100));return`
              <div class="prof-trend-row">
                <span class="mono" style="min-width:92px;">#${V.taskId} · ${a(V.verifyPreset)}</span>
                <div class="prof-bar-track"><div class="prof-bar-fill ${V.failedCases>0?"is-fail":""}" style="width:${b}%;"></div></div>
                <span class="mono" style="min-width:110px;text-align:right;">${a(Ke(V.wallDurationMs))} · ${Number(V.effectiveParallelism??0).toFixed(1)}x</span>
              </div>
            `}).join("")}
        </div>
      `:"";n.innerHTML=`
      <div class="prof-kpi-grid">
        <div class="prof-kpi-card">
          <div class="prof-kpi-label">最近挂钟耗时</div>
          <div class="prof-kpi-val">${a(k)}</div>
          <div class="prof-kpi-sub">${a(D)}</div>
        </div>
        <div class="prof-kpi-card">
          <div class="prof-kpi-label">有效并行度</div>
          <div class="prof-kpi-val">${a(B)}</div>
          <div class="prof-kpi-sub">${F?`配额 ${F.allocatedCores} 核`:"等待首次报告"}</div>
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
      ${l}
      ${w}
    `;let U=document.getElementById("profCreateOptTaskBtn");U&&(U.onclick=()=>{let V=[];if(z.length>0){V.push("## 检测到的测试瓶颈告警");for(let b of z)V.push(`- [${b.code}] ${b.title}: ${b.message}${b.suggestion?`（建议：${b.suggestion}）`:""}`);V.push("")}if((u?.slowestSuites||[]).length>0){V.push("## Top 慢测试套件/类");for(let b of(u?.slowestSuites||[]).slice(0,8))V.push(`- ${b.suiteKey}: 中位 ${(b.medianDurationMs/1e3).toFixed(1)}s（占比 ${b.sharePercent}% / ${b.caseCount} 用例）`)}H(),t("优化高耗时测试套件与并行分片效率",V.join(`
`)||"基于 AgentBoard 测试画像分析并优化慢测与串行瓶颈。")})},O=()=>{let F=u?.slowestSuites||[],z=u?.latestProfile?.topSlowCases||[],K=u?.flakyTests||[],$=u?.configHealth||c?.configHealth,B=$?.advisorySlowClassMs??3e4,k=$?.advisorySlowCaseMs??5e3,D=F.length>0?`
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
              ${F.map(l=>{let p=l.deltaVsBaselineMs?`${l.deltaVsBaselineMs>0?"+":""}${Ke(l.deltaVsBaselineMs)}`:"-",w=(l.deltaVsBaselineMs??0)>2e3?'style="color:var(--warn);font-weight:600;"':"",U=l.latestDurationMs>0?l.latestDurationMs:l.medianDurationMs,V=B>0&&U>=B,b=V?`<span class="prof-slow-badge" title="超过慢类告警阈值 ${a(Ke(B))}">慢类短板</span>`:"";return`
                  <tr class="${V?"is-bottleneck-row":""}">
                    <td class="mono">${a(l.suiteKey)}${b}</td>
                    <td>${a(Ke(l.medianDurationMs))}</td>
                    <td>${a(Ke(l.latestDurationMs))}</td>
                    <td ${w}>${a(p)}</td>
                    <td>${l.caseCount}</td>
                    <td>${Number(l.sharePercent??0).toFixed(1)}%</td>
                  </tr>
                `}).join("")}
            </tbody>
          </table>
        </div>
      `:'<div class="empty-col">尚未采集到套件级耗时记录。</div>',y=z.length>0?`
        <div class="prof-section-head" style="margin-top:12px;"><span>最近一次运行最慢单用例 (Top ${z.length})</span></div>
        <div class="prof-table-wrap">
          <table class="prof-table">
            <thead>
              <tr><th>测试类 / 套件</th><th>用例名</th><th>耗时</th><th>结果</th></tr>
            </thead>
            <tbody>
              ${z.map(l=>{let p=k>0&&l.durationMs>=k,w=p?`<span class="prof-slow-badge" title="超过超慢单用例阈值 ${a(Ke(k))}">超慢用例</span>`:"";return`
                  <tr class="${p?"is-bottleneck-row":""}">
                    <td class="mono">${a(l.suiteKey)}</td>
                    <td class="mono">${a(l.caseName)}${w}</td>
                    <td>${a(Ke(l.durationMs))}</td>
                    <td>${a(l.outcome)}</td>
                  </tr>
                `}).join("")}
            </tbody>
          </table>
        </div>
      `:"",W=K.length>0?`
        <div class="prof-section-head" style="margin-top:12px;"><span>并发不稳定与频繁失败用例追踪</span></div>
        <div class="prof-table-wrap">
          <table class="prof-table">
            <thead>
              <tr><th>用例</th><th>翻脸次</th><th>通 / 败</th><th>最新摘要</th></tr>
            </thead>
            <tbody>
              ${K.map(l=>`
                <tr>
                  <td class="mono">${a(`${l.suiteKey}.${l.caseName}`)}</td>
                  <td><strong style="color:${l.flakyTransitions>0?"var(--warn)":"inherit"};">${l.flakyTransitions}</strong></td>
                  <td>${l.passCount} / ${l.failCount}</td>
                  <td class="text-muted">${a(l.lastErrorSummary||"-")}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      `:'<div class="text-muted" style="margin-top:10px;font-size:12px;">暂未发现跨次通败翻转的不稳定用例。</div>';n.innerHTML=`
      <div class="prof-section-head"><span>历史最慢测试类 / 套件排行</span></div>
      ${D}
      ${y}
      ${W}
    `},I=()=>{let F=c?.configHealth||u?.configHealth,z=F?`${F.status}${F.hotReloaded?" · 已热重载":""}`:"未检测",K=c?.previewSteps||[],$=(m?.projectGraph?.length?m.projectGraph:c?.projectGraph)||[],B=m?JSON.stringify(m.recommendedSmartTest,null,2):"";n.innerHTML=`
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
          <input id="profChangedPathsInput" type="text" class="mono" value="${a(v)}" placeholder="例如 Src/Core/Foo.cs, Tools/..." />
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
              ${K.map(w=>`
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

      ${$.length>0?`
        <div class="prof-section-head" style="margin-top:10px;"><span>自动解析的项目依赖图（${$.length} 个模块）</span></div>
        <div class="prof-table-wrap" style="max-height:160px;">
          <table class="prof-table">
            <thead><tr><th>模块</th><th>类型</th><th>目录前缀</th><th>受影响测试</th></tr></thead>
            <tbody>
              ${$.slice(0,20).map(w=>{let U=Array.isArray(w.coveredTestIds)?w.coveredTestIds:[];return`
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
            <input id="profWritePathInput" type="text" class="mono" value="${a(N)}" style="width:210px;padding:3px 7px;font-size:11.5px;" />
            <button type="button" class="btn btn-sm" id="profCopyDraftBtn">复制 JSON</button>
            <button type="button" class="btn btn-primary btn-sm" id="profWriteDraftBtn">写入仓库文件</button>
          </div>
        </div>
        ${(m.notes||[]).length>0?`<div class="banner" style="margin-bottom:6px;font-size:11.5px;">${(m.notes||[]).map(a).join("<br>")}</div>`:""}
        <pre class="log-file-pre mono" style="max-height:220px;">${a(B)}</pre>
      `:""}
    `;let k=document.getElementById("profPresetSelect");k.value=f,k.onchange=()=>{f=k.value};let D=document.getElementById("profChangedPathsInput");D.onchange=()=>{v=D.value};let y=document.getElementById("profForceFullCb");y.onchange=()=>{A=y.checked},document.getElementById("profRunPreviewBtn").onclick=()=>{P()},document.getElementById("profGenerateDraftBtn").onclick=()=>{h(!1)};let W=document.getElementById("profWritePathInput");W&&(W.onchange=()=>{N=W.value.trim()||"Tools/Testing/SmartTest.json"});let l=document.getElementById("profCopyDraftBtn");l&&B&&(l.onclick=()=>{Ne(B,"已复制推荐 SmartTest JSON")});let p=document.getElementById("profWriteDraftBtn");p&&(p.onclick=()=>{(async()=>{let w=(W?.value||N).trim()||"Tools/Testing/SmartTest.json";await Fe(`确定将自动生成的推荐分片配置写入仓库文件 ${w} 吗？`,"写入 SmartTest 配置文件","确认写入")&&await h(!0,w)})()})},M=async()=>{T=!0;try{E(),u=await e.getTestProfiler(15,15)}catch(F){R(`加载测试性能画像失败：${F.message}`)}finally{T=!1;try{E()}catch(F){R(`渲染测试性能画像失败：${F.message}`)}}},P=async()=>{try{let F=v.split(/[,;\n]/).map(z=>z.trim()).filter(Boolean);c=await e.previewSmartTest({preset:f||void 0,changedPaths:F.length>0?F:void 0,forceFull:A}),E()}catch(F){R(`预览智能分片失败：${F.message}`)}},h=async(F,z)=>{try{m=await e.generateSmartTest({preset:f||void 0,writeFile:F,outputPath:z||N}),F?(R(m.writtenFilePath?`已写入 ${m.writtenFilePath}`:"已写入推荐配置文件"),await P()):E()}catch(K){R(`生成推荐分片配置失败：${K.message}`)}},H=()=>{Te("testProfilerModal")};return We({id:"testProfilerModal",onClose:H}),d.onclick=H,r.onclick=()=>{g==="smart"?P():M()},s.onclick=()=>{g="radar",E()},o.onclick=()=>{g="slow",E()},i.onclick=()=>{g="smart",E(),c||P()},{open:async()=>{g="radar",Re("testProfilerModal"),await M()},reset:()=>{u=null,c=null,m=null},close:H}}var Ur=new Set(["Draft","Blocked","Queued"]),jr=new Set(["Planning","Running","Waiting","MergeQueued"]),Vr=new Set(["Done","Cancelled"]),Vo=8,rt=null;function kn(e){rt&&rt.container===e&&(e.removeEventListener("scroll",rt.onScroll),e.removeEventListener("click",rt.onClick),e.removeEventListener("keydown",rt.onKeyDown),rt.resizeObserver&&rt.resizeObserver.disconnect(),rt.scrollRafId!==null&&window.cancelAnimationFrame(rt.scrollRafId),rt.measureRafId!==null&&window.cancelAnimationFrame(rt.measureRafId),rt=null),delete e.dataset.vboardMounted}function Jo(e,t){let n=rt;if(!n||n.container!==e)return;let s=n.items.findIndex(i=>i.kind==="section-head"&&i.section===t);if(s<0)return;let o=Math.max(0,(n.offsets[s]??0)-8);e.scrollTo({top:o,behavior:"smooth"})}function js(e,t){let n=rt;if(!n||n.container!==e)return!1;let s=n.items.findIndex(d=>d.kind==="task-row"&&d.task.id===t);if(s<0)return!1;let o=n.offsets[s]??0,i=e.clientHeight||window.innerHeight||640,r=Math.max(0,o-Math.round(i*.25));return e.scrollTo({top:r,behavior:"smooth"}),Nn(n,!1),!0}function Qo(e,t,n,s){let{snapshot:o,mergeQueue:i}=t,r=Array.isArray(o?.tasks)?o.tasks:[],d=Array.isArray(o?.tags)?o.tags:[],g=new Map(d.map(p=>[p.id,p])),u=new Map;for(let p of o?.scheduledTasks||[])if(p.hasOverlapWarning&&p.lastTaskId){let w=u.get(p.lastTaskId)||[];w.push(p),u.set(p.lastTaskId,w)}let c=new Set(o?.staleSessionTaskIds||[]),m=o?.sessionActivities||{},f=o?.unreadMessageCounts||{},v=Zr(r,o?.subtaskProgressByTaskId),A=Ga(t.testQueue),N=Ja(i),T=i?.active??null,L=new Map(r.map(p=>[p.id,p])),E=o?.statusEnteredAtUtcByTaskId||{},S={boardState:t,taskById:L,tagById:g,blockingSchedulesByTaskId:u,staleSet:c,sessionActivities:m,unreadCounts:f,subtaskProgressMap:v,testRunByTaskMap:A,mergeEntryByTaskMap:N,activeMerge:T,statusEnteredAtByTask:E,collapsedTaskIds:n.collapsedTaskIds,selectedTaskIds:n.selectedTaskIds},O=p=>!p.isArchived&&(p.status==="Failed"||p.status==="PlanReady"||p.status==="Waiting"&&(p.waitKind==="WorkflowApproval"||p.waitKind==="HumanAction")),I=r.filter(O).sort((p,w)=>{let U=zo(p,E),V=zo(w,E);return U-V||p.id-w.id}),M=r.filter(p=>!p.isArchived&&!O(p)),P=Ko(M),h=Go(P),H=M.filter(p=>Ur.has(p.status)).length,F=M.filter(p=>jr.has(p.status)).length,z=M.filter(p=>Vr.has(p.status)).length,K=M.filter(p=>p.status==="Done").map(p=>p.id),$=r.filter(p=>!!p.isArchived),B=n.archivedSectionExpanded?$.length:o.archivedTaskCount??$.length,k=n.archivedSectionExpanded?Ko($,"desc"):[],D=Go(k),y=_r(e,S,s),W=e.clientWidth||window.innerWidth||1024;y.lastContainerWidth>0&&Math.abs(W-y.lastContainerWidth)>12&&y.measuredHeights.clear(),y.lastContainerWidth=W,y.ctx=S,y.callbacks=s,y.mainParentIds=h,y.archivedParentIds=D,y.doneIds=K,y.sectionTaskIds={attention:I.map(p=>p.id),main:M.map(p=>p.id),archived:n.archivedSectionExpanded?$.map(p=>p.id):[]};let l=zr({attentionTasks:I,mainTasksCount:M.length,mainForest:P,mainParentIds:h,notStartedCount:H,inProgressCount:F,completedCount:z,doneIds:K,archivedCountDisplay:B,archivedForest:k,archivedParentIds:D,archivedExpanded:n.archivedSectionExpanded,collapsedTaskIds:n.collapsedTaskIds,selectedTaskIds:n.selectedTaskIds,sectionTaskIds:y.sectionTaskIds,containerWidth:W});y.orderedVisibleTaskIds=l.filter(p=>p.kind==="task-row").map(p=>p.task.id),y.items=l,Vs(y),Nn(y,!0)}function _r(e,t,n){if(rt&&rt.container===e&&e.dataset.vboardMounted==="1")return rt;kn(e),e.className="board-vertical",e.dataset.vboardMounted="1",e.innerHTML=`
    <div class="vboard-spacer">
      <div class="vboard-window"></div>
    </div>
  `;let s=e.querySelector(".vboard-spacer"),o=e.querySelector(".vboard-window"),i={container:e,spacerEl:s,windowEl:o,items:[],offsets:[0],totalHeight:0,measuredHeights:new Map,lastContainerWidth:e.clientWidth||window.innerWidth||1024,lastRenderStart:-1,lastRenderEnd:-1,ctx:t,callbacks:n,mainParentIds:[],archivedParentIds:[],doneIds:[],sectionTaskIds:{attention:[],main:[],archived:[]},orderedVisibleTaskIds:[],scrollRafId:null,measureRafId:null,resizeObserver:null,onScroll:()=>{i.scrollRafId===null&&(i.scrollRafId=window.requestAnimationFrame(()=>{i.scrollRafId=null,Nn(i,!1)}))},onClick:r=>Qr(r,i),onKeyDown:r=>Yr(r,i)};return e.addEventListener("scroll",i.onScroll,{passive:!0}),e.addEventListener("click",i.onClick),e.addEventListener("keydown",i.onKeyDown),typeof ResizeObserver<"u"&&(i.resizeObserver=new ResizeObserver(()=>{let r=e.clientWidth||0;r>0&&Math.abs(r-i.lastContainerWidth)>12?(i.lastContainerWidth=r,i.measuredHeights.clear(),Vs(i),Nn(i,!0)):Nn(i,!1)}),i.resizeObserver.observe(e)),rt=i,i}function zr(e){let t=[],{attentionTasks:n,mainTasksCount:s,mainForest:o,mainParentIds:i,notStartedCount:r,inProgressCount:d,completedCount:g,doneIds:u,archivedCountDisplay:c,archivedForest:m,archivedParentIds:f,archivedExpanded:v,collapsedTaskIds:A,selectedTaskIds:N,sectionTaskIds:T,containerWidth:L}=e,E=M=>{let P=T[M]||[];if(P.length===0)return"";let h=P.filter(z=>N.has(z)).length,H=h>0&&h===P.length,F=h>0&&h<P.length;return`
      <label class="section-select-wrap" data-section-select-wrap="${M}" title="${H?"取消全选本分区工单":`全选本分区全部 ${P.length} 条工单`}">
        <input type="checkbox" class="section-select-check${F?" is-partial":""}" data-section-select="${M}" ${H?"checked":""} />
      </label>
    `},S=n.filter(M=>M.status==="Failed").length,O=n.filter(M=>M.status==="PlanReady").length;t.push({kind:"section-head",key:"head:attention",section:"attention",estimatedHeight:46,isSolo:!1,hasItems:n.length>0,isCollapsed:!1,html:`
      <div class="board-section-head">
        <div class="board-section-title-group">
          ${E("attention")}
          <span class="section-accent-pip is-attention"></span>
          <h2 class="board-section-title">需介入 · 待审核</h2>
          <span class="section-count ${n.length>0?"is-alert":""}">${n.length}</span>
          ${S>0?`<span class="tag tag-err">需介入 ${S}</span>`:""}
          ${O>0?`<span class="tag tag-warn">待审核 ${O}</span>`:""}
        </div>
        <div class="board-section-actions">
          <span class="text-faint">按进入该状态先后排序</span>
        </div>
      </div>
    `}),n.length===0?t.push({kind:"section-empty",key:"empty:attention",section:"attention",estimatedHeight:42,isLastInSection:!0,html:`<div class="section-empty-inline">${me("check",14)}<span>当前没有需要介入或待审核的工单</span></div>`}):n.forEach((M,P)=>{t.push({kind:"task-row",key:`task:att:${M.id}`,section:"attention",task:M,depth:0,hasChildren:!1,isExpanded:!1,isTreeSection:!1,showEnteredWait:!0,parentInSameSection:!1,isLastInSection:P===n.length-1,estimatedHeight:Us(M,L)})}),t.push({kind:"section-gap",key:"gap:after-attention",estimatedHeight:14}),t.push({kind:"section-head",key:"head:main",section:"main",estimatedHeight:48,isSolo:!1,hasItems:o.length>0,isCollapsed:!1,html:`
      <div class="board-section-head">
        <div class="board-section-title-group">
          ${E("main")}
          <span class="section-accent-pip is-main"></span>
          <h2 class="board-section-title">未开始 · 进行中 · 已完成</h2>
          <span class="section-count">${s}</span>
          <span class="section-breakdown">
            <span class="tag">未开始 ${r}</span>
            <span class="tag tag-plan">进行中 ${d}</span>
            <span class="tag tag-ok">已完成 ${g}</span>
          </span>
        </div>
        <div class="board-section-actions">
          <span class="text-faint board-order-hint">按父子关系 · 同级按单号排序</span>
          ${i.length>0?`
            <button type="button" class="btn btn-ghost btn-xs" id="expandAllMainTreeBtn" title="全部展开父单">${me("chevron-down",12)}<span>展开</span></button>
            <button type="button" class="btn btn-ghost btn-xs" id="collapseAllMainTreeBtn" title="全部收起父单">${me("chevron-right",12)}<span>收起</span></button>
          `:""}
          ${u.length>0?`
            <button type="button" class="btn btn-sm" id="bulkArchiveDoneBtn" title="将当前全部已完成工单（含子单）归档">
              ${me("archive",13)}<span>归档已完成 (${u.length})</span>
            </button>
          `:""}
        </div>
      </div>
    `});let I=_o(o,A);if(I.length===0?t.push({kind:"section-empty",key:"empty:main",section:"main",estimatedHeight:42,isLastInSection:!0,html:'<div class="section-empty-inline"><span>暂无未开始、进行中或已完成工单</span></div>'}):I.forEach((M,P)=>{t.push({kind:"task-row",key:`task:main:${M.node.task.id}`,section:"main",task:M.node.task,depth:M.depth,hasChildren:M.hasChildren,isExpanded:M.isExpanded,isTreeSection:!0,showEnteredWait:!1,parentInSameSection:M.node.parentInSameSection,isLastInSection:P===I.length-1,estimatedHeight:Us(M.node.task,L)})}),t.push({kind:"section-gap",key:"gap:after-main",estimatedHeight:14}),t.push({kind:"section-head",key:"head:archived",section:"archived",estimatedHeight:v?48:44,isSolo:!v,hasItems:v&&m.length>0,isCollapsed:!v,html:`
      <div id="archivedSection" class="board-section-head board-section-head-clickable" data-action="toggle-archived-section" role="button" tabindex="0" aria-expanded="${v?"true":"false"}">
        <div class="board-section-title-group">
          ${v?E("archived"):""}
          <span class="section-collapse-caret">${me(v?"chevron-down":"chevron-right",15)}</span>
          <span class="section-accent-pip is-archived"></span>
          <h2 class="board-section-title">已归档</h2>
          <span class="section-count">${c}</span>
          <span class="text-faint">${v?"按父子关系 · 顶层按单号倒序":"默认收起 · 点击展开历史工单"}</span>
        </div>
        <div class="board-section-actions">
          ${v&&f.length>0?`
            <button type="button" class="btn btn-ghost btn-xs" id="expandAllArchivedTreeBtn">${me("chevron-down",12)}<span>展开</span></button>
            <button type="button" class="btn btn-ghost btn-xs" id="collapseAllArchivedTreeBtn">${me("chevron-right",12)}<span>收起</span></button>
          `:""}
        </div>
      </div>
    `}),v){let M=_o(m,A);M.length===0?t.push({kind:"section-empty",key:"empty:archived",section:"archived",estimatedHeight:42,isLastInSection:!0,html:'<div class="section-empty-inline"><span>暂无匹配的已归档工单</span></div>'}):M.forEach((P,h)=>{t.push({kind:"task-row",key:`task:arch:${P.node.task.id}`,section:"archived",task:P.node.task,depth:P.depth,hasChildren:P.hasChildren,isExpanded:P.isExpanded,isTreeSection:!0,showEnteredWait:!1,parentInSameSection:P.node.parentInSameSection,isLastInSection:h===M.length-1,estimatedHeight:Us(P.node.task,L)})})}return t}function Us(e,t){let n=e.status==="Failed"&&!!e.lastError||e.status==="PlanReady"&&!!e.planSummary;return t<=720?n?122:106:t<=1080?n?96:80:n?68:52}function Vs(e){let t=new Array(e.items.length+1);t[0]=0;for(let n=0;n<e.items.length;n++){let s=e.items[n],o=e.measuredHeights.get(s.key)??s.estimatedHeight;t[n+1]=t[n]+o}e.offsets=t,e.totalHeight=t[e.items.length]??0,e.spacerEl.style.height=`${Math.max(0,Math.round(e.totalHeight))}px`}function Kr(e,t,n){if(n<=0)return 0;let s=0,o=n-1;for(;s<o;){let i=s+o+1>>1;e[i]<=t?s=i:o=i-1}return s}function Nn(e,t){let n=e.items.length;if(n===0){e.windowEl.innerHTML="",e.lastRenderStart=-1,e.lastRenderEnd=-1;return}let s=Math.max(0,e.container.scrollTop),o=Math.max(200,e.container.clientHeight||window.innerHeight||640),i=s+o,r=Kr(e.offsets,s,n),d=r;for(;d<n-1&&e.offsets[d+1]<i;)d++;let g=Math.max(0,r-Vo),u=Math.min(n-1,d+Vo);if(!t&&g===e.lastRenderStart&&u===e.lastRenderEnd)return;e.lastRenderStart=g,e.lastRenderEnd=u;let c=[];for(let f=g;f<=u;f++)c.push(Jr(e.items[f],e.ctx));let m=e.offsets[g]??0;e.windowEl.style.transform=`translate3d(0, ${Math.round(m)}px, 0)`,e.windowEl.innerHTML=c.join(""),nn(),Gr(e,g)}function Gr(e,t){e.measureRafId!==null&&window.cancelAnimationFrame(e.measureRafId),e.measureRafId=window.requestAnimationFrame(()=>{e.measureRafId=null;let n=e.windowEl.children;if(!n.length)return;let s=e.offsets[t]??0,o=!1;for(let d=0;d<n.length;d++){let g=n[d],u=g.dataset.vkey;if(!u)continue;let c=g.offsetHeight;if(c>0){let m=e.measuredHeights.get(u);(m===void 0||Math.abs(m-c)>=1)&&(e.measuredHeights.set(u,c),o=!0)}}if(!o)return;Vs(e);let i=e.offsets[t]??0;e.windowEl.style.transform=`translate3d(0, ${Math.round(i)}px, 0)`;let r=i-s;e.container.scrollTop>0&&Math.abs(r)>=1&&Math.abs(r)<160&&(e.container.scrollTop=Math.max(0,e.container.scrollTop+r))})}function Jr(e,t){if(e.kind==="section-gap")return`<div class="vrow-section-gap" data-vkey="${a(e.key)}"></div>`;if(e.kind==="section-head"){let d=`vsec-${e.section}`,g=e.isSolo?"is-last-in-section":"",u=e.hasItems?"is-has-items":"is-empty",c=e.isCollapsed?"is-collapsed":"";return`<div class="vrow-item vrow-section-head ${d} ${u} ${c} ${g}" data-vkey="${a(e.key)}">${e.html}</div>`}if(e.kind==="section-empty"){let d=`vsec-${e.section}`,g=e.isLastInSection?"is-last-in-section":"";return`<div class="vrow-item vrow-section-empty ${d} ${g}" data-vkey="${a(e.key)}">${e.html}</div>`}let n=Math.min(e.depth,6),s="";for(let d=0;d<n;d++)s+='<span class="vtree-guide" aria-hidden="true"></span>';let o=Xr(e.task,t,{depth:e.depth,hasChildren:e.hasChildren,isExpanded:e.isExpanded,isTreeSection:e.isTreeSection,showEnteredWait:e.showEnteredWait,parentInSameSection:e.parentInSameSection}),i=`vsec-${e.section}`,r=e.isLastInSection?"is-last-in-section":"";return`
    <div class="vrow-item vrow-task-wrap ${i} ${r}" data-vkey="${a(e.key)}">
      <div class="vtree-indent-row">
        ${s}
        <div class="vtree-card-slot">${o}</div>
      </div>
    </div>
  `}function Qr(e,t){let n=e.target;if(!n)return;let s=n.closest("[data-section-select]");if(s){e.stopPropagation();let T=s.dataset.sectionSelect,L=t.sectionTaskIds[T]||[];t.callbacks.onToggleSectionSelection(L,s.checked);return}if(n.closest("[data-section-select-wrap]")){e.stopPropagation();return}let i=n.closest(".card-select-check");if(i){e.stopPropagation(),t.callbacks.onToggleTaskSelection(Number(i.dataset.taskId),i.checked,e.shiftKey,t.orderedVisibleTaskIds);return}if(n.closest(".card-select-wrap")){e.stopPropagation();return}let d=n.closest(".card-open-folder-btn");if(d){e.stopPropagation(),t.callbacks.onOpenTaskFolder(Number(d.dataset.taskId));return}let g=n.closest("[data-toggle-tree]");if(g){e.stopPropagation(),t.callbacks.onToggleTreeNode(Number(g.dataset.toggleTree));return}let u=n.closest(".card-force-wake");if(u){e.stopPropagation(),t.callbacks.onForceWake(Number(u.dataset.taskId));return}let c=n.closest(".card-archive-btn");if(c){e.stopPropagation(),t.callbacks.onArchiveTask(Number(c.dataset.taskId),c.dataset.nextArchived==="true");return}let m=n.closest(".card-approve-btn");if(m){e.stopPropagation(),t.callbacks.onApprovePlan(Number(m.dataset.taskId));return}let f=n.closest(".card-complete-manual-btn");if(f){e.stopPropagation(),t.callbacks.onCompleteManualTask(Number(f.dataset.taskId));return}let v=n.closest(".card-retry-btn");if(v){e.stopPropagation(),t.callbacks.onRetryTask(Number(v.dataset.taskId));return}let A=n.closest(".card-start-now-btn");if(A){e.stopPropagation(),t.callbacks.onStartTaskNow(Number(A.dataset.taskId));return}if(n.closest("#expandAllMainTreeBtn")){e.stopPropagation(),t.callbacks.onSetTreeCollapsedAll(t.mainParentIds,!1);return}if(n.closest("#collapseAllMainTreeBtn")){e.stopPropagation(),t.callbacks.onSetTreeCollapsedAll(t.mainParentIds,!0);return}if(n.closest("#expandAllArchivedTreeBtn")){e.stopPropagation(),t.callbacks.onSetTreeCollapsedAll(t.archivedParentIds,!1);return}if(n.closest("#collapseAllArchivedTreeBtn")){e.stopPropagation(),t.callbacks.onSetTreeCollapsedAll(t.archivedParentIds,!0);return}if(n.closest("#bulkArchiveDoneBtn")){e.stopPropagation();let T=[...t.doneIds];if(T.length===0)return;(async()=>await Fe(`确定将当前看板中全部 ${T.length} 条已完成工单（含其关联子单）归档吗？`,"批量归档已完成工单","确认归档")&&t.callbacks.onBulkArchiveDone(T))();return}if(n.closest('[data-action="toggle-archived-section"]')){t.callbacks.onToggleArchivedSection();return}let N=n.closest(".task-row-card");if(N&&N.dataset.taskId){let T=Number(N.dataset.taskId);if(e.ctrlKey||e.metaKey){e.preventDefault(),t.callbacks.onToggleTaskSelection(T,!t.ctx.selectedTaskIds.has(T),!1,t.orderedVisibleTaskIds);return}t.callbacks.onSelectTask(T)}}function Yr(e,t){let n=e.target;if(n&&!(e.key!=="Enter"&&e.key!==" ")){if(n.dataset.action==="toggle-archived-section"){e.preventDefault(),t.callbacks.onToggleArchivedSection();return}n.classList.contains("task-row-card")&&n.dataset.taskId&&(e.preventDefault(),t.callbacks.onSelectTask(Number(n.dataset.taskId)))}}function _o(e,t){let n=[],s=(o,i)=>{for(let r of o){let d=r.children.length>0,g=!t.has(r.task.id);n.push({node:r,depth:i,hasChildren:d,isExpanded:g}),d&&g&&s(r.children,i+1)}};return s(e,0),n}function zo(e,t){let n=t[String(e.id)]||e.updatedAtUtc||e.createdAtUtc,s=new Date(n).getTime();return Number.isFinite(s)?s:0}function Ko(e,t="asc"){let n=new Map(e.map(c=>[c.id,c])),s=new Map,o=[];for(let c of e)if(c.parentTaskId&&n.has(c.parentTaskId)&&c.parentTaskId!==c.id){let m=s.get(c.parentTaskId)||[];m.push(c),s.set(c.parentTaskId,m)}else o.push(c);let i=t==="desc"?(c,m)=>m.id-c.id:(c,m)=>c.id-m.id;o.sort(i);for(let c of s.values())c.sort((m,f)=>m.id-f.id);let r=new Set,d=(c,m)=>{r.add(c.id);let f=s.get(c.id)||[],v=[];for(let A of f)r.has(A.id)||v.push(d(A,!0));return{task:c,children:v,parentInSameSection:m}},g=o.map(c=>d(c,!1)),u=e.filter(c=>!r.has(c.id)).sort(i);for(let c of u)r.has(c.id)||g.push(d(c,!1));return g}function Go(e){let t=[],n=s=>{for(let o of s)o.children.length>0&&(t.push(o.task.id),n(o.children))};return n(e),t}function Xr(e,t,n){let s=t.blockingSchedulesByTaskId.get(e.id)||[],o=e.executionMode==="Manual",i=e.status==="Waiting"&&e.waitKind==="HumanAction",r=e.executionMode==="Workflow"||!!(e.workflowId||e.workflowRunId),d=e.status==="Waiting"&&e.waitKind==="WorkflowApproval",g=e.status==="Waiting"&&e.waitKind==="UserPaused",u=t.boardState.workflowRunStatusByTaskId?.[String(e.id)],c=t.sessionActivities[String(e.id)],m=r&&(u==="WaitingVerify"||c?.kind==="WaitingTest"),f=r&&(u==="WaitingMerge"||c?.kind==="WaitingMerge"),v=r&&(d||m||f||u==="WaitingApproval"||u==="WaitingVerify"||u==="WaitingMerge"||c?.kind==="WaitingTest"||c?.kind==="WaitingMerge"||c?.kind==="WaitingDispatch"||e.status==="Running"&&!e.sessionId),A=v||g||o?!1:t.staleSet.has(e.id),N=(v||g||o)&&c&&(c.kind==="SuspectedStale"||c.kind==="SessionNotFound")?void 0:c,T=t.unreadCounts[String(e.id)]||0,L=t.boardState.snapshot.attachmentCounts?.[String(e.id)]||0,E=t.boardState.snapshot.mergeLockTaskId===e.id,S=t.testRunByTaskMap.get(e.id),O=g?"card-st-UserPaused":i?"card-st-HumanAction":`card-st-${e.status}`,I=e.status==="Failed"?"task-key-err":e.status==="PlanReady"||d||i?"task-key-warn":"",M=s.length>0?"card-schedule-warn":"",P=e.isArchived?"card-is-archived":"",h=t.selectedTaskIds.has(e.id),H=h?"card-is-selected":"",F="";n.isTreeSection&&(n.hasChildren?F=`
        <button type="button" class="tree-toggle-btn" data-toggle-tree="${e.id}" aria-expanded="${n.isExpanded?"true":"false"}" title="${n.isExpanded?"收起子单":"展开子单"}">
          ${me(n.isExpanded?"chevron-down":"chevron-right",14)}
        </button>
      `:F='<span class="tree-toggle-spacer" aria-hidden="true"></span>');let z="";if(e.status==="Failed"&&e.lastError){let W=Kn(e.lastError);W?.isTransientNetwork?z=`<div class="row-excerpt row-excerpt-warn" title="${a(W.hint)}">🌐 ${a(W.label)}（代码无异常）：${a(e.lastError)}</div>`:z=`<div class="row-excerpt row-excerpt-err" title="${a(e.lastError)}">${W?`[${a(W.label)}] `:""}${a(e.lastError)}</div>`}else if(e.status==="PlanReady"&&e.planSummary)z=`<div class="row-excerpt row-excerpt-warn" title="${a(e.planSummary)}">${a(e.planSummary)}</div>`;else if(i&&e.description){let W=e.description.split(/\r?\n/).map(l=>l.replace(/^[#>*\-\s]+/,"").trim()).find(Boolean);W&&(z=`<div class="row-excerpt row-excerpt-warn" title="${a(W)}">${a(W)}</div>`)}let K=[];if(n.showEnteredWait){let W=t.statusEnteredAtByTask[String(e.id)]||e.updatedAtUtc||e.createdAtUtc,l=Math.max(0,(Date.now()-new Date(W).getTime())/1e3);K.push(`
      <span class="telemetry-pill ${e.status==="Failed"?"is-err":"is-warn"}" title="进入当前状态时间">
        ${me("clock",12)}
        <span data-live-since="${a(W)}" data-live-prefix="已等待 ">已等待 ${a(ze(l))}</span>
      </span>
    `)}if(e.status==="Waiting")if(g){let W=e.waitReason?e.waitReason.length>22?`${e.waitReason.slice(0,22)}…`:e.waitReason:"待恢复续跑";K.push(`
        <span class="telemetry-pill is-paused" title="${a(e.waitReason||"工单已休眠，恢复全部后自动续跑")}">
          ${me("moon",12)}
          <span>💤 已休眠 · ${a(W)}</span>
        </span>
      `)}else if(d)K.push(`
        <span class="telemetry-pill is-warn" title="${a(e.waitReason||"工作流挂起等待人工审批")}">
          ${me("check",12)}
          <span>待人工审批</span>
        </span>
      `);else if(i)K.push(`
        <span class="telemetry-pill is-warn" title="人工参与工单已就绪，请打开详情查看操作指引并确认完成">
          ${me("check",12)}
          <span>👤 待人工处理</span>
        </span>
      `);else{let W=e.waitingForTaskIds?.length?e.waitingForTaskIds.map(l=>`#${l}`).join(","):"信箱";K.push(`
        <span class="telemetry-pill is-wait" title="${a(e.waitReason||"协作挂起等待")}">
          ${me("clock",12)}
          <span>等 ${a(W)} · ${a(Yn(e.waitTimeoutAtUtc))}</span>
        </span>
      `)}let $=as(t.subtaskProgressMap.get(e.id),"row");if($&&K.push($),e.status==="MergeQueued"){let W=t.activeMerge&&t.activeMerge.taskId===e.id?t.activeMerge:null,l=t.mergeEntryByTaskMap.get(e.id),p=os(W,l,S);p&&K.push(`<div class="row-progress-slot">${p}</div>`)}else{let W=Hn(S,e.status,!0);W&&K.push(`<div class="row-progress-slot">${W}</div>`)}let B=tl(N,A);B&&K.push(B);let k=[];e.parentTaskId&&!n.parentInSameSection&&k.push(`<span class="tag tag-parent" title="所属父工单 #${e.parentTaskId}">${me("arrow-up",10)}#${e.parentTaskId}</span>`),T>0&&k.push(`<span class="tag tag-msg">${me("mail",11)}<span>${T}</span></span>`),L>0&&k.push(`<span class="tag" title="含 ${L} 个附件">${me("paperclip",11)}<span>${L}</span></span>`),e.requireWalkthrough?k.push(e.walkthroughDocPath?`<span class="tag tag-hash" title="已提交 Walkthrough：${a(e.walkthroughDocPath)}">${me("check",11)}<span>WT</span></span>`:`<span class="tag tag-warn" title="完成前必须填写 Walkthrough 文档">${me("file-text",11)}<span>需WT</span></span>`):e.walkthroughDocPath&&k.push(`<span class="tag" title="Walkthrough：${a(e.walkthroughDocPath)}">${me("file-text",11)}<span>WT</span></span>`),E&&k.push(`<span class="tag tag-warn">${me("lock",11)}<span>合并锁</span></span>`);for(let W of s)k.push(`<span class="tag tag-err" title="${a(W.overlapWarningMessage||"")}">${me("alert",11)}<span>阻塞:${a(W.name)}</span></span>`);if(o&&k.push('<span class="tag tag-manual" title="人工参与工单：不自动调度 AI，需人工处理并确认完成">👤 人工参与</span>'),e.executionMode==="PlanOnly"&&e.status!=="PlanReady"&&k.push('<span class="tag tag-plan">仅Plan</span>'),r){let W=vt(e.workflowId)||"Workflow";k.push(`<span class="tag tag-wf" title="工作流：${a(e.workflowId||"Workflow")}${e.workflowRunId?` (${a(e.workflowRunId)})`:""}">WF:${a(W)}</span>`),m?k.push('<span class="tag tag-plan">Verify步骤</span>'):f?k.push('<span class="tag tag-plan">Merge步骤</span>'):!d&&e.workflowRunId&&e.status==="Running"&&!e.sessionId&&k.push('<span class="tag">流程调度中</span>')}e.dependencyIds?.length&&["Draft","Blocked","Queued"].includes(e.status)&&k.push(`<span class="tag">前置 ${e.dependencyIds.slice(0,2).map(W=>`#${W}`).join(",")}${e.dependencyIds.length>2?"…":""}</span>`),e.mergedCommitHash&&(e.status==="Done"||e.isArchived)?k.push(`<span class="tag tag-hash">${a(ft(e.mergedCommitHash))}</span>`):e.deliveredBranchHash&&(e.status==="Done"||e.isArchived)&&k.push(`<span class="tag tag-branch">分支@${a(ft(e.deliveredBranchHash))}</span>`);let D=(e.tagIds||[]).map(W=>t.tagById.get(W)).filter(W=>!!W);for(let W of D.slice(0,2))k.push(`<span class="tag tag-custom" style="border-color:${a(W.color)};color:${a(W.color)};">${a(W.name)}</span>`);D.length>2&&k.push(`<span class="tag">+${D.length-2}</span>`);let y=[];return y.push(`<button type="button" class="btn btn-ghost btn-xs card-open-folder-btn" data-task-id="${e.id}" title="打开工单 #${e.id} 文件空间">${me("folder",12)}</button>`),!e.isArchived&&el(e,t)&&y.push(`<button type="button" class="btn btn-primary btn-xs card-start-now-btn" data-task-id="${e.id}" title="立即开始执行">${me("play",11)}<span>立即执行</span></button>`),!e.isArchived&&(e.status==="Failed"||e.status==="Cancelled")&&y.push(`<button type="button" class="btn btn-primary btn-xs card-retry-btn" data-task-id="${e.id}">${me("rotate-ccw",11)}<span>重新激活</span></button>`),!e.isArchived&&e.status==="PlanReady"&&y.push(`<button type="button" class="btn btn-success btn-xs card-approve-btn" data-task-id="${e.id}">${me("check",11)}<span>批准开工</span></button>`),!e.isArchived&&i&&y.push(`<button type="button" class="btn btn-success btn-xs card-complete-manual-btn" data-task-id="${e.id}" title="快速确认该人工参与工单已完成（点击卡片可查看完整操作说明、填写备注或拉起 AI 协助会话）">${me("check",11)}<span>确认完成</span></button>`),!e.isArchived&&e.status==="Waiting"&&e.waitKind!=="WorkflowApproval"&&e.waitKind!=="UserPaused"&&e.waitKind!=="HumanAction"&&y.push(`<button type="button" class="btn btn-warn btn-xs card-force-wake" data-task-id="${e.id}">${me("zap",11)}<span>唤醒</span></button>`),!e.isArchived&&(e.status==="Done"||e.status==="Cancelled")&&y.push(`<button type="button" class="btn btn-ghost btn-xs card-archive-btn" data-task-id="${e.id}" data-next-archived="true" title="归档此工单">${me("archive",12)}<span>归档</span></button>`),e.isArchived&&y.push(`<button type="button" class="btn btn-xs card-archive-btn" data-task-id="${e.id}" data-next-archived="false" title="取消归档并恢复回看板">${me("archive-restore",12)}<span>恢复</span></button>`),`
    <article class="task-row-card ${O} ${M} ${P} ${H}" data-task-id="${e.id}" tabindex="0">
      <div class="row-left">
        <label class="card-select-wrap" title="多选工单（支持 Shift 连选 / Ctrl 点击）">
          <input type="checkbox" class="card-select-check" data-task-id="${e.id}" ${h?"checked":""} />
        </label>
        ${F}
        <span class="task-key ${I}">#${e.id}</span>
        <span class="tag tag-rev mono" title="工单乐观并发修订号 r${e.revision??1}">r${e.revision??1}</span>
        <span class="status-badge st-${a(g?"UserPaused":i?"HumanAction":e.status)}">${a(Gn(e.status,e.waitKind))}</span>
        <div class="row-title-wrap">
          <div class="row-title" title="${a(e.title)}">${a(e.title)}</div>
          ${z}
        </div>
      </div>
      <div class="row-center">
        ${K.join("")}
      </div>
      <div class="row-right">
        <div class="row-meta">${k.join("")}</div>
        <span class="row-model-hint" title="${o?`优先级 P${e.priority} · 人工参与（不自动调度 AI）`:`优先级 P${e.priority} · 模型 ${a(e.model)}`}">P${e.priority} · ${o?"人工参与":a(e.model)}</span>
        ${y.length>0?`<div class="row-actions">${y.join("")}</div>`:""}
      </div>
    </article>
  `}function Zr(e,t){let n=new Map;if(t){for(let[o,i]of Object.entries(t)){let r=Number(o);Number.isFinite(r)&&i&&i.totalCount>0&&n.set(r,i)}return n}let s=new Map;for(let o of e){if(!o.parentTaskId)continue;let i=s.get(o.parentTaskId)||[];i.push(o),s.set(o.parentTaskId,i)}for(let[o,i]of s.entries()){let r=ss(i);r&&n.set(o,r)}return n}function el(e,t){if(e.status!=="Queued"||e.executionMode==="Manual"||t.boardState.snapshot.activeSlotCount>=t.boardState.snapshot.maxConcurrency)return!1;let n=e.dependencyIds||[];for(let s of n){let o=t.taskById.get(s);if(o&&o.status!=="Done"&&o.status!=="Cancelled")return!1}return!0}function tl(e,t){let n=e?.detail?` title="${a(e.detail)}"`:"";switch(e?.kind){case"WaitingTest":return`<span class="tag tag-wait"${n}>${me("flask",11)}<span>等待测试</span></span>`;case"WaitingMerge":return`<span class="tag tag-wait"${n}>${me("git-merge",11)}<span>等待合入</span></span>`;case"WaitingCollab":return`<span class="tag tag-wait"${n}>${me("clock",11)}<span>等待协作</span></span>`;case"WaitingDispatch":return`<span class="tag tag-wait"${n}>${me("clock",11)}<span>等待派发</span></span>`;case"SubagentActive":{let s=e.runningSubagentCount>0?`(${e.runningSubagentCount})`:e.subagentCount>0?`(${e.subagentCount})`:"";return`<span class="tag tag-branch"${n}>${me("bot",11)}<span>子代理${s}</span></span>`}case"SessionNotFound":return`<span class="tag tag-err"${n}>${me("alert",11)}<span>会话失联</span></span>`;case"SuspectedStale":return`<span class="tag tag-err"${n}>${me("alert",11)}<span>疑卡住</span></span>`;default:return t?`<span class="tag tag-err">${me("alert",11)}<span>疑卡住</span></span>`:""}}var _s=[{key:"active",label:"活跃执行槽",color:"var(--info)",strokeWidth:2.1,swatchClass:"legend-swatch",pick:e=>e.activeExecutionCount},{key:"test",label:"测试并发槽",color:"var(--purple)",strokeWidth:2.1,swatchClass:"legend-swatch",pick:e=>e.activeTestCount??0},{key:"testQueued",label:"测试排队长度",color:"var(--accent)",strokeWidth:2,dashArray:"4 3",swatchClass:"legend-swatch legend-swatch-dashed",pick:e=>e.queuedTestCount??0},{key:"waiting",label:"协作等待",color:"var(--orange)",strokeWidth:1.9,dashArray:"6 3",swatchClass:"legend-swatch legend-swatch-dashed",pick:e=>e.waitingCount},{key:"merge",label:"合并队列",color:"var(--cyan)",strokeWidth:1.9,dashArray:"3 2.5",swatchClass:"legend-swatch legend-swatch-dotted",pick:e=>e.mergeQueuedCount},{key:"planReady",label:"待审核",color:"var(--warn)",strokeWidth:1.8,dashArray:"9 3 2 3",swatchClass:"legend-swatch legend-swatch-dashed",pick:e=>e.planReadyCount}],zs=[6e4,2*6e4,5*6e4,10*6e4,15*6e4,30*6e4,60*6e4,2*36e5,6*36e5,12*36e5,24*36e5],Ks=80,on=new Set,bt="full",Yo="",Xo=0,Zo=0,Xe=0,lt=0,Gs=0,qn=null;function Un(e){return e>=1e6?`${(e/1e6).toFixed(2)}M`:e>=1e3?`${(e/1e3).toFixed(1)}k`:String(e)}function nl(e){if(!e||e.totalEntries<=0)return"";let t=(e.byModel||[]).slice(0,3).map(o=>`<span class="badge badge-muted" title="输入 ${(o.inputTokens??0).toLocaleString()} / 输出 ${(o.outputTokens??0).toLocaleString()} / 缓存 ${(o.cachedTokens??0).toLocaleString()}">${a(o.key)}: ${Un(o.totalTokens??0)}</span>`).join(" "),n=(e.byPhase||[]).slice(0,3).map(o=>`<span class="badge badge-info">${a(o.key)} (${o.entryCount})</span>`).join(" "),s=e.totalEstimatedCostUsd>0?`<span class="tl-kpi-item">估算费用 <strong style="color:var(--ok);">$${e.totalEstimatedCostUsd.toFixed(4)}</strong></span>`:"";return`
    <section class="tl-kpi-strip" id="tlLedgerStrip" aria-label="Token 与费用台账">
      <div class="tl-kpi-items" style="flex-wrap:wrap;">
        <span class="tl-kpi-item">台账记录 <strong>${e.totalEntries}</strong> <span class="text-faint">(${e.distinctTaskCount} 单)</span></span>
        <span class="tl-kpi-item">累计 Token <strong style="color:var(--accent);">${Un(e.totalTokens)}</strong> <span class="text-faint">(入 ${Un(e.totalInputTokens)} / 出 ${Un(e.totalOutputTokens)}${e.totalCachedTokens>0?` / 缓存 ${Un(e.totalCachedTokens)}`:""})</span></span>
        ${s}
        ${t?`<span class="tl-kpi-item" style="gap:4px;"><span class="text-faint">模型:</span> ${t}</span>`:""}
        ${n?`<span class="tl-kpi-item" style="gap:4px;"><span class="text-faint">阶段:</span> ${n}</span>`:""}
      </div>
    </section>
  `}var sl=[{key:"24h",label:"24小时"},{key:"today",label:"今天"},{key:"7d",label:"7天"},{key:"30d",label:"30天"},{key:"all",label:"全部"}];function al(e,t,n){let s=Math.max(6e4,t-e),o=Math.max(3,Math.min(10,Math.floor(n/108))),i=s/o,r=zs[zs.length-1];for(let c of zs)if(c>=i){r=c;break}let d=s>=16*36e5||new Date(e).getDate()!==new Date(t).getDate(),g=Math.ceil(e/r)*r,u=[];for(let c=g;c<=t;c+=r){let m=(c-e)/s*100;m>=0&&m<=100&&u.push({ms:c,pct:m,label:Qn(c,d)})}return(u.length===0||u[0].pct>14)&&u.unshift({ms:e,pct:0,label:Qn(e,d)}),u[u.length-1].pct<86&&u.push({ms:t,pct:100,label:Qn(t,d)}),u}function ei(e,t,n,s){qn&&(qn.disconnect(),qn=null),e.className="timeline-page";let o=Array.isArray(n)?n:[],i=Array.isArray(t?.tasks)?t.tasks:[],r=new Map(o.map(j=>[j.id,j])),d=new Date(t.windowStartUtc).getTime(),g=Math.max(d+6e4,new Date(t.windowEndUtc).getTime()),u=`${s.rangePreset}|${s.includeArchived}`;Yo!==u||lt<=Xe||Xe<d-12e4||lt>g+3e5?(Yo=u,Xe=d,lt=g):Math.abs(lt-Zo)<9e4&&Math.abs(Xe-Xo)<9e4?(Xe=d,lt=g):(Xe=Math.max(d,Math.min(Xe,g-6e4)),lt=Math.min(g,Math.max(Xe+6e4,lt))),Xo=d,Zo=g;let c=t.excludedArchivedTaskCount??0,m=sl.map(j=>`
    <button type="button" class="view-btn ${s.rangePreset===j.key?"active":""}" data-tl-range="${j.key}">${j.label}</button>
  `).join(""),f=s.includeArchived?'<button type="button" class="btn btn-xs tl-archive-toggle is-active" id="tlToggleArchivedBtn" title="当前已纳入已归档工单，点击排除">含已归档</button>':`<button type="button" class="btn btn-xs tl-archive-toggle" id="tlToggleArchivedBtn" title="点击将历史已归档工单纳入统计">不含归档${c>0?` (${c})`:""}</button>`,v=_s.map(j=>`
      <button type="button" class="legend-item legend-toggle ${on.has(j.key)?"is-hidden":""}" data-series-toggle="${j.key}" title="点击开关该曲线">
        <i class="${j.swatchClass}" style="border-top-color:${j.color};"></i>
        <span>${a(j.label)}</span>
      </button>
    `).join(""),A=["Queued","Planning","PlanReady","Running","Waiting","MergeQueued","Failed"].map(j=>`
    <span class="legend-item">
      <i class="legend-dot" style="background:${dn[j]};"></i>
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

    ${nl(s.ledgerReport)}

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
      ${A}
    </div>
  `;let N=e.querySelector("#tlWorkspace"),T=e.querySelector("#tlChartBand"),L=e.querySelector("#tlYAxisCol"),E=e.querySelector("#tlChartWrap"),S=e.querySelector("#tlTopAxisTrack"),O=e.querySelector("#tlTopTicks"),I=e.querySelector("#tlBottomTicks"),M=e.querySelector("#tlScroll"),P=e.querySelector("#tlRowsHost"),h=e.querySelector("#tlCrosshairLine"),H=e.querySelector("#tlCrosshairPill"),F=e.querySelector("#tlChartTooltip"),z=Date.now(),K=t.concurrencySeries||[],$=K.map(j=>new Date(j.atUtc).getTime()),B=[],k=()=>S.getBoundingClientRect(),D=()=>window.innerWidth<=640?60:44,y=()=>{let j=Math.max(240,S.clientWidth||640);B=al(Xe,lt,j);let te=B.map((J,ae)=>`<span class="tl-tick-label ${ae===0&&J.pct<4?"is-first":ae===B.length-1&&J.pct>96?"is-last":""}" style="left:${J.pct.toFixed(3)}%;">${a(J.label)}</span>`).join("");O.innerHTML=te,I.innerHTML=te},W=()=>{if(bt==="collapsed")return;let j=Math.max(240,Math.floor(E.clientWidth||S.clientWidth||640)),te=bt==="mini"?64:154,J=10,pe=Math.max(24,te-J-8),G=Math.max(1,lt-Xe),X=_s.filter($e=>!on.has($e.key)),re=K.reduce(($e,Ae)=>Math.max($e,Ae.activeExecutionCount,Ae.activeTestCount??0,Ae.queuedTestCount??0,Ae.waitingCount,Ae.mergeQueuedCount,Ae.planReadyCount),0),Z=Math.max(t.maxConcurrency+1,(t.maxConcurrentTestRuns??0)+1,re+1,2),oe=$e=>($e-Xe)/G*j,ee=$e=>J+pe-$e/Z*pe;L.innerHTML=`<span>${Z}</span>${bt==="full"?`<span>${Math.round(Z/2)}</span>`:""}<span>0</span>`;let ue=pe/Z,ie=Math.min(3.2,Math.max(1.8,ue*.22)),de=J+2,ke=J+pe-1.5,we=new Map;for(let $e of X)we.set($e.key,new Array(K.length));for(let $e=0;$e<K.length;$e++){let Ae=K[$e],q=new Map;for(let ne of X){let ve=ne.pick(Ae),ge=q.get(ve)||[];ge.push(ne),q.set(ve,ge)}for(let[ne,ve]of q.entries()){let ge=ee(ne),Le=ve.length;for(let je=0;je<Le;je++){let at=ge;Le>1?at=ne===0?ke-(Le-1-je)*ie:ge+(je-(Le-1)/2)*ie:ne===0&&(at=ke),we.get(ve[je].key)[$e]=Math.max(de,Math.min(ke,at))}}}let he=$e=>{if(K.length===0)return"";let Ae=we.get($e.key);if(!Ae||Ae.length===0)return"";let q=`M ${oe($[0]).toFixed(1)} ${Ae[0].toFixed(1)}`;for(let ne=1;ne<K.length;ne++){let ve=Ae[ne-1].toFixed(1),ge=oe($[ne]).toFixed(1),Le=Ae[ne].toFixed(1);q+=` L ${ge} ${ve} L ${ge} ${Le}`}return q},Se=()=>{if(K.length===0||on.has("active"))return"";let $e=`M ${oe($[0]).toFixed(1)} ${ee(K[0].activeExecutionCount).toFixed(1)}`;for(let ve=1;ve<K.length;ve++){let ge=ee(K[ve-1].activeExecutionCount).toFixed(1),Le=oe($[ve]).toFixed(1),je=ee(K[ve].activeExecutionCount).toFixed(1);$e+=` L ${Le} ${ge} L ${Le} ${je}`}let Ae=oe($[K.length-1]).toFixed(1),q=oe($[0]).toFixed(1),ne=(J+pe).toFixed(1);return`${$e} L ${Ae} ${ne} L ${q} ${ne} Z`},Ie=B.map($e=>{let Ae=$e.pct/100*j;return`<line x1="${Ae.toFixed(1)}" y1="${J}" x2="${Ae.toFixed(1)}" y2="${(J+pe).toFixed(1)}" stroke="currentColor" stroke-opacity="0.07" stroke-width="1" />`}).join(""),He=[0,Math.round(Z/2),Z].filter(($e,Ae,q)=>q.indexOf($e)===Ae).map($e=>{let Ae=ee($e);return`<line x1="0" y1="${Ae.toFixed(1)}" x2="${j}" y2="${Ae.toFixed(1)}" stroke="currentColor" stroke-opacity="0.1" stroke-width="1" />`}).join(""),Ge=ee(t.maxConcurrency),Pe=Se(),pt=X.map($e=>{let Ae=he($e);if(!Ae)return"";let q=$e.dashArray?` stroke-dasharray="${$e.dashArray}"`:"";return`<path d="${Ae}" fill="none" stroke="${$e.color}" stroke-width="${$e.strokeWidth}"${q} stroke-linejoin="round" stroke-linecap="round" />`}).join("");E.innerHTML=`
      <svg width="${j}" height="${te}" viewBox="0 0 ${j} ${te}" class="concurrency-svg" preserveAspectRatio="none">
        ${He}
        ${Ie}
        <line x1="0" y1="${Ge.toFixed(1)}" x2="${j}" y2="${Ge.toFixed(1)}" stroke="#f26874" stroke-dasharray="5 4" stroke-width="1.2" />
        ${Pe?`<path d="${Pe}" fill="rgba(94,139,255,0.14)" />`:""}
        ${pt}
      </svg>
    `},l=()=>{let j=i.length;if(j===0){P.style.paddingTop="0px",P.style.paddingBottom="0px",P.innerHTML='<div class="empty-col" style="padding:36px;">当前筛选时间窗口内暂无工单阶段记录。</div>';return}let te=D(),J=Math.max(1,lt-Xe),ae=j>Ks,pe=0,G=j;if(ae){let Z=M.clientHeight||480,oe=Math.ceil(Z/te);pe=Math.max(0,Math.floor(M.scrollTop/te)-8),G=Math.min(j,pe+oe+16),P.style.paddingTop=`${pe*te}px`,P.style.paddingBottom=`${Math.max(0,j-G)*te}px`}else P.style.paddingTop="0px",P.style.paddingBottom="0px";let X=B.map(Z=>`<span class="gantt-gridline" style="left:${Z.pct.toFixed(3)}%;"></span>`).join(""),re=i.slice(pe,G);P.innerHTML=re.map(Z=>{let oe=(Z.tagIds||[]).slice(0,1).map(ie=>{let de=r.get(ie);return de?`<span class="tag tag-custom" style="border-color:${a(de.color)};color:${a(de.color)};">${a(de.name)}</span>`:""}).join(""),ee=(Z.spans||[]).map(ie=>{let de=new Date(ie.startedAtUtc).getTime(),ke=ie.endedAtUtc?new Date(ie.endedAtUtc).getTime():z;if(ke<=Xe||de>=lt)return"";let we=Math.max(Xe,de),he=Math.min(lt,ke);if(he<=we)return"";let Se=(we-Xe)/J*100,Ie=Math.max(.45,(he-we)/J*100),He=dn[ie.status]||"#64748b",Ge=Math.max(0,(ke-de)/1e3),Pe=`${nt[ie.status]||ie.status}（第 ${ie.attempt} 次）
${De(ie.startedAtUtc)} ~ ${ie.endedAtUtc?De(ie.endedAtUtc):"进行中"}
耗时：${ze(Ge)}${ie.note?`
说明：${ie.note}`:""}`;return`<div class="gantt-seg" style="left:${Se.toFixed(3)}%;width:${Ie.toFixed(3)}%;background:${He};" title="${a(Pe)}"></div>`}).join(""),ue=Z.currentStatus==="Failed"?"task-key-err":Z.currentStatus==="PlanReady"?"task-key-warn":"";return`
        <div class="gantt-row" data-task-id="${Z.taskId}">
          <div class="gantt-label">
            <div class="gantt-title-line">
              <span class="task-key task-key-sm ${ue}">#${Z.taskId}</span>
              <span class="gantt-title" title="${a(Z.title)}">${a(Z.title)}</span>
            </div>
            <div class="gantt-sub">
              <span class="status-badge st-${a(Z.currentStatus)}" style="padding:1px 6px;font-size:10px;">${a(nt[Z.currentStatus]||Z.currentStatus)}</span>
              ${oe}
            </div>
          </div>
          <div class="gantt-track">
            ${X}
            <div class="gantt-bar-wrap">${ee}</div>
          </div>
        </div>
      `}).join("")},p=()=>{y(),W(),l()},w=(j,te)=>{let J=k(),ae=N.getBoundingClientRect();if(J.width<=0)return;let pe=j-J.left;if(pe<0||pe>J.width){U();return}let G=J.left-ae.left+pe,X=(bt==="collapsed"?S:T).getBoundingClientRect().top-ae.top,re=M.getBoundingClientRect().bottom-ae.top;h.style.top=`${Math.max(0,Math.round(X))}px`,h.style.height=`${Math.max(0,Math.round(re-X))}px`,h.style.transform=`translateX(${G.toFixed(1)}px)`,h.classList.remove("hidden");let Z=pe/J.width,oe=Xe+Z*(lt-Xe);H.textContent=vs(oe);let ee=Math.max(58,Math.min(J.width-58,pe));if(H.style.left=`${ee.toFixed(0)}px`,H.classList.remove("hidden"),te&&K.length>0&&bt!=="collapsed"){let ue=0;for(let Ie=0;Ie<$.length&&$[Ie]<=oe;Ie++)ue=Ie;let ie=K[ue],de=_s.map(Ie=>`
        <div class="chart-tooltip-row" ${on.has(Ie.key)?'style="opacity:0.4;"':""}>
          <span class="chart-tooltip-name"><i class="legend-dot" style="background:${Ie.color};"></i>${a(Ie.label)}</span>
          <span class="chart-tooltip-val">${Ie.pick(ie)}</span>
        </div>
      `).join("");F.innerHTML=`
        <div class="chart-tooltip-time">${a(vs(oe))}</div>
        ${de}
      `,F.classList.remove("hidden");let ke=F.offsetWidth||180,we=T.getBoundingClientRect().top-ae.top+8,he=G+12,Se=he+ke>ae.width-8?Math.max(8,G-ke-12):he;F.style.top=`${Math.round(we)}px`,F.style.left=`${Math.round(Se)}px`}else F.classList.add("hidden")},U=()=>{h.classList.add("hidden"),H.classList.add("hidden"),F.classList.add("hidden")},V=(j,te=.5)=>{let J=Math.max(6e4,g-d),ae=lt-Xe,pe=Math.min(J,6e4),G=Math.max(pe,Math.min(J,ae*j)),re=Xe+ae*te-G*te,Z=re+G;re<d&&(re=d,Z=Math.min(g,re+G)),Z>g&&(Z=g,re=Math.max(d,Z-G)),Xe=re,lt=Z,p()},b=()=>{Xe=d,lt=g,p()},C=e.querySelector("#tlToggleArchivedBtn");C&&(C.onclick=()=>s.onToggleIncludeArchived()),e.querySelectorAll("[data-tl-range]").forEach(j=>{j.onclick=()=>{let te=j.dataset.tlRange;te&&te!==s.rangePreset&&s.onChangeRangePreset(te)}}),e.querySelectorAll("[data-series-toggle]").forEach(j=>{j.onclick=()=>{let te=j.dataset.seriesToggle;on.has(te)?(on.delete(te),j.classList.remove("is-hidden")):(on.add(te),j.classList.add("is-hidden")),W()}}),e.querySelectorAll("[data-chart-mode]").forEach(j=>{j.onclick=()=>{bt=j.dataset.chartMode||"full",e.querySelectorAll("[data-chart-mode]").forEach(te=>te.classList.toggle("active",te===j)),T.classList.toggle("is-mini",bt==="mini"),T.classList.toggle("is-collapsed",bt==="collapsed"),p()}}),e.querySelector("#tlZoomInBtn").onclick=()=>V(.6),e.querySelector("#tlZoomOutBtn").onclick=()=>V(1.65),e.querySelector("#tlZoomResetBtn").onclick=()=>b(),S.ondblclick=()=>b();let x=null,_=0,Q=0;S.onmousedown=j=>{x=j.clientX,_=Xe,Q=lt;let te=ae=>{if(x===null)return;let pe=Math.max(1,S.clientWidth),G=ae.clientX-x,X=Q-_,re=-(G/pe)*X,Z=_+re,oe=Q+re;Z<d&&(Z=d,oe=d+X),oe>g&&(oe=g,Z=Math.max(d,g-X)),Xe=Z,lt=oe,p()},J=()=>{x=null,window.removeEventListener("mousemove",te),window.removeEventListener("mouseup",J)};window.addEventListener("mousemove",te),window.addEventListener("mouseup",J)};let se=(j,te)=>{if(te&&!j.ctrlKey&&!j.metaKey)return;j.preventDefault();let J=k(),ae=J.width>0?Math.max(0,Math.min(1,(j.clientX-J.left)/J.width)):.5;V(j.deltaY>0?1.35:.74,ae)};if(S.addEventListener("wheel",j=>se(j,!1),{passive:!1}),N.addEventListener("wheel",j=>se(j,!0),{passive:!1}),E.onmousemove=j=>w(j.clientX,!0),M.onmousemove=j=>w(j.clientX,!1),N.onmouseleave=()=>U(),P.onclick=j=>{let te=j.target.closest(".gantt-row");te&&te.dataset.taskId&&s.onSelectTask(Number(te.dataset.taskId))},M.onscroll=()=>{Gs=M.scrollTop,i.length>Ks&&l()},p(),M.scrollTop=Gs,i.length>Ks&&Gs>0&&l(),typeof ResizeObserver<"u"){let j=Math.floor(S.clientWidth);qn=new ResizeObserver(()=>{let te=Math.floor(S.clientWidth);te>0&&Math.abs(te-j)>=6&&(j=te,p())}),qn.observe(S)}}var ai="agentboard.workflow.nodes.v1",us="agentboard.workflow.clipboard.v1",Ft=null,Js=new Set,ti=!1;function Jt(e){return JSON.parse(JSON.stringify(e))}function ol(e){if(!e||typeof e!="object")return!1;let t=e;return t.type===ai&&t.version===1&&Array.isArray(t.steps)&&t.steps.length>0}function Qs(){for(let e of Js)try{e()}catch{}}function oi(e){if(Js.add(e),!ti&&typeof window<"u"){ti=!0;try{window.addEventListener("storage",t=>{t.key===us&&(Ft=ii(),Qs())})}catch{}}return()=>{Js.delete(e)}}function ii(){try{let e=window.localStorage.getItem(us);if(!e)return null;let t=JSON.parse(e);return ol(t)?t:null}catch{return null}}function jn(){if(Ft)return Ft;let e=ii();return e&&(Ft=e),Ft}function ri(){Ft=null;try{window.localStorage.removeItem(us)}catch{}Qs()}function li(e){Ft=Jt(e);try{window.localStorage.setItem(us,JSON.stringify(Ft))}catch{}try{typeof navigator<"u"&&navigator.clipboard&&typeof navigator.clipboard.writeText=="function"&&navigator.clipboard.writeText(JSON.stringify(Ft,null,2)).catch(()=>{})}catch{}Qs()}function il(e){let t=[],n=(s,o,i,r)=>{let d=(o||"").trim();d&&t.push({edgeKind:s,target:d,branchName:i,exitName:r})};n("next",e.next),n("onApprove",e.onApprove),n("onReject",e.onReject),n("onPass",e.onPass),n("onFail",e.onFail),n("onMergeFail",e.onMergeFail),n("onMaxIterations",e.onMaxIterations);for(let s of e.branches||[])n("decisionBranch",s.target,s.name);for(let[s,o]of Object.entries(e.exits||{}))n("subflowExit",o,void 0,s);return t}function rl(e){let t=new Set,n=JSON.stringify(e),s=/\{\{\s*inputs\.([a-zA-Z0-9_-]+)/g,o;for(;(o=s.exec(n))!==null;)t.add(o[1]);let i=r=>{if(!r)return;let d=/\binputs\.([a-zA-Z0-9_-]+)/g,g;for(;(g=d.exec(r))!==null;)t.add(g[1])};for(let r of e){i(r.when);for(let d of r.parallelBranches||[])i(d.when)}return t}function Ys(e,t,n){let s=new Set(t),o=(e.steps||[]).filter(L=>s.has(L.id));if(o.length===0)return null;let i=new Map,r=new Map;for(let L of o)i.set(L.id,0),r.set(L.id,[]);let d=[];for(let L of o)for(let E of il(L))s.has(E.target)?E.target!==L.id&&(r.get(L.id).push(E.target),i.set(E.target,(i.get(E.target)||0)+1)):vn(E.target)||d.push({fromStepId:L.id,edgeKind:E.edgeKind,branchName:E.branchName,exitName:E.exitName,originalTarget:E.target});let g=o.filter(L=>(i.get(L.id)||0)===0).map(L=>L.id),u=[],c=[...g],m=new Set(c),f=new Map(i);for(;c.length>0;){let L=c.shift();u.push(L);for(let E of r.get(L)||[]){let S=(f.get(E)||1)-1;f.set(E,S),S<=0&&!m.has(E)&&(m.add(E),c.push(E))}}for(let L of o)m.has(L.id)||u.push(L.id);let v=new Map(o.map(L=>[L.id,L])),A=u.map(L=>Jt(v.get(L))),N=rl(A),T={};for(let L of N)e.inputs&&e.inputs[L]&&(T[L]=Jt(e.inputs[L]));return{type:ai,version:1,copiedAtUtc:new Date().toISOString(),sourceWorkflowRef:n||e.id||"draft",steps:A,referencedInputs:T,entryStepIds:g.length>0?g:[A[0].id],danglingEdges:d}}function ni(e){return e.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}function si(e,t){if(t[e])return t[e];let n=e.indexOf("/");if(n>0){let s=e.slice(0,n);if(t[s])return`${t[s]}${e.slice(n)}`}return e}function di(e,t){let n=Object.keys(t).filter(r=>t[r]!==r);if(n.length===0)return e;n.sort((r,d)=>d.length-r.length);let s=new RegExp(`(\\{\\{\\s*steps\\.)(${n.map(ni).join("|")})(\\.|\\/|\\s*\\}\\})`,"g"),o=new RegExp(`(\\bsteps\\.)(${n.map(ni).join("|")})(\\.|\\/)`,"g"),i=(r,d)=>{if(typeof r=="string"){let g=r.replace(s,(u,c,m,f)=>`${c}${t[m]||m}${f}`);return d==="expression"&&(g=g.replace(o,(u,c,m,f)=>`${c}${t[m]||m}${f}`)),g}if(Array.isArray(r))return d==="stepIds"?r.map(g=>typeof g=="string"?si(g,t):i(g)):r.map(g=>i(g));if(r&&typeof r=="object"){let g={};for(let[u,c]of Object.entries(r))u==="againstStepId"&&typeof c=="string"?g[u]=si(c,t):g[u]=i(c,u);return g}return r};return i(e)}function ll(e,t){let n=e.replace(/[^a-zA-Z0-9_-]/g,"_")||"step";if(!t.has(n))return t.add(n),n;let s=n.replace(/_\d+$/,""),o=2;for(;t.has(`${s}_${o}`);)o++;let i=`${s}_${o}`;return t.add(i),i}function ci(e,t,n={}){let s=Jt(e);s.steps=s.steps||[],s.inputs=s.inputs||{};let o=new Set(s.steps.map(E=>E.id)),i=new Set(o),r=new Set(t.steps.map(E=>E.id)),d={};for(let E of t.steps)d[E.id]=ll(E.id,i);let g={},u=(E,S,O,I,M)=>{let P=g[E]||[];P.push({fromStepId:E,edgeKind:S,branchName:I,exitName:M,originalTarget:O,suggestedTarget:o.has(O)?O:void 0}),g[E]=P},c=(E,S,O,I,M)=>{let P=(O||"").trim();if(P){if(vn(P))return P;if(r.has(P))return d[P];u(E,S,P,I,M)}},m=[];for(let E of t.steps){let S=di(Jt(E),d),O=d[E.id];if(S.id=O,S.next&&(S.next=c(O,"next",S.next)),S.onApprove&&(S.onApprove=c(O,"onApprove",S.onApprove)),S.onReject&&(S.onReject=c(O,"onReject",S.onReject)),S.onPass&&(S.onPass=c(O,"onPass",S.onPass)),S.onFail&&(S.onFail=c(O,"onFail",S.onFail)),S.onMergeFail&&(S.onMergeFail=c(O,"onMergeFail",S.onMergeFail)),S.onMaxIterations&&(S.onMaxIterations=c(O,"onMaxIterations",S.onMaxIterations)),Array.isArray(S.branches)&&(S.branches=S.branches.map(I=>({...I,target:c(O,"decisionBranch",I.target,I.name)||""}))),S.exits&&typeof S.exits=="object"){let I={};for(let[M,P]of Object.entries(S.exits)){let h=c(O,"subflowExit",P,void 0,M);h&&(I[M]=h)}S.exits=I}m.push(S)}let f=null,v=t.entryStepIds[0]?d[t.entryStepIds[0]]:m[0]?.id;if(n.anchorStepId&&v){let E=s.steps.find(S=>S.id===n.anchorStepId);if(E){let S=wt(E.kind);S==="agent"||S==="parallel"?(E.next=v,f=E.id):S==="approval"?(E.onApprove=v,f=E.id):(S==="verify"||S==="publish")&&(E.onPass=v,f=E.id)}}s.steps.push(...m),!s.entry&&v&&(s.entry=v);let A=[];for(let[E,S]of Object.entries(t.referencedInputs||{}))s.inputs[E]||(s.inputs[E]=Jt(S),A.push(E));let N=Object.entries(d).filter(([E,S])=>E!==S).length,T=Object.values(g).reduce((E,S)=>E+S.length,0),L=[`已粘贴 ${m.length} 个节点`];return N>0&&L.push(`重命名 ${N} 个冲突 ID`),A.length>0&&L.push(`自动导入 ${A.length} 个 inputs`),f&&L.push(`已接在 ${f} 后`),T>0&&L.push(`${T} 条外部悬空边待连线`),{nextDef:s,pastedStepIds:m.map(E=>E.id),renamedMap:d,importedInputNames:A,danglingByStep:g,anchoredFrom:f,summary:L.join(" · ")}}function ui(e,t,n,s){let o=Ys(e,t,e.id);if(!o||o.steps.length===0)return null;let i=new Set(o.steps.map(u=>u.id)),r=[],d=u=>{let c=u.toLowerCase().replace(/[^a-z0-9_-]/g,"_")||"done";return r.includes(c)||r.push(c),c},g=Jt(o.steps).map(u=>{let c=(m,f,v)=>{let A=(f||"").trim();return A?i.has(A)||vn(A)?A:d(v||(m==="onFail"||m==="onReject"?"fail":"done")):void 0};if(u.next&&(u.next=c("next",u.next)),u.onApprove&&(u.onApprove=c("onApprove",u.onApprove)),u.onReject&&(u.onReject=c("onReject",u.onReject)),u.onPass&&(u.onPass=c("onPass",u.onPass)),u.onFail&&(u.onFail=c("onFail",u.onFail)),u.onMergeFail&&(u.onMergeFail=c("onMergeFail",u.onMergeFail)),u.onMaxIterations&&(u.onMaxIterations=c("onMaxIterations",u.onMaxIterations)),u.exits&&typeof u.exits=="object"){let m={};for(let[f,v]of Object.entries(u.exits)){let A=c("subflowExit",v,f);A&&(m[f]=A)}u.exits=m}return Array.isArray(u.branches)&&(u.branches=u.branches.map(m=>{let f={...m,target:c("decisionBranch",m.target,m.name)||d(m.name||"done")};return delete f.startsNewRound,f})),u});return r.length===0&&r.push("done"),{schemaVersion:1,id:n,name:s||n,description:`从 ${e.id||"workflow"} 提取的子流程`,kind:"subflow",entry:o.entryStepIds[0]||g[0].id,maxTotalSteps:25,inputs:o.referencedInputs,exits:r,steps:g}}function pi(e,t,n){let s=n.trim();if(!s||s===t)return e;let o={[t]:s},i=di(Jt(e),o);i.entry===t&&(i.entry=s),i.budgets?.onBudgetExceeded===t&&(i.budgets={...i.budgets,onBudgetExceeded:s});for(let r of i.steps||[]){if(r.id===t&&(r.id=s),r.next===t&&(r.next=s),r.onApprove===t&&(r.onApprove=s),r.onReject===t&&(r.onReject=s),r.onPass===t&&(r.onPass=s),r.onFail===t&&(r.onFail=s),r.onMergeFail===t&&(r.onMergeFail=s),r.onMaxIterations===t&&(r.onMaxIterations=s),Array.isArray(r.branches))for(let d of r.branches)d.target===t&&(d.target=s);if(r.exits)for(let d of Object.keys(r.exits))r.exits[d]===t&&(r.exits[d]=s)}return i}var dl=[["artifact_exists","artifact_exists (产物存在)"],["required_outputs","required_outputs (必填产物)"],["verdict","verdict (审阅结论)"],["reviewer_independent","reviewer_independent (独立审阅)"],["test_passed","test_passed (测试通过)"],["workspace_clean","workspace_clean (工作区干净)"],["has_changes","has_changes (存在有效改动)"],["scope_compliant","scope_compliant (范围合规)"],["expression","expression (安全表达式)"]];function ot(e){return e?e.trim().replace(/([a-z0-9])([A-Z])/g,"$1_$2").replace(/-/g,"_").toLowerCase():""}var Oe=(e,t)=>e.map(([n,s])=>`<option value="${a(n)}"${t===n?" selected":""}>${a(s)}</option>`).join(""),Je=(e,t,n,s,o={})=>`<label class="field"><span>${e}</span><input id="${t}" type="${o.type||"text"}"${o.cls?` class="${o.cls}"`:""} value="${a(String(n))}"${o.ph?` placeholder="${a(o.ph)}"`:""}${o.min!==void 0?` min="${o.min}"`:""}${o.max!==void 0?` max="${o.max}"`:""}${s?" disabled":""}/></label>`,qe=(e,t,n,s,o="")=>`<label class="field"><span>${e}</span><select${t?` id="${t}"`:""}${o?` ${o}`:""}${s?" disabled":""}>${n}</select></label>`;function Ct(e,t,n){let s=(t||"").trim(),o=[["","— 未连接 —"]],i=new Set(["","$escalate","$fail"]);for(let r of e.steps||[])r.id!==n&&(i.add(r.id),o.push([r.id,r.title?`${r.id} (${r.title})`:r.id]));if(e.kind?.toLowerCase()==="subflow")for(let r of e.exits||[])i.add(r),o.push([r,`出口: ${r}`]);return o.push(["$escalate","$escalate (人工介入)"],["$fail","$fail (失败终止)"]),s&&!i.has(s)&&o.push([s,`${s} (未定义)`]),Oe(o,s)}function fi(e){let t=e.trim();if(t){if(/^\d+(\.\d+)?$/.test(t)){let n=Number(t);if(Number.isFinite(n))return n}return t}}function mi(e,t,n,s){let o=e||[],i=o.map(g=>`<span class="wf-skill-tag"><span>${a(g)}</span>${n?"":`<button type="button" class="wf-tag-x" data-rm-skill="${a(g)}" data-skill-prefix="${s}">×</button>`}</span>`).join(""),r=t.filter(g=>!o.includes(g.canonicalRef)&&!o.includes(g.bareId)),d=!n&&o.length<8?`<select class="wf-mini-select" data-add-skill="${s}"><option value="">+ 添加 Skill (${o.length}/8)…</option>${r.map(g=>`<option value="${a(g.canonicalRef)}">[${a(g.layer)}] ${a(g.name||g.bareId)} (${(g.byteLength/1024).toFixed(1)}KB)</option>`).join("")}</select><div class="wf-insp-row" style="margin-top:3px;"><input type="text" class="mono" data-add-custom-skill-input="${s}" placeholder="或输入动态模板如 {{inputs.skill}}" /><button type="button" class="btn btn-xs" data-add-custom-skill-btn="${s}">+ 模板</button></div>`:"";return`<div class="wf-skill-picker"><div class="wf-skill-chips">${i||'<span class="text-faint" style="font-size:11px;">未挂载 Skill</span>'}</div>${d}</div>`}function gi(e,t,n){let s=e||{},o=t?" disabled":"";return`<div class="wf-insp-subbox"><label class="checkbox-inline"><input id="${n}KnowEnabled" type="checkbox"${s.enabled?" checked":""}${o}/><strong>启用仓库经验注入 (knowledge)</strong></label>`+(s.enabled?'<div class="wf-insp-row" style="margin-top:6px;">'+qe("模式 (mode)",`${n}KnowMode`,Oe([["","search (默认检索)"],["search","search (动态检索)"],["pinned","pinned (固定前缀缓存)"]],ot(s.mode)),t)+qe("范围 (scope)",`${n}KnowScope`,Oe([["","repo (默认仓库)"],["repo","repo (仅仓库)"],["task","task (仅任务)"],["task_first","task_first (任务优先)"]],ot(s.scope)),t)+'</div><div class="wf-insp-row">'+qe("来源 (sourceKind)",`${n}KnowSource`,Oe(["all","lesson","task","audit","workflow"].map(i=>[i,i]),s.sourceKind||"all"),t)+Je("分类 (category)",`${n}KnowCategory`,s.category||"",t,{cls:"mono",ph:"如 architecture"})+'</div><div class="wf-insp-row">'+Je("条数",`${n}KnowMaxItems`,s.maxItems??5,t,{type:"number",min:1,max:20})+Je("字节",`${n}KnowMaxBytes`,s.maxBytes??2048,t,{type:"number",min:256,max:16384})+"</div>"+Je("查询词 (query)",`${n}KnowQuery`,s.query||"",t,{ph:"默认按任务标题检索"}):"")+"</div>"}function Xs(e,t,n){let s=t?" disabled":"",o=e.map((i,r)=>{let d=ot(i.kind||"artifact_exists")||"artifact_exists",g="";if(d==="artifact_exists")g=`<input type="text" class="mono" data-ck-field="artifactPath" data-ck-idx="${r}" value="${a(i.artifactPath||"")}" placeholder="artifactPath (如 plan.md)"${s}/><div class="wf-insp-row"><select data-ck-field="pathScope" data-ck-idx="${r}"${s}>${Oe([["","scope: storage"],["workspace","workspace"],["auto","auto"]],ot(i.pathScope))}</select><label class="checkbox-inline"><input type="checkbox" data-ck-field="nonEmpty" data-ck-idx="${r}"${i.nonEmpty?" checked":""}${s}/>非空</label></div><div class="wf-insp-row"><input type="number" min="0" data-ck-field="minBytes" data-ck-idx="${r}" value="${a(i.minBytes!=null?String(i.minBytes):"")}" placeholder="minBytes (可选)"${s}/><input type="number" min="1" data-ck-field="maxBytes" data-ck-idx="${r}" value="${a(i.maxBytes!=null?String(i.maxBytes):"")}" placeholder="maxBytes (防膨胀上限)"${s}/></div>`;else if(d==="verdict")g=`<input type="text" class="mono" data-ck-field="artifactPath" data-ck-idx="${r}" value="${a(i.artifactPath||"")}" placeholder="产物路径 (可选)"${s}/><div class="wf-insp-row"><input type="text" data-ck-field="passValues" data-ck-idx="${r}" value="${a((i.passValues||[]).join(","))}" placeholder="passValues"${s}/><input type="text" data-ck-field="failValues" data-ck-idx="${r}" value="${a((i.failValues||[]).join(","))}" placeholder="failValues"${s}/></div>`;else if(d==="reviewer_independent"){let u=i.requireCandidateMatchMode!=null?String(i.requireCandidateMatchMode).toLowerCase():"";g=`<input type="text" class="mono" data-ck-field="againstStepId" data-ck-idx="${r}" value="${a(i.againstStepId||"")}" placeholder="againstStepId (如 implement)"${s}/><input type="text" class="mono" data-ck-field="stepIds" data-ck-idx="${r}" value="${a((i.stepIds||[]).join(", "))}" placeholder="stepIds 逗号分隔 (如 dual_review/a, dual_review/b)"${s}/><div class="wf-insp-row"><label class="checkbox-inline"><input type="checkbox" data-ck-field="requireDistinctReviewers" data-ck-idx="${r}"${i.requireDistinctReviewers!==!1?" checked":""}${s}/>多审阅者互异</label><select data-ck-field="requireCandidateMatchMode" data-ck-idx="${r}"${s}>${Oe([["","候选指纹: 默认"],["auto","auto"],["true","true (强制匹配)"],["false","false (不要求)"]],u)}</select></div>`}else d==="test_passed"?g=`<input type="text" data-ck-field="verifyPreset" data-ck-idx="${r}" value="${a(i.verifyPreset||"")}" placeholder="verifyPreset (默认 default)"${s}/>`:d==="expression"&&(g=`<input type="text" class="mono" data-ck-field="expression" data-ck-idx="${r}" value="${a(i.expression||"")}" placeholder="安全布尔表达式"${s}/>`);return`<div class="wf-check-card" data-ck-group="${n}"><div class="wf-insp-row"><select data-ck-field="kind" data-ck-idx="${r}"${s}>${Oe(dl,d)}</select>${t?"":`<button type="button" class="btn btn-ghost btn-xs" data-ck-rm="${r}" data-ck-group="${n}">✕</button>`}</div>${g}</div>`}).join("");return`<div class="wf-checks-list" data-ck-container="${n}">${o||'<div class="text-faint" style="font-size:11px;">尚未配置检查项</div>'}${t?"":`<button type="button" class="btn btn-xs" data-ck-add="${n}">+ 添加确定性检查</button>`}</div>`}function hi(e){let t=[],n=()=>{for(let u of t)try{u.destroy()}catch{}t=[]},s=(u,c,m,f,v)=>{let A=u.querySelector(`[data-ck-container="${c}"]`);A&&(A.querySelector(`[data-ck-add="${c}"]`)?.addEventListener("click",()=>{v.onMutate(N=>f(N,[...m(N),{kind:"artifact_exists",artifactPath:"",nonEmpty:!0}]))}),A.querySelectorAll(`[data-ck-rm][data-ck-group="${c}"]`).forEach(N=>{N.onclick=()=>{let T=Number(N.dataset.ckRm);v.onMutate(L=>f(L,m(L).filter((E,S)=>S!==T)))}}),A.querySelectorAll("[data-ck-field]").forEach(N=>{N.onchange=()=>{let T=Number(N.dataset.ckIdx),L=N.dataset.ckField;v.onMutate(E=>{let S=[...m(E)];if(L==="kind"){let O=N.value.trim()||"artifact_exists";S[T]=O==="artifact_exists"?{kind:O,artifactPath:"",nonEmpty:!0}:{kind:O}}else{let O={...S[T]||{kind:"artifact_exists"}};if(L==="nonEmpty")O.nonEmpty=N.checked;else if(L==="requireDistinctReviewers")O.requireDistinctReviewers=N.checked;else if(L==="minBytes"||L==="maxBytes"){let I=N.value.trim(),M=I===""?void 0:Number(I);O[L]=M!==void 0&&Number.isFinite(M)&&M>=0?Math.floor(M):void 0}else if(L==="passValues"||L==="failValues"||L==="stepIds"){let I=N.value.split(",").map(M=>M.trim()).filter(Boolean);O[L]=I.length>0?I:void 0}else O[L]=N.value.trim()||void 0;S[T]=O}f(E,S)})}}))},o=(u,c,m,f,v,A)=>{if(v.readOnly){c&&(c.innerHTML=`<div class="mono text-muted" style="font-size:11.5px;">${a(f||"继承默认模型")}</div>`);return}u&&jt(u,v.boardState,{adapterName:m||"auto",model:f||""},{onSelectTier:N=>A(N),onOpenTierConfig:v.onOpenUserTierConfig}),c&&t.push(mt(c,{transport:v.transport,boardState:v.boardState,adapterName:m||v.boardState?.config?.defaultAdapter||"antigravity",value:f||"",allowEmpty:!0,emptyLabel:"继承默认 / 不指定",includeTierOptions:!0,allowCustom:!0,allowSaveCustom:!1,onChange:N=>A(N||void 0)}))},i=(u,c,m,f)=>{e.querySelector(`#${u}KnowEnabled`)?.addEventListener("change",A=>{let N=A.target.checked;f.onMutate(T=>{m(T,N?{...c(T)||{},enabled:!0}:void 0)})});let v=(A,N)=>{let T=e.querySelector(`#${u}${A}`);T&&(T.onchange=()=>f.onMutate(L=>{let E={...c(L)||{},enabled:!0};N(E,T.value),m(L,E)}))};v("KnowMode",(A,N)=>{A.mode=N||void 0}),v("KnowScope",(A,N)=>{A.scope=N||void 0}),v("KnowSource",(A,N)=>{A.sourceKind=N||void 0}),v("KnowCategory",(A,N)=>{A.category=N.trim()||void 0}),v("KnowMaxItems",(A,N)=>{let T=Number(N);A.maxItems=Number.isFinite(T)&&T>=1?Math.floor(T):5}),v("KnowMaxBytes",(A,N)=>{let T=Number(N);A.maxBytes=Number.isFinite(T)&&T>=256?Math.floor(T):2048}),v("KnowQuery",(A,N)=>{A.query=N.trim()||void 0})},r=u=>{let{def:c,readOnly:m,skills:f,schema:v}=u,A=m?" disabled":"",N=c.defaults||{},T=N.knowledge||{},L=c.contextPrefix||{},E=c.budgets||{},S=(c.kind||"").toLowerCase()==="subflow",O=Object.entries(c.inputs||{}),I=c.exits||[],M=v?.availableAdapters?.length?v.availableAdapters:(u.boardState?.adapters||[]).map($=>$.name),P=v?.verifyPresets?.length?v.verifyPresets:u.boardState?.config?.verifyPresets||["default","affected","fast","docs-only"],h=(c.steps||[]).some($=>wt($.kind)==="verify"&&($.verifyMode==="Command"||($.mode||"").toLowerCase()==="command"));if(e.innerHTML=`<div class="wf-insp-head"><div><strong>流程属性</strong><span class="text-faint" style="margin-left:6px;">${c.steps?.length||0} 步骤</span></div><div class="action-bar">${m?'<button type="button" class="btn btn-primary btn-xs" id="wfInspForkBtn">派生副本编辑</button>':""}${u.onCloseSheet?'<button type="button" class="btn btn-xs wf-sheet-back-btn" id="wfInspBackBtn">← 返回画布</button>':""}</div></div><div class="wf-insp-body">`+(m?'<div class="banner banner-info" style="font-size:11.5px;">内置模板只读。可多选节点复制，或点击「派生副本编辑」。</div>':"")+(h?'<div class="banner banner-warn" style="font-size:11.5px;">⚠ 含 <code>verify(command)</code>：MCP 禁止保存，仅限 Web 看板人工授信保存。</div>':"")+'<div class="wf-insp-sec"><div class="wf-insp-sec-title">基本信息</div>'+Je("名称","wfMetaName",c.name||"",m)+`<div class="wf-insp-row">${Je("流程 ID","wfMetaId",c.id||"",m,{cls:"mono"})}${qe("类型","wfMetaKind",Oe([["workflow","主流程 (workflow)"],["subflow","子流程 (subflow)"]],(c.kind||"workflow").toLowerCase()),m)}</div><div class="wf-insp-row">${qe("入口步骤","wfMetaEntry",Oe((c.steps||[]).map($=>[$.id,$.id]),c.entry||""),m)}${Je("最大步数","wfMetaMaxSteps",c.maxTotalSteps??50,m,{type:"number",min:1,max:1e3})}</div><label class="field"><span>描述</span><textarea id="wfMetaDesc" rows="2"${A}>${a(c.description||"")}</textarea></label></div>`+(S?"":`<div class="wf-insp-sec"><div class="wf-insp-sec-title">运行预算控制 (budgets)</div><div class="wf-insp-row">${Je("最大 Token（数字或 {{inputs.*}}）","wfBudgetTokens",E.maxTotalTokens??"",m,{cls:"mono",ph:"如 300000 或 {{inputs.maxTokens}}"})}${Je("最大估算成本 USD","wfBudgetCost",E.maxEstimatedCostUsd??"",m,{cls:"mono",ph:"如 2.5 或 {{inputs.maxCost}}"})}</div>`+qe("超预算跳转 (onBudgetExceeded)","wfBudgetExceeded",Ct(c,E.onBudgetExceeded),m)+"</div>")+`<div class="wf-insp-sec"><div class="wf-insp-sec-title">稳定前缀注入 (contextPrefix · Prompt Cache)</div><label class="field"><span>文件列表（逗号或换行分隔，最多 5 个仓内相对路径）</span><textarea id="wfCtxPrefixFiles" rows="2" class="mono" style="font-size:11px;" placeholder="AGENTS.md, docs/spec.md"${A}>${a((L.files||[]).join(`
`))}</textarea></label><div class="wf-insp-row">${Je("最大字节 (maxBytes)","wfCtxPrefixMaxBytes",L.maxBytes??"",m,{type:"number",min:256,max:32768,ph:"默认 6144"})}<label class="checkbox-inline" style="margin-top:14px;"><input id="wfCtxPrefixHint" type="checkbox"${L.includeMissingHint?" checked":""}${A}/>缺失文件提示</label></div></div><div class="wf-insp-sec"><div class="wf-insp-sec-title">默认运行配置 (defaults)</div><div id="wfDefTierHost"></div><div id="wfDefModelHost" style="margin-top:6px;"></div><div class="wf-insp-row" style="margin-top:6px;">${qe("默认 Adapter","wfDefAdapter",Oe([["","自动"],...M.map($=>[$,$])],N.adapter||""),m)}${qe("VerifyPreset","wfDefVerifyPreset",Oe([["","默认"],...P.map($=>[$,$])],N.verifyPreset||""),m)}</div><div class="wf-insp-row">${qe("Workspace","wfDefWorkspace",Oe([["","未指定"],["inherit","inherit"],["read_only","read_only"],["isolated","isolated"]],ot(N.workspace)),m)}${qe("Session","wfDefSession",Oe([["","未指定"],["reuse","reuse"],["fresh","fresh"]],ot(N.session)),m)}</div><div class="field" style="margin-top:6px;"><span>默认 Skills（冻结在稳定前缀区）</span>${mi(N.skills||[],f,m,"defaults")}</div>`+gi(T,m,"wfDef")+`</div><div class="wf-insp-sec"><div class="wf-insp-sec-head"><span class="wf-insp-sec-title">输入参数 (inputs)</span>${m?"":'<button type="button" class="btn btn-xs" id="wfAddInputBtn">+ 新增</button>'}</div><div class="wf-kv-list">`+(O.length===0?'<div class="text-faint" style="font-size:11px;">暂无 inputs</div>':O.map(([$,B])=>`<div class="wf-kv-card" data-input-name="${a($)}"><div class="wf-insp-row"><input type="text" class="mono" data-in-rename="${a($)}" value="${a($)}" style="max-width:110px;font-size:11.5px;font-weight:600;"${A}/><select data-in-field="type"${A}>${Oe([["string","string"],["boolean","boolean"],["number","number"]],B.type||"string")}</select><label class="checkbox-inline"><input type="checkbox" data-in-field="required"${B.required?" checked":""}${A}/>必填</label>${m?"":`<button type="button" class="btn btn-ghost btn-xs" data-rm-input="${a($)}">✕</button>`}</div><div class="wf-insp-row"><input type="text" data-in-field="default" value="${a(B.default??"")}" placeholder="默认值"${A}/><input type="text" data-in-field="description" value="${a(B.description||"")}" placeholder="说明"${A}/></div></div>`).join(""))+"</div></div>"+(S?`<div class="wf-insp-sec"><div class="wf-insp-sec-head"><span class="wf-insp-sec-title">子流程出口 (exits)</span>${m?"":'<button type="button" class="btn btn-xs" id="wfAddExitBtn">+ 出口</button>'}</div><div class="wf-skill-chips">${I.map($=>`<span class="wf-skill-tag mono">${a($)}${m?"":`<button type="button" class="wf-tag-x" data-rm-exit="${a($)}">×</button>`}</span>`).join("")||'<span class="text-faint" style="font-size:11px;">暂无出口</span>'}</div></div>`:"")+"</div>",e.querySelector("#wfInspForkBtn")?.addEventListener("click",()=>u.onForkWorkflow()),e.querySelector("#wfInspBackBtn")?.addEventListener("click",()=>u.onCloseSheet?.()),o(e.querySelector("#wfDefTierHost"),e.querySelector("#wfDefModelHost"),N.adapter||"",N.model||"",u,$=>{u.onMutate(B=>{B.defaults={...B.defaults||{},model:$}})}),m)return;let H=($,B)=>{let k=e.querySelector(`#${$}`);k&&(k.onchange=()=>u.onMutate(D=>B(D,k.value)))},F=$=>{$.budgets&&$.budgets.maxTotalTokens==null&&$.budgets.maxEstimatedCostUsd==null&&!$.budgets.onBudgetExceeded&&($.budgets=void 0)},z=$=>{$.contextPrefix&&(!$.contextPrefix.files||$.contextPrefix.files.length===0)&&$.contextPrefix.maxBytes==null&&!$.contextPrefix.includeMissingHint&&($.contextPrefix=void 0)};H("wfMetaName",($,B)=>{$.name=B.trim()}),H("wfMetaId",($,B)=>{B.trim()&&($.id=B.trim())}),H("wfMetaKind",($,B)=>{$.kind=B,B==="subflow"&&((!$.exits||$.exits.length===0)&&($.exits=["done"]),$.budgets=void 0)}),H("wfMetaEntry",($,B)=>{$.entry=B}),H("wfMetaMaxSteps",($,B)=>{let k=Number(B);$.maxTotalSteps=Number.isFinite(k)&&k>0?k:50}),H("wfMetaDesc",($,B)=>{$.description=B.trim()}),H("wfBudgetTokens",($,B)=>{$.budgets={...$.budgets||{},maxTotalTokens:fi(B)??null},F($)}),H("wfBudgetCost",($,B)=>{$.budgets={...$.budgets||{},maxEstimatedCostUsd:fi(B)??null},F($)}),H("wfBudgetExceeded",($,B)=>{$.budgets={...$.budgets||{},onBudgetExceeded:B.trim()||void 0},F($)}),H("wfCtxPrefixFiles",($,B)=>{let k=B.split(/[\n,]/).map(D=>D.trim()).filter(Boolean).slice(0,5);$.contextPrefix={...$.contextPrefix||{},files:k},z($)}),H("wfCtxPrefixMaxBytes",($,B)=>{let k=B.trim()===""?void 0:Number(B);$.contextPrefix={...$.contextPrefix||{},maxBytes:k!==void 0&&Number.isFinite(k)?Math.floor(k):void 0},z($)}),e.querySelector("#wfCtxPrefixHint")?.addEventListener("change",$=>{let B=$.target.checked;u.onMutate(k=>{k.contextPrefix={...k.contextPrefix||{},includeMissingHint:B||void 0},z(k)})}),H("wfDefAdapter",($,B)=>{$.defaults={...$.defaults||{},adapter:B||void 0}}),H("wfDefVerifyPreset",($,B)=>{$.defaults={...$.defaults||{},verifyPreset:B||void 0}}),H("wfDefWorkspace",($,B)=>{$.defaults={...$.defaults||{},workspace:B||void 0}}),H("wfDefSession",($,B)=>{$.defaults={...$.defaults||{},session:B||void 0}}),i("wfDef",$=>$.defaults?.knowledge,($,B)=>{$.defaults={...$.defaults||{},knowledge:B}},u);let K=$=>{let B=$.trim();B&&u.onMutate(k=>{let D=[...k.defaults?.skills||[]];!D.includes(B)&&D.length<8&&D.push(B),k.defaults={...k.defaults||{},skills:D}})};e.querySelector('[data-add-skill="defaults"]')?.addEventListener("change",$=>{K($.target.value)}),e.querySelector('[data-add-custom-skill-btn="defaults"]')?.addEventListener("click",()=>{let $=e.querySelector('[data-add-custom-skill-input="defaults"]');$?.value.trim()&&K($.value)}),e.querySelectorAll('[data-rm-skill][data-skill-prefix="defaults"]').forEach($=>{$.onclick=()=>u.onMutate(B=>{B.defaults={...B.defaults||{},skills:(B.defaults?.skills||[]).filter(k=>k!==$.dataset.rmSkill)}})}),e.querySelector("#wfAddInputBtn")?.addEventListener("click",()=>{u.onMutate($=>{$.inputs=$.inputs||{};let B=Object.keys($.inputs).length+1;for(;$.inputs[`param_${B}`];)B++;$.inputs[`param_${B}`]={type:"string",required:!1,default:"",description:""}})}),e.querySelectorAll("[data-rm-input]").forEach($=>{$.onclick=()=>u.onMutate(B=>{B.inputs&&delete B.inputs[$.dataset.rmInput]})}),e.querySelectorAll("[data-input-name]").forEach($=>{let B=$.dataset.inputName,k=$.querySelector("[data-in-rename]");k&&(k.onchange=()=>{let D=k.value.trim();if(!D||D===B){k.value=B;return}if(!/^[a-zA-Z0-9][a-zA-Z0-9_-]{0,63}$/.test(D)){R("输入参数名仅支持字母、数字、下划线和短横线"),k.value=B;return}if(c.inputs&&c.inputs[D]!==void 0){R(`输入参数 '${D}' 已存在`),k.value=B;return}u.onMutate(y=>{if(!y.inputs||y.inputs[B]===void 0)return;let W={};for(let[l,p]of Object.entries(y.inputs))W[l===B?D:l]=p;y.inputs=W})}),$.querySelectorAll("[data-in-field]").forEach(D=>{D.onchange=()=>u.onMutate(y=>{y.inputs=y.inputs||{};let W={...y.inputs[B]||{type:"string"}},l=D.dataset.inField;l==="required"?W.required=D.checked:l==="default"?W.default=D.value===""?void 0:D.value:l==="type"?W.type=D.value:l==="description"&&(W.description=D.value.trim()||void 0),y.inputs[B]=W})})}),e.querySelector("#wfAddExitBtn")?.addEventListener("click",()=>{u.onMutate($=>{$.exits=[...$.exits||[]];let B=$.exits.length+1;for(;$.exits.includes(`exit_${B}`);)B++;$.exits.push(`exit_${B}`)})}),e.querySelectorAll("[data-rm-exit]").forEach($=>{$.onclick=()=>u.onMutate(B=>{B.exits=(B.exits||[]).filter(k=>k!==$.dataset.rmExit)})})},d=(u,c)=>{let{def:m,readOnly:f,skills:v,schema:A,subflows:N}=u,T=f?" disabled":"",L=wt(c.kind),E=u.danglingByStep[c.id]||[],S=A?.availableAdapters?.length?A.availableAdapters:(u.boardState?.adapters||[]).map(l=>l.name),O=A?.verifyPresets?.length?A.verifyPresets:u.boardState?.config?.verifyPresets||["default","affected","fast","docs-only"],I=A?.checkPresets||[],M=ot(c.verifyMode||c.mode||"test_queue")||"test_queue",P=ot(c.deliverMode||c.mode||"auto")||"auto",h=ot(c.publishMode||c.mode||"push_branch")||"push_branch",H=[...Object.keys(m.inputs||{}).map(l=>`{{inputs.${l}}}`),...(m.steps||[]).filter(l=>l.id!==c.id).slice(0,4).map(l=>`{{steps.${l.id}.summary}}`),"{{task.title}}","{{task.branch}}","{{run.storageDir}}","{{run.round}}","{{run.lastCheckpointId}}"],F=E.length>0?`<div class="banner banner-warn wf-dangling-banner"><div style="font-weight:600;margin-bottom:4px;">⚠ 跨流程粘贴产生 ${E.length} 条悬空出边</div>${E.map((l,p)=>`<div class="wf-dangling-row"><span><code>${a(l.edgeKind)}</code> 原→<code>${a(l.originalTarget)}</code></span><div class="action-bar">${!f&&l.suggestedTarget?`<button type="button" class="btn btn-primary btn-xs" data-dangling-connect="${p}">一键连向 ${a(l.suggestedTarget)}</button>`:""}${f?"":`<button type="button" class="btn btn-ghost btn-xs" data-dangling-dismiss="${p}">忽略</button>`}</div></div>`).join("")}</div>`:"",z=L==="agent"||L==="decision"?`<div class="wf-insp-row" style="margin-top:4px;">${qe("自动注入 Diff (includeDiff)","wfStepIncludeDiff",Oe([["","none (不注入)"],["round","round (本轮增量)"],["cumulative","cumulative (相对基线累计)"]],ot(c.includeDiff)),f)}${Je("Diff 上限字节","wfStepDiffMaxBytes",c.diffMaxBytes??"",f,{type:"number",min:1024,max:65536,ph:"默认 16384"})}</div>`:"",K="";if(L==="agent"){let l=c.outputs||[];K=`<div class="wf-insp-sec"><div class="wf-insp-sec-title">模型与执行环境</div><div id="wfStepTierHost"></div><div id="wfStepModelHost" style="margin-top:6px;"></div><div class="wf-insp-row" style="margin-top:6px;">${qe("Adapter","wfStepAdapter",Oe([["","继承"],...S.map(p=>[p,p])],c.adapter||""),f)}${qe("Workspace","wfStepWorkspace",Oe([["","继承"],["inherit","inherit"],["read_only","read_only"],["isolated","isolated"]],ot(c.workspace)),f)}${qe("Session","wfStepSession",Oe([["","继承"],["reuse","reuse"],["fresh","fresh"]],ot(c.session)),f)}</div><div class="field" style="margin-top:6px;"><span>挂载 Skills（支持 {{inputs.*}} 动态模板）</span>${mi(c.skills||[],v,f,"step")}</div>`+gi(c.knowledge,f,"wfStep")+z+'</div><div class="wf-insp-sec"><div class="wf-insp-sec-title">Prompt 提示词与变量芯片</div>'+(f?"":`<div class="wf-var-chips">${H.map(p=>`<button type="button" class="wf-var-chip mono" data-insert-var="${a(p)}">${a(p)}</button>`).join("")}</div>`)+`<textarea id="wfStepPrompt" rows="5" class="mono" style="font-size:11.5px;" placeholder="输入步骤执行提示词..."${T}>${a(c.prompt||"")}</textarea><div class="wf-insp-row">${qe("证据类型","wfStepEvidence",Oe(["","none","plan","review","code","walkthrough","artifact"].map(p=>[p,p||"默认"]),ot(c.evidenceKind)),f)}${qe("治理桥接","wfStepBridge",Oe(["","none","submit_plan","update_plan","record_review","record_parent_audit","record_lesson"].map(p=>[p,p||"无"]),ot(c.governanceBridge)),f)}</div><div class="wf-insp-subbox"><div class="wf-insp-sec-head"><span style="font-size:11.5px;font-weight:600;">声明产物 (outputs)</span>${f?"":'<button type="button" class="btn btn-xs" id="wfAddOutputBtn">+ 产物</button>'}</div>`+(l.map((p,w)=>`<div class="wf-insp-row" style="margin-top:4px;"><input type="text" class="mono" data-out-path="${w}" value="${a(p.path)}" placeholder="plan.md"${T}/><label class="checkbox-inline"><input type="checkbox" data-out-req="${w}"${p.required!==!1?" checked":""}${T}/>必填</label>${f?"":`<button type="button" class="btn btn-ghost btn-xs" data-out-rm="${w}">✕</button>`}</div>`).join("")||'<div class="text-faint" style="font-size:11px;">无显式声明产物</div>')+`</div></div><div class="wf-insp-sec"><div class="wf-insp-sec-title">确定性退出门禁 (exitConditions)</div><div class="wf-insp-row">${qe("匹配模式","wfExitMatch",Oe([["all","all (全部满足)"],["any","any (任一满足)"]],(c.exitConditions?.match||"all").toLowerCase()),f)}${Je("最大拒退","wfExitMaxRej",c.exitConditions?.maxRejections??3,f,{type:"number",min:1,max:10})}</div>${Xs(c.exitConditions?.checks||[],f,"exit")}</div>`}else if(L==="parallel"){let l=c.parallelBranches||[],p=ot(c.joinMode||"all")||"all";K=`<div class="wf-insp-sec"><div class="wf-insp-sec-head"><span class="wf-insp-sec-title">并行只读扇出 (parallel · ${l.length}/6)</span>${!f&&l.length<6?'<button type="button" class="btn btn-xs" id="wfAddParallelBranchBtn">+ 分支</button>':""}</div><div class="banner banner-info" style="font-size:11px;margin:0;">所有并行分支强制以 <code>read_only</code> + <code>fresh</code> 独立会话执行；可通过 <code>steps.${a(c.id)}/&lt;branchId&gt;.*</code> 引用分支结果。</div>`+qe("汇合策略 (joinMode)","wfParallelJoinMode",Oe([["all","all (等待全部完成)"],["fail_fast","fail_fast (遇失败立即中止其余)"]],p),f)+'<div class="wf-kv-list" style="margin-top:4px;">'+(l.length===0?'<div class="text-faint" style="font-size:11px;">至少需要 1 个并行分支</div>':l.map((w,U)=>`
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
                    <label class="field"><span>includeDiff</span><select data-pb-field="includeDiff" data-pb-idx="${U}"${T}>${Oe([["","继承/none"],["none","none"],["round","round"],["cumulative","cumulative"]],ot(w.includeDiff))}</select></label>
                    <label class="field"><span>diffMaxBytes</span><input type="number" min="1024" max="65536" data-pb-field="diffMaxBytes" data-pb-idx="${U}" value="${a(w.diffMaxBytes!=null?String(w.diffMaxBytes):"")}" placeholder="16384"${T}/></label>
                  </div>
                  <div class="wf-insp-row">
                    <label class="field"><span>证据类型</span><select data-pb-field="evidenceKind" data-pb-idx="${U}"${T}>${Oe(["","none","plan","review","code","walkthrough","artifact"].map(V=>[V,V||"默认"]),ot(w.evidenceKind))}</select></label>
                    <label class="field"><span>治理桥接</span><select data-pb-field="governanceBridge" data-pb-idx="${U}"${T}>${Oe(["","none","submit_plan","update_plan","record_review","record_parent_audit","record_lesson"].map(V=>[V,V||"无"]),ot(w.governanceBridge))}</select></label>
                  </div>
                  <label class="field"><span>Skills（逗号分隔，支持 {{inputs.*}}）</span><input type="text" class="mono" data-pb-field="skills" data-pb-idx="${U}" value="${a((w.skills||[]).join(", "))}" placeholder="可选"${T}/></label>
                  <label class="field"><span>声明产物路径（逗号分隔）</span><input type="text" class="mono" data-pb-field="outputs" data-pb-idx="${U}" value="${a((w.outputs||[]).map(V=>V.path).join(", "))}" placeholder="review-a.md"${T}/></label>
                  <label class="field"><span>分支提示词 (prompt)</span><textarea rows="3" class="mono" style="font-size:11px;" data-pb-field="prompt" data-pb-idx="${U}" placeholder="输入该并行分支的独立审阅/分析指令..."${T}>${a(w.prompt||"")}</textarea></label>
                  <div class="wf-insp-subbox">
                    <span style="font-size:11px;font-weight:600;">分支退出门禁 (exitConditions)</span>
                    ${Xs(w.exitConditions?.checks||[],f,`pb_exit_${U}`)}
                  </div>
                </div>
              </details>
            `).join(""))+"</div></div>"}else if(L==="approval")K=`<div class="wf-insp-sec"><div class="wf-insp-sec-title">人工审批配置</div><label class="field"><span>审批提示说明</span><textarea id="wfStepPrompt" rows="3"${T}>${a(c.prompt||"")}</textarea></label>${Je("关联产物路径（逗号分隔）","wfStepArtifacts",(c.artifactPaths||[]).join(", "),f,{cls:"mono",ph:"plan.md, review.md"})}<label class="checkbox-inline"><input id="wfStepReqNote" type="checkbox"${c.requireNoteOnReject?" checked":""}${T}/>驳回时必须填写原因说明</label></div>`;else if(L==="verify"){let l=c.checks?.length?c.checks:c.check?.checks||[],p=[["","— 选择预设 —"],...I.map(w=>[w.name,w.description?`${w.name} · ${w.description}`:w.name])];c.checkPreset&&!I.some(w=>w.name===c.checkPreset)&&p.push([c.checkPreset,c.checkPreset]),K='<div class="wf-insp-sec"><div class="wf-insp-sec-title">服务端验证配置 (verify)</div>'+qe("验证模式 (mode)","wfVerifyMode",Oe([["test_queue","test_queue (托管测试队列)"],["check_preset","check_preset (受信任预设)"],["check","check (确定性门禁)"],["command","command (自定义命令 · 需授信)"]],M),f)+(M==="command"?'<div class="banner banner-warn" style="font-size:11px;">MCP 通道禁止保存 verify(command)，建议使用 check_preset 或在 Web 看板授信保存。</div>':"")+(M==="test_queue"?`<div class="wf-insp-row">${qe("VerifyPreset","wfStepVerifyPreset",Oe([["","默认"],...O.map(w=>[w,w])],c.verifyPreset||""),f)}${Je("Filter","wfStepFilter",c.filter||"",f,{cls:"mono"})}</div>`:"")+(M==="check_preset"?qe("CheckPreset","wfStepCheckPreset",Oe(p,c.checkPreset||""),f):"")+(M==="check"?`${qe("匹配模式","wfVerifyMatch",Oe([["all","all"],["any","any"]],(c.match||c.check?.match||"all").toLowerCase()),f)}${Xs(l,f,"verify")}`:"")+(M==="command"?`${Je("命令 (command)","wfStepCommand",c.command||"",f,{cls:"mono"})}<div class="wf-insp-row">${Je("工作目录","wfStepWorkDir",c.workingDirectory||"",f,{cls:"mono"})}${Je("超时(秒)","wfStepTimeout",c.timeoutSeconds??300,f,{type:"number",min:5,max:3600})}</div>`:"")+"</div>"}else if(L==="decision"){let l=c.branches||[];K=`<div class="wf-insp-sec"><div class="wf-insp-sec-head"><span class="wf-insp-sec-title">决策分支 (branches)</span>${f?"":'<button type="button" class="btn btn-xs" id="wfAddBranchBtn">+ 分支</button>'}</div><label class="field"><span>决策说明</span><textarea id="wfStepPrompt" rows="2"${T}>${a(c.prompt||"")}</textarea></label>`+z+'<div class="wf-kv-list">'+(l.map((p,w)=>`<div class="wf-kv-card"><div class="wf-insp-row"><input type="text" class="mono" data-br-field="name" data-br-idx="${w}" value="${a(p.name)}" placeholder="分支名"${T}/><select data-br-field="role" data-br-idx="${w}"${T}>${Oe([["pass","pass"],["fail","fail"],["escalate","escalate"]],(p.role||"pass").toLowerCase())}</select>${f?"":`<button type="button" class="btn btn-ghost btn-xs" data-br-rm="${w}">✕</button>`}</div><div class="wf-insp-row"><select data-br-field="target" data-br-idx="${w}"${T}>${Ct(m,p.target,c.id)}</select></div><div class="wf-insp-row"><label class="checkbox-inline"><input type="checkbox" data-br-field="countsTowardLoop" data-br-idx="${w}"${p.countsTowardLoop??p.role?.toLowerCase()==="fail"?" checked":""}${T}/>计入循环</label><label class="checkbox-inline"><input type="checkbox" data-br-field="startsNewRound" data-br-idx="${w}"${p.startsNewRound?" checked":""}${T}/>开启新轮次 (startsNewRound)</label></div></div>`).join("")||'<div class="text-faint" style="font-size:11px;">暂无分支</div>')+"</div></div>"}else if(L==="publish")K=`<div class="wf-insp-sec"><div class="wf-insp-sec-title">分阶段分支交付 (publish · 非终态)</div>${qe("发布模式","wfPublishMode",Oe([["push_branch","push_branch (推任务分支)"],["merge_branch","merge_branch (合入目标分支并推)"]],h),f)}<div class="wf-insp-row">${Je("目标分支","wfStepTargetBranch",c.targetBranch||"",f,{cls:"mono",ph:"dev / {{inputs.stageBranch}}"})}${Je("远端分支","wfStepRemoteBranch",c.remoteBranch||"",f,{cls:"mono"})}</div></div>`;else if(L==="deliver")K=`<div class="wf-insp-sec"><div class="wf-insp-sec-title">终态交付配置 (deliver)</div>${qe("交付模式","wfDeliverMode",Oe([["auto","auto"],["merge_queue","merge_queue"],["branch_only","branch_only"],["complete","complete"]],P),f)}<div class="wf-insp-row">${Je("目标分支","wfStepTargetBranch",c.targetBranch||"",f,{cls:"mono",ph:"默认主干"})}${Je("Walkthrough","wfStepWalkthrough",c.walkthroughPath||"",f,{cls:"mono"})}</div><label class="checkbox-inline"><input id="wfStepPushBranch" type="checkbox"${c.pushBranch?" checked":""}${T}/>自动推送分支 (pushBranch)</label><label class="field"><span>总结模板</span><textarea id="wfStepSummaryTpl" rows="2"${T}>${a(c.summaryTemplate||"")}</textarea></label></div>`;else if(L==="subflow"){let l=[["","— 选择子流程 —"],...N.map(w=>[w.canonicalRef,`${w.name||w.bareId} (${w.canonicalRef})`])];c.uses&&!N.some(w=>w.canonicalRef===c.uses||w.bareId===c.uses)&&l.push([c.uses,c.uses]);let p=Object.entries(c.exits||{});K=`<div class="wf-insp-sec"><div class="wf-insp-sec-title">子流程调用 (subflow)</div>${qe("引用子流程 (uses)","wfStepUses",Oe(l,c.uses||""),f)}<div class="wf-insp-sec-head" style="margin-top:6px;"><span style="font-size:11.5px;font-weight:600;">出口映射 (exits)</span>${f?"":'<button type="button" class="btn btn-xs" id="wfAddSfExitBtn">+ 映射</button>'}</div>${p.map(([w,U])=>`<div class="wf-insp-row" style="margin-top:4px;"><input type="text" class="mono" data-sf-exit-rename="${a(w)}" value="${a(w)}" style="max-width:96px;"${T}/><select data-sf-exit="${a(w)}"${T}>${Ct(m,U,c.id)}</select>${f?"":`<button type="button" class="btn btn-ghost btn-xs" data-sf-exit-rm="${a(w)}">✕</button>`}</div>`).join("")||'<div class="text-faint" style="font-size:11px;">尚未配置出口映射</div>'}</div>`}let $=L!=="subflow"?`<div class="wf-insp-sec"><div class="wf-insp-sec-title">检查点与宿主资源锁 (checkpoint / resourceLock)</div><div class="wf-insp-row">${qe("检查点 (checkpoint)","wfStepCheckpoint",Oe([["","none (不保存)"],["before","before (步前)"],["after","after (步后)"],["both","both (步前后)"]],ot(c.checkpoint)),f)}${Je("检查点标签","wfStepCheckpointLabel",c.checkpointLabel||"",f,{cls:"mono",ph:"可选，如 round-{{run.round}}"})}</div>`+Je("宿主互斥资源锁 (resourceLock)","wfStepResourceLock",c.resourceLock||"",f,{cls:"mono",ph:"如 gpu-0 或 {{inputs.benchLock}}"})+"</div>":"",B="";if(L==="agent"||L==="parallel"?B=qe("下一步 (next)","",Ct(m,c.next,c.id),f,'data-edge-field="next"'):L==="approval"?B=`<div class="wf-insp-row">${qe("批准 (onApprove)","",Ct(m,c.onApprove,c.id),f,'data-edge-field="onApprove"')}${qe("驳回 (onReject)","",Ct(m,c.onReject,c.id),f,'data-edge-field="onReject"')}</div>`:L==="verify"||L==="publish"?B=`<div class="wf-insp-row">${qe("通过 (onPass)","",Ct(m,c.onPass,c.id),f,'data-edge-field="onPass"')}${qe("失败 (onFail)","",Ct(m,c.onFail,c.id),f,'data-edge-field="onFail"')}</div>`:L==="deliver"&&(B=qe("合入失败 (onMergeFail)","",Ct(m,c.onMergeFail,c.id),f,'data-edge-field="onMergeFail"')),e.innerHTML=`<div class="wf-insp-head"><div style="min-width:0;display:flex;align-items:center;gap:6px;"><strong style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${a(c.title||c.id)}</strong><span class="tag">${a(L)}</span></div><div class="action-bar"><button type="button" class="btn btn-xs" id="wfStepCopyBtn">复制</button>${f?"":'<button type="button" class="btn btn-danger btn-xs" id="wfStepDelBtn">删除</button>'}${u.onCloseSheet?'<button type="button" class="btn btn-xs wf-sheet-back-btn" id="wfInspBackBtn">← 返回画布</button>':""}</div></div><div class="wf-insp-body">${F}<div class="wf-insp-sec"><div class="wf-insp-sec-title">步骤标识与类型</div><div class="wf-insp-row">${Je("步骤 ID（级联重命名）","wfStepId",c.id,f,{cls:"mono"})}${qe("类型","wfStepKind",Oe(["agent","parallel","approval","verify","decision","publish","deliver","subflow"].map(l=>[l,l]),L),f)}</div><div class="wf-insp-row">${Je("显示标题","wfStepTitle",c.title||"",f,{ph:"步骤标题"})}${Je("条件跳过 (when)","wfStepWhen",c.when||"",f,{cls:"mono",ph:"inputs.skip != 'true'"})}</div></div>`+K+$+`<div class="wf-insp-sec"><div class="wf-insp-sec-title">连线与循环上限</div>${B}<div class="wf-insp-row" style="margin-top:4px;">${Je("最大循环","wfStepMaxIter",c.maxIterations??"",f,{type:"number",min:1,max:50,ph:"无限制"})}${qe("超限逃逸","",Ct(m,c.onMaxIterations,c.id),f,'data-edge-field="onMaxIterations"')}</div></div></div>`,e.querySelector("#wfStepCopyBtn")?.addEventListener("click",()=>u.onCopySelection()),e.querySelector("#wfStepDelBtn")?.addEventListener("click",()=>u.onDeleteSelection()),e.querySelector("#wfInspBackBtn")?.addEventListener("click",()=>u.onCloseSheet?.()),e.querySelectorAll("[data-dangling-connect]").forEach(l=>{l.onclick=()=>{let p=E[Number(l.dataset.danglingConnect)];p?.suggestedTarget&&u.onResolveDangling(c.id,p,p.suggestedTarget)}}),e.querySelectorAll("[data-dangling-dismiss]").forEach(l=>{l.onclick=()=>u.onDismissDangling(c.id,Number(l.dataset.danglingDismiss))}),L==="agent"&&o(e.querySelector("#wfStepTierHost"),e.querySelector("#wfStepModelHost"),c.adapter||m.defaults?.adapter||"",c.model||"",u,l=>{u.onMutate(p=>{let w=p.steps.find(U=>U.id===c.id);w&&(w.model=l)})}),f)return;let k=l=>{u.onMutate(p=>{let w=p.steps.find(U=>U.id===c.id);w&&l(w)})},D=e.querySelector("#wfStepId");D&&(D.onchange=()=>{let l=D.value.trim();if(!(!l||l===c.id)){if(!/^[a-zA-Z0-9][a-zA-Z0-9_-]{0,63}$/.test(l)){R("步骤 ID 仅支持字母、数字、下划线和短横线"),D.value=c.id;return}if(m.steps.some(p=>p.id===l)){R(`步骤 ID '${l}' 已存在`),D.value=c.id;return}u.onMutate(p=>{let w=pi(p,c.id,l);p.entry=w.entry,p.budgets=w.budgets,p.steps=w.steps}),u.onSelectSteps([l])}});let y=(l,p)=>{let w=e.querySelector(`#${l}`);w&&(w.onchange=()=>k(U=>p(U,w.value)))};y("wfStepKind",(l,p)=>{l.kind=p,l.mode=void 0,l.verifyMode=void 0,l.deliverMode=void 0,l.publishMode=void 0,p==="verify"?l.mode="test_queue":p==="deliver"?l.mode="auto":p==="publish"?l.mode="push_branch":p==="parallel"&&(l.joinMode=l.joinMode||"all",(!l.parallelBranches||l.parallelBranches.length===0)&&(l.parallelBranches=[{id:"reviewer_a",title:"独立评审 A",workspace:"read_only",session:"fresh",prompt:"请独立审查当前变更。"},{id:"reviewer_b",title:"独立评审 B",workspace:"read_only",session:"fresh",prompt:"请从独立视角审查当前变更。"}]))}),y("wfStepTitle",(l,p)=>{l.title=p.trim()||void 0}),y("wfStepWhen",(l,p)=>{l.when=p.trim()||void 0}),y("wfStepAdapter",(l,p)=>{l.adapter=p||void 0}),y("wfStepWorkspace",(l,p)=>{l.workspace=p||void 0}),y("wfStepSession",(l,p)=>{l.session=p||void 0}),y("wfStepPrompt",(l,p)=>{l.prompt=p||void 0}),y("wfStepEvidence",(l,p)=>{l.evidenceKind=p||void 0}),y("wfStepBridge",(l,p)=>{l.governanceBridge=p||void 0}),y("wfStepCheckpoint",(l,p)=>{l.checkpoint=p||void 0}),y("wfStepCheckpointLabel",(l,p)=>{l.checkpointLabel=p.trim()||void 0}),y("wfStepIncludeDiff",(l,p)=>{l.includeDiff=p||void 0}),y("wfStepDiffMaxBytes",(l,p)=>{let w=p.trim()===""?void 0:Number(p);l.diffMaxBytes=w!==void 0&&Number.isFinite(w)&&w>=1024?Math.floor(w):void 0}),y("wfStepResourceLock",(l,p)=>{l.resourceLock=p.trim()||void 0}),y("wfParallelJoinMode",(l,p)=>{l.joinMode=p||"all"}),y("wfStepArtifacts",(l,p)=>{l.artifactPaths=p.split(",").map(w=>w.trim()).filter(Boolean)}),y("wfVerifyMode",(l,p)=>{l.mode=p,l.verifyMode=void 0}),y("wfStepVerifyPreset",(l,p)=>{l.verifyPreset=p||void 0}),y("wfStepFilter",(l,p)=>{l.filter=p.trim()||void 0}),y("wfStepCheckPreset",(l,p)=>{l.checkPreset=p||void 0}),y("wfVerifyMatch",(l,p)=>{l.match=p}),y("wfStepCommand",(l,p)=>{l.command=p.trim()||void 0}),y("wfStepWorkDir",(l,p)=>{l.workingDirectory=p.trim()||void 0}),y("wfStepTimeout",(l,p)=>{l.timeoutSeconds=Number(p)||void 0}),y("wfPublishMode",(l,p)=>{l.mode=p,l.publishMode=void 0}),y("wfDeliverMode",(l,p)=>{l.mode=p,l.deliverMode=void 0}),y("wfStepTargetBranch",(l,p)=>{l.targetBranch=p.trim()||void 0}),y("wfStepRemoteBranch",(l,p)=>{l.remoteBranch=p.trim()||void 0}),y("wfStepWalkthrough",(l,p)=>{l.walkthroughPath=p.trim()||void 0}),y("wfStepSummaryTpl",(l,p)=>{l.summaryTemplate=p||void 0}),y("wfStepUses",(l,p)=>{l.uses=p||void 0}),y("wfStepMaxIter",(l,p)=>{let w=Number(p);l.maxIterations=Number.isFinite(w)&&w>=1?w:void 0}),y("wfExitMatch",(l,p)=>{l.exitConditions={...l.exitConditions||{},match:p}}),y("wfExitMaxRej",(l,p)=>{l.exitConditions={...l.exitConditions||{},maxRejections:Number(p)||3}}),e.querySelector("#wfStepReqNote")?.addEventListener("change",l=>k(p=>{p.requireNoteOnReject=l.target.checked})),e.querySelector("#wfStepPushBranch")?.addEventListener("change",l=>k(p=>{p.pushBranch=l.target.checked})),e.querySelectorAll("[data-insert-var]").forEach(l=>{l.onclick=()=>{let p=e.querySelector("#wfStepPrompt"),w=l.dataset.insertVar||"";if(!p||!w)return;let U=p.selectionStart??p.value.length,V=p.selectionEnd??p.value.length;p.value=p.value.slice(0,U)+w+p.value.slice(V),p.focus(),p.setSelectionRange(U+w.length,U+w.length),k(b=>{b.prompt=p.value})}});let W=l=>{let p=l.trim();p&&k(w=>{let U=[...w.skills||[]];!U.includes(p)&&U.length<8&&U.push(p),w.skills=U})};e.querySelector('[data-add-skill="step"]')?.addEventListener("change",l=>{W(l.target.value)}),e.querySelector('[data-add-custom-skill-btn="step"]')?.addEventListener("click",()=>{let l=e.querySelector('[data-add-custom-skill-input="step"]');l?.value.trim()&&W(l.value)}),e.querySelectorAll('[data-rm-skill][data-skill-prefix="step"]').forEach(l=>{l.onclick=()=>k(p=>{p.skills=(p.skills||[]).filter(w=>w!==l.dataset.rmSkill)})}),L==="agent"&&i("wfStep",l=>l.steps.find(p=>p.id===c.id)?.knowledge,(l,p)=>{let w=l.steps.find(U=>U.id===c.id);w&&(w.knowledge=p)},u),L==="parallel"&&(e.querySelector("#wfAddParallelBranchBtn")?.addEventListener("click",()=>k(l=>{let p=[...l.parallelBranches||[]];if(p.length>=6)return;let w=p.length+1;for(;p.some(U=>U.id===`branch_${w}`);)w++;p.push({id:`branch_${w}`,title:`并行分支 ${w}`,workspace:"read_only",session:"fresh",prompt:"请独立完成分析并汇报结果。"}),l.parallelBranches=p})),e.querySelectorAll("[data-pb-rm]").forEach(l=>{l.onclick=p=>{p.preventDefault(),p.stopPropagation();let w=Number(l.dataset.pbRm);k(U=>{U.parallelBranches=(U.parallelBranches||[]).filter((V,b)=>b!==w)})}}),e.querySelectorAll("[data-pb-field]").forEach(l=>{l.onchange=()=>{let p=Number(l.dataset.pbIdx),w=l.dataset.pbField,U=l.value;k(V=>{let b=[...V.parallelBranches||[]],C=b[p];if(C){if(w==="id"){let x=U.trim();if(!x||!/^[a-zA-Z0-9][a-zA-Z0-9_-]{0,63}$/.test(x)){R("分支 ID 仅支持字母、数字、下划线和短横线"),l.value=C.id;return}if(b.some((_,Q)=>Q!==p&&_.id===x)){R(`并行分支 ID '${x}' 已存在`),l.value=C.id;return}C.id=x}else if(w==="diffMaxBytes"){let x=U.trim()===""?void 0:Number(U);C.diffMaxBytes=x!==void 0&&Number.isFinite(x)&&x>=1024?Math.floor(x):void 0}else w==="skills"?C.skills=U.split(",").map(x=>x.trim()).filter(Boolean).slice(0,8):w==="outputs"?C.outputs=U.split(",").map(x=>x.trim()).filter(Boolean).map(x=>({path:x,required:!0})):w==="prompt"?C.prompt=U||void 0:C[w]=U.trim()||void 0;V.parallelBranches=b}})}}),(c.parallelBranches||[]).forEach((l,p)=>{s(e,`pb_exit_${p}`,w=>w.steps.find(U=>U.id===c.id)?.parallelBranches?.[p]?.exitConditions?.checks||[],(w,U)=>{let V=w.steps.find(b=>b.id===c.id)?.parallelBranches?.[p];V&&(V.exitConditions=U.length>0?{...V.exitConditions||{},checks:U}:void 0)},u)})),e.querySelector("#wfAddOutputBtn")?.addEventListener("click",()=>k(l=>{l.outputs=[...l.outputs||[],{path:"artifact.md",required:!0}]})),e.querySelectorAll("[data-out-path]").forEach(l=>{l.onchange=()=>k(p=>{p.outputs?.[Number(l.dataset.outPath)]&&(p.outputs[Number(l.dataset.outPath)].path=l.value.trim())})}),e.querySelectorAll("[data-out-req]").forEach(l=>{l.onchange=()=>k(p=>{p.outputs?.[Number(l.dataset.outReq)]&&(p.outputs[Number(l.dataset.outReq)].required=l.checked)})}),e.querySelectorAll("[data-out-rm]").forEach(l=>{l.onclick=()=>k(p=>{p.outputs=(p.outputs||[]).filter((w,U)=>U!==Number(l.dataset.outRm))})}),s(e,"exit",l=>l.steps.find(p=>p.id===c.id)?.exitConditions?.checks||[],(l,p)=>{let w=l.steps.find(U=>U.id===c.id);w&&(w.exitConditions=p.length>0?{...w.exitConditions||{},checks:p}:void 0)},u),s(e,"verify",l=>{let p=l.steps.find(w=>w.id===c.id);return p?.checks?.length?p.checks:p?.check?.checks||[]},(l,p)=>{let w=l.steps.find(U=>U.id===c.id);w&&(w.checks=p,w.check=void 0)},u),e.querySelector("#wfAddBranchBtn")?.addEventListener("click",()=>k(l=>{l.branches=[...l.branches||[],{name:`branch_${(l.branches?.length||0)+1}`,target:"",role:"pass"}]})),e.querySelectorAll("[data-br-rm]").forEach(l=>{l.onclick=()=>k(p=>{p.branches=(p.branches||[]).filter((w,U)=>U!==Number(l.dataset.brRm))})}),e.querySelectorAll("[data-br-field]").forEach(l=>{l.onchange=()=>k(p=>{let w=p.branches?.[Number(l.dataset.brIdx)];if(!w)return;let U=l.dataset.brField;U==="countsTowardLoop"?w.countsTowardLoop=l.checked:U==="startsNewRound"?w.startsNewRound=l.checked||void 0:U==="name"?w.name=l.value.trim():U==="role"?w.role=l.value:U==="target"&&(w.target=l.value)})}),e.querySelector("#wfAddSfExitBtn")?.addEventListener("click",()=>k(l=>{l.exits={...l.exits||{}};let p=Object.keys(l.exits).length+1,w=p===1?"done":`exit_${p}`;for(;l.exits[w]!==void 0;)p++,w=`exit_${p}`;l.exits[w]=""})),e.querySelectorAll("[data-sf-exit-rename]").forEach(l=>{l.onchange=()=>{let p=l.dataset.sfExitRename,w=l.value.trim();if(!w||w===p){l.value=p;return}if(!/^[a-zA-Z0-9][a-zA-Z0-9_-]{0,63}$/.test(w)){R("出口名仅支持字母、数字、下划线和短横线"),l.value=p;return}if(c.exits&&c.exits[w]!==void 0){R(`出口 '${w}' 已存在`),l.value=p;return}k(U=>{if(!U.exits||U.exits[p]===void 0)return;let V={};for(let[b,C]of Object.entries(U.exits))V[b===p?w:b]=C;U.exits=V})}}),e.querySelectorAll("[data-sf-exit]").forEach(l=>{l.onchange=()=>k(p=>{p.exits={...p.exits||{},[l.dataset.sfExit]:l.value}})}),e.querySelectorAll("[data-sf-exit-rm]").forEach(l=>{l.onclick=()=>k(p=>{p.exits&&delete p.exits[l.dataset.sfExitRm]})}),e.querySelectorAll("[data-edge-field]").forEach(l=>{l.onchange=()=>k(p=>{p[l.dataset.edgeField]=l.value||void 0})})},g=u=>{let{def:c,selectedStepIds:m,readOnly:f,skills:v}=u,A=new Set(m),N=(c.steps||[]).filter(L=>A.has(L.id)),T=N.filter(L=>wt(L.kind)==="agent").length;e.innerHTML=`<div class="wf-insp-head"><strong>已多选 ${N.length} 个节点</strong>${u.onCloseSheet?'<button type="button" class="btn btn-xs wf-sheet-back-btn" id="wfInspBackBtn">← 返回画布</button>':""}</div><div class="wf-insp-body"><div class="wf-skill-chips">${N.map(L=>`<span class="tag mono">${a(L.id)}</span>`).join("")}</div><div class="wf-insp-sec"><div class="wf-insp-sec-title">批量操作</div><div class="action-bar" style="flex-wrap:wrap;"><button type="button" class="btn btn-primary btn-sm" id="wfMultiCopyBtn">📋 复制 (${N.length})</button><button type="button" class="btn btn-sm" id="wfMultiSubflowBtn">⧉ 另存子流程</button>${f?"":'<button type="button" class="btn btn-danger btn-sm" id="wfMultiDelBtn">删除选中</button>'}</div></div>`+(!f&&T>0?`<div class="wf-insp-sec"><div class="wf-insp-sec-title">批量模型档位 (${T} Agent)</div><div class="action-bar" style="flex-wrap:wrap;"><button type="button" class="btn btn-xs" data-batch-tier="pro">Pro</button><button type="button" class="btn btn-xs" data-batch-tier="flash">Flash</button><button type="button" class="btn btn-xs" data-batch-tier="lite">Lite</button><button type="button" class="btn btn-ghost btn-xs" data-batch-tier="">清除</button></div></div><div class="wf-insp-sec"><div class="wf-insp-sec-title">批量追加 Skill</div><select id="wfBatchAddSkill" class="wf-mini-select"><option value="">选择 Skill…</option>${v.map(L=>`<option value="${a(L.canonicalRef)}">[${a(L.layer)}] ${a(L.name||L.bareId)}</option>`).join("")}</select></div>`:"")+"</div>",e.querySelector("#wfInspBackBtn")?.addEventListener("click",()=>u.onCloseSheet?.()),e.querySelector("#wfMultiCopyBtn")?.addEventListener("click",()=>u.onCopySelection()),e.querySelector("#wfMultiSubflowBtn")?.addEventListener("click",()=>u.onSaveAsSubflow()),e.querySelector("#wfMultiDelBtn")?.addEventListener("click",()=>u.onDeleteSelection()),e.querySelectorAll("[data-batch-tier]").forEach(L=>{L.onclick=()=>{let E=L.dataset.batchTier||void 0;u.onMutate(S=>{for(let O of S.steps)A.has(O.id)&&wt(O.kind)==="agent"&&(O.model=E)}),R(`已批量设置 ${T} 个节点模型档位`)}}),e.querySelector("#wfBatchAddSkill")?.addEventListener("change",L=>{let E=L.target.value;E&&(u.onMutate(S=>{for(let O of S.steps)if(A.has(O.id)&&wt(O.kind)==="agent"){let I=[...O.skills||[]];!I.includes(E)&&I.length<8&&I.push(E),O.skills=I}}),R(`已向 ${T} 个节点追加 Skill`))})};return{render(u){if(n(),u.selectedStepIds.length>1)g(u);else if(u.selectedStepIds.length===1){let c=(u.def.steps||[]).find(m=>m.id===u.selectedStepIds[0]);c?d(u,c):r(u)}else r(u)},destroy(){n()}}}function vi(e){return e==="Repo"?'<span class="tag tag-branch">Repo</span>':e==="Global"?'<span class="tag tag-plan">Global</span>':'<span class="tag">Builtin</span>'}function yi(e,t,n={}){let{state:s}=e,o=null,i=null,r=null,d=null,g=null,u=()=>!!(o&&o.querySelector(".wf-studio")),c=()=>{if(!o)return;let h=o.querySelector("#wfStudioList");if(!h)return;let H=s.searchQuery.trim().toLowerCase(),F=s.workflows.filter(z=>!s.includeShadowed&&z.shadowedBy||s.layerFilter&&z.layer!==s.layerFilter||s.kindFilter&&z.kind!==s.kindFilter?!1:H?`${z.canonicalRef} ${z.bareId} ${z.name} ${z.description}`.toLowerCase().includes(H):!0);if(F.length===0){h.innerHTML='<div class="empty-col" style="padding:16px;">未匹配到工作流模板</div>';return}h.innerHTML=F.map(z=>`
        <button type="button" class="wf-lib-item ${s.selectedRef===z.canonicalRef&&!s.isNewDraft?"is-selected":""}" data-studio-ref="${a(z.canonicalRef)}">
          <div class="wf-lib-item-top">
            <strong class="wf-lib-item-name">${a(z.name||z.bareId)}</strong>
            ${vi(z.layer)}
          </div>
          <div class="wf-lib-item-ref mono">${a(z.canonicalRef)}</div>
          <div class="wf-lib-item-badges">
            <span class="tag">${z.kind==="Subflow"?"子流程":"主流程"}</span>
            ${z.isReadOnly?'<span class="tag">只读</span>':""}
            ${z.hasCommandVerify?'<span class="tag tag-warn">command</span>':""}
            ${z.shadowedBy?`<span class="tag tag-warn">被 ${a(z.shadowedBy)} 遮蔽</span>`:""}
          </div>
        </button>
      `).join(""),h.querySelectorAll("[data-studio-ref]").forEach(z=>{z.onclick=()=>{let K=z.dataset.studioRef;K&&e.loadWorkflowByRef(K)}})},m=()=>{if(!o)return;let h=o.querySelector("#wfClipboardTray");if(!h)return;let H=jn();if(!H){h.classList.add("hidden"),h.innerHTML="";return}let F=s.selectedStepIds.length===1;h.classList.remove("hidden"),h.innerHTML=`
      <span class="wf-clip-info">📋 已复制 <strong>${H.steps.length}</strong> 个节点 <span class="text-muted mono">(${a(H.sourceWorkflowRef)})</span></span>
      <div class="action-bar" style="gap:4px;">
        <button type="button" class="btn btn-primary btn-xs" id="wfClipPasteBtn" title="智能粘贴到当前工作流 (Ctrl+V)">粘贴 Ctrl+V</button>
        ${F?`<button type="button" class="btn btn-xs" id="wfClipPasteAfterBtn" title="接在所选节点 ${a(s.selectedStepIds[0])} 后粘贴">接在选中后</button>`:""}
        <button type="button" class="btn btn-ghost btn-xs" id="wfClipClearBtn" title="清空节点剪贴板">✕</button>
      </div>
    `,h.querySelector("#wfClipPasteBtn")?.addEventListener("click",()=>{e.handleSmartPaste(!1)}),h.querySelector("#wfClipPasteAfterBtn")?.addEventListener("click",()=>{e.handleSmartPaste(!0)}),h.querySelector("#wfClipClearBtn")?.addEventListener("click",()=>{ri()})},f=()=>{if(!o)return;let h=o.querySelector("#wfDiskConflictBanner");if(h){if(!s.diskConflictSha){h.classList.add("hidden"),h.innerHTML="";return}h.classList.remove("hidden"),h.innerHTML=`
      <span>⚠ 磁盘版本已更新${s.isDirty?"（当前草稿有未保存修改）":""} · 请选择处理方式：</span>
      <div class="action-bar" style="gap:5px;">
        <button type="button" class="btn btn-sm" id="wfReloadDiskBtn">重新加载</button>
        ${s.isDirty?'<button type="button" class="btn btn-warn btn-sm" id="wfForceOverwriteBtn">强制覆盖保存</button>':""}
        <button type="button" class="btn btn-ghost btn-sm" id="wfIgnoreDiskBtn">忽略</button>
      </div>
    `,h.querySelector("#wfReloadDiskBtn")?.addEventListener("click",()=>{s.selectedRef&&e.loadWorkflowByRef(s.selectedRef,!0)}),h.querySelector("#wfForceOverwriteBtn")?.addEventListener("click",()=>{e.handleSaveWorkflow(!0)}),h.querySelector("#wfIgnoreDiskBtn")?.addEventListener("click",()=>{s.diskConflictIgnoredSha=s.diskConflictSha,s.diskConflictSha=null,f()})}},v=()=>{if(!o)return;let h=o.querySelector("#wfStudioDiagBar");if(!h)return;if(s.diagnostics.length===0){h.classList.add("hidden"),h.innerHTML="";return}let H=s.diagnostics.filter(F=>!F.isWarning).length;h.classList.remove("hidden"),h.innerHTML=`
      <div class="wf-diag-chips">
        ${s.diagnostics.slice(0,6).map(F=>`
          <button type="button" class="wf-diag-chip ${F.isWarning?"is-warn":"is-err"}" data-diag-step="${a(F.stepId||"")}" title="${a(F.message)}">
            ${F.isWarning?"⚠":"✕"} [${a(F.code)}] ${F.stepId?`${a(F.stepId)}: `:""}${a(F.message)}
          </button>
        `).join("")}
        ${s.diagnostics.length>6?`<span class="text-muted" style="font-size:11px;">+${s.diagnostics.length-6} 条诊断</span>`:""}
      </div>
      <span class="text-faint" style="font-size:11px;white-space:nowrap;">${H>0?`${H} 错误`:"仅警告"}</span>
    `,h.querySelectorAll("[data-diag-step]").forEach(F=>{F.onclick=()=>{let z=F.dataset.diagStep?.split("/")[0];!z||!s.draftDef||s.draftDef.steps.some(K=>K.id===z)&&(s.selectedStepIds=[z],s.activePane="canvas",O(!1),i?.centerOnNodes([z]))}})},A=()=>{if(!o)return;let h=o.querySelector("#wfStudioTitle"),H=o.querySelector("#wfStudioMeta");h&&(h.innerHTML=`
        <span>${a(s.draftDef?.name||s.draftDef?.id||"未选择工作流")}</span>
        ${s.isDirty?'<span class="wf-dirty-dot" title="有未保存改动">●</span>':""}
        ${vi(s.loadedLayer)}
        ${s.loadedReadOnly?'<span class="tag">只读</span>':""}
      `),H&&(H.textContent=s.selectedRef||(s.draftDef?`${s.draftScope}:${s.draftDef.id} (草稿)`:""));let F=o.querySelector("#wfUndoBtn"),z=o.querySelector("#wfRedoBtn");F&&(F.disabled=s.loadedReadOnly||s.undoStack.length===0),z&&(z.disabled=s.loadedReadOnly||s.redoStack.length===0);let K=o.querySelector("#wfSaveBtn"),$=o.querySelector("#wfForkBtn"),B=o.querySelector("#wfDeleteBtn"),k=o.querySelector("#wfRunLocalBtn"),D=o.querySelector("#wfSaveScopeSel");if(K&&(K.classList.toggle("hidden",s.loadedReadOnly),K.disabled=s.hasCommandVerify&&t.mode==="mcp"),$&&$.classList.toggle("hidden",!s.loadedReadOnly),B&&B.classList.toggle("hidden",s.loadedReadOnly||s.isNewDraft||!s.selectedRef),k){let p=!!(s.selectedRef&&!s.isDirty&&s.sessionLocalCompatible&&(s.draftDef?.kind||"workflow").toLowerCase()!=="subflow");k.classList.toggle("hidden",!p)}if(D){D.classList.toggle("hidden",s.loadedReadOnly);let p=D.querySelector('option[value="repo"]');p&&(p.disabled=!s.hasRepoLibrary),D.value=s.draftScope}let y=o.querySelector("#wfTrustBar");if(y){y.classList.toggle("hidden",!s.hasCommandVerify||s.loadedReadOnly);let p=y.querySelector("#wfStudioTrustCommandVerify"),w=y.querySelector("#wfStudioTrustHint");p&&(p.disabled=t.mode==="mcp",p.checked=s.trustCommandVerify),w&&(w.textContent=t.mode==="mcp"?"MCP 模式禁止保存 verify(command)，请切换至 Web 看板人工授信保存。":"勾选后将记录人工授信审计日志并允许保存。")}o.querySelectorAll("[data-studio-pane]").forEach(p=>{p.classList.toggle("active",p.dataset.studioPane===s.activePane)}),o.querySelectorAll("[data-graph-mode]").forEach(p=>{p.classList.toggle("active",p.dataset.graphMode===s.graphViewMode)});let W=o.querySelector("#wfDirToggleBtn");W&&(W.textContent=s.direction==="TD"?"方向: 纵向":"方向: 横向");let l=o.querySelector("#wfToolToggleBtn");l&&(l.textContent=s.interactionTool==="pan"?"抓手":"框选"),m()},N=()=>{if(!o)return;let h=o.querySelector("#wfStudioYamlEditor");h&&(h.readOnly=s.loadedReadOnly,document.activeElement!==h&&(h.value=s.draftYaml));let H=o.querySelector("#wfStudioMermaidPre");H&&(H.textContent=s.preview?.mermaid||"（当前工作流尚未编译出 Mermaid 源码）"),v(),A()},T=()=>{if(!o)return;let h=o.querySelector(".wf-studio");h&&(h.classList.toggle("is-lib-open",s.libraryDrawerOpen),h.classList.toggle("is-sheet-open",s.narrowSheetOpen))},L=()=>{if(!r||!s.draftDef)return;let h=s.workflows.filter(H=>H.kind==="Subflow");r.render({transport:t,boardState:s.boardState,def:s.draftDef,selectedStepIds:s.selectedStepIds,readOnly:s.loadedReadOnly,skills:s.skills,schema:s.schema,subflows:h,danglingByStep:s.danglingByStep,onMutate:(H,F)=>{e.mutateDefinition(H,F)},onSelectSteps:H=>{s.selectedStepIds=H,S()},onResolveDangling:(H,F,z)=>e.handleResolveDangling(H,F,z),onDismissDangling:(H,F)=>e.handleDismissDangling(H,F),onCopySelection:()=>e.handleCopySelection(),onDeleteSelection:()=>{e.handleDeleteSelection()},onSaveAsSubflow:()=>{e.handleSaveAsSubflow()},onForkWorkflow:()=>{e.forkCurrentToCustom()},onOpenUserTierConfig:n.onOpenUserTierConfig,onCloseSheet:()=>{s.narrowSheetOpen=!1,T()}})},E=(h=!1)=>{if(o){if(i&&(s.draftDef||s.preview)){let H=s.graphViewMode==="flattened"&&s.preview?tn(s.preview,s.draftDef,s.diagnostics):s.draftDef?ja(s.draftDef,s.diagnostics,s.danglingByStep):tn(s.preview,null,s.diagnostics);i.render(H,{direction:s.direction,readOnly:s.loadedReadOnly||s.graphViewMode==="flattened",selectedStepIds:s.selectedStepIds,selectedEdgeId:s.selectedEdge?.id||null,fitIfFirst:h})}m()}},S=(h=!1)=>{o&&(E(h),L())},O=(h=!1)=>{o&&(o.querySelector("#wfPaneCanvas")?.classList.toggle("hidden",s.activePane!=="canvas"),o.querySelector("#wfPaneYaml")?.classList.toggle("hidden",s.activePane!=="yaml"),o.querySelector("#wfPaneMermaid")?.classList.toggle("hidden",s.activePane!=="mermaid"),c(),A(),f(),N(),S(h),T())},I=()=>`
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
  `,M=h=>{let H=h.querySelector("#wfPaneCanvas"),F=h.querySelector("#wfStudioInspector");i=yn(H,{mode:"studio",direction:s.direction,readOnly:s.loadedReadOnly,initialViewport:s.savedViewport,onSelectionChange:(y,W)=>{s.selectedStepIds=y,s.selectedEdge=W,y.length>0&&h.clientWidth<720&&(s.narrowSheetOpen=!0,T()),L(),m()},onConnectPort:(y,W,l)=>{e.handleConnectPort(y,W,l)},onDeleteEdge:y=>{s.selectedEdge=y,e.handleDeleteSelection()},onNodeDoubleClick:y=>{s.selectedStepIds=[y],s.narrowSheetOpen=!0,T(),L()},onViewportChange:y=>{s.savedViewport=y}}),i.setInteractionTool(s.interactionTool),r=hi(F);let z=h.querySelector("#wfStudioSearch");z.oninput=()=>{s.searchQuery=z.value,c()};let K=h.querySelector("#wfStudioLayerFilter");K.onchange=()=>{s.layerFilter=K.value,c()};let $=h.querySelector("#wfStudioKindFilter");$.onchange=()=>{s.kindFilter=$.value,c()};let B=h.querySelector("#wfStudioIncludeShadowed");B.onchange=()=>{s.includeShadowed=B.checked,c()},h.querySelector("#wfNewFlowBtn")?.addEventListener("click",()=>{e.startNewWorkflow("workflow")}),h.querySelector("#wfNewSubflowBtn")?.addEventListener("click",()=>{e.startNewWorkflow("subflow")}),h.querySelector("#wfRefreshLibBtn")?.addEventListener("click",()=>{Rt(),e.loadCatalog()}),h.querySelector("#wfToggleLibBtn")?.addEventListener("click",()=>{s.libraryDrawerOpen=!s.libraryDrawerOpen,T()}),h.querySelector("#wfCloseLibDrawerBtn")?.addEventListener("click",()=>{s.libraryDrawerOpen=!1,T()}),h.querySelector("#wfLibBackdrop")?.addEventListener("click",()=>{s.libraryDrawerOpen=!1,T()}),h.querySelector("#wfToggleSheetBtn")?.addEventListener("click",()=>{s.narrowSheetOpen=!s.narrowSheetOpen,T()}),h.querySelector("#wfSaveBtn")?.addEventListener("click",()=>{e.handleSaveWorkflow(!1)}),h.querySelector("#wfForkBtn")?.addEventListener("click",()=>{e.forkCurrentToCustom()}),h.querySelector("#wfDeleteBtn")?.addEventListener("click",()=>{e.handleDeleteWorkflow()}),h.querySelector("#wfRunLocalBtn")?.addEventListener("click",()=>{s.selectedRef&&n.onStartSessionLocal?.(s.selectedRef)}),h.querySelector("#wfSaveScopeSel")?.addEventListener("change",y=>{let W=y.target.value;s.draftScope=W==="repo"&&s.hasRepoLibrary?"repo":"global"}),h.querySelector("#wfStudioTrustCommandVerify")?.addEventListener("change",y=>{s.trustCommandVerify=y.target.checked}),h.querySelectorAll("[data-studio-pane]").forEach(y=>{y.onclick=()=>{let W=y.dataset.studioPane;if(W===s.activePane)return;let l=s.activePane==="yaml";s.activePane=W,O(!1),l&&s.isDirty&&e.syncFromYaml()}}),h.querySelectorAll("[data-graph-mode]").forEach(y=>{y.onclick=()=>{let W=y.dataset.graphMode;W!==s.graphViewMode&&(s.graphViewMode=W,W==="flattened"&&!s.preview&&s.draftDef?e.syncFromDefinition(!0):(A(),S(!1)))}}),h.querySelector("#wfDirToggleBtn")?.addEventListener("click",()=>{s.direction=s.direction==="TD"?"LR":"TD",A(),S(!1),window.requestAnimationFrame(()=>i?.fitToView())}),h.querySelector("#wfToolToggleBtn")?.addEventListener("click",()=>{s.interactionTool=s.interactionTool==="pan"?"select":"pan",i?.setInteractionTool(s.interactionTool),A()}),h.querySelector("#wfFitBtn")?.addEventListener("click",()=>i?.fitToView()),h.querySelector("#wfZoomInBtn")?.addEventListener("click",()=>i?.zoomBy(1.18)),h.querySelector("#wfZoomOutBtn")?.addEventListener("click",()=>i?.zoomBy(1/1.18)),h.querySelector("#wfUndoBtn")?.addEventListener("click",()=>e.applyUndoRedo("undo")),h.querySelector("#wfRedoBtn")?.addEventListener("click",()=>e.applyUndoRedo("redo"));let k=h.querySelector("#wfAddStepSel");k.onchange=()=>{let y=k.value;k.value="",y&&e.handleAddStep(y)};let D=h.querySelector("#wfStudioYamlEditor");D.oninput=()=>{e.cancelPendingSync(),s.draftYaml=D.value,s.loadedReadOnly||(s.isDirty=!0,s.yamlDirtyFromDef=!1,A())},h.querySelector("#wfYamlValidateBtn")?.addEventListener("click",()=>{e.syncFromYaml().then(y=>{R(y?"YAML 校验通过，已同步画布":"YAML 存在校验错误，请查看诊断条")})}),h.querySelector("#wfYamlCopyBtn")?.addEventListener("click",()=>{Ne(s.draftYaml,"已复制工作流 YAML")}),h.querySelector("#wfCopyMermaidBtn")?.addEventListener("click",()=>{s.preview?.mermaid&&Ne(s.preview.mermaid,"已复制 Mermaid 源码")}),d=oi(()=>{u()&&m()}),g=y=>{if(!u()||Tn()!==null)return;let W=y.target,l=W?.tagName;if(l==="INPUT"||l==="TEXTAREA"||l==="SELECT"||!!W?.isContentEditable){(y.ctrlKey||y.metaKey)&&y.key.toLowerCase()==="s"&&(y.preventDefault(),e.handleSaveWorkflow(!1));return}let w=y.ctrlKey||y.metaKey,U=y.key.toLowerCase();w&&U==="z"&&!y.shiftKey?(y.preventDefault(),e.applyUndoRedo("undo")):w&&U==="z"&&y.shiftKey||w&&U==="y"?(y.preventDefault(),e.applyUndoRedo("redo")):w&&U==="c"&&s.selectedStepIds.length>0?(y.preventDefault(),e.handleCopySelection()):w&&U==="v"&&jn()?(y.preventDefault(),e.handleSmartPaste(!1)):w&&U==="s"?(y.preventDefault(),e.handleSaveWorkflow(!1)):w&&U==="a"&&s.activePane==="canvas"&&s.draftDef?(y.preventDefault(),s.selectedStepIds=(s.draftDef.steps||[]).map(V=>V.id),S(!1)):(y.key==="Delete"||y.key==="Backspace")&&s.activePane==="canvas"&&!s.loadedReadOnly&&(s.selectedStepIds.length>0||s.selectedEdge)?(y.preventDefault(),e.handleDeleteSelection()):!w&&y.key==="0"&&s.activePane==="canvas"?(y.preventDefault(),i?.fitToView()):y.key==="Escape"&&(s.narrowSheetOpen?(s.narrowSheetOpen=!1,T()):s.libraryDrawerOpen?(s.libraryDrawerOpen=!1,T()):(s.selectedStepIds.length>0||s.selectedEdge)&&(s.selectedStepIds=[],s.selectedEdge=null,S(!1)))},window.addEventListener("keydown",g)},P=()=>{e.cancelPendingSync(),i&&(s.savedViewport=i.getViewport(),i.destroy(),i=null),r&&(r.destroy(),r=null),d&&(d(),d=null),g&&(window.removeEventListener("keydown",g),g=null),o=null};return{mount(h){P(),o=h,h.className="wf-studio-host",h.innerHTML=I(),M(h)},unmount:P,isMounted:u,renderSidebarList:c,renderClipboardTray:m,renderDiskConflictBanner:f,updateDiagnosticsUi:v,renderToolbarState:A,updateYamlAndMetaUi:N,renderInspectorOnly:L,renderCanvasOnly:E,renderCanvasAndInspector:S,renderAllPanes:O,centerOnNodes(h){i?.centerOnNodes(h)},async flushFocusedInspectorInput(){let h=o?.querySelector("#wfStudioInspector"),H=document.activeElement;h&&H&&h.contains(H)&&(H.blur(),await Promise.resolve())},isInspectorFocused(){let h=o?.querySelector("#wfStudioInspector");return!!(h&&document.activeElement&&h.contains(document.activeElement))},setCatalogError(h){let H=o?.querySelector("#wfStudioList");H&&(H.innerHTML=`<div class="banner banner-err">${a(h)}</div>`)}}}var cl=50;function $n(e){return JSON.parse(JSON.stringify(e))}function ul(e="workflow"){return e==="subflow"?{schemaVersion:1,id:"custom-subflow",name:"自定义子流程",description:"可复用的子流程模板",kind:"subflow",entry:"step_1",maxTotalSteps:20,inputs:{},exits:["done"],steps:[{id:"step_1",title:"执行子步骤",kind:"agent",workspace:"isolated",session:"fresh",prompt:"请完成子流程任务并汇报结果。",next:"done"}]}:{schemaVersion:1,id:"custom-flow",name:"自定义工作流",description:"多步骤可视化编排工作流",kind:"workflow",entry:"implement",maxTotalSteps:40,inputs:{},steps:[{id:"implement",title:"实现需求",kind:"agent",workspace:"isolated",session:"fresh",prompt:"请完成需求开发并提交改动。",next:"verify_tests"},{id:"verify_tests",title:"运行托管测试",kind:"verify",mode:"test_queue",verifyPreset:"default",maxIterations:3,onMaxIterations:"$escalate",onPass:"deliver_main",onFail:"implement"},{id:"deliver_main",title:"提交交付队列",kind:"deliver",mode:"auto",onMergeFail:"implement"}]}}function Zs(e){return e?JSON.stringify({repoId:e.activeRepositoryId||"",defaultAdapter:e.config?.defaultAdapter||"",defaultModel:e.config?.defaultModel||"",verifyPresets:e.config?.verifyPresets||[],tiers:e.userConfig?.modelTiers||null,adapters:(e.adapters||[]).map(t=>`${t.name}:${t.isAvailable}:${t.statusSummary||""}`)}):""}function bi(e,t={}){let n={boardState:null,workflows:[],hasRepoLibrary:!1,skills:[],schema:null,skillsLoaded:!1,searchQuery:"",layerFilter:"",kindFilter:"",includeShadowed:!0,selectedRef:null,loadedLayer:"Global",loadedReadOnly:!1,loadedSourceSha256:"",diskConflictSha:null,diskConflictIgnoredSha:null,draftDef:null,draftYaml:"",draftScope:"global",draftHasComments:!1,visualCommentWarned:!1,isDirty:!1,yamlDirtyFromDef:!1,isNewDraft:!1,trustCommandVerify:!1,lastBoardInspectorSig:"",preview:null,diagnostics:[],hasCommandVerify:!1,sessionLocalCompatible:!1,activePane:"canvas",graphViewMode:"author",direction:"TD",interactionTool:"pan",savedViewport:null,selectedStepIds:[],selectedEdge:null,danglingByStep:{},undoStack:[],redoStack:[],libraryDrawerOpen:!1,narrowSheetOpen:!1},s=null,o,i=0,r=()=>!!s?.isMounted(),d=()=>{window.clearTimeout(o),o=void 0,i++},g=()=>{n.draftDef&&(n.undoStack.push({def:$n(n.draftDef),selectedStepIds:[...n.selectedStepIds],danglingByStep:$n(n.danglingByStep)}),n.undoStack.length>cl&&n.undoStack.shift(),n.redoStack=[])},u=async(B=!1)=>{if(!n.draftDef)return!1;window.clearTimeout(o),o=void 0;let k=async()=>{if(!n.draftDef)return!1;let D=++i;try{let y=await e.serializeWorkflow({definition:n.draftDef,workflowId:n.draftDef.id||"custom-flow",scope:n.draftScope});return D!==i?!1:(n.draftYaml=y.yamlContent||n.draftYaml,n.yamlDirtyFromDef=!1,n.preview=y.preview||null,n.diagnostics=y.diagnostics||[],n.hasCommandVerify=!!y.hasCommandVerify,n.sessionLocalCompatible=!!y.sessionLocalCompatible,s?.updateYamlAndMetaUi(),s?.renderCanvasOnly(),!0)}catch(y){return D!==i||(n.diagnostics=[{code:"SERIALIZE_ERROR",message:y.message}],s?.updateDiagnosticsUi()),!1}};return B?await k():(o=window.setTimeout(()=>{k()},220),!0)},c=async()=>{let B=++i;try{let k=await e.parseWorkflow({yamlContent:n.draftYaml,workflowId:n.draftDef?.id||void 0,scope:n.draftScope});return B!==i?!1:(k.definition&&(n.draftDef=k.definition),n.draftHasComments=!!k.hasComments,n.preview=k.preview||null,n.diagnostics=k.diagnostics||[],n.hasCommandVerify=!!k.hasCommandVerify,n.sessionLocalCompatible=!!k.sessionLocalCompatible,s?.updateYamlAndMetaUi(),s?.renderCanvasAndInspector(),k.valid)}catch(k){return n.diagnostics=[{code:"PARSE_ERROR",message:k.message}],s?.updateDiagnosticsUi(),!1}},m=async(B,k,D={})=>{if(!n.draftDef)return!1;if(n.loadedReadOnly)return R("内置模板只读，请先点击「派生副本」或粘贴时一键派生"),!1;if(n.draftHasComments&&!n.visualCommentWarned&&!D.skipCommentPrompt){if(!await Fe(`该 YAML 包含手工 # 注释。可视化编辑重新序列化后会移除手工注释；如需完整保留注释，请切换至「YAML 源码」标签页直接编辑。

是否继续可视化编辑？`,"YAML 注释保留提示","继续可视化编辑"))return!1;n.visualCommentWarned=!0}return g(),B(n.draftDef),D.nextSelection&&(n.selectedStepIds=D.nextSelection),D.nextDangling&&(n.danglingByStep=D.nextDangling),n.isDirty=!0,n.yamlDirtyFromDef=!0,s?.renderToolbarState(),s?.renderCanvasAndInspector(),u(!1),!0},f=B=>{if(!n.draftDef||n.loadedReadOnly)return;let k=B==="undo"?n.undoStack:n.redoStack,D=B==="undo"?n.redoStack:n.undoStack,y=k.pop();y&&(D.push({def:$n(n.draftDef),selectedStepIds:[...n.selectedStepIds],danglingByStep:$n(n.danglingByStep)}),n.draftDef=y.def,n.selectedStepIds=y.selectedStepIds,n.danglingByStep=y.danglingByStep,n.selectedEdge=null,n.isDirty=!0,n.yamlDirtyFromDef=!0,s?.renderToolbarState(),s?.renderCanvasAndInspector(),u(!1))},v=async()=>{if(!n.skillsLoaded){n.skillsLoaded=!0;try{let[B,k]=await Promise.all([e.listSkills().catch(()=>null),e.getWorkflowSchema().catch(()=>null)]);B?.skills&&(n.skills=B.skills),k&&(n.schema=k),r()&&s?.renderInspectorOnly()}catch{}}},A=async(B,k=!1)=>{if(!(!k&&n.isDirty&&!await Fe("当前工作流有未保存改动，切换将丢弃草稿。确定切换吗？","未保存改动","丢弃并切换",!0))){d();try{let D=await e.getWorkflow(B);n.selectedRef=D.canonicalRef,n.loadedLayer=D.layer,n.loadedReadOnly=!!D.isReadOnly,n.loadedSourceSha256=D.sourceSha256||"",n.diskConflictSha=null,n.diskConflictIgnoredSha=null,n.draftYaml=D.yamlContent||"",n.draftDef=D.definition?$n(D.definition):null,n.draftHasComments=!!D.hasComments,n.visualCommentWarned=!1,n.draftScope=D.layer==="Repo"&&n.hasRepoLibrary?"repo":"global",n.isDirty=!1,n.yamlDirtyFromDef=!1,n.isNewDraft=!1,n.trustCommandVerify=!1,n.preview=D.preview||null,n.diagnostics=D.diagnostics||[],n.hasCommandVerify=!!D.hasCommandVerify,n.sessionLocalCompatible=typeof D.sessionLocalCompatible=="boolean"?D.sessionLocalCompatible:!!(D.valid&&!D.hasCommandVerify),n.selectedStepIds=[],n.selectedEdge=null,n.danglingByStep={},n.undoStack=[],n.redoStack=[],n.savedViewport=null,n.libraryDrawerOpen=!1,n.narrowSheetOpen=!1,n.draftDef||(n.activePane="yaml"),t.onSelectedRefChange?.(n.selectedRef),r()&&s?.renderAllPanes(!0)}catch(D){R(`加载工作流失败：${D.message}`)}}},N=async B=>{try{let k=await e.listWorkflows({includeShadowed:!0});if(n.workflows=k.workflows||[],n.hasRepoLibrary=!!k.hasRepoLibrary,!n.hasRepoLibrary&&n.draftScope==="repo"&&(n.draftScope="global"),n.selectedRef&&!n.isNewDraft){let y=n.workflows.find(W=>W.canonicalRef===n.selectedRef);y&&n.loadedSourceSha256&&y.sourceSha256&&y.sourceSha256!==n.loadedSourceSha256&&y.sourceSha256!==n.diskConflictIgnoredSha&&(n.diskConflictSha=y.sourceSha256)}r()&&(s?.renderSidebarList(),s?.renderDiskConflictBanner());let D=B||(n.draftDef?null:n.selectedRef||n.workflows[0]?.canonicalRef||null);D&&D!==n.selectedRef?await A(D,!0):D&&!n.draftDef&&await A(D,!0)}catch(k){r()&&s?.setCatalogError(k.message)}},T=async B=>{if(n.isDirty&&!await Fe("当前草稿尚未保存，新建将替换当前编辑区。确定继续吗？","新建工作流","继续新建",!0))return;d();let k=ul(B);n.selectedRef=null,n.loadedLayer=n.hasRepoLibrary?"Repo":"Global",n.loadedReadOnly=!1,n.loadedSourceSha256="",n.diskConflictSha=null,n.diskConflictIgnoredSha=null,n.draftDef=k,n.draftScope=n.hasRepoLibrary?"repo":"global",n.draftHasComments=!1,n.visualCommentWarned=!1,n.isDirty=!0,n.yamlDirtyFromDef=!0,n.isNewDraft=!0,n.trustCommandVerify=!1,n.selectedStepIds=[],n.selectedEdge=null,n.danglingByStep={},n.undoStack=[],n.redoStack=[],n.savedViewport=null,n.activePane="canvas",n.graphViewMode="author",n.libraryDrawerOpen=!1,t.onSelectedRefChange?.(null),r()&&s?.renderAllPanes(!0),await u(!0)},L=async()=>{if(!n.draftDef)return!1;d();let B=(n.draftDef.id||"custom-flow").replace(/[^a-z0-9/_-]/gi,"-").toLowerCase(),k=B.endsWith("-custom")?`${B}-2`:`${B}-custom`;return n.draftDef=$n(n.draftDef),n.draftDef.id=k,n.draftDef.name=`${n.draftDef.name||B} (自定义副本)`,n.selectedRef=null,n.loadedReadOnly=!1,n.loadedSourceSha256="",n.diskConflictSha=null,n.draftScope=n.hasRepoLibrary?"repo":"global",n.loadedLayer=n.draftScope==="repo"?"Repo":"Global",n.isDirty=!0,n.yamlDirtyFromDef=!0,n.isNewDraft=!0,n.graphViewMode="author",n.undoStack=[],n.redoStack=[],t.onSelectedRefChange?.(null),r()&&s?.renderAllPanes(!1),await u(!0),R(`已派生自定义副本 ${k}，可自由编辑并保存`),!0};return{state:n,bindDom(B){s=B},cancelPendingSync:d,syncFromDefinition:u,syncFromYaml:c,mutateDefinition:m,applyUndoRedo:f,loadSkillsAndSchema:v,loadCatalog:N,loadWorkflowByRef:A,startNewWorkflow:T,forkCurrentToCustom:L,handleCopySelection:()=>{if(!n.draftDef||n.selectedStepIds.length===0){R("请先在画布中选中至少 1 个节点");return}let B=Ys(n.draftDef,n.selectedStepIds,n.selectedRef||n.draftDef.id||"draft");B&&(li(B),R(`已复制 ${B.steps.length} 个节点（可跨工作流粘贴）`),s?.renderClipboardTray())},handleSmartPaste:async(B=!1)=>{let k=jn();if(!k){R("剪贴板为空，请先在任意工作流中复制节点");return}if(n.draftDef||await T("workflow"),!n.draftDef)return;if(n.loadedReadOnly){if(!await Fe(`当前打开的是只读内置模板 (${n.selectedRef||n.draftDef.id})。
是否一键派生自定义副本并将剪贴板中的 ${k.steps.length} 个节点粘贴进去？`,"派生副本并粘贴","派生并粘贴"))return;await L()}let D=B&&n.selectedStepIds.length===1?n.selectedStepIds[0]:null,y=ci(n.draftDef,k,{anchorStepId:D}),W={...n.danglingByStep};for(let[p,w]of Object.entries(y.danglingByStep))W[p]=[...W[p]||[],...w];await m(p=>{p.entry=y.nextDef.entry,p.inputs=y.nextDef.inputs,p.steps=y.nextDef.steps},"智能粘贴节点",{nextSelection:y.pastedStepIds,nextDangling:W})&&(n.activePane="canvas",n.graphViewMode="author",s?.renderAllPanes(!1),window.requestAnimationFrame(()=>s?.centerOnNodes(y.pastedStepIds)),R(y.summary))},handleDeleteSelection:async()=>{if(!n.draftDef||n.loadedReadOnly)return;if(n.selectedEdge){let k=n.selectedEdge;await m(D=>{let y=D.steps.find(W=>W.id===k.from);y&&(k.kind==="next"&&y.next===k.to?y.next=void 0:k.kind==="onApprove"&&y.onApprove===k.to?y.onApprove=void 0:k.kind==="onReject"&&y.onReject===k.to?y.onReject=void 0:k.kind==="onPass"&&y.onPass===k.to?y.onPass=void 0:k.kind==="onFail"&&y.onFail===k.to?y.onFail=void 0:k.kind==="onMergeFail"&&y.onMergeFail===k.to?y.onMergeFail=void 0:k.kind==="decisionBranch"&&y.branches?y.branches=y.branches.filter(W=>!(W.target===k.to&&(!k.branchName||W.name===k.branchName))):k.kind==="subflowExit"&&y.exits&&k.exitName&&delete y.exits[k.exitName])},"删除连线"),n.selectedEdge=null;return}if(n.selectedStepIds.length===0)return;let B=new Set(n.selectedStepIds);await m(k=>{k.steps=k.steps.filter(D=>!B.has(D.id));for(let D of k.steps)if(D.next&&B.has(D.next)&&(D.next=void 0),D.onApprove&&B.has(D.onApprove)&&(D.onApprove=void 0),D.onReject&&B.has(D.onReject)&&(D.onReject=void 0),D.onPass&&B.has(D.onPass)&&(D.onPass=void 0),D.onFail&&B.has(D.onFail)&&(D.onFail=void 0),D.onMergeFail&&B.has(D.onMergeFail)&&(D.onMergeFail=void 0),D.onMaxIterations&&B.has(D.onMaxIterations)&&(D.onMaxIterations=void 0),D.branches&&(D.branches=D.branches.map(y=>B.has(y.target)?{...y,target:""}:y)),D.exits)for(let y of Object.keys(D.exits))B.has(D.exits[y])&&delete D.exits[y];B.has(k.entry)&&(k.entry=k.steps[0]?.id||""),k.budgets?.onBudgetExceeded&&B.has(k.budgets.onBudgetExceeded)&&(k.budgets={...k.budgets,onBudgetExceeded:void 0})},"删除选中步骤",{nextSelection:[]});for(let k of B)delete n.danglingByStep[k]},handleAddStep:async B=>{if(n.draftDef||await T("workflow"),!n.draftDef)return;if(n.loadedReadOnly){if(!await Fe("内置模板只读，是否先派生自定义副本再添加节点？","派生副本","派生副本"))return;await L()}let k=new Set(n.draftDef.steps.map(U=>U.id)),D=1,y=`${B}_${D}`;for(;k.has(y);)D++,y=`${B}_${D}`;let l={id:y,title:{agent:"执行步骤",parallel:"并行只读评审",approval:"人工审批",verify:"自动化验证",decision:"分支决策",publish:"分阶段推分支",deliver:"终态交付",subflow:"调用子流程"}[B]||B,kind:B};B==="agent"?(l.workspace="isolated",l.session="fresh",l.prompt="请完成本步骤任务并汇报结果。"):B==="parallel"?(l.joinMode="all",l.parallelBranches=[{id:"reviewer_a",title:"独立评审 A",workspace:"read_only",session:"fresh",prompt:"请独立审查当前变更并输出审查报告。",outputs:[{path:"review-a.md",required:!0}]},{id:"reviewer_b",title:"独立评审 B",workspace:"read_only",session:"fresh",prompt:"请从独立视角审查当前变更并输出审查报告。",outputs:[{path:"review-b.md",required:!0}]}]):B==="verify"?(l.mode="test_queue",l.verifyPreset="default"):B==="publish"?l.mode="push_branch":B==="deliver"?l.mode="auto":B==="decision"?l.branches=[{name:"pass",target:"",role:"pass"},{name:"fail",target:"",role:"fail"}]:B==="subflow"&&(l.uses=n.workflows.find(U=>U.kind==="Subflow")?.canonicalRef||"",l.exits={done:""});let p=n.selectedStepIds.length===1?n.selectedStepIds[0]:null;await m(U=>{if(U.steps.push(l),U.entry||(U.entry=y),p){let V=U.steps.find(b=>b.id===p);if(V){let b=wt(V.kind);(b==="agent"||b==="parallel")&&!V.next?V.next=y:b==="approval"&&!V.onApprove?V.onApprove=y:(b==="verify"||b==="publish")&&!V.onPass&&(V.onPass=y)}}},`添加节点 ${y}`,{nextSelection:[y]})&&(n.activePane="canvas",n.graphViewMode="author",s?.renderAllPanes(!1),window.requestAnimationFrame(()=>s?.centerOnNodes([y])))},handleSaveAsSubflow:async()=>{if(!n.draftDef||n.selectedStepIds.length===0)return;let B=`${(n.draftDef.id||"flow").replace(/[^a-z0-9_-]/gi,"-")}-sub`,k=ui(n.draftDef,n.selectedStepIds,B,`${n.draftDef.name||"子流程"} · 提取`);k&&(n.isDirty&&!await Fe("将打开新提取的子流程草稿，当前未保存的父流程改动会丢失。确定继续吗？","另存为子流程","继续提取",!0)||(n.selectedRef=null,n.loadedReadOnly=!1,n.loadedSourceSha256="",n.diskConflictSha=null,n.draftDef=k,n.draftScope=n.hasRepoLibrary?"repo":"global",n.loadedLayer=n.draftScope==="repo"?"Repo":"Global",d(),n.isDirty=!0,n.yamlDirtyFromDef=!0,n.isNewDraft=!0,n.selectedStepIds=[],n.danglingByStep={},n.undoStack=[],n.redoStack=[],n.activePane="canvas",n.graphViewMode="author",t.onSelectedRefChange?.(null),s?.renderAllPanes(!0),await u(!0),R(`已从选中节点提取子流程 ${k.id}，请确认 exits 后保存`)))},handleSaveWorkflow:async(B=!1)=>{if(n.activePane==="yaml")await c();else if(n.draftDef&&(await s?.flushFocusedInspectorInput(),(n.yamlDirtyFromDef||!n.draftYaml.trim())&&!await u(!0))){R("工作流 YAML 序列化失败，请检查属性配置后重试");return}let k=(n.draftDef?.id||"").trim();if(!k){R("请先在属性检查器或 YAML 中填写有效的流程 ID");return}if(n.draftScope==="repo"&&!n.hasRepoLibrary){R("当前无活跃仓库，请保存至全局库 (Global)"),n.draftScope="global";return}if(n.hasCommandVerify&&e.mode==="mcp"){R("安全策略禁止经 MCP 保存含 verify(command) 的工作流，请在 Web 看板人工授信保存");return}if(n.hasCommandVerify&&!n.trustCommandVerify){R("含 verify(command) 的工作流须先勾选「人工授信 verify(command)」");return}let D=!B&&!n.isNewDraft&&n.selectedRef===`${n.draftScope}:${k}`&&n.loadedSourceSha256?n.loadedSourceSha256:void 0;try{let y=await e.saveWorkflow({workflowId:k,yamlContent:n.draftYaml,scope:n.draftScope,trustCommandVerify:e.mode==="web"&&n.hasCommandVerify&&n.trustCommandVerify,expectedSourceSha256:D});Rt(),n.loadedSourceSha256=y.sourceSha256||"",n.selectedRef=y.canonicalRef,n.loadedLayer=y.layer,n.loadedReadOnly=!1,n.isDirty=!1,n.yamlDirtyFromDef=!1,n.isNewDraft=!1,n.diskConflictSha=null,n.diskConflictIgnoredSha=null,R(`已保存工作流：${y.canonicalRef}`),t.onSelectedRefChange?.(n.selectedRef),await N(y.canonicalRef),await t.onLibraryChanged?.(),s?.renderToolbarState(),s?.renderDiskConflictBanner()}catch(y){let W=y;W.status===409||W.code==="WORKFLOW_CONFLICT"||W.message.includes("WORKFLOW_CONFLICT")?(n.diskConflictSha=W.actualSourceSha256||"updated",s?.renderDiskConflictBanner(),R("保存冲突：磁盘上的工作流已被其他会话修改，请选择重新加载或强制覆盖")):R(`保存失败：${W.message}`)}},handleDeleteWorkflow:async()=>{if(!n.selectedRef||n.loadedReadOnly||n.isNewDraft)return;let B=n.loadedLayer==="Repo"?"repo":"global";if(await Fe(`确定删除工作流 ${n.selectedRef} 吗？删除后无法恢复。`,"删除工作流","确认删除",!0)){d();try{await e.deleteWorkflow(n.selectedRef,B),Rt(),R(`已删除工作流：${n.selectedRef}`),n.selectedRef=null,n.draftDef=null,n.isDirty=!1,n.yamlDirtyFromDef=!1,await N(),await t.onLibraryChanged?.()}catch(D){R(`删除失败：${D.message}`)}}},handleConnectPort:(B,k,D)=>{!n.draftDef||n.loadedReadOnly||n.graphViewMode==="flattened"||(m(y=>{let W=y.steps.find(l=>l.id===B);if(W){if(k==="next")W.next=D;else if(k==="onApprove")W.onApprove=D;else if(k==="onReject")W.onReject=D;else if(k==="onPass")W.onPass=D;else if(k==="onFail")W.onFail=D;else if(k==="onMergeFail")W.onMergeFail=D;else if(k==="decisionBranch"){W.branches=[...W.branches||[]];let l=W.branches.find(p=>!p.target);l?l.target=D:W.branches.push({name:`to_${D}`,target:D,role:"pass"})}else if(k==="subflowExit"){let l={...W.exits||{}},p=Object.entries(l).find(([,U])=>!U||!String(U).trim()),w=p?p[0]:"done";l[w]=D,W.exits=l}}},`连接 ${B} → ${D}`),n.danglingByStep[B]&&(n.danglingByStep[B]=n.danglingByStep[B].filter(y=>y.edgeKind!==k),n.danglingByStep[B].length===0&&delete n.danglingByStep[B]))},handleResolveDangling:(B,k,D)=>{m(y=>{let W=y.steps.find(l=>l.id===B);if(W)if(k.edgeKind==="next")W.next=D;else if(k.edgeKind==="onApprove")W.onApprove=D;else if(k.edgeKind==="onReject")W.onReject=D;else if(k.edgeKind==="onPass")W.onPass=D;else if(k.edgeKind==="onFail")W.onFail=D;else if(k.edgeKind==="onMergeFail")W.onMergeFail=D;else if(k.edgeKind==="onMaxIterations")W.onMaxIterations=D;else if(k.edgeKind==="decisionBranch"&&W.branches){let l=W.branches.find(p=>p.name===k.branchName);l&&(l.target=D)}else k.edgeKind==="subflowExit"&&k.exitName&&(W.exits={...W.exits||{},[k.exitName]:D})},"重连悬空边"),n.danglingByStep[B]=(n.danglingByStep[B]||[]).filter(y=>y!==k),n.danglingByStep[B].length===0&&delete n.danglingByStep[B]},handleDismissDangling:(B,k)=>{n.danglingByStep[B]=(n.danglingByStep[B]||[]).filter((D,y)=>y!==k),n.danglingByStep[B].length===0&&delete n.danglingByStep[B],s?.renderCanvasAndInspector()},updateBoardState:B=>{if(n.boardState=B,!r())return;let k=Zs(B);k!==n.lastBoardInspectorSig&&(n.lastBoardInspectorSig=k,!s?.isInspectorFocused()&&s?.renderInspectorOnly())},resetForRepositoryChange:()=>{d(),n.skillsLoaded=!1,n.skills=[],n.schema=null,n.lastBoardInspectorSig="",n.loadedLayer==="Repo"&&(n.selectedRef=null,n.draftDef=null,n.draftYaml="",n.isDirty=!1,n.yamlDirtyFromDef=!1,n.isNewDraft=!1,n.loadedSourceSha256="",n.diskConflictSha=null,n.diskConflictIgnoredSha=null,n.selectedStepIds=[],n.selectedEdge=null,n.danglingByStep={}),r()&&(v(),N())}}}function wi(e,t={}){let n=bi(e,t),s=yi(n,e,t);return n.bindDom(s),{async mount(o,i,r){s.unmount(),n.state.boardState=i,n.state.lastBoardInspectorSig=Zs(i),s.mount(o),n.loadSkillsAndSchema(),n.state.draftDef&&(!r||r===n.state.selectedRef)?(s.renderAllPanes(!1),n.loadCatalog()):await n.loadCatalog(r||n.state.selectedRef)},unmount:s.unmount,updateBoardState(o){n.updateBoardState(o)},async openRef(o){o&&o!==n.state.selectedRef&&await n.loadWorkflowByRef(o)},async refreshCatalogOnly(){s.isMounted()&&await n.loadCatalog()},resetForRepositoryChange(){n.resetForRepositoryChange()},getSelectedRef(){return n.state.selectedRef},hasUnsavedDraft(){return n.state.isDirty}}}function ki(e){vo();let t=null,n=null,s=null,o=null,i=bs(),r=i.view||"board",d=i.ref||null,g=!1,u=!1,c=new Set,m=new Set,f=null,v=!0,A="24h",N=new Map,T=0,L=!1,E="",S="normal",O="",I={timePreset:"all",customFrom:"",customTo:"",filterTerminalOnly:!0,search:"",selectedTagId:null,includeChildTags:!0,includeArchived:!1},M=document.getElementById("mainContent"),P=document.getElementById("batchActionBar"),h=document.getElementById("refreshBtn"),H=document.getElementById("createBtn"),F=document.getElementById("archiveBoxBtn"),z=document.getElementById("sessionLocalBtn"),K=document.getElementById("sessionLocalBadge"),$=document.getElementById("delegatedBtn"),B=document.getElementById("delegatedBadge"),k=document.getElementById("brickDraftBtn"),D=document.getElementById("brickDraftBadge");Co();let y=po({onLocateTask:q=>{r!=="board"&&(r="board",cn("board"),He()),js(M,q)||de.refreshAll(!0,!0).then(()=>{js(M,q)})},onOpenTaskDetail:q=>{$e(q,!1)},onRollbackCheckpoint:q=>{Ms(q),$e(q,!1).then(()=>{document.getElementById("detailSlotCheckpoints")?.scrollIntoView({behavior:"smooth",block:"center"})})},onReconnect:()=>{e.reconnectLiveStream?.(),de.refreshAll(!0,!1)}}),W=()=>{p(),Bs(),Rt(),Q.reset(),se.reset(),ae.resetCaches(),pe.resetCaches(),G.resetCaches(),u=!1,c.clear(),m.clear(),f=null,N.clear(),I.selectedTagId=null,I.search="",ie.resetFilterInputs(),n=null,s=null,de.resetSignatures(),X.resetForRepositoryChange()},l=Io(e,{onRepositoryChanged:async()=>{W(),await de.refreshAll(!1,!0)},onUserConfigUpdated:async()=>{await de.refreshAll(!1,!0)}}),p=()=>{o=null,Is(),Te("detailDrawer")};We({id:"detailDrawer",onClose:p,hasUnsavedChanges:Es,unsavedMessage:"信箱中有未发送的消息或附件，已阻止点击外侧关闭"}),We({id:"attachModal",onClose:()=>Te("attachModal"),hasUnsavedChanges:()=>{let q=document.getElementById("attachModal");if(!q||q.classList.contains("hidden"))return!1;let ne=document.getElementById("inAttachSessionId").value.trim(),ve=document.getElementById("inAttachTitle").value.trim(),ge=document.getElementById("inAttachDesc").value.trim();return!!(ne||ve||ge)},unsavedMessage:"绑定会话表单有未保存输入，已阻止点击外侧关闭"}),We({id:"perfPlanModal",onClose:()=>Te("perfPlanModal")}),We({id:"fastForwardModal",onClose:()=>Te("fastForwardModal")});let w=()=>{l.open(t,"user")},U=Uo(e,async()=>{await de.refreshAll(!1,!0)},w),V=ha(e,async q=>{q&&(m.clear(),f=null),await de.refreshAll(!1,!0)},w),b=qo(e,async()=>{await de.refreshAll(!1,!0)}),C=Ao(e,async()=>{await de.refreshAll(!1,!0)},w),x=no(e),_=Lo(e),Q=jo(e,(q,ne)=>{Ye(t)&&U.openCreate(t,null,{title:q,description:ne})}),se=io(e),j=Ho(e,{onOpenUpdateFeedSettings:()=>{l.open(t,"user")},onReconnectingChange:(q,ne)=>{L=q,E=ne||"新版服务正在重启，预计 2~10 秒自动重连...";let ve=(t?.snapshot?.scheduledTasks||[]).filter(ge=>ge.hasOverlapWarning);ie.renderSystemAlertBar(ve)},onStatusLoaded:q=>{let ne=document.getElementById("menuUpdateMeta");if(ne){let ve=st(q.currentVersion);ne.textContent=q.lastCheck?.hasUpdate?`${ve} · 有新版`:ve}},onUpdateCompleted:async()=>{await de.refreshAll(!1,!0)}}),te=Fo(e,{onLifecycleModeChange:(q,ne)=>{S=q,O=ne||"";let ve=(t?.snapshot?.scheduledTasks||[]).filter(ge=>ge.hasOverlapWarning);ie.renderSystemAlertBar(ve)},onRestartCompleted:async()=>{await de.refreshAll(!1,!0)}}),J=Ro(e,async()=>{await de.refreshAll(!1,!0)},q=>{$e(q,!1)},w),ae=Do(e,{onCountsChanged:(q,ne)=>{let ve=document.getElementById("menuSessionLocalMeta");ve&&(ve.textContent=ne>0?`⚠ ${ne} 待审`:q>0?`${q} 运行`:""),ne>0?(K.textContent=String(ne),K.classList.remove("hidden"),z.classList.add("btn-warn")):q>0?(K.textContent=String(q),K.classList.remove("hidden"),z.classList.remove("btn-warn")):(K.classList.add("hidden"),z.classList.remove("btn-warn"))},onOpenLibrary:q=>{re(q)}}),pe=$a(e,{onPendingCountChanged:q=>{let ne=document.getElementById("menuBrickDraftMeta");ne&&(ne.textContent=q>0?`⚠ ${q} 待审`:""),q>0?(D.textContent=String(q),D.classList.remove("hidden"),k.classList.add("btn-warn")):(D.classList.add("hidden"),k.classList.remove("btn-warn"))},onOpenWorkflowStudio:q=>{re(q)},onOpenTaskDetail:q=>{$e(q,!1)},onLibraryChanged:async()=>{await de.refreshAll(!0,!1)}}),G=Ea(e,{onCountsChanged:q=>{let ne=document.getElementById("menuDelegationsMeta");ne&&(ne.textContent=q>0?`${q} 活跃`:""),q>0?(B.textContent=String(q),B.classList.remove("hidden")):B.classList.add("hidden")},onOpenWorkflowStudio:q=>{re(q)}}),X=wi(e,{onLibraryChanged:async()=>{await de.refreshAll(!1,!0)},onStartSessionLocal:q=>{ae.open(q)},onSelectedRefChange:q=>{r==="workflows"&&cn("workflows",q)},onOpenUserTierConfig:w});function re(q){q&&(d=q),r!=="workflows"?(r="workflows",cn("workflows",q||X.getSelectedRef()),He()):q&&(cn("workflows",q),X.openRef(q))}let Z={onSelectTask:q=>{$e(q,!1)},onUpdateRuntime:async(q,ne,ve,ge,Le,je)=>{try{await e.updateRuntime(q,ne,ve,ge,Le,je),Le&&R("已手动解除合并独占锁"),je!==void 0&&R(je?"已暂停合并与测试队列":"已恢复合并与测试队列"),await de.refreshAll(!1,!0)}catch(at){R(`更新运行配置失败：${at.message}`)}},onProbeAntigravity:async()=>{try{let q=await e.probeAntigravity();return R(q.message||(q.connected?"Antigravity 连接正常":"Antigravity 未连接")),await de.refreshAll(!1,!0),q}catch(q){return R(`检测 Antigravity 连接失败：${q.message}`),null}},onConnectAntigravity:async q=>{try{let ne=await e.connectAntigravity(q);return R(ne.message||(ne.connected?"Antigravity 已连接":"Antigravity 连接失败")),ne.connected&&await de.refreshAll(!1,!0),ne}catch(ne){return R(`连接 Antigravity 失败：${ne.message}`),null}},onProbeAdapter:async q=>{try{let ne=await e.probeAdapter(q),ve=ne.connected?`${q} 连接正常`:`${q} 未连接`,ge=typeof ne.syncedModelCount=="number"&&ne.syncedModelCount>0?`（已同步 ${ne.syncedModelCount} 个模型）`:"";return R(`${ne.message||ve}${ge}`),await de.refreshAll(!1,!0),ne}catch(ne){return R(`检测 ${q} 连接失败：${ne.message}`),null}},onRefreshAdapterModels:async q=>{try{let ne=await e.refreshAdapterModels(q),ve=ne.models?.length??0;return R(`已刷新 ${ne.adapterName||q} 模型列表（共 ${ve} 个模型）`),await de.refreshAll(!1,!0),ne}catch(ne){return R(`刷新 ${q} 模型失败：${ne.message}`),null}},onApplyPerformancePreset:async q=>{try{let ne=await e.applyPerformancePreset(q,!1);R(ne.record.succeeded?`已应用性能预设「${ne.record.presetName}」：${ne.record.summary}`:`预设「${ne.record.presetName}」部分失败：${ne.record.errorMessage||ne.record.summary}`),await de.refreshAll(!1,!0),ee.syncStatus(!0)}catch(ne){R(`应用性能预设失败：${ne.message}`)}},onOpenPerformancePlanModal:()=>{ie.closeAllPopovers(),we()},onOpenTestProfilerModal:()=>{ie.closeAllPopovers(),Ye(t)&&Q.open(t)},onShowToast:q=>{R(q)}},oe={onSwitchRepo:async q=>{try{let ne=await e.switchRepository(q);R(`已切换仓库：${ne.repository.name}`),W(),await de.refreshAll(!1,!0)}catch(ne){R(`切换仓库失败：${ne.message}`)}},onOpenManager:q=>{l.open(t,q)}},ee=Eo(e,{getBoardState:()=>t,onRefreshAll:(q,ne)=>de.refreshAll(q,ne),onToggleDispatchPaused:q=>Z.onUpdateRuntime(q)}),ie=Bo({getBoardState:()=>t,getActiveView:()=>r,filterState:I,popoverCallbacks:Z,repoSwitcherCallbacks:oe,isUpdateReconnecting:()=>L,getUpdateReconnectMessage:()=>E,getSystemLifecycleMode:()=>S,getSystemLifecycleMessage:()=>O,onRenderHibernateControlsAndBanner:()=>ee.renderControlsAndBanner(),onRenderBatchActionBar:()=>{pa({batchActionBarEl:P,transport:e,getBoardState:()=>t,getActiveView:()=>r,selectedTaskIds:m,clearLastSelectedTaskId:()=>{f=null},getSelectedTaskId:()=>o,onCloseDetailDrawer:p,onOpenBatchEdit:(q,ne)=>V.open(q,ne),onRenderMainView:He,onRefreshAll:(q,ne)=>de.refreshAll(q,ne)})},onRenderFollowAgentPopover:()=>y.renderPopover(),onOpenUpdateModal:()=>j.open(),onOpenSystemModal:()=>te.open(),onReconnectSystem:()=>te.reconnect(),onOpenScheduleModal:q=>J.open(q),onOpenDetail:q=>{$e(q,!1)},onOpenRepoManager:(q,ne)=>l.open(q,ne),onTimelineThemeChanged:()=>{r==="timeline"&&t&&n&&Ye(t)&&He()},onRefreshAll:(q,ne)=>de.refreshAll(q,ne)}),de=ua(e,{getBoardState:()=>t,setBoardState:q=>{t=q},getTimelineReport:()=>n,setTimelineReport:q=>{n=q},setLedgerReport:q=>{s=q},getActiveView:()=>r,getFilterState:()=>I,getArchivedSectionExpanded:()=>u,getTimelineIncludeArchived:()=>v,getTimelineRangePreset:()=>A,getSelectedTaskId:()=>o,isWorkflowStudioMounted:()=>g,isUpdateReconnecting:()=>L,getSystemLifecycleMode:()=>S,isHibernateTrackingActive:()=>ee.isTrackingActive(),onFollowAgentRepoMeta:q=>y.setRepoMeta(q),liveEventCallbacks:{onConnectionState:q=>y.setConnectionState(q),onConnectedMeta:q=>{typeof q.latestSeq=="number"&&y.setRepoMeta({latestSeq:q.latestSeq})},onActivity:q=>y.handleActivity(q),onResyncRequired:q=>y.handleResyncRequired(q)},onRenderMainView:()=>He(),onRenderHeaderAndPopovers:()=>ie.renderHeaderAndPopovers(),onSyncHibernateStatus:q=>{ee.syncStatus(q)},onOpenDetailSilent:q=>$e(q,!0),onRefreshWorkflowCatalog:()=>{X.refreshCatalogOnly()},onRefreshSessionLocalIfOpen:()=>{ae.refreshIfOpen(),G.refreshIfOpen(),pe.refreshIfOpen()},onRenderErrorState:(q,ne)=>Ie(q,ne),onInitialConnected:()=>{j.loadInitialStatus(),ee.syncStatus(!0)}}),ke={onRefresh:()=>e.getPerformancePlans(),onSetEnabled:async q=>{let ne=await e.setPerformancePlanEnabled(q);return await de.refreshAll(!0,!0),ne},onSavePreset:async q=>{let ne=await e.savePerformancePreset(q);return await de.refreshAll(!0,!0),ne.snapshot},onDeletePreset:async q=>{let ne=await e.deletePerformancePreset(q);return await de.refreshAll(!0,!0),ne},onApplyPreset:async(q,ne)=>{let ve=await e.applyPerformancePreset(q,ne);return await de.refreshAll(!0,!0),ee.syncStatus(!0),ve},onSaveRule:async q=>{let ne=await e.savePerformanceRule(q);return await de.refreshAll(!0,!0),ne.snapshot},onDeleteRule:async q=>{let ne=await e.deletePerformanceRule(q);return await de.refreshAll(!0,!0),ne},onToggleRule:async(q,ne)=>{let ve=await e.togglePerformanceRule(q,ne);return await de.refreshAll(!0,!0),ve.snapshot},onApplyTemplate:async q=>{let ne=await e.applyPerformanceTemplate(q);return await de.refreshAll(!0,!0),ne},onConfirm:(q,ne,ve="确定",ge=!1)=>Fe(ne,q,ve,ge),onShowToast:q=>R(q)};async function we(){Re("perfPlanModal");try{t?.performancePlan&&dt(t.performancePlan,ke);let q=await e.getPerformancePlans();dt(q,ke)}catch(q){R(`加载性能计划失败：${q.message}`)}}function he(){if(!t||!t.snapshot){R("请先添加或选择一个 Git 仓库");return}let q=document.getElementById("fastForwardTargetHint");q&&(q.textContent=`目标仓库：${t.snapshot.repositoryName} · 本地分支：${t.snapshot.baseBranch}`),document.getElementById("fastForwardCleanUntracked").checked=!1,Re("fastForwardModal")}async function Se(){try{if(!Ye(t)){R("请先添加或选择一个 Git 仓库");return}r!=="board"&&(r="board"),u?He():(u=!0,await de.refreshAll(!1,!0)),window.requestAnimationFrame(()=>{Jo(M,"archived")})}catch(q){R(`跳转归档区失败：${q.message}`)}}function Ie(q,ne){if(t){R(`${q}：${ne}`);return}kn(M),M.className="tree-page",M.innerHTML=`
      <div style="padding:36px 18px;text-align:center;color:var(--text-muted);">
        <div style="font-size:14px;font-weight:600;color:var(--err);margin-bottom:8px;">${a(q)}</div>
        <div style="font-size:12px;margin-bottom:14px;white-space:pre-wrap;word-break:break-word;">${a(ne)}</div>
        <button id="retryBootBtn" class="btn btn-primary">立即重试</button>
      </div>
    `;let ve=document.getElementById("retryBootBtn");ve&&(ve.onclick=()=>{de.refreshAll(!1,!0)})}function He(){if(t){if(ie.renderHeaderAndPopovers(),r==="workflows"){P.classList.add("hidden"),kn(M);let q=d;d=null,g?(X.updateBoardState(t),q&&X.openRef(q)):(g=!0,X.mount(M,t,q)),nn();return}if(g&&(X.unmount(),g=!1),!Ye(t)){P.classList.add("hidden"),kn(M),Mo(M,t,e,{onRepositoryChanged:async()=>{W(),await de.refreshAll(!1,!0)},onUserConfigUpdated:async()=>{await de.refreshAll(!1,!0)},onOpenWorkflowLibrary:()=>{re()},onOpenSessionLocal:()=>{ae.open()}});return}r==="board"?Qo(M,t,{archivedSectionExpanded:u,collapsedTaskIds:c,selectedTaskIds:m},{onSelectTask:q=>{$e(q,!1)},onToggleTaskSelection:(q,ne,ve,ge)=>{if(ve&&f!==null&&ge.length>0){let Le=ge.indexOf(f),je=ge.indexOf(q);if(Le>=0&&je>=0){let at=Math.min(Le,je),Qt=Math.max(Le,je);for(let ct=at;ct<=Qt;ct++)ne?m.add(ge[ct]):m.delete(ge[ct])}else ne?m.add(q):m.delete(q)}else ne?m.add(q):m.delete(q);f=q,He()},onToggleSectionSelection:(q,ne)=>{for(let ve of q)ne?m.add(ve):m.delete(ve);He()},onOpenTaskFolder:q=>{(async()=>{try{let ne=await e.openTaskStorageFolder(q);R(ne.message||`已打开工单 #${q} 文件空间`)}catch(ne){R(`打开文件空间失败：${ne.message}`)}})()},onForceWake:q=>{(async()=>{try{await e.forceWake(q,"用户从看板卡片点击强制唤醒"),R(`工单 #${q} 已强制唤醒`),await de.refreshAll(!1,!0)}catch(ne){R(`强制唤醒失败：${ne.message}`)}})()},onApprovePlan:q=>{(async()=>{let ne=t?.snapshot?.tasks?.find(ve=>ve.id===q);try{await e.approvePlan(q,!0,{expectedRevision:ne?.revision,expectedPlanSha256:ne?.currentPlanSha256??void 0}),R(`工单 #${q} 已批准并开工`),await de.refreshAll(!1,!0)}catch(ve){await ht(ve,{actionLabel:`批准工单 #${q} 方案`,onRefresh:()=>de.refreshAll(!1,!0)})||R(`批准失败：${ve.message}`)}})()},onCompleteManualTask:q=>{(async()=>{let ne=t?.snapshot?.tasks?.find(ge=>ge.id===q);if(await Fe(`确认人工参与工单 #${q}${ne?`《${ne.title}》`:""}已完成并解锁下游依赖工单吗？（如需填写处理备注或拉起 AI 协助会话，请点“取消”后点击卡片进入详情页）`,"确认完成人工工单","确认完成"))try{await e.completeTask(q,"人工确认完成"),R(`人工参与工单 #${q} 已确认完成`),await de.refreshAll(!1,!0)}catch(ge){R(`标记完成失败：${ge.message}`)}})()},onRetryTask:q=>{(async()=>{try{await e.retryTask(q),R(`工单 #${q} 已重新激活`),await de.refreshAll(!1,!0)}catch(ne){R(`重新激活失败：${ne.message}`)}})()},onStartTaskNow:q=>{(async()=>{try{await e.startTaskNow(q),R(`工单 #${q} 已手动开始执行`),await de.refreshAll(!1,!0)}catch(ne){R(`手动开始执行失败：${ne.message}`)}})()},onArchiveTask:(q,ne)=>{(async()=>{try{let ve=await e.archiveTask(q,ne);R(ve.message||(ne?`工单 #${q} 已归档`:`工单 #${q} 已取消归档`)),ne&&o===q&&p(),await de.refreshAll(!1,!0)}catch(ve){R(`归档操作失败：${ve.message}`)}})()},onBulkArchiveDone:q=>{q.length&&(async()=>{R(`正在归档 ${q.length} 条已完成工单...`);try{let ne=await e.archiveTasksBatch(q,!0);o!==null&&q.includes(o)&&p(),R(ne.message||`已归档 ${ne.archivedTaskCount??q.length} 条已完成工单`),await de.refreshAll(!1,!0)}catch(ne){R(`批量归档失败：${ne.message}`)}})()},onToggleTreeNode:q=>{c.has(q)?c.delete(q):c.add(q),He()},onSetTreeCollapsedAll:(q,ne)=>{for(let ve of q)ne?c.add(ve):c.delete(ve);He()},onToggleArchivedSection:()=>{u=!u,de.refreshAll(!1,!0)}}):(kn(M),n?ei(M,n,t.snapshot.tags||[],{onSelectTask:q=>{$e(q,!1)},includeArchived:v,onToggleIncludeArchived:()=>{v=!v,de.refreshAll(!1,!0)},rangePreset:I.timePreset!=="all"?I.timePreset==="custom"?"custom":I.timePreset:A,onChangeRangePreset:q=>{A=q,I.timePreset!=="all"&&(I.timePreset="all",ie.hideCustomTimeWrap()),de.refreshAll(!1,!0)},ledgerReport:s}):(M.className="tree-page",M.innerHTML='<div class="empty-col" style="padding:32px;">正在加载时间与并行度分析...</div>')),nn(),U.refresh(t),V.refresh(t),b.refresh(t),C.refresh(t),J.refresh(t)}}function Ge(q,ne){if(N.delete(q),N.set(q,ne),N.size>40){let ve=N.keys().next().value;ve!==void 0&&N.delete(ve)}}function Pe(q){let ne=t?.snapshot;if(!ne)return null;let ve=ne.tasks||[],ge=ve.find(Ee=>Ee.id===q);if(!ge)return null;let Le=new Map(ve.map(Ee=>[Ee.id,Ee])),je=new Map((ne.tags||[]).map(Ee=>[Ee.id,Ee])),at=ge.parentTaskId?Le.get(ge.parentTaskId)??null:null,Qt=ve.filter(Ee=>Ee.parentTaskId===q),ct=ve.filter(Ee=>(Ee.dependencyIds||[]).includes(q)),Vn=(ge.dependencyIds||[]).map(Ee=>Le.get(Ee)).filter(Ee=>!!Ee).map(Ee=>({taskId:Ee.id,title:Ee.title,status:Ee.status,mergedCommitHash:Ee.mergedCommitHash??null})),ye=(ge.tagIds||[]).map(Ee=>je.get(Ee)).filter(Ee=>!!Ee),fe=t?.testQueue,Be=[...fe?.running||[],...fe?.queued||[],...fe?.recentCompleted||[]].find(Ee=>Ee.taskId===q)??null;return{detail:{task:ge,parentTask:at,subtasks:Qt,subtaskProgress:ne.subtaskProgressByTaskId?.[String(q)]??null,tags:ye,prerequisites:Vn,dependents:ct,events:[],stageSpans:[],messages:[],attachments:[],workspaceFiles:[],unreadMessageCount:ne.unreadMessageCounts?.[String(q)]??0},sessionOpenHint:"",liveSessionState:null,waiterConnected:(t?.connectedWaiterTaskIds||[]).includes(q),collabWaiterConnected:(t?.connectedCollabWaiterTaskIds||[]).includes(q),mergeWaiterConnected:(t?.connectedMergeWaiterTaskIds||[]).includes(q),pendingMergeRetry:(t?.pendingMergeRetryTaskIds||[]).includes(q),isStaleSession:(ne.staleSessionTaskIds||[]).includes(q),sessionActivity:ne.sessionActivities?.[String(q)]??null,latestTestRun:Be}}function pt(q){if(!q?.detail?.task)throw new Error("工单详情数据不完整");let ne=new Map((t?.snapshot?.tasks||[]).map(Le=>[Le.id,Le])),ve=t?.mergeQueue?.active??null,ge=t?.mergeQueue?.queued?.find(Le=>Le.taskId===q.detail.task.id);eo(q,e,{onRefresh:()=>de.refreshAll(!0,!0),onSelectTask:Le=>{$e(Le,!1)},onEditTask:(Le,je)=>{t&&U.openEdit(t,Le,je)},onCreateSubtask:Le=>{t&&U.openCreate(t,Le)},onOpenDocument:Le=>{x.openDocument(Le)},onOpenTaskLogs:Le=>{_.openLiveLogs(Le)},onOpenTestLogFile:Le=>{let je=Le.startsWith("run-")?`${Le}.log`:`run-${Le}.log`;_.openLogFile("test",je)},onCloseDrawer:p},{schedules:t?.snapshot?.scheduledTasks||[],allTasksById:ne,activeMerge:ve,mergeQueueEntry:ge,hibernateActive:!!t?.snapshot?.hibernateActive,adapters:t?.adapters||[]}),nn()}async function $e(q,ne){if(ne){let ge=document.getElementById("detailDrawer");if(!ge||ge.classList.contains("hidden"))return}let ve=++T;if(o=q,!ne){let ge=N.get(q),Le=!1;if(ge)try{pt(ge),Le=!0}catch{N.delete(q)}if(!Le)try{let je=Pe(q);if(je){pt(je);let at=document.getElementById("detailSlotEvents");at&&(at.innerHTML='<div class="text-muted" style="font-size:11.5px;padding:6px 0;">正在同步完整时间线、消息与附件...</div>')}}catch{}}try{let ge=await e.getTask(q);if(ve!==T||o!==q)return;if(!ge?.detail?.task)throw new Error("服务端返回的工单详情格式异常");pt(ge),Ge(q,ge)}catch(ge){if(L||S!=="normal")return;!ne&&ve===T&&o===q&&R(`读取详情失败：${ge.message}`)}}h.onclick=()=>{de.refreshAll(!1,!0)},H.onclick=()=>{ie.closeAllPopovers(),Ye(t)&&U.openCreate(t,null)},z.onclick=()=>{ie.closeAllPopovers(),ae.open()},$.onclick=()=>{ie.closeAllPopovers(),G.open()},k.onclick=()=>{ie.closeAllPopovers(),pe.open()},F.onclick=()=>{ie.closeAllPopovers(),Se()},document.getElementById("menuWorkflowLibraryBtn").onclick=()=>{ie.closeAllPopovers(),re()},document.getElementById("menuBrickDraftBtn").onclick=()=>{ie.closeAllPopovers(),pe.open()},document.getElementById("menuDelegationsBtn").onclick=()=>{ie.closeAllPopovers(),G.open()},document.getElementById("menuSessionWorkflowsBtn").onclick=()=>{ie.closeAllPopovers(),ae.open()},document.getElementById("menuRepoMgrBtn").onclick=()=>{ie.closeAllPopovers(),l.open(t,"repos")},document.getElementById("menuPerfPlanBtn").onclick=()=>{ie.closeAllPopovers(),we()},document.getElementById("menuTestProfilerBtn").onclick=()=>{ie.closeAllPopovers(),Ye(t)?Q.open(t):R("请先添加或选择一个 Git 仓库")},document.getElementById("menuExtensionsBtn").onclick=()=>{ie.closeAllPopovers(),se.open(t)},document.getElementById("menuFastForwardMainBtn").onclick=()=>{ie.closeAllPopovers(),he()},document.getElementById("menuScheduleBtn").onclick=()=>{ie.closeAllPopovers(),Ye(t)?J.open(t):R("请先添加或选择一个 Git 仓库")},document.getElementById("menuTagBtn").onclick=()=>{ie.closeAllPopovers(),Ye(t)?b.open(t):R("请先添加或选择一个 Git 仓库")},document.getElementById("menuMaintBtn").onclick=()=>{ie.closeAllPopovers(),Ye(t)?C.open(t):R("请先添加或选择一个 Git 仓库")},document.getElementById("menuLogsBtn").onclick=()=>{ie.closeAllPopovers(),_.openLiveLogs()},document.getElementById("menuUpdateBtn").onclick=()=>{ie.closeAllPopovers(),j.open()},document.getElementById("menuSystemBtn").onclick=()=>{ie.closeAllPopovers(),te.open()},document.getElementById("menuAttachBtn").onclick=()=>{if(ie.closeAllPopovers(),!Ye(t)){R("请先添加或选择一个 Git 仓库");return}Re("attachModal",{focusSelector:"#inAttachSessionId"})},document.getElementById("closeAttachBtn").onclick=()=>Te("attachModal"),document.getElementById("cancelAttachBtn").onclick=()=>Te("attachModal"),document.getElementById("closePerfPlanModalBtn").onclick=()=>Te("perfPlanModal"),document.getElementById("closeFastForwardModalBtn").onclick=()=>Te("fastForwardModal"),document.getElementById("cancelFastForwardBtn").onclick=()=>Te("fastForwardModal"),document.getElementById("confirmFastForwardBtn").onclick=()=>{let q=document.getElementById("confirmFastForwardBtn"),ne=document.getElementById("fastForwardCleanUntracked").checked;q.disabled=!0,q.textContent="正在快进...",e.fastForwardMain(ne).then(ve=>(Te("fastForwardModal"),R(ve.message||"本地 main 已快进至远端"),de.refreshAll(!1,!0))).catch(ve=>{R(`快进本地 main 失败：${ve.message}`)}).finally(()=>{q.disabled=!1,q.textContent="确认快进本地 main"})},document.getElementById("closeDetailBtn").onclick=()=>{zn("detailDrawer","button")};let Ae=q=>{r!==q&&(r=q,cn(q,q==="workflows"?X.getSelectedRef():null),He(),q==="timeline"&&de.refreshAll(!1,!0))};document.getElementById("viewBoardBtn").onclick=()=>Ae("board"),document.getElementById("viewTimelineBtn").onclick=()=>Ae("timeline"),document.getElementById("viewWorkflowsBtn").onclick=()=>Ae("workflows"),de.bindHashChange({onOpenWorkflowStudio:q=>re(q),onSwitchView:q=>Ae(q)}),document.getElementById("attachForm").addEventListener("submit",q=>{q.preventDefault(),(async()=>{try{let ne=await e.attachSession({sessionId:document.getElementById("inAttachSessionId").value.trim(),title:document.getElementById("inAttachTitle").value.trim()||void 0,description:document.getElementById("inAttachDesc").value.trim(),autoCompleteOnIdlePush:document.getElementById("inAttachAutoComplete").checked});document.getElementById("attachForm").reset(),document.getElementById("inAttachAutoComplete").checked=!0,Te("attachModal"),R(`已绑定现有会话为工单 #${ne.id}`),await de.refreshAll(!1,!0)}catch(ne){R(`绑定失败：${ne.message}`)}})()}),window.addEventListener("keydown",q=>{if(q.key==="Escape"){ie.closeAllPopovers(),Tn()===null&&m.size>0&&(m.clear(),f=null,He());return}if(Tn()!==null)return;let ne=q.target?.tagName;ne==="INPUT"||ne==="TEXTAREA"||ne==="SELECT"||q.ctrlKey||q.metaKey||q.altKey||(q.key==="/"?r!=="workflows"&&(q.preventDefault(),ie.focusSearch()):q.key==="1"?Ae("board"):q.key==="2"?Ae("timeline"):q.key==="3"&&Ae("workflows"))}),window.addEventListener("error",q=>{Ie("看板脚本运行异常",q.message||"未知脚本错误")}),window.addEventListener("unhandledrejection",q=>{if(L||S!=="normal")return;let ne=q.reason instanceof Error?q.reason.message:String(q.reason??"未知异步错误");Ie("看板异步请求异常",ne)}),de.connectAndStart()}function $i(e,t,n){let s=new Error(e);if(typeof n=="number"&&(s.status=n),!t)return s;let o=t.details&&typeof t.details=="object"?t.details:void 0;typeof t.code=="string"&&t.code.trim()&&(s.code=t.code.trim()),typeof t.actualSourceSha256=="string"&&t.actualSourceSha256.trim()&&(s.actualSourceSha256=t.actualSourceSha256.trim()),typeof t.taskId=="number"?s.taskId=t.taskId:typeof o?.taskId=="number"&&(s.taskId=o.taskId),typeof t.expectedRevision=="number"?s.expectedRevision=t.expectedRevision:typeof o?.expectedRevision=="number"&&(s.expectedRevision=o.expectedRevision),typeof t.currentRevision=="number"?s.currentRevision=t.currentRevision:typeof o?.currentRevision=="number"&&(s.currentRevision=o.currentRevision),typeof t.lastReason=="string"&&(s.lastReason=t.lastReason),typeof t.retryable=="boolean"?s.retryable=t.retryable:typeof o?.retryable=="boolean"&&(s.retryable=o.retryable),typeof t.checkpointId=="string"?s.checkpointId=t.checkpointId:typeof o?.checkpointId=="string"&&(s.checkpointId=o.checkpointId),typeof t.expectedFingerprint=="string"?s.expectedFingerprint=t.expectedFingerprint:typeof o?.expectedFingerprint=="string"&&(s.expectedFingerprint=o.expectedFingerprint),typeof t.currentFingerprint=="string"?s.currentFingerprint=t.currentFingerprint:typeof o?.currentFingerprint=="string"&&(s.currentFingerprint=o.currentFingerprint);let i=Array.isArray(t.divergedFiles)?t.divergedFiles:Array.isArray(o?.divergedFiles)?o.divergedFiles:void 0;return i&&(s.divergedFiles=i.map(String)),o&&(s.details=o),s}function Ze(e){let t=new URLSearchParams;for(let[s,o]of Object.entries(e))o==null||o===""||(Array.isArray(o)?o.length>0&&t.set(s,o.join(",")):t.set(s,String(o)));let n=t.toString();return n?`?${n}`:""}var fs="X-AgentBoard-Ui-Token",It=null,ps=null;function pl(e){let t=(e||"GET").toUpperCase();return t!=="GET"&&t!=="HEAD"&&t!=="OPTIONS"}async function fl(){return It||(ps||(ps=(async()=>{try{let e=await fetch("/api/ui/session",{method:"GET",credentials:"same-origin"}),t=e.headers.get(fs);if(t)return It=t,It;if(e.ok){let n=await e.json();if(typeof n.uiToken=="string"&&n.uiToken)return It=n.uiToken,It}}catch{}finally{ps=null}return It})()),ps)}async function le(e,t={}){pl(t.method)&&!It&&await fl();let n=new Headers(t.headers);n.has("Content-Type")||n.set("Content-Type","application/json"),It&&!n.has(fs)&&n.set(fs,It);let s=await fetch(e,{...t,credentials:t.credentials??"same-origin",headers:n}),o=s.headers.get(fs);o&&(It=o);let i=await s.text(),r={};if(i)try{r=JSON.parse(i)}catch{throw s.ok?new Error("服务端返回了非 JSON 响应"):new Error(`请求失败（HTTP ${s.status}）`)}if(!s.ok){let d=typeof r.error=="string"&&r.error||`请求失败（HTTP ${s.status}）`;throw $i(d,r,s.status)}return r}var ms=class{mode="web";eventSource=null;sseReconnectTimer;liveChangeHandler=null;liveCallbacks=null;lastEventSeq=null;hasConnectedOnce=!1;autoSyncStopped=!1;setLiveEventCallbacks(t){this.liveCallbacks=t}reconnectLiveStream(){this.autoSyncStopped&&(this.autoSyncStopped=!1),this.openSse()}openSse(){if(this.autoSyncStopped||!this.liveChangeHandler)return;this.sseReconnectTimer!==void 0&&(window.clearTimeout(this.sseReconnectTimer),this.sseReconnectTimer=void 0),this.eventSource&&(this.eventSource.close(),this.eventSource=null),this.liveCallbacks?.onConnectionState?.(this.hasConnectedOnce?"Reconnecting":"Connecting");let t=this.lastEventSeq!==null&&this.lastEventSeq>0?`/api/events?since=${encodeURIComponent(String(this.lastEventSeq))}`:"/api/events",n=new EventSource(t);this.eventSource=n,n.addEventListener("connected",s=>{this.hasConnectedOnce=!0,this.liveCallbacks?.onConnectionState?.("Connected");try{let o=JSON.parse(s.data||"{}");typeof o.latestSeq=="number"&&o.latestSeq>0&&(this.lastEventSeq===null||o.latestSeq>this.lastEventSeq)&&(this.lastEventSeq=o.latestSeq),this.liveCallbacks?.onConnectedMeta?.(o)}catch{}}),n.addEventListener("board_activity",s=>{if(!this.autoSyncStopped)try{let o=s,i=JSON.parse(o.data||"{}"),r=typeof i.seq=="number"?i.seq:Number(o.lastEventId||0);if(Number.isFinite(r)&&r>0){if(this.lastEventSeq!==null&&r<=this.lastEventSeq)return;this.lastEventSeq=r,i.seq=r}this.liveCallbacks?.onActivity?.(i)}catch{}}),n.addEventListener("resync_required",s=>{if(!this.autoSyncStopped){try{let o=JSON.parse(s.data||"{}");typeof o.latestSeq=="number"&&o.latestSeq>=0&&(this.lastEventSeq=o.latestSeq),this.liveCallbacks?.onResyncRequired?.(o)}catch{this.liveCallbacks?.onResyncRequired?.({reason:"cursor_out_of_range"})}this.liveChangeHandler?.()}}),n.addEventListener("board_changed",()=>{this.autoSyncStopped||this.liveChangeHandler?.()}),n.onerror=()=>{n.close(),this.eventSource===n&&(this.eventSource=null),this.autoSyncStopped?this.liveCallbacks?.onConnectionState?.("Disconnected"):(this.liveCallbacks?.onConnectionState?.("Reconnecting"),this.sseReconnectTimer=window.setTimeout(()=>this.openSse(),3e3))}}async connect(t,n){this.liveChangeHandler=n,this.autoSyncStopped=!1,this.openSse()}stopAutoSync(){this.autoSyncStopped=!0,this.sseReconnectTimer!==void 0&&(window.clearTimeout(this.sseReconnectTimer),this.sseReconnectTimer=void 0),this.eventSource&&(this.eventSource.close(),this.eventSource=null),this.liveCallbacks?.onConnectionState?.("Disconnected")}resumeAutoSync(){this.autoSyncStopped=!1,this.openSse()}getSnapshot(t){return le(`/api/board${Ze(t)}`)}listArchivedTasks(t){return le(`/api/tasks/archived${Ze(t)}`)}getTask(t){return le(`/api/tasks/${t}`)}createTask(t){return le("/api/tasks",{method:"POST",body:JSON.stringify(t)})}updateTask(t,n){return le(`/api/tasks/${t}`,{method:"PUT",body:JSON.stringify(n)})}batchUpdateTasks(t){return le("/api/tasks/batch-update",{method:"POST",body:JSON.stringify(t)})}attachSession(t){return le("/api/tasks/attach-session",{method:"POST",body:JSON.stringify(t)})}publishTask(t){return le(`/api/tasks/${t}/publish`,{method:"POST"})}switchToNewSession(t){return le(`/api/tasks/${t}/switch-new-session`,{method:"POST"})}approvePlan(t,n,s){let o={launchNewSession:n};return s?.expectedRevision!==void 0&&(o.expectedRevision=s.expectedRevision),s?.expectedPlanSha256&&(o.expectedPlanSha256=s.expectedPlanSha256),le(`/api/tasks/${t}/approve-plan`,{method:"POST",body:JSON.stringify(o)})}getTaskGovernance(t){return le(`/api/tasks/${t}/governance`)}approveExpandScope(t,n){return le(`/api/tasks/${t}/governance/expand-scope`,{method:"POST",body:JSON.stringify(n)})}listCheckpoints(t){return le(`/api/tasks/${t}/checkpoints`)}saveCheckpoint(t,n){return le(`/api/tasks/${t}/checkpoints`,{method:"POST",body:JSON.stringify(n?{label:n}:{})})}rollbackCheckpoint(t,n,s=!1){return le(`/api/tasks/${t}/checkpoints/rollback`,{method:"POST",body:JSON.stringify({checkpointId:n,...s?{force:!0}:{}})})}submitForMerge(t,n,s=!1,o){return le(`/api/tasks/${t}/submit-merge`,{method:"POST",body:JSON.stringify({completionSummary:n,acknowledgeMessages:s,...o?.skipTestCheck!==void 0?{skipTestCheck:o.skipTestCheck}:{},...o?.selfReviewSummary!==void 0?{selfReviewSummary:o.selfReviewSummary}:{},...o?.reviewFindings!==void 0?{reviewFindings:o.reviewFindings}:{},...o?.walkthroughDocPath!==void 0?{walkthroughDocPath:o.walkthroughDocPath}:{},...o?.walkthroughContent!==void 0?{walkthroughContent:o.walkthroughContent}:{},...o?.unresolved!==void 0?{unresolved:o.unresolved}:{}})})}completeTask(t,n,s){return le(`/api/tasks/${t}/complete`,{method:"POST",body:JSON.stringify({completionSummary:n,commitHash:s?.trim()||void 0})})}launchAssistSession(t,n){return le(`/api/tasks/${t}/launch-assist-session`,{method:"POST",body:JSON.stringify({instruction:n?.instruction?.trim()||void 0,adapterName:n?.adapterName?.trim()||void 0,model:n?.model?.trim()||void 0})})}recordParentAudit(t,n){return le(`/api/tasks/${t}/governance/parent-audit`,{method:"POST",body:JSON.stringify(n)})}retryTask(t,n){return le(`/api/tasks/${t}/retry`,{method:"POST",body:JSON.stringify(n?{retryMode:n}:{})})}startTaskNow(t){return le(`/api/tasks/${t}/start-now`,{method:"POST"})}requeueTask(t,n){return le(`/api/tasks/${t}/requeue`,{method:"POST",body:JSON.stringify({reason:n})})}archiveTask(t,n,s=!1){return le(`/api/tasks/${t}/archive`,{method:"POST",body:JSON.stringify({archived:n,includeSubtasks:s})})}archiveTasksBatch(t,n){return le("/api/tasks/archive-batch",{method:"POST",body:JSON.stringify({taskIds:t,archived:n})})}cancelTask(t,n,s,o){return le(`/api/tasks/${t}/cancel`,{method:"POST",body:JSON.stringify({cascadePolicy:n,cleanupWorktree:s,...o?{reason:o}:{}})})}listWorkflows(t={}){return le(`/api/workflows${Ze(t)}`)}getWorkflow(t){return le(`/api/workflows/item${Ze({ref:t})}`)}parseWorkflow(t){return le("/api/workflows/parse",{method:"POST",body:JSON.stringify(t)})}serializeWorkflow(t){return le("/api/workflows/serialize",{method:"POST",body:JSON.stringify(t)})}validateWorkflow(t){return le("/api/workflows/validate",{method:"POST",body:JSON.stringify(typeof t=="string"?{workflowId:t}:t)})}previewWorkflowGraph(t){return le("/api/workflows/preview-graph",{method:"POST",body:JSON.stringify(t)})}saveWorkflow(t){return le("/api/workflows/save",{method:"POST",body:JSON.stringify(t)})}deleteWorkflow(t,n){return le(`/api/workflows/item${Ze({ref:t,layer:n})}`,{method:"DELETE"})}listSkills(t={}){return le(`/api/skills${Ze(t)}`)}getWorkflowSchema(){return le("/api/workflows/schema")}getWorkflowAnalytics(t={}){return le(`/api/workflows/analytics${Ze({workflowId:t.workflowId,runId:t.runId,includeRounds:t.includeRounds!==void 0?String(t.includeRounds):void 0,limit:t.limit,carrier:t.carrier})}`)}listBricks(t={}){return le(`/api/workflows/bricks${Ze(t)}`)}getBrick(t){return le(`/api/workflows/bricks/item${Ze({ref:t})}`)}listDrafts(t={}){return le(`/api/workflows/drafts${Ze(t)}`)}getDraft(t){return le(`/api/workflows/drafts/${encodeURIComponent(t)}`)}approveDraftForTrial(t,n){return le(`/api/workflows/drafts/${encodeURIComponent(t)}/approve-trial`,{method:"POST",body:JSON.stringify({expectedContentSha256:n.expectedContentSha256,approvedBy:n.approvedBy??"user",approvalSource:"user:http_api"})})}promoteDraft(t,n){return le(`/api/workflows/drafts/${encodeURIComponent(t)}/promote`,{method:"POST",body:JSON.stringify({expectedContentSha256:n.expectedContentSha256,targetLayer:n.targetLayer??"repo",approvedBy:n.approvedBy??"user",approvalSource:"user:http_api"})})}rejectDraft(t,n){return le(`/api/workflows/drafts/${encodeURIComponent(t)}/reject`,{method:"POST",body:JSON.stringify({rejectedBy:n?.rejectedBy??"user",approvalSource:"user:http_api"})})}listDelegations(t={}){return le(`/api/workflows/delegations${Ze(t)}`)}getDelegation(t){return le(`/api/workflows/delegations/${encodeURIComponent(t)}`)}cancelDelegation(t,n){return le(`/api/workflows/delegations/${encodeURIComponent(t)}/cancel`,{method:"POST",body:JSON.stringify(n?{reason:n}:{})})}listWorkflowRuns(t={}){return le(`/api/workflows/runs${Ze({carrier:t.carrier??"session_local",activeOnly:t.activeOnly,limit:t.limit})}`)}startSessionLocalWorkflow(t){return le("/api/workflows/runs",{method:"POST",body:JSON.stringify(t)})}cancelSessionLocalWorkflow(t,n){return le(`/api/workflows/runs/${encodeURIComponent(t)}/cancel`,{method:"POST",body:JSON.stringify(n?{reason:n}:{})})}getWorkflowRun(t){return le(`/api/workflows/runs/${encodeURIComponent(t)}`)}getWorkflowApproval(t){return le(`/api/workflows/runs/${encodeURIComponent(t)}/approval`)}resolveWorkflowApproval(t,n){return le(`/api/workflows/runs/${encodeURIComponent(t)}/approval`,{method:"POST",body:JSON.stringify(n)})}forceWake(t,n){return le(`/api/tasks/${t}/force-wake`,{method:"POST",body:JSON.stringify({reason:n})})}getTimeline(t){return le(`/api/analytics/timeline${Ze(t)}`)}getLedgerAnalytics(t={}){return le(`/api/analytics/ledger${Ze(t)}`)}inspectCommits(t){return le(`/api/tasks/${t}/commits`)}sendMessage(t,n,s,o){return le(`/api/tasks/${t}/messages`,{method:"POST",body:JSON.stringify({senderRole:"User",kind:s,content:n,attachmentIds:o&&o.length>0?o:[]})})}ackMessages(t){return le(`/api/tasks/${t}/messages/ack`,{method:"POST",body:"{}"})}listSteeringNotes(t,n=!1){return le(`/api/tasks/${t}/steering${n?"?pendingOnly=true":""}`)}steerTask(t,n){return le(`/api/tasks/${t}/steer`,{method:"POST",body:JSON.stringify(n)})}async uploadAttachment(t,n){let s=new FormData;s.append("file",t,t.name||"attachment"),n?.taskId!==void 0&&s.append("taskId",String(n.taskId)),n?.caption&&s.append("caption",n.caption),n?.relativePath&&s.append("relativePath",n.relativePath),n?.overwrite&&s.append("overwrite","true");let o=await fetch("/api/attachments",{method:"POST",body:s}),i=await o.text(),r={};if(i)try{r=JSON.parse(i)}catch{throw o.ok?new Error("上传附件返回了非 JSON 响应"):new Error(`上传附件失败（HTTP ${o.status}）`)}if(!o.ok)throw new Error(typeof r.error=="string"&&r.error||`上传附件失败（HTTP ${o.status}）`);return r}deleteAttachment(t){return le(`/api/attachments/${encodeURIComponent(t)}`,{method:"DELETE"})}getCachedAttachmentPreviewUrl(t){return t.downloadUrl||`/api/attachments/${encodeURIComponent(t.id)}`}async getAttachmentPreviewUrl(t){return this.getCachedAttachmentPreviewUrl(t)||`/api/attachments/${encodeURIComponent(t.id)}`}async downloadAttachment(t){let n=t.downloadUrl||`/api/attachments/${encodeURIComponent(t.id)}`,s=document.createElement("a");s.href=`${n}?download=1`,s.download=t.fileName||"attachment",s.rel="noopener",document.body.appendChild(s),s.click(),s.remove()}encodeTaskFileUrl(t,n){let s=n.replace(/\\/g,"/").split("/").map(o=>encodeURIComponent(o)).join("/");return`/api/tasks/${t}/files/${s}`}listTaskFiles(t){return le(`/api/tasks/${t}/files`)}openTaskStorageFolder(t){return le(`/api/tasks/${t}/files/open-folder`,{method:"POST"})}readTaskTextFile(t,n){return le(`${this.encodeTaskFileUrl(t,n)}?asText=true`)}writeTaskTextFile(t,n,s){return le(this.encodeTaskFileUrl(t,n),{method:"PUT",body:JSON.stringify(s)})}deleteTaskFile(t,n){return le(this.encodeTaskFileUrl(t,n),{method:"DELETE"})}async getTaskFileUrl(t,n){return this.encodeTaskFileUrl(t,n)}async downloadTaskFile(t,n,s){let o=this.encodeTaskFileUrl(t,n),i=document.createElement("a");i.href=`${o}?download=1`,i.download=s||n.split("/").pop()||"file",i.rel="noopener",document.body.appendChild(i),i.click(),i.remove()}queryLogs(t={}){return le(`/api/logs${Ze(t)}`)}listLogFiles(t="all"){return le(`/api/logs/files${Ze({kind:t})}`)}readLogFileTail(t,n,s=400){return le(`/api/logs/files/content${Ze({kind:t,file:n,tailLines:s})}`)}createTag(t){return le("/api/tags",{method:"POST",body:JSON.stringify(t)})}updateTag(t,n){return le(`/api/tags/${t}`,{method:"PUT",body:JSON.stringify(n)})}deleteTag(t,n){return le(`/api/tags/${t}?policy=${encodeURIComponent(n)}`,{method:"DELETE"})}seedDefaultTags(){return le("/api/tags/seed-defaults",{method:"POST"})}saveModel(t,n,s,o){return le("/api/models",{method:"POST",body:JSON.stringify({adapterName:t,modelId:n,displayName:s,description:o})})}deleteModel(t,n){return le(`/api/models/${encodeURIComponent(t)}/${encodeURIComponent(n)}`,{method:"DELETE"})}updateRuntime(t,n,s,o,i,r){return le("/api/runtime",{method:"PUT",body:JSON.stringify({dispatchPaused:t,maxConcurrency:n,maxConcurrentTestRuns:s,testMaxCpuCores:o,clearMergeLock:i,queuesPaused:r})})}async listOrphanWorktrees(){let t=await le("/api/maintenance/worktrees");return Array.isArray(t)?t:[]}cleanupOrphanWorktrees(t,n){return le("/api/maintenance/worktrees/cleanup",{method:"POST",body:JSON.stringify({worktreePaths:t,deleteBranches:n})})}fastForwardMain(t){return le("/api/maintenance/fast-forward-main",{method:"POST",body:JSON.stringify({cleanUntracked:t})})}getPerformancePlans(){return le("/api/performance-plans")}setPerformancePlanEnabled(t){return le("/api/performance-plans/enabled",{method:"PUT",body:JSON.stringify({enabled:t})})}savePerformancePreset(t){return le("/api/performance-plans/presets",{method:"POST",body:JSON.stringify(t)})}deletePerformancePreset(t){return le(`/api/performance-plans/presets/${encodeURIComponent(t)}`,{method:"DELETE"})}applyPerformancePreset(t,n=!1){return le(`/api/performance-plans/presets/${encodeURIComponent(t)}/apply`,{method:"POST",body:JSON.stringify({notify:n})})}savePerformanceRule(t){return le("/api/performance-plans/rules",{method:"POST",body:JSON.stringify(t)})}deletePerformanceRule(t){return le(`/api/performance-plans/rules/${encodeURIComponent(t)}`,{method:"DELETE"})}togglePerformanceRule(t,n){return le(`/api/performance-plans/rules/${encodeURIComponent(t)}/toggle`,{method:"POST",body:JSON.stringify({enabled:n})})}applyPerformanceTemplate(t=!1){return le("/api/performance-plans/apply-template",{method:"POST",body:JSON.stringify({replaceExisting:t})})}createSchedule(t){return le("/api/schedules",{method:"POST",body:JSON.stringify(t)})}updateSchedule(t,n){return le(`/api/schedules/${t}`,{method:"PUT",body:JSON.stringify(n)})}deleteSchedule(t){return le(`/api/schedules/${t}`,{method:"DELETE"})}toggleSchedule(t,n){return le(`/api/schedules/${t}/toggle`,{method:"POST",body:JSON.stringify({enabled:n})})}triggerScheduleNow(t){return le(`/api/schedules/${t}/trigger`,{method:"POST"})}clearScheduleWarning(t){return le(`/api/schedules/${t}/clear-warning`,{method:"POST"})}probeAntigravity(){return le("/api/adapters/antigravity/probe",{method:"POST"})}connectAntigravity(t){return le("/api/adapters/antigravity/connect",{method:"POST",body:JSON.stringify(t)})}probeAdapter(t){return le(`/api/adapters/${encodeURIComponent(t)}/probe`,{method:"POST"})}refreshAdapterModels(t){return le(`/api/adapters/${encodeURIComponent(t)}/models/refresh`,{method:"POST"})}listRepositories(){return le("/api/repos")}addOrCreateRepository(t){return le("/api/repos",{method:"POST",body:JSON.stringify(t)})}updateRepositorySettings(t,n){return le(`/api/repos/${encodeURIComponent(t)}`,{method:"PUT",body:JSON.stringify(n)})}switchRepository(t){return le(`/api/repos/${encodeURIComponent(t)}/activate`,{method:"POST"})}removeRepository(t,n=!1){return le(`/api/repos/${encodeURIComponent(t)}${n?"?force=true":""}`,{method:"DELETE"})}updateUserConfig(t){return le("/api/user-config",{method:"PUT",body:JSON.stringify(t)})}browseFileSystem(t){return le(`/api/fs/browse${Ze({path:t?.path,mode:t?.mode,includeHidden:t?.includeHidden?"true":void 0})}`)}createDirectory(t,n){return le("/api/fs/mkdir",{method:"POST",body:JSON.stringify({parentPath:t,folderName:n})})}getUpdateStatus(){return le("/api/update/status")}checkForUpdates(){return le("/api/update/check",{method:"POST",body:"{}"})}applyUpdate(t=!1){return le("/api/update/apply",{method:"POST",body:JSON.stringify({forceDuringMerge:t})})}cancelUpdate(){return le("/api/update/cancel",{method:"POST",body:"{}"})}dismissUpdateResult(){return le("/api/update/dismiss-result",{method:"POST",body:"{}"})}getSystemStatus(){return le("/api/system/status")}restartSystem(){return le("/api/system/restart",{method:"POST",body:"{}"})}shutdownSystem(){return le("/api/system/stop",{method:"POST",body:"{}"})}getHibernateStatus(t){return le(`/api/system/hibernate-status${Ze({scope:t?.scope||"all",repoId:t?.repoId})}`)}hibernateAll(t){return le("/api/system/hibernate",{method:"POST",body:JSON.stringify({scope:t?.scope||"all",repoId:t?.repoId,reason:t?.reason,triggeredBy:"web_ui",drainMergeTimeoutSeconds:t?.drainMergeTimeoutSeconds})})}resumeAll(t){return le("/api/system/resume",{method:"POST",body:JSON.stringify({scope:t?.scope||"all",repoId:t?.repoId,reason:t?.reason,triggeredBy:"web_ui"})})}getTestProfiler(t=15,n=15){return le(`/api/tests/profiler${Ze({top:t,recentRuns:n})}`)}previewSmartTest(t){return le(`/api/tests/smart-config/preview${Ze({preset:t?.preset,changedPaths:t?.changedPaths,forceFull:t?.forceFull?"true":void 0})}`)}generateSmartTest(t){return le("/api/tests/smart-config/generate",{method:"POST",body:JSON.stringify(t||{})})}listExtensions(t=!1){return le(`/api/extensions${Ze({includeShadowed:t?"true":void 0})}`)}describeExtension(t){return le(`/api/extensions/${encodeURIComponent(t)}`)}planExtension(t){return le("/api/extensions/plan",{method:"POST",body:JSON.stringify(t)})}runExtension(t){return le("/api/extensions/run",{method:"POST",body:JSON.stringify(t)})}verifyExtension(t){return le("/api/extensions/verify",{method:"POST",body:JSON.stringify(t)})}listExtensionJobs(t){return le(`/api/extensions/jobs${Ze({extensionRef:t?.extensionRef,taskId:t?.taskId,limit:t?.limit})}`)}};ki(new ms);})();
