import type { Metadata } from 'next';
import { SiteHeader } from '@/components/phase-2/site-header';
import { SiteFooter } from '@/components/phase-2/site-footer';
import { VotingBrowser } from '@/components/voting-browser';
import '@/app/home.css';
import '../../binh-chon/voting.css';
import '../phase-3.css';
import { winnerPreviews, winnerPreviewDetails } from '../winner-previews';

export const metadata: Metadata = { title: 'Hồ sơ — Travel Awards 2026' };

export default async function ProfileDirectory({ searchParams }: { searchParams: Promise<{ category?: string | string[]; group?: string | string[] }> }) {
  const { category, group } = await searchParams;
  return <div className="home home-phase-2 home-phase-3 voting-site surface surface--primary">
    <SiteHeader homePrefix="/" phase="gala" />
    <main id="main"><VotingBrowser directory phase="gala" headingLevel={1} winnerSlugs={winnerPreviews.map(({ slug }) => slug)} additionalProfiles={winnerPreviewDetails.map(profile => ({ ...profile, image: profile.gallery[0], surveyCount: null }))} initialCategoryId={typeof category === 'string' ? category : undefined} initialGroup={typeof group === 'string' ? group : undefined} /></main>
    <SiteFooter homePrefix="/" homeHref="/phase-3#main" />
  </div>;
}
