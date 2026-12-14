import Image from 'next/image';
import Link from 'next/link';
import type { TravelGlowEntry } from '@/data/travel-glow-entries';
import { TravelGlowVote } from './travel-glow-vote';

export function TravelGlowEntryCard({ entry, showVoting = true }: { entry: TravelGlowEntry; showVoting?: boolean }) {
  const href = `/30plus-travel/${entry.slug}`;
  return <article className="voting-card travel-glow-entry">
    <Link className="voting-image" href={href} tabIndex={-1} aria-hidden="true">
      <Image src={entry.image.src} alt="" width={720} height={432} unoptimized />
    </Link>
    <div className="voting-card-body">
      <div className="voting-card-copy">
        <h3><Link className="voting-card-link" href={href}>{entry.title}</Link></h3>
        <p className="voting-card-organization">{entry.author}</p>
      </div>
      {showVoting && <TravelGlowVote slug={entry.slug} likes={entry.likes} />}
    </div>
  </article>;
}
