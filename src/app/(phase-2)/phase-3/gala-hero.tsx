import Image from 'next/image';

import { Container, Eyebrow } from '@/components/phase-2/primitives';
import { UiIcon } from '@/components/ui-icon';
import './gala-hero.css';

export function GalaHero({ results = true }: { results?: boolean }) {
  return <section className="gala-hero" aria-labelledby="gala-title">
    <Container className="gala-hero-layout">
      <div className="gala-hero-copy">
        <Eyebrow>Travel Awards 2026</Eyebrow>
        <h1 id="gala-title">Gala trao giải</h1>
        <p className="gala-hero-lead">Vinh danh những dấu ấn tiên phong của du lịch Việt Nam.</p>
        <div className="gala-hero-actions">
          <a className="gala-hero-date" href="#journey">
            <UiIcon name="calendar" size={18} />
            <time dateTime="2027-01-17">17/1/2027</time>
          </a>
          <a className="gala-hero-results" href={results ? "#ho-so-doat-giai" : "#ho-so-de-cu"}>Xem đề cử<UiIcon name="angle-small-down" size={16} /></a>
        </div>
      </div>
      <div className="gala-hero-artwork" aria-hidden="true">
        <Image src="/assets/phase-3/gala-signature.svg?v=3" alt="" width={720} height={500} unoptimized loading="eager" fetchPriority="high" />
      </div>
    </Container>
  </section>;
}
