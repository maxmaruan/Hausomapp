import { ReactNode } from 'react';
import { ChevronRight, LucideIcon } from 'lucide-react';
import { StatusBar } from './StatusBar';

/* In-app page: back link, title, scrolling body, optional action bar. */
export function Page({ title, sub, back, onBack, children, bar }: {
  title?: string; sub?: string; back?: string; onBack?: () => void; children?: ReactNode; bar?: ReactNode;
}) {
  return (
    <main className="app-shell app-shell--mint">
      <StatusBar />
      <section className="screen-content pg">
        {onBack && (
          <button className="back-link" onClick={onBack}>
            <img src="figma/icons/arrow-left-circle.svg" alt="" width={24} height={24} />
            {back ?? 'Back'}
          </button>
        )}
        {title && <h1 className="pg-title">{title}</h1>}
        {sub && <p className="pg-sub">{sub}</p>}
        {children}
      </section>
      {bar}
    </main>
  );
}

/* Bottom bar from the Figma reference: quiet link on the left, filled button on the right. */
export function ActionBar({ link, onLink, label, onClick }: { link?: string; onLink?: () => void; label: string; onClick: () => void }) {
  return (
    <div className="action-bar">
      {link && <button className="action-bar-link" onClick={onLink}>{link}</button>}
      <button className="action-bar-button" onClick={onClick}>{label}</button>
    </div>
  );
}

/* Centred heading, large image, action bar. */
export function Hero({ title, text, image, children, bar }: { title: string; text: string; image?: string; children?: ReactNode; bar?: ReactNode }) {
  return (
    <main className="app-shell app-shell--mint">
      <StatusBar />
      <section className="hero-screen">
        <h1 className="ob-h1">{title}</h1>
        <p>{text}</p>
        {image && <img className="hero-image" src={image} alt="" />}
        {children}
      </section>
      {bar}
    </main>
  );
}

export function Row({ icon: Icon, title, sub, onClick, end }: { icon: LucideIcon; title: string; sub?: string; onClick?: () => void; end?: ReactNode }) {
  return (
    <button className="row" onClick={onClick}>
      <Icon size={20} strokeWidth={1.6} />
      <span className="row-text">
        <strong>{title}</strong>
        {sub && <small>{sub}</small>}
      </span>
      {end ?? <ChevronRight size={18} />}
    </button>
  );
}
