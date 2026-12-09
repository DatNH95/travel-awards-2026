'use client';

import { useEffect, useState } from 'react';

export function VietnamNowStatus({ releaseDay }: { releaseDay: string }) {
  const [released, setReleased] = useState(false);

  useEffect(() => {
    const releaseAt = Date.parse(`${releaseDay}T00:00:00+07:00`);
    const update = () => setReleased(Date.now() >= releaseAt);
    update();
    const timer = window.setInterval(update, 60_000);
    return () => window.clearInterval(timer);
  }, [releaseDay]);

  return released ? <span className="vietnam-now-badge vietnam-now-badge--on-air">Đang phát sóng</span> : null;
}
