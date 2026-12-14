import type { Metadata } from 'next';

import { Phase2HomeTail } from '@/components/phase-2/home-tail';
import { SiteFooter } from '@/components/phase-2/site-footer';
import { SiteHeader } from '@/components/phase-2/site-header';
import { ScrollReveal } from '@/components/scroll-reveal';
import '@/app/home.css';
import '../binh-chon/voting.css';
import '../phase-2/vietnam-now.css';
import '../phase-2/phase-2-motion.css';
import './phase-3.css';
import { GalaHero } from './gala-hero';
import { TravelGlowWinners } from './travel-glow-winners';
import { WinnerBrowser } from './winner-browser';
import { winnerPreviews } from './winner-previews';

export const metadata: Metadata = {
  title: 'Travel Awards 2026 — Gala trao giải',
  description: 'Gala trao giải Travel Awards 2026 dự kiến diễn ra vào tháng 1/2027.',
};

export default function Phase3HomePage() {
  return <div className="home home-phase-2 home-phase-3">
    <SiteHeader phase="gala" />
    <ScrollReveal />
    <main id="main">
      <GalaHero />
      <WinnerBrowser profiles={winnerPreviews} />
      <TravelGlowWinners />
      <Phase2HomeTail phase="gala" />
    </main>
    <SiteFooter homeHref="/phase-3#main" assetCredit={<a href="https://www.magnific.com/">Designed by Magnific</a>} />
  </div>;
}
