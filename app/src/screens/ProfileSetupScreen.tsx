import { useState } from 'react';
import { Camera, CheckCircle2, UserRound, Video } from 'lucide-react';
import { ProfileData } from '../types';
import { lifestyleTags } from '../data/vocabulary';
import { WizardShell } from '../components/WizardShell';
import { TagPicker } from '../components/TagPicker';
import { ActionBar } from '../components/Page';
import { Verification } from './FlowScreens';

// intro, four "about you" steps, trust, done
const TOTAL_STEPS = 7;

export function ProfileSetupScreen({
  profile,
  setProfile,
  onExit,
  startAt = 0,
}: {
  profile: ProfileData;
  setProfile: (updater: (prev: ProfileData) => ProfileData) => void;
  onExit: () => void;
  // 1 opens "about you" on its own, without the intro, trust and summary
  startAt?: number;
}) {
  const [step, setStep] = useState(startAt);

  const toggleTag = (id: string) => {
    setProfile((prev) => ({
      ...prev,
      lifestyleTags: prev.lifestyleTags.includes(id)
        ? prev.lifestyleTags.filter((tag) => tag !== id)
        : [...prev.lifestyleTags, id],
    }));
  };


  const strength =
    [profile.bio.trim(), profile.job.trim(), profile.lifestyleTags.length, profile.videoIntro, profile.trust.length].filter(Boolean)
      .length * 20;

  const back = () => (step === startAt ? onExit() : setStep((s) => s - 1));
  const next = () => (startAt === 1 && step === 4 ? onExit() : setStep((s) => s + 1));
  const forward = (label: string) => (
    <button className="primary-button" onClick={next}>
      {label}
    </button>
  );
  const about = (n: number) => ({ step, totalSteps: TOTAL_STEPS, eyebrow: `STEP ${n} OF 4`, onBack: back });

  if (step === 0) {
    return (
      <WizardShell step={0} totalSteps={TOTAL_STEPS} onBack={onExit} bare footer={<>
          <button className="primary-button" onClick={() => setStep(1)}>Let’s go</button>
          <button className="wizard-skip" onClick={onExit}>Maybe later</button>
        </>}>
        <div className="wizard-intro">
          <span className="wizard-intro-icon">
            <UserRound size={28} />
          </span>
          <p className="eyebrow">YOUR PROFILE</p>
          <h1>Let’s make people want to meet you</h1>
          <p className="wizard-intro-copy">
            Two parts: about you, then trust. A complete profile gets noticed first. Takes about two minutes, and you can
            stop whenever you want.
          </p>
        </div>
      </WizardShell>
    );
  }

  if (step === 1)
    return (
      <WizardShell {...about(1)} title="Tell people who you are" subtitle="Two or three sentences. People read this first, before they say yes."
        footer={forward('Continue')}>
        <textarea
          className="wizard-textarea"
          placeholder="I'm a quiet-ish product designer who cooks too much pasta and is always down for a walk by the canal…"
          value={profile.bio}
          maxLength={280}
          onChange={(event) => setProfile((prev) => ({ ...prev, bio: event.target.value }))}
        />
        <span className="wizard-char-count">{profile.bio.length} / 280</span>
      </WizardShell>
    );

  if (step === 2)
    return (
      <WizardShell {...about(2)} title="What do you do?" subtitle="It helps people picture your days, and feel sure about the rent."
        footer={forward('Continue')}>
        <input className="line-input" aria-label="Job" placeholder="Job or studies" value={profile.job}
          onChange={(event) => setProfile((prev) => ({ ...prev, job: event.target.value }))} />
      </WizardShell>
    );

  if (step === 3)
    return (
      <WizardShell {...about(3)} title="How do you live?" subtitle="We match you with people whose habits fit yours."
        footer={forward('Continue')}>
        <TagPicker options={lifestyleTags} selected={profile.lifestyleTags} onToggle={toggleTag} />
      </WizardShell>
    );

  if (step === 4)
    return (
      <WizardShell {...about(4)} title="Say hi on camera" subtitle="Optional. Thirty seconds, no script. A face and a voice build trust faster than any paragraph."
        footer={forward(profile.videoIntro ? 'Continue' : 'Skip for now')}>
        {profile.videoIntro ? (
          <div className="video-confirmed">
            <CheckCircle2 size={22} />
            <div>
              <strong>Looks great.</strong>
              <p>Your intro is attached to your profile.</p>
            </div>
            <button className="video-retake" onClick={() => setProfile((prev) => ({ ...prev, videoIntro: false }))}>
              Retake
            </button>
          </div>
        ) : (
          <button className="video-dropzone" onClick={() => setProfile((prev) => ({ ...prev, videoIntro: true }))}>
            <span className="video-dropzone-icon">
              <Video size={22} />
            </span>
            <strong>Record or upload a short video</strong>
            <span>Just you, your room or neighborhood, and a quick hello.</span>
            <span className="video-dropzone-cta">
              <Camera size={14} /> Tap to simulate upload
            </span>
          </button>
        )}
      </WizardShell>
    );

  if (step === 5)
    return (
      <Verification done={profile.trust} back="Back" onBack={back} bar={<ActionBar label="Finish profile" onClick={next} />}
        onDone={(id) => setProfile((prev) => ({ ...prev, trust: [...new Set([...prev.trust, id])] }))} />
    );

  return (
    <WizardShell step={6} totalSteps={TOTAL_STEPS} onBack={back} bare footer={<button className="primary-button" onClick={onExit}>Back to profile</button>}>
      <div className="wizard-intro">
        <span className="wizard-intro-icon">
          <CheckCircle2 size={28} />
        </span>
        <p className="eyebrow">ALL SET</p>
        <h1>Your profile is looking good</h1>
        <div className="strength-bar">
          <div className="strength-bar-fill" style={{ width: `${strength}%` }} />
        </div>
        <p className="wizard-intro-copy">
          {strength >= 80
            ? 'Strong profile — you’re ready to send requests that actually get read.'
            : 'Good start. You can always come back and add more from your profile.'}
        </p>
      </div>
    </WizardShell>
  );
}
