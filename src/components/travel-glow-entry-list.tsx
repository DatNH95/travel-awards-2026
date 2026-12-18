'use client';

import { Children, useRef, useState, type ReactNode } from 'react';
import { UiIcon } from './ui-icon';

const batchSize = 12;

export function TravelGlowEntryList({ children }: { children: ReactNode }) {
  const entries = Children.toArray(children);
  const [visibleCount, setVisibleCount] = useState(batchSize);
  const grid = useRef<HTMLDivElement>(null);

  function showMore() {
    setVisibleCount(count => count + batchSize);
    requestAnimationFrame(() => grid.current?.children[visibleCount]?.querySelector<HTMLAnchorElement>('h3 a')?.focus({ preventScroll: true }));
  }

  return <>
    <div className="voting-grid" id="travel-glow-entry-list" ref={grid}>
      {entries.slice(0, visibleCount)}
    </div>
    {visibleCount < entries.length && <div className="travel-glow-more">
      <button type="button" className="button button--secondary" aria-controls="travel-glow-entry-list" onClick={showMore}>Xem thêm <UiIcon name="angle-small-down" size={16} /></button>
    </div>}
  </>;
}
