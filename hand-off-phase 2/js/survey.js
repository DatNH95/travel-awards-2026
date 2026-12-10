/* Vanilla UI for public demo survey snapshots. In-memory only, no backend/storage. */
(() => {
 const data=window.phase2Handoff;if(!data?.surveys)return;window.phase2SurveyReady=true;
 const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
 const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const info=new Map();for(const [id,html] of Object.entries(data.cards)){const box=document.createElement('div');box.innerHTML=html;$$('.voting-card',box).forEach(card=>{const slug=$('.voting-card-link',card).getAttribute('href').match(/ho-so-(.+)\.html/)[1];info.set(slug,{id,name:$('.voting-card-link',card).textContent});});}
 const history=new Map(),drafts=new Map(),locks=new Map();let category,context,step,oldOverflow='';
 const fresh=()=>({selected:[],ratings:{},noneUsed:false});const response=()=>{if(!drafts.has(category))drafts.set(category,fresh());return drafts.get(category);};
 const done=id=>locks.get(id)||[];
 $$('.voting-survey,.voting-survey-modal').forEach(el=>el.remove());
 const modal=document.createElement('dialog');modal.className='voting-survey-modal surface surface--primary';document.body.append(modal);
 function close(){modal.close();}modal.addEventListener('close',()=>document.body.style.overflow=oldOverflow);
 function totals(){return data.groups.map(group=>({label:group[0].id.startsWith('tru-cot')?'Trụ cột':'Tiên phong',total:group.length,count:group.filter(item=>history.has(item.id)).length}));}
 function progress(){return totals().map(g=>`<div><p>${g.label}<strong>${g.count}/${g.total}</strong></p><progress value="${g.count}" max="${g.total}" aria-label="Tiến trình ${g.label}"></progress></div>`).join('');}
 function render(next){step=next;const r=response();const snapshot=data.surveys[category];if(!snapshot)return;modal.innerHTML=step===0?snapshot.category:step===2?snapshot.rating:snapshot.screening;modal.setAttribute('aria-labelledby',$('.voting-questionnaire-header h2',modal).id);$('.survey-workspace',modal).dataset.step=String(step);
 $$('.survey-body-heading nav li',modal).forEach((li,index)=>{const skipped=step===3&&r.noneUsed&&index===2;li.dataset.state=index===step?'current':skipped?'skipped':index<step?'complete':'upcoming';const button=$('button',li);button.disabled=true;if(index===step)button.setAttribute('aria-current','step');else button.removeAttribute('aria-current');$('.nomination-step-number',li).innerHTML=skipped?'—':index<step?'<span class="ui-icon fi-rr-check"></span>':String(index+1).padStart(2,'0');});const current=$('.survey-body-heading h3',modal);if(step===3){current.textContent='Cảm ơn bạn đã chia sẻ';const body=$('.survey-body',modal);const list=[...history].map(([id,value])=>`<details class="survey-history-category"><summary>${esc(data.groups.flat().find(x=>x.id===id).name)} · ${value.noneUsed?'Có phản hồi không chấm điểm':`${value.selected.length} hồ sơ đã đánh giá`}</summary>${value.noneUsed?'<p class="survey-history-none">Phản hồi không chấm điểm chỉ áp dụng cho từng hồ sơ.</p>':''}<ul>${value.selected.map(slug=>`<li>${esc(info.get(slug).name)} <strong>${value.ratings[slug]}/5</strong></li>`).join('')}</ul></details>`).join('');$('form',body).outerHTML=`<div class="survey-completion stack"><span class="survey-completion-icon"><span class="ui-icon fi-rr-check"></span></span><h3 class="type-heading-3">Hoàn thành</h3><p>Cảm ơn bạn đã tham gia khảo sát.</p><div class="survey-completion-summary stack"><h4>Phản hồi của bạn</h4>${r.noneUsed?'<p>Đã ghi nhận phản hồi cho hồ sơ đang chọn. Các hồ sơ khác cùng hạng mục vẫn có thể khảo sát.</p>':`<dl>${r.selected.map(slug=>`<div><dt>${esc(info.get(slug).name)}</dt><dd><strong>${r.ratings[slug]}/5</strong></dd></div>`).join('')}</dl>`}<div class="survey-completion-progress">${progress()}</div></div><div class="survey-completion-actions"><button class="button button--secondary" data-close>Về danh sách</button><button class="button button--primary" data-next-category>Hạng mục tiếp theo</button></div></div><section class="survey-history"><header class="survey-history-heading"><h2>Lịch sử khảo sát</h2><p class="survey-history-total"><strong>${history.size}</strong> hạng mục · <strong>${[...history.values()].reduce((n,x)=>n+x.selected.length,0)}</strong> hồ sơ đã đánh giá</p></header>${list}</section>`;
 if(!Object.keys(data.surveys).some(id=>!history.has(id)))$('[data-next-category]',modal).hidden=true;}else if(step===0){$$('input[name=survey-category]',modal).forEach(input=>{input.disabled=!data.surveys[input.value];input.checked=input.value===category;});$('button[type=submit]',modal).disabled=false;}
 else if(step===1){const groups=$$('.survey-profile-group',modal),labels=$$('.survey-profile-card:has(input[name=experienced-profile])',modal);if(groups.length===2){const first=$('.survey-profile-list',groups[0]),other=$('.survey-profile-list',groups[1]);for(const label of labels)($('input',label).value===context?first:other).append(label);}
 $$('input[name=experienced-profile]',modal).forEach(input=>{input.disabled=done(category).includes(input.value);input.checked=r.selected.includes(input.value);});$('.survey-none-used input',modal).checked=r.noneUsed;updateScreen();
 }else if(step===2){$$('tbody tr',modal).forEach(row=>{const input=$('input[type=radio]',row),slug=input.name.slice(7);if(!r.selected.includes(slug))row.remove();else $$('input',row).forEach(input=>input.checked=r.ratings[slug]===Number(input.value));});updateRating();}
 $('.survey-body',modal).scrollTo({top:0});$('.voting-questionnaire-header h2',modal).focus();}
 function updateScreen(){const r=response();$$('input[name=experienced-profile]',modal).forEach(input=>{const label=input.closest('label');label.dataset.selected=String(input.checked);$('.survey-profile-state',label).textContent=input.disabled?'Đã khảo sát':input.checked?'Đã chọn khảo sát':'Chưa chọn';});$('button[type=submit]',modal).disabled=!r.noneUsed&&!r.selected.length;}
 function updateRating(){const r=response(),count=r.selected.filter(id=>r.ratings[id]>=1&&r.ratings[id]<=5).length;$('button[type=submit]',modal).disabled=!r.selected.length||count!==r.selected.length;const message=$('.survey-action-group p',modal);if(message)message.textContent=count===r.selected.length?'Đã đánh giá đủ':'Vui lòng đánh giá tất cả hồ sơ';}
 function complete(){const r=response();if(!r.noneUsed&&(!r.selected.length||r.selected.some(id=>!r.ratings[id]||done(category).includes(id))))return;locks.set(category,[...new Set([...done(category),...(r.noneUsed?[context]:r.selected)])]);const before=history.get(category)||fresh();history.set(category,{selected:[...new Set([...before.selected,...r.selected])],ratings:{...before.ratings,...r.ratings},noneUsed:r.noneUsed&&!before.selected.length});window.dispatchEvent(new CustomEvent('phase2-handoff-complete',{detail:{category,slugs:r.noneUsed?[context]:r.selected}}));render(3);}
 window.addEventListener('phase2-open-survey',event=>{context=event.detail.slug;category=info.get(context)?.id;if(!category||done(category).includes(context))return;drafts.clear();drafts.set(category,{...fresh(),selected:[context]});oldOverflow=document.body.style.overflow;document.body.style.overflow='hidden';render(1);modal.showModal();});
 modal.addEventListener('change',event=>{const input=event.target,r=response();if(input.name==='survey-category'){category=input.value;context=[...info].find(([,x])=>x.id===category)[0];return;}if(input.name==='experienced-profile'){r.selected=$$('input[name=experienced-profile]:checked',modal).map(x=>x.value);r.noneUsed=false;$('.survey-none-used input',modal).checked=false;updateScreen();}else if(input.closest('.survey-none-used')){r.noneUsed=input.checked;r.selected=[];$$('input[name=experienced-profile]',modal).forEach(x=>x.checked=false);updateScreen();}else if(input.type==='radio'&&input.name.startsWith('rating-')){r.ratings[input.name.slice(7)]=Number(input.value);updateRating();}});
 modal.addEventListener('submit',event=>{event.preventDefault();if(step===0)render(1);else if(step===1){if(response().noneUsed)complete();else if(response().selected.length)render(2);}else if(step===2)complete();});
 modal.addEventListener('click',event=>{const button=event.target.closest('button');if(!button)return;if(button.matches('.voting-dialog-close,[data-close]'))close();else if(button.hasAttribute('data-next-category')){const ids=data.groups.flat().map(x=>x.id).filter(id=>data.surveys[id]&&!history.has(id));if(!ids.length)return;category=ids[0];context=[...info].find(([,x])=>x.id===category)[0];render(0);}else if(button.matches('button[type=button].button--secondary')){if(step===0)close();else render(step-1);}});
 // Category-specific dialogs are snapshots; never execute framework scripts.
})();
// Homepage controls use the same vanilla behavior as their source components.
(() => {
 const track=document.querySelector('#travel-glow-prize-track');
 if(track){const prev=document.querySelector('[aria-label="Giải thưởng trước"]'),next=document.querySelector('[aria-label="Giải thưởng tiếp theo"]');const update=()=>{const a=track.getBoundingClientRect(),first=track.firstElementChild.getBoundingClientRect(),last=track.lastElementChild.getBoundingClientRect();prev.disabled=first.left>=a.left-2;next.disabled=last.right<=a.right+2;};[prev,next].forEach((b,i)=>b.addEventListener('click',()=>track.scrollBy({left:(i?1:-1)*track.clientWidth,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'})));track.addEventListener('scroll',update,{passive:true});new ResizeObserver(update).observe(track);update();}

 const filePreview=location.protocol==='file:';
 const votes=new Set(filePreview ? new URLSearchParams(location.search).getAll('demo-vote') : []);
 // File previews have isolated storage. Carry demo votes only to local 30Plus pages.
 if(filePreview)document.addEventListener('click',event=>{
   const link=event.target.closest('a[href]');
   if(!link||!votes.size)return;
   const href=link.getAttribute('href');
   if(!/^(?:index|30plus-[a-z0-9-]+)\.html(?:[?#]|$)/.test(href))return;
   const target=new URL(href,location.href);
   target.searchParams.delete('demo-vote');
   for(const slug of votes)target.searchParams.append('demo-vote',slug);
   link.href=target.href;
 });

 try { for(const slug of JSON.parse(sessionStorage.getItem('travelGlowVotes')||'[]'))votes.add(slug); } catch {}
 const entryVotes=[...document.querySelectorAll('.travel-glow-entry-actions')].map(actions=>{
   const card=actions.closest('.travel-glow-entry');
   const link=card?.querySelector('.voting-card-link');
   const slug=link?.getAttribute('href').match(/^30plus-(.+)\.html$/)?.[1]||document.body.dataset.travelGlowEntry;
   return {slug,actions,button:actions.querySelector('button'),count:actions.querySelector('strong')};
 }).filter(entry=>entry.slug);
 function markVoted({actions,button,count}){
   if(button.disabled)return;
   count.textContent=(Number(count.textContent.replace(/\D/g,''))+1).toLocaleString('vi-VN');
   button.disabled=true;
   button.textContent='Đã bình chọn';
   const status=document.createElement('p');
   status.className='travel-glow-entry-success';
   status.setAttribute('role','status');
   status.textContent='Bạn đã bình chọn cho bài thi này.';
   actions.after(status);
 }
 for(const entry of entryVotes){
   if(votes.has(entry.slug))markVoted(entry);
   const dialog=entry.actions.nextElementSibling;
   if(!dialog?.matches('.travel-glow-captcha'))continue;
   entry.button.addEventListener('click',()=>dialog.showModal());
   dialog.querySelector('button[type=button]').addEventListener('click',()=>dialog.close());
   dialog.querySelector('form').addEventListener('submit',event=>{
     event.preventDefault();
     dialog.close();
     votes.add(entry.slug);
     try { sessionStorage.setItem('travelGlowVotes',JSON.stringify([...votes])); } catch {}
     for(const item of entryVotes)if(item.slug===entry.slug)markVoted(item);
   });
 }
 const more=document.querySelector('.travel-glow-more button');
 more?.addEventListener('click',()=>{
   const expanded=more.getAttribute('aria-expanded')==='true';
   more.setAttribute('aria-expanded',String(!expanded));
   more.firstChild.textContent=expanded?'Xem thêm ':'Thu gọn ';
   document.querySelectorAll('#travel-glow-entry-list [data-extra-entry]').forEach(card=>card.hidden=expanded);
 });
 addEventListener('pageshow',()=>{
   try {
     const saved=JSON.parse(sessionStorage.getItem('travelGlowVotes')||'[]');
     for(const entry of entryVotes)if(saved.includes(entry.slug))markVoted(entry);
   } catch {}
 });

 const headings=document.querySelectorAll('.home-heading-reveal,.home-heading-mask');const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting)entry.target.classList.add('home-heading-enter');}),{threshold:0});headings.forEach(node=>observer.observe(node));
})();
