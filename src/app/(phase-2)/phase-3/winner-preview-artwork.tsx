import Image from 'next/image';
import { useState } from 'react';

export function WinnerPreviewArtwork({ image }: { image: string }) {
  const [failed, setFailed] = useState(false);
  return <Image src={failed ? '/assets/phase-2/profile-image-pending.svg' : image} alt="" width={900} height={600} unoptimized onError={() => setFailed(true)} />;
}
