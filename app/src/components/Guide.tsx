import { useLayoutEffect, useRef, useState } from 'react';

const steps = [
  { target: '.match-score', title: 'Your match', text: 'The number shows how close this person is to your request.' },
  { target: '.mc-fav', title: 'Save for later', text: 'Tap the heart to keep someone in Favorite.' },
  { target: '.bottom-nav .nav-item:nth-child(3)', title: 'Chat', text: 'Once you both say yes, you talk here. Your number stays private until you share it.' },
  { target: '.bottom-nav .nav-item:nth-child(4)', title: 'Profile', text: 'Your request and profile live here. Edit them any time.' },
];

type Box = { top: number; left: number; width: number; height: number; below: boolean };

/* First-visit tooltips over the Meet screen. */
export function Guide({ onDone }: { onDone: () => void }) {
  const [step, setStep] = useState(0);
  const [box, setBox] = useState<Box | null>(null);
  const root = useRef<HTMLDivElement>(null);
  const last = step === steps.length - 1;

  useLayoutEffect(() => {
    const place = () => {
      const host = root.current?.parentElement;
      const el = host?.querySelector(steps[step].target);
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
  }, [step]);

  return (
    <div className="guide" ref={root} role="dialog" aria-label={steps[step].title}>
      {box && <div className="guide-ring" style={{ top: box.top, left: box.left, width: box.width, height: box.height }} />}
      <div className="guide-card" style={!box ? { bottom: 120 } : box.below ? { top: box.top + box.height + 12 } : { bottom: `calc(100% - ${box.top - 12}px)` }}>
        <small>{step + 1} of {steps.length}</small>
        <strong>{steps[step].title}</strong>
        <p>{steps[step].text}</p>
        <div className="guide-actions">
          {!last && <button className="guide-skip" onClick={onDone}>Skip</button>}
          <button className="guide-next" onClick={() => (last ? onDone() : setStep(step + 1))}>{last ? 'Got it' : 'Next'}</button>
        </div>
      </div>
    </div>
  );
}
