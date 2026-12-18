import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { SiteHeader } from '@/components/phase-2/site-header';
import { SiteFooter } from '@/components/phase-2/site-footer';
import { Container } from '@/components/phase-2/primitives';
import { UiIcon } from '@/components/ui-icon';
import { TravelGlowEntryCard } from '@/components/travel-glow-entry-card';
import { TravelGlowVote } from '@/components/travel-glow-vote';
import { VotingDetailGallery, VotingDetailShare } from '@/components/voting-detail-media';
import { VotingRelatedSlider } from '@/components/voting-related-profiles';
import { travelGlowEntries, travelGlowWinnerPreviews } from '@/data/travel-glow-entries';
import '@/app/home.css';
import '../../binh-chon/voting.css';
import './detail.css';

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return travelGlowWinnerPreviews.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const entry = travelGlowWinnerPreviews.find(item => item.slug === slug);
  return { title: entry ? `${entry.title} — 30Plus Travel Glow` : 'Không tìm thấy bài thi' };
}

export default async function TravelGlowDetail({ params }: Props) {
  const { slug } = await params;
  const entry = travelGlowWinnerPreviews.find(item => item.slug === slug);
  if (!entry) notFound();
  const isGalaFixture = !travelGlowEntries.some(item => item.slug === slug);

  return <div className="home voting-site surface surface--primary">
    <SiteHeader phase="voting" homePrefix="/" />
    <main id="main" className="travel-glow-detail voting-detail">
      <Container>
        <nav className="voting-breadcrumb type-body-small" aria-label="Breadcrumb">
          <Link href={isGalaFixture ? '/phase-3' : '/phase-2'}>Trang chủ</Link><span aria-hidden="true">/</span>
          <Link href={isGalaFixture ? '/phase-3#travel-glow-winners' : '/30plus-travel'}>30Plus Travel Glow</Link>
        </nav>
        <div className="voting-detail-layout">
          <article className="voting-detail-main">
            <VotingDetailGallery images={entry.images} />
            <header className="voting-detail-intro">
              <h1>{entry.title}</h1>
              <dl className="voting-detail-meta type-body-small">
                <div><dt>Người dự thi:</dt><dd>{entry.author}</dd></div>
                <div className="voting-detail-category"><dt className="sr-only">Cuộc thi:</dt><dd><UiIcon name="trophy" /><span>30Plus Travel Glow</span></dd></div>
              </dl>
            </header>
            {!isGalaFixture && <div className="voting-detail-actions">
              <div className="voting-detail-survey travel-glow-detail-vote">
                <TravelGlowVote slug={entry.slug} likes={entry.likes} />
              </div>
              <VotingDetailShare slug={entry.slug} basePath="/30plus-travel" />
            </div>}
            <div className="voting-detail-copy">
              <section className="voting-dossier-section" aria-labelledby="travel-glow-story">
                <h2 id="travel-glow-story">Câu chuyện dự thi</h2>
                <div className="voting-dossier-paragraphs travel-glow-detail-story">
                  {entry.story.split('\n\n').map((paragraph, index) => <p key={index}>{paragraph}</p>)}
                </div>
              </section>
              {entry.videoUrl && <section className="voting-dossier-section" aria-labelledby="travel-glow-video">
                <h2 id="travel-glow-video">Video dự thi</h2>
                <a className="text-link" href={entry.videoUrl} target="_blank" rel="noopener noreferrer">Xem video dự thi</a>
              </section>}
            </div>
          </article>
          <aside className="voting-detail-ad" aria-label="Quảng cáo">
            <Image src="/assets/key-visual/ADS%20300x600.jpg" alt="Banner quảng cáo" width={300} height={600} />
          </aside>
        </div>
        <VotingRelatedSlider title="Bài thi khác" itemLabel="Bài thi">
          {travelGlowEntries.filter(item => item.slug !== slug).map(item => <TravelGlowEntryCard key={item.slug} entry={item} showVoting={!isGalaFixture} />)}
        </VotingRelatedSlider>
      </Container>
    </main>
    <SiteFooter homePrefix="/" />
  </div>;
}
