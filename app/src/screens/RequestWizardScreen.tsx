import { useState } from 'react';
import { Building2, CalendarDays, Check, ChevronDown, DoorOpen, HandCoins, ImagePlus, MapPin, PenLine, ShieldCheck, Sparkles, Users } from 'lucide-react';
import { ActionBar } from '../components/Page';
import { StatusBar } from '../components/StatusBar';
import { LookingFor, RequestData, RequestDuration } from '../types';
import { lifestyleTags, mustHaveTags } from '../data/vocabulary';
import { WizardShell } from '../components/WizardShell';
import { TagPicker } from '../components/TagPicker';

// six questions, then the review
const TOTAL_STEPS = 8;
const REVIEW = TOTAL_STEPS - 1;

const lookingForOptions: { id: LookingFor; title: string; subtitle: string; icon: typeof DoorOpen }[] = [
  { id: 'room', title: 'A room in a shared flat', subtitle: 'Your own room, shared kitchen and living space.', icon: DoorOpen },
  { id: 'apartment', title: 'A whole apartment', subtitle: 'The entire place, just for you.', icon: Building2 },
  { id: 'entire-home', title: 'People for my place', subtitle: 'I have a place, looking for a tenant or roommate.', icon: Users },
];

const durationOptions: { id: RequestDuration; label: string }[] = [
  { id: 'short', label: 'Short term (< 3 months)' },
  { id: 'medium', label: '3–6 months' },
  { id: 'long', label: '6+ months' },
  { id: 'any', label: 'Flexible' },
];

export function RequestWizardScreen({
  request,
  setRequest,
  onExit,
  onSubmit,
}: {
  request: RequestData;
  setRequest: (updater: (prev: RequestData) => RequestData) => void;
  onExit: () => void;
  onSubmit: () => void;
}) {
  // step 0 was an intro; the questions start at 1
  const [step, setStep] = useState(1);
  const [tab, setTab] = useState<'edit' | 'preview'>('edit');

  const toggleLifestyle = (id: string) =>
    setRequest((prev) => ({
      ...prev,
      lifestyleTags: prev.lifestyleTags.includes(id) ? prev.lifestyleTags.filter((t) => t !== id) : [...prev.lifestyleTags, id],
    }));

  const toggleMustHave = (id: string) =>
    setRequest((prev) => ({
      ...prev,
      mustHaves: prev.mustHaves.includes(id) ? prev.mustHaves.filter((t) => t !== id) : [...prev.mustHaves, id],
    }));

  const back = () => (step === 1 ? onExit() : setStep((s) => s - 1));
  const next = () => setStep((s) => Math.min(s + 1, TOTAL_STEPS - 1));
  const hasPlace = request.lookingFor === 'entire-home';
  const toggleFeature = (f: string) =>
    setRequest((prev) => ({ ...prev, features: prev.features.includes(f) ? prev.features.filter((x) => x !== f) : [...prev.features, f] }));

  if (step === 1) {
    return (
      <WizardShell
        step={1}
        totalSteps={TOTAL_STEPS}
        eyebrow="STEP 1 OF 6"
        title="Looking or renting out?"
        onBack={back}
        footer={
          <button className="primary-button" onClick={next}>
            Continue
          </button>
        }
      >
        <div className="role-options">
          {lookingForOptions.map(({ id, title, subtitle, icon: Icon }) => {
            const selected = request.lookingFor === id;
            return (
              <button
                key={id}
                className={`role-card ${selected ? 'role-card--selected' : ''}`}
                onClick={() => setRequest((prev) => ({ ...prev, lookingFor: id }))}
              >
                <span className="role-icon">
                  <Icon size={20} color={selected ? '#FFFFFF' : '#123C28'} />
                </span>
                <span className="role-text">
                  <strong>{title}</strong>
                  <small>{subtitle}</small>
                </span>
                {selected && <Check size={18} />}
              </button>
            );
          })}
        </div>
      </WizardShell>
    );
  }

  if (step === 2) {
    return (
      <WizardShell step={2} totalSteps={TOTAL_STEPS} eyebrow="STEP 2 OF 6" title="Leave a message"
        subtitle="Optional. A short note people see with your request." onBack={back}
        footer={<button className="primary-button" onClick={next}>{request.about.trim() ? 'Continue' : 'Skip'}</button>}>
        <textarea className="wizard-textarea" aria-label="Message" placeholder="Hi, I’m…" value={request.about}
          onChange={(event) => setRequest((prev) => ({ ...prev, about: event.target.value }))} />
      </WizardShell>
    );
  }

  if (hasPlace && step === 3) {
    return (
      <WizardShell step={3} totalSteps={TOTAL_STEPS} eyebrow="STEP 3 OF 6" title="Show your place"
        subtitle="Real photos, natural light. No need to stage it." onBack={back}
        footer={<button className="primary-button" onClick={next}>Continue</button>}>
        <div className="photo-grid">
          {[0, 1, 2, 3].map((i) =>
            i < request.photos ? <img key={i} src={`figma/apartment-${(i % 3) + 1}.png`} alt="" /> : (
              <button key={i} onClick={() => setRequest((prev) => ({ ...prev, photos: prev.photos + 1 }))}>
                <ImagePlus size={22} strokeWidth={1.6} />Add photo
              </button>
            ))}
        </div>
      </WizardShell>
    );
  }

  if (hasPlace && step === 4) {
    return (
      <WizardShell step={4} totalSteps={TOTAL_STEPS} eyebrow="STEP 4 OF 6" title="Tell us about the place"
        onBack={back} footer={<button className="primary-button" onClick={next}>Continue</button>}>
        <input className="line-input" aria-label="Location" value={request.location}
          onChange={(event) => setRequest((prev) => ({ ...prev, location: event.target.value }))} />
        <input className="line-input" aria-label="Price per month" inputMode="numeric" value={request.placePrice}
          onChange={(event) => setRequest((prev) => ({ ...prev, placePrice: event.target.value }))} />
        <input className="line-input" aria-label="Available" placeholder="Available from" value={request.moveInDate}
          onChange={(event) => setRequest((prev) => ({ ...prev, moveInDate: event.target.value }))} />
        <div className="chip-group">
          {['A room', 'Whole apartment'].map((t) => (
            <button key={t} className={`chip ${request.placeType === t ? 'chip--selected' : ''}`}
              onClick={() => setRequest((prev) => ({ ...prev, placeType: t }))}>{t}</button>
          ))}
        </div>
        <input className="line-input" aria-label="Size, m²" placeholder="Size, m²" value={request.placeSize}
          onChange={(event) => setRequest((prev) => ({ ...prev, placeSize: event.target.value }))} />
        <input className="line-input" aria-label="Rooms" placeholder="Rooms" value={request.rooms}
          onChange={(event) => setRequest((prev) => ({ ...prev, rooms: event.target.value }))} />
        <input className="line-input" aria-label="Floor" placeholder="Floor" value={request.floor}
          onChange={(event) => setRequest((prev) => ({ ...prev, floor: event.target.value }))} />
        <input className="line-input" aria-label="Deposit, €" placeholder="Deposit, €" value={request.deposit}
          onChange={(event) => setRequest((prev) => ({ ...prev, deposit: event.target.value }))} />
      </WizardShell>
    );
  }

  if (hasPlace && step === 5) {
    return (
      <WizardShell step={5} totalSteps={TOTAL_STEPS} eyebrow="STEP 5 OF 6" title="About the flat"
        subtitle="Light, neighbours, the street, house rules." onBack={back}
        footer={<button className="primary-button" onClick={next}>Continue</button>}>
        <textarea className="wizard-textarea" aria-label="About the flat" placeholder="What is it like to live here?" value={request.placeAbout}
          onChange={(event) => setRequest((prev) => ({ ...prev, placeAbout: event.target.value }))} />
        <p className="wizard-section-label">WHAT IT HAS</p>
        <div className="chip-group">
          {['Furnished', 'Balcony', 'Pets friendly', 'No smoking', 'Quiet house'].map((f) => (
            <button key={f} className={`chip ${request.features.includes(f) ? 'chip--selected' : ''}`} onClick={() => toggleFeature(f)}>{f}</button>
          ))}
        </div>
      </WizardShell>
    );
  }

  if (hasPlace && step === 6) {
    return (
      <WizardShell step={6} totalSteps={TOTAL_STEPS} eyebrow="STEP 6 OF 6" title="What’s non-negotiable?"
        subtitle="Pick what you won’t compromise on. We’ll only surface people who clear these." onBack={back}
        footer={<button className="primary-button" onClick={next}>Review request</button>}>
        <TagPicker options={mustHaveTags} selected={request.mustHaves} onToggle={toggleMustHave} />
      </WizardShell>
    );
  }

  if (hasPlace && step === REVIEW) {
    return (
      <main className="app-shell app-shell--mint">
        <StatusBar />
        <section className="screen-content pg">
          <h1 className="pg-title">Your request</h1>
          <img className="pg-photo" src="figma/apartment-1.png" alt="Your place" />
          {request.about && <p className="pg-sub pg-about">{request.about}</p>}
          <p className="pg-sub"><strong>{request.placeType} in {request.location}</strong></p>
          <p className="pg-sub">{request.moveInDate || 'Flexible dates'} · {request.placePrice} € / month</p>
          <p className="pg-sub">{[request.placeSize && `${request.placeSize} m²`, request.rooms && `${request.rooms} rooms`, request.floor && `${request.floor} floor`, request.deposit && `${request.deposit} € deposit`].filter(Boolean).join(' · ')}</p>
          {request.placeAbout && <p className="pg-sub pg-about">{request.placeAbout}</p>}
          <div className="pg-chips">{request.features.map((f) => <span className="pg-tag" key={f}>{f}</span>)}</div>
          {request.mustHaves.length > 0 && <p className="pg-sub"><strong>Non-negotiable</strong></p>}
          <div className="pg-chips">{mustHaveTags.filter((t) => request.mustHaves.includes(t.id)).map((t) => <span className="pg-tag" key={t.id}>{t.label}</span>)}</div>
        </section>
        <ActionBar link="Back" onLink={() => setStep(4)} label="Find my matches"
          onClick={onSubmit} />
      </main>
    );
  }

  if (step === 3) {
    return (
      <WizardShell
        step={3}
        totalSteps={TOTAL_STEPS}
        eyebrow="STEP 3 OF 6"
        title="Where and when?"
        onBack={back}
        footer={
          <button className="primary-button" onClick={next}>
            Continue
          </button>
        }
      >
        <p className="wizard-section-label">LOCATION</p>
        <input
          className="wizard-input"
          type="text"
          value={request.location}
          onChange={(event) => setRequest((prev) => ({ ...prev, location: event.target.value }))}
        />
        <p className="wizard-section-label">MOVE-IN DATE</p>
        <input
          className="wizard-input"
          type="text"
          placeholder="e.g. From May 2026"
          value={request.moveInDate}
          onChange={(event) => setRequest((prev) => ({ ...prev, moveInDate: event.target.value }))}
        />
        <p className="wizard-section-label">DURATION</p>
        <div className="chip-group">
          {durationOptions.map(({ id, label }) => (
            <button
              key={id}
              className={`chip ${request.duration === id ? 'chip--selected' : ''}`}
              onClick={() => setRequest((prev) => ({ ...prev, duration: id }))}
            >
              {label}
            </button>
          ))}
        </div>
      </WizardShell>
    );
  }

  if (step === 4) {
    const span = request.budgetMax - request.budgetMin;
    return (
      <WizardShell
        step={4}
        totalSteps={TOTAL_STEPS}
        eyebrow="STEP 4 OF 6"
        title="What’s your budget?"
        subtitle="Per month, all-in. We’ll only show you matches inside this range."
        onBack={back}
        footer={
          <button className="primary-button" onClick={next}>
            Continue
          </button>
        }
      >
        <div className="budget-row">
          <label>
            <span>Min</span>
            <div className="budget-input">
              <span>€</span>
              <input
                type="number"
                value={request.budgetMin}
                onChange={(event) => setRequest((prev) => ({ ...prev, budgetMin: Number(event.target.value) || 0 }))}
              />
            </div>
          </label>
          <label>
            <span>Max</span>
            <div className="budget-input">
              <span>€</span>
              <input
                type="number"
                value={request.budgetMax}
                onChange={(event) => setRequest((prev) => ({ ...prev, budgetMax: Number(event.target.value) || 0 }))}
              />
            </div>
          </label>
        </div>
        <div className="budget-bar">
          <div className="budget-bar-fill" style={{ width: `${Math.min(100, (span / 2000) * 100)}%` }} />
        </div>
        <p className="wizard-note">€{request.budgetMin} – €{request.budgetMax} / month</p>
      </WizardShell>
    );
  }

  if (step === 5) {
    return (
      <WizardShell
        step={5}
        totalSteps={TOTAL_STEPS}
        eyebrow="STEP 5 OF 6"
        title="What’s your lifestyle like?"
        subtitle="This is what we match on — be honest, not aspirational."
        onBack={back}
        footer={
          <button className="primary-button" onClick={next}>
            Continue
          </button>
        }
      >
        <TagPicker options={lifestyleTags} selected={request.lifestyleTags} onToggle={toggleLifestyle} />
      </WizardShell>
    );
  }

  if (step === 6) {
    return (
      <WizardShell
        step={6}
        totalSteps={TOTAL_STEPS}
        eyebrow="STEP 6 OF 6"
        title="What’s non-negotiable?"
        subtitle="Pick what you won’t compromise on. We’ll only surface matches that clear these."
        onBack={back}
        footer={
          <button className="primary-button" onClick={next}>
            Review request
          </button>
        }
      >
        <TagPicker options={mustHaveTags} selected={request.mustHaves} onToggle={toggleMustHave} />
      </WizardShell>
    );
  }

  const lookingForLabel = lookingForOptions.find((option) => option.id === request.lookingFor)?.title;
  const durationLabel = durationOptions.find((option) => option.id === request.duration)?.label;
  const picked = [...lifestyleTags.filter((t) => request.lifestyleTags.includes(t.id)), ...mustHaveTags.filter((t) => request.mustHaves.includes(t.id))];
  const fields: [typeof DoorOpen, string, number][] = [
    [DoorOpen, lookingForLabel ?? '', 1],
    [PenLine, request.about || 'Add a message', 2],
    [CalendarDays, `${request.moveInDate || 'Flexible move-in'} · ${durationLabel}`, 3],
    [MapPin, request.location, 3],
    [HandCoins, `€${request.budgetMin} – €${request.budgetMax} / month`, 4],
    [Sparkles, lifestyleTags.filter((t) => request.lifestyleTags.includes(t.id)).map((t) => t.label).join(', ') || 'Add your lifestyle', 5],
    [ShieldCheck, mustHaveTags.filter((t) => request.mustHaves.includes(t.id)).map((t) => t.label).join(', ') || 'Add must-haves', 6],
  ];

  return (
    <main className="app-shell app-shell--mint">
      <StatusBar />
      <section className="screen-content pg">
        <h1 className="pg-title">Your request</h1>
        <div className="tabs">
          <button className={tab === 'edit' ? 'on' : ''} onClick={() => setTab('edit')}>Edit</button>
          <button className={tab === 'preview' ? 'on' : ''} onClick={() => setTab('preview')}>Preview</button>
        </div>
        {tab === 'edit' ? (
          fields.map(([Icon, value, to]) => (
            <button className="field-row" key={value + to} onClick={() => setStep(to)}>
              <Icon size={20} strokeWidth={1.6} />
              <span>{value}</span>
              <ChevronDown size={18} />
            </button>
          ))
        ) : (
          <>
            <img className="pg-photo" src="figma/profile-photo.jpg" alt="Marie" />
            {request.about && <p className="pg-sub pg-about">{request.about}</p>}
            <p className="pg-sub"><strong>Marie, 44</strong> · {lookingForLabel} · {request.location}</p>
            <p className="pg-sub">{request.moveInDate || 'Flexible move-in'} · €{request.budgetMin} – €{request.budgetMax} / month</p>
            <div className="pg-chips">{picked.map((t) => <span className="pg-tag" key={t.id}>{t.label}</span>)}</div>
          </>
        )}
      </section>
      <ActionBar
        link="Back"
        onLink={back}
        label="Find my matches"
        onClick={onSubmit}
      />
    </main>
  );
}
