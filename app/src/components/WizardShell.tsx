import { ReactNode } from 'react';
import { StatusBar } from './StatusBar';

export function WizardShell({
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

        <div className={`ob-wizard-body ${bare ? 'ob-wizard-body--bare' : ''}`}>
          {!bare && (eyebrow || title || subtitle) && (
            <div className="ob-wizard-head">
              {title && <h1 className="ob-h1 ob-wizard-title">{title}</h1>}
              {subtitle && <p className="ob-wizard-sub">{subtitle}</p>}
            </div>
          )}
          {children}
        </div>

        {!bare && eyebrow && <p className="ob-wizard-step">{eyebrow.charAt(0) + eyebrow.slice(1).toLowerCase()}</p>}

        {footer && (
          <div className="ob-wizard-footer">
            {footer}
            <button className="wizard-back" onClick={onBack}>Back</button>
          </div>
        )}
      </div>
    </main>
  );
}
