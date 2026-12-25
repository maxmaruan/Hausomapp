import { ActionBar } from '../components/Page';
import { StatusBar } from '../components/StatusBar';

export function NameScreen({ onContinue }: { onContinue: () => void }) {
  return (
    <main className="stage-host">
      <div className="stage stage--mint ob-fig">
        <StatusBar />
        <img className="ob-tile" src="figma/icons/h-tile.svg" alt="Hausom" />

        <div className="nm-head">
          <h1 className="ob-h1">Let’s meet.</h1>
          <p>Tell us a bit about you — just the basics.</p>
        </div>

        <div className="nm-fields">
          <label className="nm-field">
            <input type="text" placeholder="Your name" />
            <span className="line" />
          </label>
          <label className="nm-field">
            <input type="text" inputMode="numeric" placeholder="Age" />
            <span className="line" />
          </label>
        </div>

        <ActionBar label="Next" onClick={onContinue} />
      </div>
    </main>
  );
}
