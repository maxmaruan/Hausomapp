import { ImagePlus } from 'lucide-react';
import { ActionBar } from '../components/Page';
import { StatusBar } from '../components/StatusBar';

export function PhotoScreen({ onContinue }: { onContinue: () => void }) {
  return (
    <main className="stage-host">
      <div className="stage stage--mint ob-fig">
        <StatusBar />
        <img className="ob-tile" src="figma/icons/h-tile.svg" alt="Hausom" />

        <div className="ph-head">
          <h1 className="ob-h1">Add your photo.</h1>
          <p>Just so people know who they’re talking to.</p>
        </div>

        <button className="ph-card" onClick={onContinue}>
          <ImagePlus size={32} />
          Upload photo
        </button>

        <ActionBar label="Next" onClick={onContinue} />
      </div>
    </main>
  );
}
