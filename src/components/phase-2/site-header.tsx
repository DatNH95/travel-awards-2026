import Link from 'next/link';
import { BrandGraphic } from '../brand-graphics';
import { Container, VotingCTA, NominationCTA } from './primitives';
import { HeaderNavigation } from './header-navigation';
import type { HomePhase } from './header-navigation';

export function SiteHeader({ homePrefix = '', phase = 'voting', homeHref = phase === 'gala' ? '/phase-3#main' : phase === 'voting' ? '/phase-2#main' : '/#main' }: { homePrefix?: '' | '/'; phase?: HomePhase; homeHref?: string }) {
  return <header className="home-header">
      <Container className="home-header-inner">
        <div className="home-header-brand-row">
          <Link href={homeHref} aria-label="Travel Awards — Trang chủ"><BrandGraphic variant="logo" /></Link>
          {phase === 'voting' && <VotingCTA className="home-header-cta" />}
          {phase === 'nomination' && <NominationCTA className="home-header-cta" />}
        </div>
        <HeaderNavigation homeHref={homeHref} homePrefix={homePrefix} phase={phase} />
      </Container>
    </header>;
}
