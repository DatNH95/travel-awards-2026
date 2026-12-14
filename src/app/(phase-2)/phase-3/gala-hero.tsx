import Image from 'next/image';

import { Container, Eyebrow } from '@/components/phase-2/primitives';
import { UiIcon } from '@/components/ui-icon';
import './gala-hero.css';

export function GalaHero() {
  return <section className="gala-hero" aria-labelledby="gala-title">
    <Container className="gala-hero-layout">
      <div className="gala-hero-copy">
        <Eyebrow>Travel Awards 2026</Eyebrow>
        <h1 id="gala-title">Gala trao giải</h1>
        <p className="gala-hero-lead">Vinh danh những dấu ấn tiên phong của du lịch Việt Nam.</p>
        <a className="gala-hero-date" href="#journey">
          <UiIcon name="calendar" size={18} />
          <span>Dự kiến <time dateTime="2027-01">tháng 1/2027</time></span>
        </a>
      </div>
      <div className="gala-hero-artwork" aria-hidden="true">
        <Image src="/assets/phase-3/gala-signature.svg" alt="" width={720} height={500} unoptimized loading="eager" fetchPriority="high" />
      </div>
    </Container>
  </section>;
}
