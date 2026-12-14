import { UiIcon } from '../ui-icon';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { BrandGraphic } from '../brand-graphics';
import { Container } from './primitives';

// Event sponsorship contact.
const showEventSponsorship = true;

export function SiteFooter({ homePrefix = '', homeHref = '/#main', assetCredit }: { homePrefix?: '' | '/'; homeHref?: string; assetCredit?: ReactNode }) {
  return <footer className="home-footer home-footer--phase-2"><Container>
    <div className="home-footer-navigation"><Link href={homeHref} aria-label="Travel Awards — Trang chủ"><BrandGraphic variant="logo" /></Link><nav aria-label="Điều hướng chân trang"><a href={homeHref} aria-label="Trang chủ"><UiIcon name="home" /></a><a href={`${homePrefix}#awards`}>Giải thưởng</a><Link href="/the-le">Thể lệ</Link><a href={`${homePrefix}#news`}>Tin tức</a></nav></div>
    <div className="home-footer-utilities"><a className="home-footer-utility" href="https://vnexpress.net/">← Trở lại VnExpress</a><div><button type="button" className="home-footer-utility home-footer-utility--facebook" disabled title="Fanpage sẽ được cập nhật"><span className="home-footer-icon home-footer-icon--facebook" aria-hidden="true" />Fanpage</button><a className="home-footer-utility home-footer-utility--feedback" href="mailto:sukien@vnexpress.net"><UiIcon name="comment-alt" size={16} />Góp ý cho sự kiện</a><a className="home-footer-utility" href="https://vnexpress.net/dieu-khoan-su-dung">Điều khoản sử dụng</a><a href="#main">Về đầu trang ↑</a></div></div>
    <div className="home-footer-information">
      <section className="home-footer-info-group" aria-labelledby="phase-2-footer-publication">
        <h2 id="phase-2-footer-publication" className="home-footer-label">Báo tiếng Việt nhiều người xem nhất</h2>
        <p>Thuộc Bộ Khoa học và Công nghệ</p>
        <p>Số giấy phép: 548/GP-BTTTT do Bộ Thông tin và Truyền thông cấp ngày 24/8/2021</p>
        <dl className="home-footer-info-list">
          <div><dt>Tổng biên tập:</dt><dd>Phạm Văn Hiếu</dd></div>
          <div><dt>Địa chỉ:</dt><dd>Tầng 10, Tòa A FPT Tower, số 10 Phạm Văn Bạch, phường Cầu Giấy, Hà Nội</dd></div>
          <div><dt>Đường dây nóng:</dt><dd><a href="tel:0838880123">083 888 0123</a></dd></div>
          <div><dt>Email:</dt><dd><a href="mailto:bandoc@vnexpress.net">bandoc@vnexpress.net</a></dd></div>
        </dl>
      </section>
      <section className="home-footer-info-group" aria-labelledby="phase-2-footer-support">
        <h2 id="phase-2-footer-support" className="home-footer-label">Hỗ trợ đề cử</h2>
        <div className="home-footer-support-contacts">
          <dl>
            <div><dt>Đầu mối:</dt><dd>Mr. Nguyễn Anh Tú</dd></div>
            <div><dt>Điện thoại:</dt><dd><a href="tel:+84396564582">(+84) 396564582</a></dd></div>
            <div><dt>Email:</dt><dd><a href="mailto:nguyentu@vnexpress.net">nguyentu@vnexpress.net</a></dd></div>
          </dl>
          <dl>
            <div><dt>Đầu mối:</dt><dd>Ms. Lý Ngọc Yến</dd></div>
            <div><dt>Điện thoại:</dt><dd><a href="tel:+84917774884">(+84) 917774884</a></dd></div>
            <div><dt>Email:</dt><dd><a href="mailto:yenln4@fpt.com">yenln4@fpt.com</a></dd></div>
          </dl>
        </div>
        <dl className="home-footer-info-list home-footer-info-list--stacked">
          <div><dt>Thông tin liên hệ:</dt><dd><a href="mailto:travelawards@vnexpress.net">travelawards@vnexpress.net</a></dd></div>
        </dl>
      </section>
      {showEventSponsorship && (
        <section className="home-footer-info-group" aria-labelledby="phase-2-footer-sponsorship">
          <h2 id="phase-2-footer-sponsorship" className="home-footer-label">Tài trợ sự kiện</h2>
          <dl className="home-footer-info-list">
            <div><dt>Đại diện:</dt><dd>Lương Thị Thanh Tú</dd></div>
            <div><dt>Điện thoại:</dt><dd><a href="tel:+842473009999;ext=4567">+84 (24) 73009999<br />Ext:&nbsp;4567</a></dd></div>
            <div><dt>Email:</dt><dd><a href="mailto:tultt@fpt.com">tultt@fpt.com</a></dd></div>
          </dl>
        </section>
      )}
    </div>
    <div className="home-footer-bottom"><span>© 1997–2026. Toàn bộ bản quyền thuộc VnExpress.</span>{assetCredit}</div>
  </Container></footer>;
}
