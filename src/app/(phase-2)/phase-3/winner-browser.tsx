'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';

import { Container, Section } from '@/components/phase-2/primitives';
import { UiIcon } from '@/components/ui-icon';
import { awardCategoryFromId, awardCategoryId, awardGroups } from '@/data/awards';
import { WinnerPreviewArtwork } from './winner-preview-artwork';
import type { WinnerPreviewCard } from './winner-previews';

export function WinnerBrowser({ profiles }: { profiles: WinnerPreviewCard[] }) {
  const [categoryId, setCategoryId] = useState('');
  const filter = useRef<HTMLDetailsElement>(null);
  const filterTrigger = useRef<HTMLElement>(null);
  const winners = categoryId ? profiles.filter((winner) => winner.categoryId === categoryId) : profiles;
  const categoryLabel = awardCategoryFromId(categoryId) || 'Tất cả hạng mục';

  useEffect(() => {
    function closeOnOutsidePress(event: PointerEvent) {
      const menu = filter.current;
      if (menu?.open && event.target instanceof Node && !menu.contains(event.target)) menu.open = false;
    }
    document.addEventListener('pointerdown', closeOnOutsidePress);
    return () => document.removeEventListener('pointerdown', closeOnOutsidePress);
  }, []);

  function closeFilter() {
    const menu = filter.current;
    if (menu) menu.open = false;
    filterTrigger.current?.focus();
  }

  function selectCategory(id: string) {
    setCategoryId(id);
    closeFilter();
  }

  return <Section id="ho-so-doat-giai" className="gala-winners" aria-labelledby="gala-winners-title">
    <Container>
      <div className="gala-winners-heading">
        <div>
          <h2 id="gala-winners-title" className="type-display-l">Đề cử đoạt giải</h2>
          <p role="status">{winners.length} đề cử minh họa</p>
        </div>
        <details className="gala-winners-filter" ref={filter} onKeyDown={(event) => {
          if (event.key === 'Escape' && event.currentTarget.open) {
            event.preventDefault();
            closeFilter();
          }
        }} onBlur={(event) => {
          if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) event.currentTarget.open = false;
        }}>
          <summary ref={filterTrigger} aria-label={`Lọc theo hạng mục, ${categoryLabel}`}>
            <span><span className="gala-filter-label">Lọc theo hạng mục</span><strong>{categoryLabel}</strong></span>
            <UiIcon name="angle-small-down" size={20} />
          </summary>
          <div className="gala-filter-options">
            <button type="button" className="gala-filter-all" aria-pressed={!categoryId} onClick={() => selectCategory('')}>Tất cả hạng mục{!categoryId && <UiIcon name="check" size={16} />}</button>
            <div className="gala-filter-groups">
              {awardGroups.map((group, groupIndex) => <div key={group.name} role="group" aria-label={group.name} className="gala-filter-group">
                <p aria-hidden="true">{group.name}</p>
                {group.categories.map((name, categoryIndex) => {
                  const id = awardCategoryId(groupIndex, categoryIndex);
                  return <button key={id} type="button" aria-pressed={categoryId === id} onClick={() => selectCategory(id)}>
                    {name}{categoryId === id && <UiIcon name="check" size={16} />}
                  </button>;
                })}
              </div>)}
            </div>
          </div>
        </details>
      </div>
      {winners.length ? <ul className="voting-grid gala-winners-grid">
        {winners.map((winner) => <li key={winner.categoryId}>
            <article className="voting-card">
              <Link href={winner.href} className="voting-image" tabIndex={-1} aria-hidden="true"><WinnerPreviewArtwork image={winner.image} /></Link>
              <div className="voting-card-body voting-card-copy">
                <p className="gala-winner-category">
                  <Image src="/assets/phase-3/winner-trophy.svg" alt="" width={22} height={22} unoptimized className="gala-winner-trophy" />
                  {awardCategoryFromId(winner.categoryId)}
                </p>
                <h3><Link href={winner.href} className="voting-card-link">{winner.name}</Link></h3>
              </div>
            </article>
          </li>)}
      </ul> : <p className="voting-empty">Hạng mục này chưa có đề cử minh họa.</p>}
    </Container>
  </Section>;
}
