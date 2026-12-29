import Image from 'next/image';
import { Container } from '@/components/phase-2/primitives';
import { UiIcon } from '@/components/ui-icon';
import './gala-livestream.css';

export function GalaLivestream() {
  return <section className="gala-hero gala-livestream" aria-labelledby="gala-live-title">
    <Container className="gala-live-container">
      <div className="gala-live-heading">
        <span className="gala-live-badge">LIVE</span>
        <h1 id="gala-live-title">Gala trao giải Travel Awards 2026</h1>
        <time dateTime="2027-01-17">17/1/2027</time>
      </div>
      <div className="gala-live-layout">
        <div className="gala-live-main">
          <div className="gala-live-player">
            <video controls playsInline preload="none" poster="/assets/phase-3/gala-stage.webp" aria-label="Livestream Gala trao giải (demo)" />
            <div className="gala-live-poster-copy" aria-hidden="true">
              <span>TRAVEL AWARDS 2026</span>
              <strong>Gala trao giải</strong>
              <span>Video livestream (demo)</span>
            </div>
          </div>
          <section className="gala-live-comments" aria-labelledby="gala-comments-title">
            <h2 id="gala-comments-title"><UiIcon name="comment-alt" size={20} /> Ý kiến</h2>
            <div className="gala-live-comment-placeholder">
              <span>Hệ thống bình luận VnExpress</span>
              <p>Khu vực tích hợp comment (demo)</p>
            </div>
          </section>
        </div>
        <aside className="gala-live-ad" aria-label="Vị trí quảng cáo Large 1">
          <Image src="/assets/key-visual/ADS%20300x600.jpg" width={300} height={600} alt="Quảng cáo demo Large 1" unoptimized />
        </aside>
      </div>
    </Container>
  </section>;
}
