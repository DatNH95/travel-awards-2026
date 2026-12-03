'use client';

import { createContext, useContext, useState, type ReactNode } from 'react';
import { UiIcon } from './ui-icon';

const TravelGlowVoteContext = createContext<{
  votes: readonly string[];
  vote: (slug: string) => void;
} | null>(null);

export function TravelGlowVoteProvider({ children }: { children: ReactNode }) {
  const [votes, setVotes] = useState<string[]>([]);
  function vote(slug: string) {
    setVotes(previous => previous.includes(slug) ? previous : [...previous, slug]);
  }
  return <TravelGlowVoteContext.Provider value={{ votes, vote }}>{children}</TravelGlowVoteContext.Provider>;
}

export function TravelGlowVote({ slug, likes }: { slug: string; likes: number }) {
  const session = useContext(TravelGlowVoteContext);
  if (!session) throw new Error('TravelGlowVoteProvider is required');
  const selected = session.votes.includes(slug);
  return <>
    <div className="travel-glow-entry-actions">
      <p><span>Lượt thích:</span><strong>{(likes + Number(selected)).toLocaleString('vi-VN')}</strong><UiIcon name="heart" size={22} /></p>
      <button type="button" className="button button--primary voting-survey-trigger" disabled={selected} onClick={() => session.vote(slug)}>
        {selected ? 'Đã bình chọn' : 'Bình chọn'}
      </button>
    </div>
    {selected && <p className="travel-glow-entry-success" role="status">Bạn đã bình chọn cho bài thi này.</p>}
  </>;
}
