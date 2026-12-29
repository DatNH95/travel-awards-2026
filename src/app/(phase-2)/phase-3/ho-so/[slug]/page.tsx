import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';

import { Container } from '@/components/phase-2/primitives';
import { SiteFooter } from '@/components/phase-2/site-footer';
import { SiteHeader } from '@/components/phase-2/site-header';
import { VotingDetailGallery } from '@/components/voting-detail-media';
import { votingProfiles } from '@/data/voting';
import { VotingDossier } from '@/components/voting-dossier';
import { VotingDetailShare } from '@/components/voting-detail-media';
import { awardCategoryFromId } from '@/data/awards';
import { winnerPreviewDetails } from '../../winner-previews';
import '@/app/home.css';
import '../../../binh-chon/voting.css';
import '../../phase-3.css';

type WinnerDetailProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return [...votingProfiles, ...winnerPreviewDetails].map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: WinnerDetailProps): Promise<Metadata> {
  const { slug } = await params;
  const realProfile = votingProfiles.find((winner) => winner.slug === slug);
  const profile = realProfile ?? winnerPreviewDetails.find((winner) => winner.slug === slug);
  return { title: profile ? `${profile.name} — Hồ sơ Travel Awards 2026` : 'Không tìm thấy hồ sơ' };
}

export default async function WinnerDetailPage({ params }: WinnerDetailProps) {
  const { slug } = await params;
  const realProfile = votingProfiles.find((winner) => winner.slug === slug);
  const profile = realProfile ?? winnerPreviewDetails.find((winner) => winner.slug === slug);
  if (!profile) notFound();

  return <div className="home home-phase-2 home-phase-3 voting-site surface surface--primary">
    <SiteHeader phase="gala" homePrefix="/" />
    <main id="main">
      <section className="voting-detail" aria-labelledby="winner-name">
        <Container>
          <nav className="voting-breadcrumb type-body-small" aria-label="Breadcrumb">
            <Link href="/phase-3">Trang chủ</Link>
            <span aria-hidden="true">/</span>
            <Link href="/phase-3/ho-so">Hồ sơ</Link>
          </nav>
          <div className="voting-detail-layout">
            <article className="voting-detail-main">
              <VotingDetailGallery images={profile.gallery} />
              <header className="voting-detail-intro">
                <h1 id="winner-name">{profile.name}</h1>
                <dl className="voting-detail-meta type-body-small">
                  <div className="voting-detail-category">
                    <dt className="sr-only">Hạng mục</dt>
                    <dd><Image src="/assets/phase-3/winner-trophy.svg" alt="" width={22} height={22} unoptimized /><span>{awardCategoryFromId(profile.categoryId)}</span></dd>
                  </div>
                </dl>
                {realProfile ? <p className="type-body-small">{realProfile.organization}</p> : <p className="type-body-small">Hồ sơ minh họa trong bản xem trước.</p>}
              </header>
              {realProfile ? <><div className="voting-detail-actions"><VotingDetailShare slug={slug} basePath="/phase-3/ho-so" /></div><VotingDossier profile={realProfile} /></> : <div className="voting-detail-copy">
                <section className="voting-dossier-section" aria-labelledby="winner-introduction">
                  <h2 id="winner-introduction" className="voting-dossier-introduction">Giới thiệu</h2>
                  <p className="type-body-large">{("summary" in profile) ? profile.summary as string : null}</p>
                </section>
              </div>}
            </article>
            <aside className="voting-detail-ad" aria-label="Quảng cáo">
              <Image src="/assets/key-visual/ADS%20300x600.jpg" alt="Banner quảng cáo" width={300} height={600} />
            </aside>
          </div>
        </Container>
      </section>
    </main>
    <SiteFooter homePrefix="/" homeHref="/phase-3#main" />
  </div>;
}
