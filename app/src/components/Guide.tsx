import { useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { tour } from '../data/tour';

type Box = { top: number; left: number; width: number; height: number; below: boolean };

/* First-visit tour across the tabs. Mounted over the current screen, one instance per step. */
export function Guide({ step, onNext, onDone }: { step: number; onNext: () => void; onDone: () => void }) {
  const [box, setBox] = useState<Box | null>(null);
  const [host, setHost] = useState<Element | null>(null);
  const root = useRef<HTMLDivElement>(null);
  const last = step === tour.length - 1;

  useLayoutEffect(() => setHost(document.querySelector('main.app-shell')), []);

  useLayoutEffect(() => {
    const place = () => {
      const host = root.current?.parentElement;
      const el = host?.querySelector(tour[step].target);
      if (!host || !el) return setBox(null);
      el.scrollIntoView({ block: 'nearest' });
      const a = el.getBoundingClientRect();
      const b = host.getBoundingClientRect();
      const top = a.top - b.top - 8;
      setBox({ top, left: a.left - b.left - 8, width: a.width + 16, height: a.height + 16, below: top < b.height / 2 });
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
      {box && <div className="guide-ring" style={{ top: box.top, left: box.left, width: box.width, height: box.height }} />}
      <div className="guide-card" style={!box ? { bottom: 120 } : box.below ? { top: box.top + box.height + 12 } : { bottom: `calc(100% - ${box.top - 12}px)` }}>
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
