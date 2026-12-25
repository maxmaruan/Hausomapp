import { useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { tour } from '../data/tour';

type Dot = { top: number; left: number; low: boolean };

/* First-visit tour: a light dim, a blinking dot on the thing in question, one popup. */
export function Guide({ step, onNext, onDone }: { step: number; onNext: () => void; onDone: () => void }) {
  const [dot, setDot] = useState<Dot | null>(null);
  const [host, setHost] = useState<Element | null>(null);
  const root = useRef<HTMLDivElement>(null);
  const last = step === tour.length - 1;

  useLayoutEffect(() => setHost(document.querySelector('main.app-shell')), []);

  useLayoutEffect(() => {
    const place = () => {
      const host = root.current?.parentElement;
      const el = host?.querySelector(tour[step].target);
      if (!host || !el) return setDot(null);
      el.scrollIntoView({ block: 'nearest' });
      const a = el.getBoundingClientRect();
      const b = host.getBoundingClientRect();
      // on the element's top-right corner, or beside it when it is plain text
      const { after } = tour[step];
      const top = a.top - b.top + (after ? a.height / 2 : 2);
      const left = Math.min(a.right - b.left + (after ? 16 : -2), b.width - 20);
      setDot({ top, left, low: top > b.height * 0.5 });
    };
    const timer = window.setTimeout(place, 550);
    place();
    window.addEventListener('resize', place);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('resize', place);
    };
  }, [step, host]);

  if (!host) return null;
  return createPortal(
    <div className="guide" ref={root} role="dialog" aria-label={tour[step].title}>
      {dot && <span className="guide-dot" style={{ top: dot.top, left: dot.left }} />}
      <div className={dot?.low ? 'guide-card guide-card--top' : 'guide-card'}>
        <small>{step + 1} of {tour.length}</small>
        <strong>{tour[step].title}</strong>
        <p>{tour[step].text}</p>
        <div className="guide-actions">
          {!last && <button className="guide-skip" onClick={onDone}>Skip</button>}
          <button className="guide-next" onClick={last ? onDone : onNext}>{last ? 'Got it' : 'Next'}</button>
        </div>
      </div>
    </div>,
    host,
  );
}
