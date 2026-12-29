import type { Metadata } from 'next';
import { GalaHome } from '../gala-home';

export const metadata: Metadata = {
  title: 'Travel Awards 2026 — Trực tiếp Gala trao giải',
};

export default function LivestreamPage() {
  return <GalaHome stage="live" homePath="/phase-3/live-stream" />;
}
