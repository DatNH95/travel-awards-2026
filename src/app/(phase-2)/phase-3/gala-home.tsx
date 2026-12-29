import { Phase2HomeTail } from '@/components/phase-2/home-tail';
import { SiteFooter } from '@/components/phase-2/site-footer';
import { SiteHeader } from '@/components/phase-2/site-header';
import { ScrollReveal } from '@/components/scroll-reveal';
import { TravelGlowVoting } from '@/components/travel-glow-voting';
import { VotingBrowser } from '@/components/voting-browser';
import '@/app/home.css';
import '../binh-chon/voting.css';
import '../phase-2/vietnam-now.css';
import '../phase-2/phase-2-motion.css';
import './phase-3.css';
import { GalaHero } from './gala-hero';
import { GalaLivestream } from './gala-livestream';
import { TravelGlowWinners } from './travel-glow-winners';
import { WinnerBrowser } from './winner-browser';
import { winnerPreviews } from './winner-previews';

export function GalaHome({ stage, homePath }: { stage: 'closed' | 'live' | 'results'; homePath: string }) {
  const results = stage === 'results';
  return <div className={`home home-phase-2 home-phase-3 home-gala-${stage}`}>
    <SiteHeader phase="gala" homeHref={`${homePath}#main`} />
    <ScrollReveal />
    <main id="main">
      {stage === 'live' ? <GalaLivestream /> : <GalaHero results={results} />}
      {results ? <>
        <WinnerBrowser profiles={winnerPreviews} />
        <TravelGlowWinners />
      </> : <>
        <VotingBrowser id="ho-so-de-cu" phase="gala" showShare={false} />
        <TravelGlowVoting showVoting={false} />
      </>}
      <Phase2HomeTail phase="gala" />
    </main>
    <SiteFooter homeHref={`${homePath}#main`} />
  </div>;
}
