import { useRef, useState } from 'react';
import { StatusBar } from '../components/StatusBar';

const SLIDES = [
  {
    title: 'Renting, but human.',
    body: 'A trust-first rental platform replacing fragmented search with verified people and smart matching.',
  },
  {
    title: 'Skip the scattered search.',
    body: 'No more jumping between Telegram groups, portals, and unverified listings. Everything you need sits in one calm place.',
  },
  {
    title: 'Be seen and Move in.',
    body: 'Verified profiles on both sides. Clear expectations before you chat. Connect with people you actually trust.',
  },
];

export function IntroCarousel({ onDone }: { onDone: () => void }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  const handleScroll = () => {
    const el = trackRef.current;
    if (!el) return;
    const i = Math.round(el.scrollLeft / el.clientWidth);
    setActive(Math.max(0, Math.min(SLIDES.length - 1, i)));
  };

  const goTo = (i: number) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollTo({ left: i * el.clientWidth, behavior: 'smooth' });
  };

  return (
    <main className="stage-host">
      <div className="stage stage--photo">
        <video className="wc-media" src="intro-welcoming.mp4" poster="figma/welcome-hero.png" autoPlay muted loop playsInline preload="auto" />
        <div className="wc-grad" />
        <StatusBar dark={false} />
        <img className="wc-word" src="figma/logo-wordmark-cream.svg" alt="Hausom" />

        <div className="wc-swipe" ref={trackRef} onScroll={handleScroll}>
          {SLIDES.map((slide) => (
            <span key={slide.title} />
          ))}
        </div>

        <div className="wc-bottom">
          <div className="wc-text">
            <h1>{SLIDES[active].title}</h1>
            <p>{SLIDES[active].body}</p>
          </div>
          <div className="wc-dots">
            {SLIDES.map((_, i) => (
              <button
                key={i}
                className={`wc-dot ${i === active ? 'wc-dot--active' : ''}`}
                aria-label={`Go to slide ${i + 1}`}
                onClick={() => goTo(i)}
              />
            ))}
          </div>
          <button className="wc-cta" onClick={onDone}>
            GET STARTED
          </button>
        </div>
      </div>
    </main>
  );
}
