import Image from 'next/image';
import { Container, Eyebrow, Section } from './primitives';

export function HomeOrganizer({ compactLabels = false }: { compactLabels?: boolean }) {
  return (
      <Section id="organizer" className="home-organizer">
        <Container className="home-organizer-inner"><div className="home-organizer-logos"><div className="home-organizer-unit"><Eyebrow>Đơn vị tổ chức</Eyebrow><Image src="/assets/key-visual/logo vnexpress.svg" alt="VnExpress" width={1366} height={768} unoptimized /></div><div className="home-organizer-unit"><Eyebrow>Đơn vị vận hành</Eyebrow><Image src="/assets/key-visual/logo fpt online.svg" alt="FPT Online" width={1366} height={768} unoptimized /></div></div><div className="home-partner-stack"><div className="home-organizer-unit"><Eyebrow>{compactLabels ? 'Kim cương' : 'Đối tác kim cương'}</Eyebrow><div className="home-partner-vacure"><Image src="/assets/key-visual/vacure.png" alt="Vacure" width={2732} height={2732} unoptimized /></div></div>
        <div className="home-partner-media home-partner-silver"><div className="home-organizer-unit"><Eyebrow>Nhà tài trợ Bạc</Eyebrow><Image src="/assets/key-visual/hanvia-travel.png" alt="Hanvina Travel" width={1533} height={617} unoptimized /></div></div>
        <div className="home-partner-row"><div className="home-organizer-unit"><Eyebrow>{compactLabels ? 'Đồng tổ chức' : 'Đơn vị đồng tổ chức'}</Eyebrow><Image src="/assets/key-visual/logo-ati.png" alt="ATI" width={1713} height={700} unoptimized /></div><div className="home-organizer-unit"><Eyebrow>{compactLabels ? 'Chuyên môn' : 'Đối tác chuyên môn'}</Eyebrow><Image className="home-partner-outbox" src="/assets/key-visual/outbox.png" alt="Outbox" width={2599} height={1167} unoptimized /></div></div>
<div className="home-partner-media"><div className="home-organizer-unit"><Eyebrow>{compactLabels ? 'Sự kiện' : 'Đối tác sự kiện'}</Eyebrow><Image src="/assets/key-visual/Logo%20Viet%20travel.png" alt="Vietravel" width={1667} height={400} unoptimized /></div></div>
<div className="home-partner-media"><div className="home-organizer-unit"><Eyebrow>{compactLabels ? 'Truyền thông' : 'Đối tác truyền thông'}</Eyebrow><Image src="/assets/key-visual/logo-focus-media.png" alt="Focus Media" width={858} height={539} unoptimized /></div></div></div></Container>
      </Section>
  );
}
