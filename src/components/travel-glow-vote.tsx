'use client';

import { createContext, useContext, useId, useRef, useState, type ReactNode } from 'react';
import Script from 'next/script';
import { UiIcon } from './ui-icon';

const siteKey = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY;

type Recaptcha = {
  render: (element: HTMLElement, options: {
    sitekey: string;
    size: 'compact' | 'normal';
    callback: (token: string) => void;
    'expired-callback': () => void;
    'error-callback': () => void;
  }) => number;
  reset: (id: number) => void;
};

function googleCaptcha() {
  return (window as Window & { grecaptcha?: Recaptcha }).grecaptcha;
}

const TravelGlowVoteContext = createContext<{
  votes: readonly string[];
  vote: (slug: string) => void;
} | null>(null);

export function TravelGlowVoteProvider({ children }: { children: ReactNode }) {
  const [votes, setVotes] = useState<string[]>([]);
  function vote(slug: string) {
    setVotes(previous => previous.includes(slug) ? previous : [...previous, slug]);
  }
  return <TravelGlowVoteContext.Provider value={{ votes, vote }}>{children}</TravelGlowVoteContext.Provider>;
}

export function TravelGlowVote({ slug, likes }: { slug: string; likes: number }) {
  const session = useContext(TravelGlowVoteContext);
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const container = useRef<HTMLDivElement>(null);
  const widget = useRef<number | null>(null);
  const submitting = useRef(false);
  const [requested, setRequested] = useState(false);
  const [open, setOpen] = useState(false);
  const [token, setToken] = useState('');
  const [pending, setPending] = useState(false);
  const [error, setError] = useState('');
  if (!session) throw new Error('TravelGlowVoteProvider is required');
  const selected = session.votes.includes(slug);

  function renderCaptcha() {
    const captcha = googleCaptcha();
    if (!siteKey || !container.current || !captcha || widget.current !== null) return;
    widget.current = captcha.render(container.current, {
      sitekey: siteKey,
      size: window.matchMedia('(max-width: 390px)').matches ? 'compact' : 'normal',
      callback: value => { setToken(value); setError(''); },
      'expired-callback': () => setToken(''),
      'error-callback': () => { setToken(''); setError('Không tải được reCAPTCHA. Vui lòng thử lại.'); },
    });
  }

  function resetCaptcha() {
    setToken('');
    if (widget.current !== null) googleCaptcha()?.reset(widget.current);
  }

  function openCaptcha() {
    setError('');
    setRequested(true);
    setOpen(true);
    // Google puts interactive challenges at document level, outside the dialog.
    dialog.current?.show();
    renderCaptcha();
  }

  return <>
    <div className="travel-glow-entry-actions">
      <p><span>Lượt thích:</span><strong>{(likes + Number(selected)).toLocaleString('vi-VN')}</strong><UiIcon name="heart" size={22} /></p>
      <button type="button" className="button button--primary voting-survey-trigger" disabled={selected} aria-haspopup="dialog" onClick={openCaptcha}>
        {selected ? 'Đã bình chọn' : 'Bình chọn'}
      </button>
    </div>
    {open && <div className="travel-glow-captcha-backdrop" aria-hidden="true" />}
    <dialog ref={dialog} className="travel-glow-captcha" aria-labelledby={titleId}
      onClose={() => { setOpen(false); resetCaptcha(); }}
      onKeyDown={event => { if (event.key === 'Escape' && !submitting.current) dialog.current?.close(); }}>
      <h2 id={titleId} className="type-heading-3">Xác nhận bình chọn</h2>
      <form onSubmit={async event => {
        event.preventDefault();
        if (!token || selected || submitting.current) return;
        submitting.current = true;
        setPending(true);
        try {
          const response = await fetch('/api/30plus/verify-captcha', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ token }),
          });
          const result = await response.json();
          if (!response.ok || result.verified !== true) throw new Error('reCAPTCHA verification failed');
          session.vote(slug);
          dialog.current?.close();
        } catch {
          resetCaptcha();
          setError('Không xác minh được reCAPTCHA. Vui lòng thử lại.');
        } finally {
          submitting.current = false;
          setPending(false);
        }
      }}>
        <div className="travel-glow-captcha-check" ref={container} />
        {!siteKey && <p role="status">reCAPTCHA chưa được cấu hình.</p>}
        {error && <p role="alert">{error}</p>}
        <div className="travel-glow-captcha-actions">
          <button type="button" className="button button--secondary" disabled={pending} onClick={() => dialog.current?.close()}>Hủy</button>
          <button type="submit" className="button button--primary" disabled={!token || selected || pending}>{pending ? 'Đang xác minh…' : 'Xác nhận'}</button>
        </div>
      </form>
    </dialog>
    {requested && siteKey && <Script id="travel-glow-recaptcha-v2" src="https://www.google.com/recaptcha/api.js?render=explicit&hl=vi" onReady={renderCaptcha} onError={() => setError('Không tải được reCAPTCHA. Vui lòng tải lại trang.')} />}
    {selected && <p className="travel-glow-entry-success" role="status">Bạn đã bình chọn cho bài thi này.</p>}
  </>;
}
