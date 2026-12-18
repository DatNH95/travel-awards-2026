import type { Metadata } from 'next';
import Link from 'next/link';
import { SiteHeader } from '@/components/phase-2/site-header';
import { SiteFooter } from '@/components/phase-2/site-footer';
import { Container } from '@/components/phase-2/primitives';
import { TravelGlowEntryCard } from '@/components/travel-glow-entry-card';
import { TravelGlowEntryList } from '@/components/travel-glow-entry-list';
import { travelGlowEntries } from '@/data/travel-glow-entries';
import '@/app/home.css';
import '../binh-chon/voting.css';

export const metadata: Metadata = {
  title: '30Plus Travel Glow — Travel Awards 2026',
};

export default function TravelGlowDirectory() {
  return <div className="home voting-site surface surface--primary">
    <SiteHeader phase="voting" homePrefix="/" />
    <main id="main">
      <section className="home-voting voting-folder">
        <Container>
          <nav className="voting-breadcrumb type-body-small" aria-label="Breadcrumb">
            <Link href="/phase-2">Trang chủ</Link><span aria-hidden="true">/</span>
            <span aria-current="page">30Plus Travel</span>
          </nav>
          <header className="travel-glow-voting-heading">
            <div>
              <h1 className="type-display-l">Cuộc thi 30Plus Travel Glow</h1>
              <p>Chia sẻ hành trình trải nghiệm du lịch tuổi 30, lưu giữ những khoảnh khắc rạng rỡ theo cách của bạn.</p>
            </div>
          </header>
          <TravelGlowEntryList>
            {travelGlowEntries.map(entry => <TravelGlowEntryCard key={entry.slug} entry={entry} />)}
          </TravelGlowEntryList>
        </Container>
      </section>
    </main>
    <SiteFooter homePrefix="/" />
  </div>;
}
