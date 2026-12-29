import type { Metadata } from 'next';

import { GalaHome } from './gala-home';

export const metadata: Metadata = {
  title: 'Travel Awards 2026 — Gala trao giải',
  description: 'Gala trao giải Travel Awards 2026 diễn ra ngày 17/1/2027.',
};

export default function Phase3HomePage() {
  return <GalaHome stage="results" homePath="/phase-3" />;
}
