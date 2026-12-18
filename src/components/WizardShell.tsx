import { ReactNode } from 'react';
import { StatusBar } from './StatusBar';

export function WizardShell({
  step,
  totalSteps,
  eyebrow,
  title,
  subtitle,
  onBack,
  children,
  footer,
  bare = false,
}: {
  step: number;
  totalSteps: number;
  eyebrow?: string;
  title?: ReactNode;
  subtitle?: ReactNode;
  onBack: () => void;
  children: ReactNode;
  footer: ReactNode;
  bare?: boolean;
}) {
  return (
    <main className="stage-host">
      <div className="stage stage--mint ob-wizard">
        <StatusBar />

        <div className="ob-wizard-top">
          <button className="ob-wizard-back" onClick={onBack} aria-label="Back">
            <img src="figma/icons/arrow-left-circle.svg" alt="" width={24} height={24} />
          </button>
          <img className="ob-wizard-tile" src="figma/icons/h-tile.svg" alt="Hausom" />
          {totalSteps > 1 && (
            <div className="ob-wizard-progress">
              {Array.from({ length: totalSteps }).map((_, index) => (
                <span className={`ob-wizard-dot ${index <= step ? 'ob-wizard-dot--on' : ''}`} key={index} />
              ))}
            </div>
          )}
        </div>

        <div className={`ob-wizard-body ${bare ? 'ob-wizard-body--bare' : ''}`}>
          {!bare && (eyebrow || title || subtitle) && (
            <div className="ob-wizard-head">
              {eyebrow && <p className="eyebrow">{eyebrow}</p>}
              {title && <h1 className="ob-h1 ob-wizard-title">{title}</h1>}
              {subtitle && <p className="ob-wizard-sub">{subtitle}</p>}
            </div>
          )}
          {children}
        </div>

        {footer && <div className="ob-wizard-footer">{footer}</div>}
      </div>
    </main>
  );
}
