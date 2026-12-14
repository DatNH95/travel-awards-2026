'use client';

import { useState } from 'react';
import { UiIcon } from './ui-icon';
import { travelGlowEntries } from '@/data/travel-glow-entries';
import { TravelGlowEntryCard } from './travel-glow-entry-card';
import { TravelGlowPrizes } from './travel-glow-prizes';
import { Container, Section, TextLink } from './phase-2/primitives';

export function TravelGlowVoting() {
  const [expanded, setExpanded] = useState(false);
  const initialEntryCount = 12;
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
    <TravelGlowPrizes />
  </Container></Section>;
}
