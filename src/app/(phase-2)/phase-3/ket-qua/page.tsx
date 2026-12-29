import type { Metadata } from 'next';
import { GalaHome } from '../gala-home';

export const metadata: Metadata = {
  title: 'Travel Awards 2026 — Kết quả',
};

export default function GalaResultsPage() {
  return <GalaHome stage="results" homePath="/phase-3/ket-qua" />;
}
