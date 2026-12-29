import type { Metadata } from 'next';
import { GalaHome } from '../gala-home';

export const metadata: Metadata = {
  title: 'Travel Awards 2026 — Kết thúc khảo sát',
};

export default function SurveyClosedPage() {
  return <GalaHome stage="closed" homePath="/phase-3/ket-thuc-khao-sat" />;
}
