import { StatusBar } from '../components/StatusBar';

export function VerifyScreen({ onContinue }: { onContinue: () => void }) {
  return (
    <main className="stage-host">
      <div className="stage stage--mint ob-fig">
        <StatusBar />
        <div className="vf-card">
          <div className="vf-head">
            <h1 className="ob-h1">Prove you are real.</h1>
            <p>Both sides verify before meeting. Takes under a minute.</p>
          </div>

          <div className="vf-portrait">
            <img src="figma/verify-portrait.png" alt="" />
          </div>

          <div className="vf-caption">
            <strong>Face Id first</strong>
            <span>Make sure Hausom has access to your camera.</span>
          </div>

          <button className="vf-start" onClick={onContinue}>
            Start
          </button>
        </div>
      </div>
    </main>
  );
}
