import { HomeOrganizer } from '@/components/home-organizer';
import { TravelGlowIntro } from '@/components/travel-glow-intro';
import { TravelGlowVoting } from '@/components/travel-glow-voting';
import { UiIcon } from '@/components/ui-icon';
import { VietnamNowStatus } from '@/components/vietnam-now-status';


import type { Metadata } from 'next';
import Image from 'next/image';
import localFont from 'next/font/local';
import Link from 'next/link';

import { BrandGraphic, SignatureDivider } from '@/components/brand-graphics';
import { CTAArrow, Container, Eyebrow, Section, TextLink } from '@/components/phase-2/primitives';
import { AwardTabs } from '@/components/phase-2/award-tabs';
import { ScrollReveal } from '@/components/scroll-reveal';
import { HeroStage, HeroRouteGlow } from '@/components/hero-stage';
import { NominationCountdown } from '@/components/phase-2/countdown';
import { SiteHeader } from '@/components/phase-2/site-header';
import { AwardCount } from '@/components/award-count';
import { SiteFooter } from '@/components/phase-2/site-footer';
import { VotingBrowser } from '@/components/voting-browser';
import '@/app/home.css';
import '../binh-chon/voting.css';
import './vietnam-now.css';
import './phase-2-motion.css';

export const metadata: Metadata = {
  title: 'Travel Awards 2026 — Khảo sát',
  description: 'Tôn vinh những dấu ấn góp phần định hình tương lai du lịch Việt Nam. Đề cử đến ngày 20.11.2026.',
};


const newsFont = localFont({ src: '../../../../public/fonts/merriweather/merriweather-bold.ttf', weight: '700', display: 'swap', variable: '--font-news-title' });

// Demo articles from VnExpress Du lịch; replace when campaign news is supplied.
const newsItems = [
  {
    title: 'Tà Xùa lần đầu được vinh danh điểm đến mới nổi hàng đầu châu Á',
    href: '/tin-tuc/ta-xua-lan-dau-duoc-vinh-danh-diem-den-moi-noi-hang-dau-chau-a-5126915',
    image: 'https://i1-dulich.vnecdn.net/2026/10/01/2aobor24edwga8cozpy3gh08dgf2j1-3502-7965-1790818861.webp?w=1200&h=675&q=100&dpr=1&fit=crop&s=-4yZB3eD8lf5Ylkuk6L7yg',
  },
  {
    title: 'Tour cùng kiểm lâm xuyên rừng Cát Tiên được đề cử giải du lịch thế giới',
    href: '/tin-tuc/tour-cung-kiem-lam-xuyen-rung-cat-tien-duoc-de-cu-giai-du-lich-the-gioi-5126696',
    image: 'https://i1-dulich.vnecdn.net/2026/09/30/trekking-canhdongtalai-1790755-6724-8000-1790755048.jpg?w=1200&h=675&q=100&dpr=1&fit=crop&s=ouyLF0Ak6vYQlXk_JKvTfQ',
  },
  {
    title: 'Cao Bằng vào mùa gặt',
    href: '/tin-tuc/cao-bang-vao-mua-gat-5125445',
    image: 'https://i2-vnexpress.vnecdn.net/2026/09/27/DJI-0251-copy-4-1790519911.png?w=1200&h=675&q=100&dpr=1&fit=crop&s=TinwzC029-jInqWaUduOjw',
  },
  {
    title: "Phong Nha - Kẻ Bàng giành 'cú đúp' giải thưởng du lịch quốc tế",
    href: '/tin-tuc/phong-nha-ke-bang-gianh-cu-dup-giai-thuong-du-lich-quoc-te-5125627',
    image: 'https://i1-dulich.vnecdn.net/2026/09/28/dji-1790570736-3186-1790570740.jpg?w=1200&h=675&q=100&dpr=1&fit=crop&s=IBzng60cz4dpQdDmRDBr2A',
  },
];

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
      <Section id="vietnam-now" className="vietnam-now" aria-labelledby="vietnam-now-title">
        <Container>
          <header className="vietnam-now-heading">
            <h2 id="vietnam-now-title" className="type-display-l">Vietnam Now</h2>
            <p>Theo chân các TikToker và KOL khám phá điểm đến, nhà hàng và khu nghỉ dưỡng nổi tiếng của Việt Nam qua từng tập.</p>
          </header>
          <div className="vietnam-now-series">
          <article className="vietnam-now-episode" aria-labelledby="vietnam-now-featured">
            <div className="vietnam-now-player">
              <iframe
                src="https://drive.google.com/file/d/1FwnYyWrRtxenRSTjjB1ThdFVn5jXO1FE/preview"
                title="Vietnam Now — Tập 1: Quỳnh Tít"
                loading="lazy"
                allowFullScreen
              />
            </div>
            <div className="vietnam-now-caption">
              <h3 id="vietnam-now-featured" className="type-heading-3">Quỳnh Tít</h3>
              <div className="vietnam-now-labels">
                <span className="vietnam-now-badge vietnam-now-badge--episode">Tập 1</span>
                <span className="vietnam-now-badge">Phát sóng <time dateTime="2026-12-10">10/12</time></span>
                <VietnamNowStatus releaseDay="2026-12-10" />
              </div>
            </div>
          </article>
          <aside className="vietnam-now-schedule" aria-labelledby="vietnam-now-schedule-title">
            <h3 id="vietnam-now-schedule-title" className="type-heading-3">Sắp phát sóng</h3>
            <div className="vietnam-now-upcoming">
              <span className="vietnam-now-upcoming-icon"><UiIcon name="calendar" size={22} /></span>
              <div>
                <h4>Các tập tiếp theo</h4>
                <p>Lịch phát sóng sẽ được công bố sau.</p>
              </div>
            </div>
          </aside>
          </div>
        </Container>
      </Section>
      <Section id="journey" className="home-journey">
        <Container>
          <div className="home-section-title"><h2 className="type-display-l">Agenda<span className="home-agenda-title-line"> sự kiện</span></h2><TextLink className="home-agenda-rules-cta" href="/the-le">Xem thể lệ</TextLink></div>
          <ol className="home-timeline">
            <li><span className="home-timeline-index">Đề cử</span><div className="home-timeline-summary"><h3 className="type-heading-2">Vòng Sơ loại</h3><p className="home-timeline-date">Tháng 10 - 11</p></div><p>Gửi hồ sơ đề cử hoặc tự đề cử theo từng hạng mục trên chuyên trang Travel Awards.</p></li>
            <li><span className="home-timeline-index">Khảo sát</span><div className="home-timeline-summary"><h3 className="type-heading-2">Sơ loại / Chung kết</h3><p className="home-timeline-date">Tháng 11 - Tháng 12</p></div><p>Độc giả khảo sát song song với Hội đồng chuyên môn chấm điểm.</p></li>
            <li><span className="home-timeline-index">Vinh danh</span><div className="home-timeline-summary"><h3 className="type-heading-2">Gala trao giải</h3><p className="home-timeline-date">Tháng 1/2027</p></div><p>Công bố các đề cử trúng giải, hoạt động bên lề Gala vinh danh.</p></li>
          </ol>
        </Container>
      </Section>
      <Section id="news" className={`home-news ${newsFont.variable}`}>
        <Container>
          <div className="home-section-title"><h2 className="type-display-l"><Link href="/tin-tuc">Tin tức</Link></h2><Link className="text-link" href="/tin-tuc">Xem tất cả<span aria-hidden="true"><CTAArrow /></span></Link></div>
          <div className="home-news-layout"><div className="home-news-grid">
            {newsItems.map((item, index) => <article className={`home-news-item${index === 0 ? ' home-news-item--featured' : ''}`} key={item.href}>
              <a className="home-news-image" href={item.href} tabIndex={-1} aria-hidden="true"><Image src={item.image} alt="" width={1000} height={600} unoptimized /></a>
              <div className="home-news-copy"><h3 className="type-news-title"><a href={item.href}>{item.title}</a></h3>{index === 0 && <p className="home-news-lead"><a href={item.href}>Tà Xùa lần đầu ghi dấu ấn với danh hiệu điểm đến mới nổi hàng đầu châu Á tại giải thưởng du lịch quốc tế.</a></p>}</div>
            </article>)} </div><aside className="home-news-ad" aria-label="Vị trí quảng cáo demo"><Image src="/assets/key-visual/ADS%20300x600.jpg" alt="Quảng cáo demo Travel Awards" width={300} height={600} unoptimized /></aside></div>
        </Container>
      </Section>
      <Section id="awards" tone="brand-soft" className="home-awards">
        <Container>
          <div className="home-split"><div><h2 className="type-display-l home-awards-title">Hạng mục <span>giải thưởng</span><br />Travel Awards</h2><p className="home-awards-intro">Hai nhóm giải thưởng chính, 15 hạng mục.</p></div><div className="home-awards-count"><AwardCount /><Eyebrow>Hạng mục vinh danh</Eyebrow></div></div>
          <SignatureDivider />
          <AwardTabs phase="voting" />
        </Container>
      </Section>

      <TravelGlowIntro />

      <Section id="nominate" tone="brand-deep" className="home-final-cta home-final-cta--bg1">
        <HeroRouteGlow /><Container><Eyebrow>Góc nhìn từ hành trình của bạn</Eyebrow><h2 className="type-display-xl">Mỗi trải nghiệm.<br /><em>Một góc nhìn.</em></h2><p>Khám phá hồ sơ, chia sẻ cảm nhận và góp phần ghi nhận những dấu ấn du lịch Việt Nam.</p><Link href="/binh-chon" className="button button--primary home-cta">Khảo sát<CTAArrow /></Link></Container>
      </Section>
      <HomeOrganizer />
    </main>
    <SiteFooter />
  </div>;
}
