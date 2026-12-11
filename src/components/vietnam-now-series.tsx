'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { vietnamNowEpisodes } from '@/data/vietnam-now-episodes';
import { Container, Section } from './phase-2/primitives';
import { UiIcon } from './ui-icon';

export function VietnamNowSeries() {
  const [selected, setSelected] = useState(0);
  const [now, setNow] = useState(0);
  const featuredRef = useRef<HTMLElement>(null);
  useEffect(() => {
    const update = () => setNow(Date.now());
    update();
    const timer = window.setInterval(update, 30_000);
    return () => window.clearInterval(timer);
  }, []);

  const episode = vietnamNowEpisodes[selected];
  const isReleased = (item: typeof episode) =>
    item.publishImmediately || now >= Date.parse(`${item.date}T${item.time ?? '00:00'}:00+07:00`);
  const dateLabel = (date: string) => `${date.slice(8, 10)}/${date.slice(5, 7)}`;
  const driveUrl = episode.driveId && isReleased(episode)
    ? `https://drive.google.com/file/d/${episode.driveId}`
    : null;

  function selectEpisode(index: number) {
    if (index === selected) return;
    setSelected(index);

    const featured = featuredRef.current;
    if (featured && featured.getBoundingClientRect().top < 0) {
      requestAnimationFrame(() => {
        featured.focus({ preventScroll: true });
        featured.scrollIntoView({ block: 'start' });
      });
    }
  }

  return (
    <Section id="vietnam-now" className="vietnam-now" aria-labelledby="vietnam-now-title">
      <Container>
        <header className="vietnam-now-heading">
          <h2 id="vietnam-now-title" className="type-display-l">Vietnam Now</h2>
          <p className="vietnam-now-intro">Chuỗi video theo chân các nhà sáng tạo nội dung khám phá những điểm đến, nhà hàng và khu nghỉ dưỡng nổi bật tại Việt Nam.</p>
        </header>
        <div className="vietnam-now-series">
          <article ref={featuredRef} className="vietnam-now-episode" aria-labelledby="vietnam-now-featured" tabIndex={-1}>
            <div className="vietnam-now-player">
              {driveUrl ? (
                <>
                  <iframe
                    key={episode.number}
                    src={`${driveUrl}/preview`}
                    title={`Vietnam Now — Tập ${episode.number}: ${episode.title}`}
                    loading="lazy"
                    allowFullScreen
                  />
                  <a className="vietnam-now-open-video" href={`${driveUrl}/view`} target="_blank" rel="noopener noreferrer">
                    <span className="vietnam-now-play-icon" aria-hidden="true" />
                    <span>Xem video trên Google Drive</span>
                  </a>
                </>
              ) : (
                <div className="vietnam-now-player-placeholder">
                  <Image className="vietnam-now-poster" src="/assets/key-visual/BG1.png" alt="" fill sizes="(max-width: 767px) 100vw, 1200px" />
                  <div className="vietnam-now-poster-copy">
                    <span className="vietnam-now-badge vietnam-now-badge--episode">Tập {episode.number}</span>
                    <p className="type-heading-2">{episode.host}</p>
                    <span className="vietnam-now-poster-status"><UiIcon name="calendar" size={16} /> {isReleased(episode) ? 'Video đang cập nhật' : `Phát sóng ${episode.time ? episode.time + ' · ' : ''}${dateLabel(episode.date)}`}</span>
                  </div>
                </div>
              )}
            </div>
            <div className="vietnam-now-caption">
              <div className="vietnam-now-caption-heading">
                <p className="vietnam-now-caption-meta">Tập {episode.number} · {episode.host}</p>
                <h3 id="vietnam-now-featured" className="type-heading-3">{episode.title}</h3>
              </div>
              <p className="vietnam-now-description">{episode.description}</p>
            </div>
          </article>
          <nav className="vietnam-now-schedule" aria-labelledby="vietnam-now-schedule-title">
            <h3 id="vietnam-now-schedule-title" className="vietnam-now-schedule-title">Các tập</h3>
            <ol className="vietnam-now-episode-list">
              {vietnamNowEpisodes.map((item, index) => {
                const released = isReleased(item);
                const playable = item.driveId && released;

                return (
                  <li key={item.number}>
                    <button className="vietnam-now-episode-choice" type="button" aria-pressed={selected === index} onClick={() => selectEpisode(index)}>
                      <span className="vietnam-now-choice-number"><span className="sr-only">Tập </span>{String(item.number).padStart(2, '0')}</span>
                      <strong>{item.host}</strong>
                      <span className="vietnam-now-choice-status">
                        {playable
                          ? <><span className="vietnam-now-play-icon" aria-hidden="true" /><span className="sr-only">Đang phát</span></>
                          : released ? 'Đang cập nhật' : <><span className="sr-only">Phát sóng </span><time dateTime={item.date}>{dateLabel(item.date)}</time></>}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>
          </nav>
        </div>
      </Container>
    </Section>
  );
}
