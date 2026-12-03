'use client';

import { useEffect, useId, useRef, useState, type ReactNode } from 'react';
import type { VotingProfile } from '@/data/voting';
import { VotingCard } from './voting-card';

export function VotingRelatedProfiles({ profiles }: { profiles: VotingProfile[] }) {
  if (!profiles.length) return null;
  return <VotingRelatedSlider title="Hồ sơ đề cử khác" itemLabel="Hồ sơ">
    {profiles.map(profile => <VotingCard profile={profile} key={profile.slug} />)}
  </VotingRelatedSlider>;
}

export function VotingRelatedSlider({ title, itemLabel, children }: { title: string; itemLabel: string; children: ReactNode }) {
  const track = useRef<HTMLDivElement>(null);
  const id = useId();
  const [edges, setEdges] = useState({ start: true, end: false });
  useEffect(() => {
    const element = track.current;
    if (!element) return;
    const update = () => setEdges({ start: element.scrollLeft <= 2, end: element.scrollLeft + element.clientWidth >= element.scrollWidth - 2 });
    update();
    element.addEventListener('scroll', update, { passive: true });
    const observer = new ResizeObserver(update);
    observer.observe(element);
    return () => { element.removeEventListener('scroll', update); observer.disconnect(); };
  }, []);
  function move(direction: number) {
    const element = track.current;
    if (!element) return;
    element.scrollBy({ left: direction * element.clientWidth, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
  }
  return <section className="voting-related" aria-labelledby={`${id}-title`}>
    <header className="voting-related-heading"><h2 id={`${id}-title`} className="type-display-l">{title}</h2>
      <div className="voting-related-controls" role="group" aria-label={`Chuyển ${itemLabel.toLowerCase()}`}>
        <button type="button" className="voting-category-arrow" aria-label={`${itemLabel} trước`} aria-controls={`${id}-track`} disabled={edges.start} onClick={() => move(-1)}><span className="voting-slider-arrow-icon voting-slider-arrow-icon--prev" aria-hidden="true" /></button>
        <button type="button" className="voting-category-arrow" aria-label={`${itemLabel} tiếp theo`} aria-controls={`${id}-track`} disabled={edges.end} onClick={() => move(1)}><span className="voting-slider-arrow-icon voting-slider-arrow-icon--next" aria-hidden="true" /></button>
      </div>
    </header>
    <div id={`${id}-track`} className="voting-related-track" ref={track}>{children}</div>
  </section>;
}
