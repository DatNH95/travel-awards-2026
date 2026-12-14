'use client';

import { useRef, useState } from 'react';
import { Container, Section } from '@/components/phase-2/primitives';
import { TravelGlowEntryCard } from '@/components/travel-glow-entry-card';
import { TravelGlowPrizes } from '@/components/travel-glow-prizes';
import { UiIcon } from '@/components/ui-icon';
import { travelGlowWinnerPreviews } from '@/data/travel-glow-entries';

const batchSize = 9;

export function TravelGlowWinners() {
  const [visibleCount, setVisibleCount] = useState(batchSize);
  const grid = useRef<HTMLDivElement>(null);

  function showMore() {
    setVisibleCount((count) => count + batchSize);
    requestAnimationFrame(() => grid.current?.children[visibleCount]?.querySelector<HTMLAnchorElement>('h3 a')?.focus());
  }

  return <Section id="travel-glow-winners" className="home-travel-glow-voting" aria-labelledby="travel-glow-winners-title">
    <Container>
      <header className="travel-glow-voting-heading">
        <div>
          <h2 id="travel-glow-winners-title" className="type-display-l">Bài dự thi 30Plus Travel Glow đoạt giải</h2>
          <p>Bài dự thi minh họa trong bản xem trước.</p>
        </div>
      </header>
      <div className="voting-grid" id="travel-glow-winner-list" ref={grid}>
        {travelGlowWinnerPreviews.slice(0, visibleCount).map((entry) => <TravelGlowEntryCard key={entry.slug} entry={entry} showVoting={false} />)}
      </div>
      {visibleCount < travelGlowWinnerPreviews.length && <div className="travel-glow-more">
        <button type="button" className="button button--secondary" aria-controls="travel-glow-winner-list" onClick={showMore}>Xem thêm<UiIcon name="angle-small-down" size={16} /></button>
      </div>}
      <TravelGlowPrizes />
    </Container>
  </Section>;
}
