'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

import { useEffect, useState } from 'react';

export type HomePhase = 'nomination' | 'voting' | 'gala';

export function HeaderNavigation({ homeHref, homePrefix = '', phase = 'voting' }: { homeHref: string; homePrefix?: '' | '/'; phase?: HomePhase }) {
  const pathname = usePathname();
  const [active, setActive] = useState(homePrefix ? '' : '#main');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const update = () => setActive(homePrefix ? '' : window.location.hash || '#main');
    const updateScroll = () => setScrolled(window.scrollY > 48);
    update();
    updateScroll();
    window.addEventListener('hashchange', update);
    window.addEventListener('scroll', updateScroll, { passive: true });
    return () => {
      window.removeEventListener('hashchange', update);
      window.removeEventListener('scroll', updateScroll);
    };
  }, [homePrefix]);

  return <nav aria-label="Điều hướng chính" data-scrolled={scrolled ? 'true' : undefined}>
    <div className="home-header-links">
    <a href={homeHref} className="home-nav-home" aria-label="Trang chủ" aria-current={active === '#main' ? 'location' : undefined}><Image src="/assets/key-visual/home.svg" alt="" aria-hidden="true" width={20} height={20} unoptimized /></a>
    <Link href="/the-le" aria-current={pathname === '/the-le' ? 'page' : undefined}>Thể lệ</Link>
    {phase === 'voting' && <Link href="/binh-chon" aria-current={pathname === '/binh-chon' || pathname.startsWith('/binh-chon/') ? 'page' : undefined}>Khảo sát</Link>}
    {phase === 'gala' && <Link href="/phase-3/ho-so" aria-current={pathname === '/phase-3/ho-so' || pathname.startsWith('/phase-3/ho-so/') ? 'page' : undefined}>Hồ sơ</Link>}
    {phase !== 'nomination' && <Link href="/30plus-travel" aria-current={pathname === '/30plus-travel' || pathname.startsWith('/30plus-travel/') ? 'page' : undefined}>30Plus Travel</Link>}
    <Link href="/tin-tuc" aria-current={pathname === '/tin-tuc' || pathname.startsWith('/tin-tuc/') ? 'page' : undefined}>Tin tức</Link>
    </div>

  </nav>;
}
