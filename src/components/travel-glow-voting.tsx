'use client';

import { useEffect, useRef, useState } from 'react';
import { UiIcon } from './ui-icon';
import Link from 'next/link';
import rules from '@/data/travel-glow-rules.json';
import { travelGlowEntries } from '@/data/travel-glow-entries';
import { TravelGlowEntryCard } from './travel-glow-entry-card';
import { Container, Section, TextLink } from './phase-2/primitives';

const prizeGroups: {title:string;prizes:{title:string;cash:string;description:string;notes:string[]}[]}[]=[];
for(const raw of rules.find(block=>block.title==='Cơ cấu giải thưởng')?.paragraphs ?? []) {
  const text=raw.trim();
  if(/^\d\. Nhóm giải/.test(text)) prizeGroups.push({title:text.replace(/^\d\. /,''),prizes:[]});
  else if(text.startsWith('- ')) prizeGroups.at(-1)?.prizes.push({title:text.slice(2).split(': Dành')[0],cash:'',description:text.includes(': Dành')?'Dành'+text.split(': Dành').slice(1).join(': Dành'):'',notes:[]});
  else { const prize=prizeGroups.at(-1)?.prizes.at(-1); if(prize) {if(text.startsWith('Tiền mặt:')) prize.cash=text.replace(/^Tiền mặt:\s*/,'');else prize.notes.push(text);} }
}
export function TravelGlowVoting() {
  const [expanded, setExpanded] = useState(false);
  const initialEntryCount = 12;
  const prizeTrack=useRef<HTMLUListElement>(null);
  const [edges,setEdges]=useState({start:true,end:false});
  useEffect(()=>{const el=prizeTrack.current;if(!el)return;const update=()=>{const bounds=el.getBoundingClientRect();const first=el.firstElementChild?.getBoundingClientRect();const last=el.lastElementChild?.getBoundingClientRect();setEdges({start:!first||first.left>=bounds.left-2,end:!last||last.right<=bounds.right+2});};update();el.addEventListener('scroll',update,{passive:true});const ro=new ResizeObserver(update);ro.observe(el);return()=>{el.removeEventListener('scroll',update);ro.disconnect();};},[]);
  function movePrizes(direction:number){const el=prizeTrack.current;if(el)el.scrollBy({left:direction*el.clientWidth,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});}
  return <Section id="participate" className="home-travel-glow-voting"><Container>
    <header className="travel-glow-voting-heading"><div><h2 className="type-display-l">Cuộc thi 30Plus Travel Glow</h2><p>Chia sẻ hành trình trải nghiệm du lịch tuổi 30, lưu giữ những khoảnh khắc rạng rỡ theo cách của bạn.</p></div><TextLink href="/the-le#cuoc-thi-30plus-travelglow">Xem chi tiết thể lệ</TextLink></header>
    <div className="voting-grid" id="travel-glow-entry-list">
      {travelGlowEntries.slice(0, expanded ? undefined : initialEntryCount).map(entry => <TravelGlowEntryCard key={entry.slug} entry={entry} />)}
    </div>
    {travelGlowEntries.length > initialEntryCount && <div className="travel-glow-more">
      <button type="button" className="button button--secondary" aria-expanded={expanded} aria-controls="travel-glow-entry-list" onClick={() => setExpanded(value => !value)}>
        {expanded ? 'Thu gọn' : 'Xem thêm'} <UiIcon name="angle-small-down" size={16} />
      </button>
    </div>}
    <section className="travel-glow-prizes" aria-labelledby="travel-glow-prizes-title">
      <header className="travel-glow-prizes-heading"><h3 id="travel-glow-prizes-title"><Link href="/the-le#cuoc-thi-30plus-travelglow">Cơ cấu giải thưởng</Link></h3><div className="travel-glow-prize-controls" role="group" aria-label="Chuyển giải thưởng"><button type="button" className="voting-category-arrow" aria-label="Giải thưởng trước" aria-controls="travel-glow-prize-track" disabled={edges.start} onClick={()=>movePrizes(-1)}><span className="voting-slider-arrow-icon voting-slider-arrow-icon--prev" aria-hidden="true"/></button><button type="button" className="voting-category-arrow" aria-label="Giải thưởng tiếp theo" aria-controls="travel-glow-prize-track" disabled={edges.end} onClick={()=>movePrizes(1)}><span className="voting-slider-arrow-icon voting-slider-arrow-icon--next" aria-hidden="true"/></button></div></header>
      <ul className="travel-glow-prizes-grid" ref={prizeTrack} id="travel-glow-prize-track" tabIndex={0} aria-label="Danh sách giải thưởng">{prizeGroups.flatMap(group=>group.prizes.map(prize=>({...prize,group:group.title}))).map((prize,index)=><li className="travel-glow-prize-item" data-featured={index===0} key={prize.title}>
        <span className="travel-glow-prize-laurel" aria-hidden="true" />
        <h4>{index===0?'Giải chuyến đi yêu thích nhất':prize.title}</h4>
        <p className="travel-glow-prize-cash"><span>Giá trị / 01 giải</span><strong>{prize.cash.split(' đồng')[0]}<small>VNĐ</small></strong></p>
        {prize.notes.filter(note => !note.startsWith('Chấm ')).map(gift => (
          <p className="travel-glow-prize-gift" key={gift}>
            <UiIcon name="gift" size={16} />
            <span><strong>Quà tặng:</strong> {gift}</span>
          </p>
        ))}
      </li>)}</ul>
    </section>
  </Container></Section>;
}
