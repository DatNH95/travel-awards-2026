import { getVotingDossier, type DossierEntry } from '@/data/voting-dossier';
import type { VotingProfile } from '@/data/voting';
import { UiIcon } from './ui-icon';

function Information({ entries }: { entries: DossierEntry[] }) {
  const labels: Record<string, string> = { 'Tên đơn vị/tổ chức/cá nhân': 'Đơn vị / cá nhân', 'Loại hình đơn vị': 'Loại hình', 'Địa chỉ': 'Địa điểm', 'Fanpage/Kênh truyền thông chính thức': 'Fanpage', 'Cơ quan/đơn vị đại diện đề cử': 'Đơn vị đại diện' };
  return <dl className="voting-dossier-facts">{entries.map(entry => {
    const icon = entry.label === 'Website' ? 'globe' : entry.label.startsWith('Fanpage/') ? 'facebook' : undefined;
    let url: URL | undefined;
    if (icon) { try { const parsed = new URL(entry.value); if (['https:', 'http:'].includes(parsed.protocol)) url = parsed; } catch { /* Plain text remains valid contact content. */ } }
    const displayValue = url ? `${url.hostname.replace(/^www\./, '')}${icon === 'facebook' ? url.pathname.replace(/\/$/, '') : ''}` : entry.value;
    const isPublicUrl = url && !/(^|\.)example\.(com|org|net)$/.test(url.hostname);
    return <div key={entry.label}><dt className={icon ? 'voting-dossier-contact-label' : undefined}>{icon && <UiIcon name={icon} size={16} />}<span>{labels[entry.label] ?? entry.label}</span></dt><dd>{isPublicUrl && url ? <a href={url.href} target="_blank" rel="noopener noreferrer">{displayValue}<UiIcon name="arrow-up-right" size={14} /></a> : displayValue}</dd></div>;
  })}</dl>;
}

export function VotingDossier({ profile }: { profile: VotingProfile }) {
  const dossier = getVotingDossier(profile);
  return <div className="voting-detail-copy">
    <section className="voting-dossier-section" aria-labelledby="dossier-introduction">
      <h2 id="dossier-introduction" className="voting-dossier-introduction">Giới thiệu</h2>
      <div className="voting-dossier-paragraphs type-body-large">{dossier.intro.split(/\n\n+/).map((paragraph,index)=><p key={index}>{paragraph}</p>)}</div>
    </section>
    <section className="voting-dossier-section" aria-labelledby="dossier-information">
      <h2 id="dossier-information">Thông tin đơn vị / cá nhân</h2>
      <Information entries={[...dossier.common, ...(dossier.destination ? [dossier.destination] : [])]} />
    </section>
  </div>;
}
