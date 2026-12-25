import { StatusBar } from '../components/StatusBar';

export function LoginScreen({ onContinue, onCancel }: { onContinue: () => void; onCancel: () => void }) {
  return (
    <main className="stage-host">
      <div className="stage stage--mint ob-fig">
        <StatusBar />
        <img className="ob-tile" src="figma/icons/h-tile.svg" alt="Hausom" />

        <div className="lg-main">
          <div className="lg-head">
            <h1 className="ob-h1">Welcome in.</h1>
            <p>
              Good to have you here.
              <br />
              By continuing, you agree to our Terms of Use and Privacy Policy.
            </p>
          </div>

          <div className="lg-buttons">
            <button className="lg-btn" onClick={onContinue}>
              <img src="figma/icons/google.svg" alt="" width={18} height={18} />
              Log in with Google
            </button>
            <button className="lg-btn" onClick={onContinue}>
              <img src="figma/icons/facebook.svg" alt="" width={18} height={18} />
              Log in with Facebook
            </button>
            <button className="lg-btn" onClick={onContinue}>
              Log in your phone number
            </button>
            <button className="lg-btn" onClick={onContinue}>
              Log in your email
            </button>
          </div>
        </div>

        <button className="ob-cancel" onClick={onCancel}>
          Cancel
        </button>
      </div>
    </main>
  );
}
