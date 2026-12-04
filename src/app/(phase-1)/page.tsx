import type { Metadata } from 'next';
import Image from 'next/image';
import localFont from 'next/font/local';
import Link from 'next/link';

import { BrandGraphic, SignatureDivider } from '@/components/brand-graphics';
import { CTAArrow, Container, Eyebrow, Section, TextLink, NominationCTA } from '@/components/primitives';
import { AwardTabs } from '@/components/award-tabs';
import { NominationGuideSlider } from '@/components/nomination-guide-slider';
import { TravelGlowIntro } from '@/components/travel-glow-intro';
import { DestinationGallery } from '@/components/destination-gallery';
import { UiIcon } from '@/components/ui-icon';
import { ScrollReveal } from '@/components/scroll-reveal';
import { HeroStage, HeroRouteGlow, NominationCountdown } from '@/components/hero-stage';
import { SiteHeader } from '@/components/site-header';
import { AwardCount } from '@/components/award-count';
import { SiteFooter } from '@/components/site-footer';
import '@/app/home.css';
import '@/styles/nomination-guide-icons.css';

const showDestinationGallery = false;

export const metadata: Metadata = {
  title: 'Travel Awards 2026 — Dấu ấn tiên phong',
  description: 'Tôn vinh những dấu ấn góp phần định hình tương lai du lịch Việt Nam. Đề cử đến ngày 30.11.2026.',
};


const newsFont = localFont({ src: '../../../public/fonts/merriweather/merriweather-bold.ttf', weight: '700', display: 'swap', variable: '--font-news-title' });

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

export default function HomePage() {
  return <div className="home">
    <SiteHeader /><ScrollReveal />
    <main id="main">
      <HeroStage bg1>
        <picture><source media="(max-width: 767px)" srcSet="/assets/key-visual/BG1%20Mobile.png" /><Image className="home-hero-landscape" src="/assets/key-visual/BG1%20SVG.svg" alt="" aria-hidden="true" width={1920} height={1080} unoptimized loading="eager" /></picture>
        <div className="home-hero-content">
          <Eyebrow>Travel Awards 2026</Eyebrow>
          <h1 id="hero-title"><span className="home-sr-only">THE FIRST SIGNATURE — DẤU ẤN TIÊN PHONG</span><BrandGraphic variant="campaign" /></h1>
          <p className="home-hero-statement">Tôn vinh những dấu ấn góp phần định hình<br className="home-desktop-break" /> tương lai du lịch Việt Nam.</p>
          <div className="home-hero-actions"><NominationCountdown /><NominationCTA className="home-cta" /></div>
        </div>
        <div className="home-hero-foot"><a href="#about">Khám phá hành trình <span aria-hidden="true">↓</span></a></div>
      </HeroStage>
      <Section id="about" className="home-about">
        <Container>
          <div className="home-split">
            <h2 className="type-display-l"><span className="home-about-signature"><span>The</span>{' '}<span>First</span>{' '}<span>Signature</span></span><br />Dấu ấn tiên phong</h2>
            <div className="home-copy"><p className="type-body-large">Travel Awards tôn vinh những điểm đến, doanh nghiệp và dịch vụ tiêu biểu, góp phần định hình tương lai du lịch Việt Nam.</p><TextLink href="/the-le#gioi-thieu">Xem chi tiết</TextLink></div>
          </div>
        </Container>
      </Section>
      <Section id="journey" className="home-journey">
        <Container>
          <div className="home-section-title"><h2 className="type-display-l">Agenda<span className="home-agenda-title-line"> sự kiện</span></h2><TextLink className="home-agenda-rules-cta" href="/the-le">Xem thể lệ</TextLink></div>
          <ol className="home-timeline">
            <li><span className="home-timeline-index">Đề cử</span><div className="home-timeline-summary"><h3 className="type-heading-2">Vòng Sơ loại</h3><p className="home-timeline-date">Tháng 10 - 11</p></div><p>Gửi hồ sơ đề cử hoặc tự đề cử theo từng hạng mục trên chuyên trang Travel Awards.</p></li>
            <li><span className="home-timeline-index">Bình chọn</span><div className="home-timeline-summary"><h3 className="type-heading-2">Sơ loại / Chung kết</h3><p className="home-timeline-date">Tháng 11 - Tháng 12</p></div><p>Độc giả bình chọn song song với Hội đồng chuyên môn chấm điểm.</p></li>
            <li><span className="home-timeline-index">Vinh danh</span><div className="home-timeline-summary"><h3 className="type-heading-2">Gala trao giải</h3><p className="home-timeline-date">Tháng 1/2027</p></div><p>Công bố các đề cử trúng giải, hoạt động bên lề Gala vinh danh.</p></li>
          </ol>
        </Container>
      </Section>
      <Section id="awards" tone="brand-soft" className="home-awards">
        <Container>
          <div className="home-split"><div><h2 className="type-display-l home-awards-title">Hạng mục <span>giải thưởng</span><br />Travel Awards</h2><p className="home-awards-intro">Hai nhóm giải thưởng chính, 15 hạng mục.</p></div><div className="home-awards-count"><AwardCount /><Eyebrow>Hạng mục vinh danh</Eyebrow></div></div>
          <SignatureDivider />
          <AwardTabs />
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
      {showDestinationGallery && <DestinationGallery />}
      <TravelGlowIntro />
      <Section id="participate" className="home-participate">
        <Container>
          <div className="nomination-guide-heading"><h2 className="type-display-l">Đăng ký đề cử Travel Awards</h2></div>
          <NominationGuideSlider><ol id="nomination-guide" className="nomination-guide-frames nomination-guide-frames--four" aria-label="Hướng dẫn và đăng ký đề cử">
            <li className="nomination-guide-frame"><div className="nomination-guide-frame-top"><span className="nomination-guide-icon"><UiIcon name="trophy" size={20} /></span><span className="nomination-guide-number" aria-hidden="true">01</span></div><h3>Chọn hạng mục</h3><p>Chọn hạng mục phù hợp với dấu ấn của bạn.</p></li>
            <li className="nomination-guide-frame"><div className="nomination-guide-frame-top"><span className="nomination-guide-icon"><UiIcon name="document" size={20} /></span><span className="nomination-guide-number" aria-hidden="true">02</span></div><h3>Chuẩn bị hồ sơ</h3><p>Chuẩn bị thông tin và minh chứng cho đề cử.</p></li>
            <li className="nomination-guide-frame"><div className="nomination-guide-frame-top"><span className="nomination-guide-icon"><UiIcon name="check" size={20} /></span><span className="nomination-guide-number" aria-hidden="true">03</span></div><h3>Gửi đề cử</h3><p>Hoàn thành đề cử trước ngày 30.11.2026.</p></li>
            <li className="nomination-guide-frame nomination-guide-frame--cta"><div className="nomination-guide-frame-top"><span className="nomination-guide-icon"><UiIcon name="arrow-up-right" size={20} /></span><span className="nomination-guide-number" aria-hidden="true">04</span></div><h3>Đăng ký đề cử ngay hôm nay</h3><NominationCTA className="nomination-guide-cta cta-mobile-dang-ky" /></li>
          </ol></NominationGuideSlider>
        </Container>
      </Section>

      <Section id="nominate" tone="brand-deep" className="home-final-cta home-final-cta--bg1">
        <HeroRouteGlow /><Container><Eyebrow>The First Signature</Eyebrow><h2 className="type-display-xl">Dấu ấn tiếp theo.<br /><em>Có thể là bạn.</em></h2><p>Cùng định hình tương lai du lịch Việt Nam.</p><NominationCTA className="home-cta cta-mobile-dang-ky" /></Container>
      </Section>
      <Section id="organizer" className="home-organizer">
        <Container className="home-organizer-inner"><div className="home-organizer-logos"><div className="home-organizer-unit"><Eyebrow>Đơn vị tổ chức</Eyebrow><Image src="/assets/key-visual/logo vnexpress.svg" alt="VnExpress" width={1366} height={768} unoptimized /></div><div className="home-organizer-unit"><Eyebrow>Đơn vị vận hành</Eyebrow><Image src="/assets/key-visual/logo fpt online.svg" alt="FPT Online" width={1366} height={768} unoptimized /></div></div><div className="home-partner-stack"><div className="home-organizer-unit"><Eyebrow>Đối tác kim cương</Eyebrow><div className="home-partner-vacure"><Image src="/assets/key-visual/vacure.png" alt="Vacure" width={2732} height={2732} unoptimized /></div></div><div className="home-partner-row"><div className="home-organizer-unit"><Eyebrow>Đơn vị đồng tổ chức</Eyebrow><Image src="/assets/key-visual/logo-ati.png" alt="ATI" width={1713} height={700} unoptimized /></div><div className="home-organizer-unit"><Eyebrow>Đối tác chuyên môn</Eyebrow><Image className="home-partner-outbox" src="/assets/key-visual/outbox.png" alt="Outbox" width={2599} height={1167} unoptimized /></div></div>
<div className="home-partner-media"><div className="home-organizer-unit"><Eyebrow>Đối tác sự kiện</Eyebrow><Image src="/assets/key-visual/Logo%20Viet%20travel.png" alt="Vietravel" width={1667} height={400} unoptimized /></div></div>
<div className="home-partner-media"><div className="home-organizer-unit"><Eyebrow>Đối tác truyền thông</Eyebrow><Image src="/assets/key-visual/logo-focus-media.png" alt="Focus Media" width={858} height={539} unoptimized /></div></div></div></Container>
      </Section>
    </main>
    <SiteFooter />
  </div>;
}


