import type { Metadata } from 'next';
import Image from 'next/image';

import { BrandGraphic } from '@/components/brand-graphics';
import { HeroStage } from '@/components/hero-stage';
import { NominationCountdown } from '@/components/phase-2/countdown';
import { Phase2HomeTail } from '@/components/phase-2/home-tail';
import { SiteFooter } from '@/components/phase-2/site-footer';
import { SiteHeader } from '@/components/phase-2/site-header';
import { ScrollReveal } from '@/components/scroll-reveal';
import { TravelGlowVoting } from '@/components/travel-glow-voting';
import { VotingBrowser } from '@/components/voting-browser';
import '@/app/home.css';
import '../binh-chon/voting.css';
import './vietnam-now.css';
import './phase-2-motion.css';

export const metadata: Metadata = {
  title: 'Travel Awards 2026 — Khảo sát',
  description: 'Tôn vinh những dấu ấn góp phần định hình tương lai du lịch Việt Nam. Đề cử đến ngày 20.11.2026.',
};

export default function Phase2HomePage() {
  return <div className="home home-phase-2">
    <SiteHeader phase="voting" /><ScrollReveal />
    <main id="main">
      <HeroStage bg1>
        <picture><source media="(max-width: 767px)" srcSet="/assets/key-visual/BG1%20Mobile.png" /><Image className="home-hero-landscape" src="/assets/key-visual/BG1%20SVG.svg" alt="" aria-hidden="true" width={1920} height={1080} unoptimized loading="eager" /></picture>
        <div className="home-hero-content">
          <h1 id="hero-title"><span className="home-sr-only">THE FIRST SIGNATURE — DẤU ẤN TIÊN PHONG</span><BrandGraphic variant="campaign" /></h1>
          <p className="home-hero-statement">Giai đoạn khảo sát đề cử</p>
          <div className="home-hero-actions"><NominationCountdown label="Thời gian còn lại:" kind="survey" /></div>
        </div>
      </HeroStage>
      <VotingBrowser id="about" />
      <TravelGlowVoting />
      <Phase2HomeTail />
    </main>
    <SiteFooter />
  </div>;
}
