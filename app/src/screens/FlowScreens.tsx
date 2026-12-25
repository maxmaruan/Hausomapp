import { useState } from 'react';
import {
  Ban, Bell, BadgeCheck, Briefcase, CalendarDays, Check, FileText, Flag, Heart, ImagePlus, Phone,
  ShieldAlert, ShieldCheck, UserRound, Wallet,
} from 'lucide-react';
import { ActionBar, Hero, Page, Row } from '../components/Page';

type Go = () => void;

const Chips = ({ options, value, onToggle }: { options: string[]; value: string[]; onToggle: (v: string) => void }) => (
  <div className="pg-chips">
    {options.map((o) => (
      <button key={o} className={`pg-chip ${value.includes(o) ? 'pg-chip--on' : ''}`} onClick={() => onToggle(o)}>{o}</button>
    ))}
  </div>
);
const flip = (list: string[], v: string) => (list.includes(v) ? list.filter((x) => x !== v) : [...list, v]);

export function Notifications({ onBack, onIncoming, onMatched }: { onBack: Go; onIncoming: Go; onMatched: Go }) {
  return (
    <Page title="Notifications" onBack={onBack}>
      <div className="rows">
        <Row icon={Bell} title="Jaimy would like to meet" sub="Just now" onClick={onIncoming} />
        <Row icon={Check} title="Jaimy accepted your request" sub="Yesterday" onClick={onMatched} />
        <Row icon={Heart} title="New match: 84%" sub="Yesterday" onClick={onBack} />
        <Row icon={ShieldCheck} title="Verification complete" sub="Mon" onClick={onBack} />
      </div>
    </Page>
  );
}

export function Filters({ onBack }: { onBack: Go }) {
  const [place, setPlace] = useState(['A room']);
  const [area, setArea] = useState(['Kreuzberg', 'Neukölln']);
  const [verified, setVerified] = useState(true);
  return (
    <Page title="Filters" back="Meet" onBack={onBack} bar={<ActionBar label="Show matches" onClick={onBack} />}>
      <p className="pg-label">Place</p>
      <Chips options={['A room', 'Whole apartment', 'Roommate']} value={place} onToggle={(v) => setPlace([v])} />
      <p className="pg-label">Area</p>
      <Chips options={['Kreuzberg', 'Neukölln', 'Mitte', 'Wedding']} value={area} onToggle={(v) => setArea(flip(area, v))} />
      <p className="pg-label">Trust</p>
      <Row icon={BadgeCheck} title="Verified only" onClick={() => setVerified(!verified)}
        end={<span className={`switch ${verified ? 'switch--on' : ''}`} />} />
    </Page>
  );
}

export function RequestSent({ name, onMeet, onChat }: { name: string; onMeet: Go; onChat: Go }) {
  return (
    <Hero title="Request sent" text={`${name} will receive your profile and request details. You’ll hear back in Chat.`}
      image="mascot-home.png" bar={<ActionBar link="Back to Meet" onLink={onMeet} label="Open chat" onClick={onChat} />} />
  );
}

export function Incoming({ onBack, onAccept }: { onBack: Go; onAccept: Go }) {
  return (
    <Page title="Jaimy would like to meet" back="Requests" onBack={onBack}
      bar={<ActionBar link="Decline politely" onLink={onBack} label="Accept and chat" onClick={onAccept} />}>
      <div className="note">
        <div className="note-head"><img src="figma/jaimy-1.png" alt="" /><div><strong>Jaimy, 24</strong><small>90% match · May 1 – June 30</small></div></div>
        <p>Hi Marie! I’m moving to Berlin for two months and your place feels like a great fit.</p>
      </div>
      <p className="pg-label">About Jaimy</p>
      <img className="pg-photo" src="figma/jaimy-1.png" alt="Jaimy" />
      <p className="pg-sub">Looking for a flat in Berlin · Long term, ASAP · 1200 € / month</p>
      <div className="pg-chips">
        {['Similar budget', 'Pets friendly', 'Aligned living habits', 'Verified profile'].map((t) => <span className="pg-tag" key={t}>{t}</span>)}
      </div>
    </Page>
  );
}

export function Matched({ onMessage, onLater }: { onMessage: Go; onLater: Go }) {
  return (
    <Hero title="You and Jaimy both said yes" text="Say hello. Phone numbers stay private until you both choose to share them."
      bar={<ActionBar link="Keep browsing" onLink={onLater} label="Send a message" onClick={onMessage} />}>
      <div className="pair"><img src="figma/avatar-1.png" alt="Marie" /><img src="figma/jaimy-1.png" alt="Jaimy" /></div>
    </Hero>
  );
}

export function Viewing({ onBack }: { onBack: Go }) {
  const [how, setHow] = useState(['Video call']);
  const [when, setWhen] = useState(['Thu 18:00']);
  return (
    <Page title="Plan a viewing" back="Chat" onBack={onBack} bar={<ActionBar label="Suggest time" onClick={onBack} />}>
      <p className="pg-label">How</p>
      <Chips options={['In person', 'Video call']} value={how} onToggle={(v) => setHow([v])} />
      <p className="pg-label">When</p>
      <Chips options={['Thu 18:00', 'Fri 10:00', 'Sat 12:00', 'Sun 16:00']} value={when} onToggle={(v) => setWhen([v])} />
    </Page>
  );
}

export function SharePhone({ name, onBack }: { name: string; onBack: Go }) {
  const [phone, setPhone] = useState('');
  return (
    <Page title="Share your number?" sub={`${name} sees it only if you confirm. You can stay in chat as long as you like.`} back="Chat" onBack={onBack}
      bar={<ActionBar link="Not yet" onLink={onBack} label="Share number" onClick={onBack} />}>
      <div className="field"><Phone size={20} strokeWidth={1.6} /><input placeholder="+49 …" inputMode="tel" value={phone} onChange={(e) => setPhone(e.target.value)} /></div>
    </Page>
  );
}

export function Documents({ name, onBack }: { name: string; onBack: Go }) {
  const [on, setOn] = useState(['ID']);
  const box = (k: string) => <span className={`check ${on.includes(k) ? 'check--on' : ''}`}>{on.includes(k) && <Check size={14} />}</span>;
  return (
    <Page title="Share documents" sub={`Only ${name} can see them, and only after you both agreed to move forward.`} back="Chat" onBack={onBack}
      bar={<ActionBar label={`Share with ${name}`} onClick={onBack} />}>
      <div className="rows">
        <Row icon={Wallet} title="Proof of income" onClick={() => setOn(flip(on, 'income'))} end={box('income')} />
        <Row icon={ShieldCheck} title="ID" sub="Verified" onClick={() => setOn(flip(on, 'ID'))} end={box('ID')} />
        <Row icon={FileText} title="Reference letter" onClick={() => setOn(flip(on, 'ref'))} end={box('ref')} />
      </div>
    </Page>
  );
}

export function Report({ onBack }: { onBack: Go }) {
  const [reason, setReason] = useState('scam');
  const dot = (k: string) => <span className={`radio ${reason === k ? 'radio--on' : ''}`} />;
  return (
    <Page title="Something feels off?" sub="Tell us what happened. The other person is not told who reported." back="Chat" onBack={onBack}
      bar={<ActionBar link="Block this person" onLink={onBack} label="Send report" onClick={onBack} />}>
      <div className="rows">
        <Row icon={ShieldAlert} title="Looks like a scam" onClick={() => setReason('scam')} end={dot('scam')} />
        <Row icon={UserRound} title="Fake profile or photos" onClick={() => setReason('fake')} end={dot('fake')} />
        <Row icon={Ban} title="Rude or unsafe behaviour" onClick={() => setReason('rude')} end={dot('rude')} />
        <Row icon={Flag} title="Something else" onClick={() => setReason('other')} end={dot('other')} />
      </div>
    </Page>
  );
}

export function Subscription({ onBack }: { onBack: Go }) {
  return (
    <Page title="Choose how you meet" back="Profile" onBack={onBack} bar={<ActionBar label="Continue with free" onClick={onBack} />}>
      <div className="plan"><strong>Free</strong><p>Profile, core matching and direct chat.</p></div>
      <div className="plan plan--dark"><strong>Premium</strong><p>Verification badge, priority matching and wider reach.</p></div>
      <p className="pg-sub">Pricing coming soon.</p>
    </Page>
  );
}

/* Trust & verification: identity, work email, social profile. */
export function Verification({ onBack, onIdentity }: { onBack: Go; onIdentity: Go }) {
  const [step, setStep] = useState<'list' | 'email' | 'code' | 'social'>('list');
  const [done, setDone] = useState<string[]>([]);
  const [email, setEmail] = useState('');
  const [code, setCode] = useState('');
  const mark = (k: string) => { setDone((d) => (d.includes(k) ? d : [...d, k])); setStep('list'); };
  const tick = (k: string) => (done.includes(k) ? <span className="check check--on"><Check size={14} /></span> : undefined);
  if (step === 'email')
    return (
      <Hero title="Where do you work?" text="We send a code to your work email."
        bar={<ActionBar link="Back" onLink={() => setStep('list')} label="Send code" onClick={() => setStep('code')} />}>
        <input className="line-input" placeholder="name@company.com" value={email} onChange={(e) => setEmail(e.target.value)} />
      </Hero>
    );
  if (step === 'code')
    return (
      <Hero title="Check your inbox" text="Type the 6-digit code we sent you."
        bar={<ActionBar link="Back" onLink={() => setStep('email')} label="Confirm" onClick={() => mark('work')} />}>
        <input className="line-input" placeholder="000000" inputMode="numeric" maxLength={6} value={code} onChange={(e) => setCode(e.target.value)} />
      </Hero>
    );
  if (step === 'social')
    return (
      <Hero title="Connect a profile" text="Shown on your profile only if you connect it."
        bar={<ActionBar link="Back" onLink={() => setStep('list')} label="Done" onClick={() => setStep('list')} />}>
        <div className="rows rows--wide">
          <Row icon={UserRound} title="Instagram" sub="Sign in to connect" onClick={() => mark('social')} />
          <Row icon={Briefcase} title="LinkedIn" sub="Sign in to connect" onClick={() => mark('social')} />
        </div>
      </Hero>
    );
  return (
    <Page title="Add more trust" sub="Optional. Shared only when you choose to." back="Profile" onBack={onBack}>
      <div className="rows">
        <Row icon={ShieldCheck} title="Identity" sub="Face ID and document check" onClick={onIdentity} />
        <Row icon={Briefcase} title="Employment" sub="Confirm your work email" onClick={() => setStep('email')} end={tick('work')} />
        <Row icon={BadgeCheck} title="Social profile" sub="Instagram or LinkedIn" onClick={() => setStep('social')} end={tick('social')} />
      </div>
    </Page>
  );
}

export function Checked({ verified, onNext }: { verified: boolean; onNext: Go }) {
  return verified ? (
    <Hero title="You’re verified" text="People can now see you are real. Say hello." image="mascot-home.png"
      bar={<ActionBar label="Meet people" onClick={onNext} />} />
  ) : (
    <Hero title="We’re checking it’s you" text="This usually takes under a minute. You can keep browsing meanwhile."
      bar={<ActionBar label="Continue browsing" onClick={onNext} />} />
  );
}

/* Landlord side: photos, details, preview, my place. */
export function MyPlace({ onBack }: { onBack: Go }) {
  const [step, setStep] = useState<'home' | 'photos' | 'about' | 'preview'>('home');
  const [photos, setPhotos] = useState(1);
  const [price, setPrice] = useState('1200');
  const [city, setCity] = useState('Berlin, Kreuzberg');
  const [type, setType] = useState(['Whole apartment']);
  const [has, setHas] = useState(['Furnished', 'Pets friendly']);
  const [visible, setVisible] = useState(true);
  if (step === 'photos')
    return (
      <Page title="Show your place" sub="Real photos, natural light. No need to stage it." onBack={() => setStep('home')}
        bar={<ActionBar link="Back" onLink={() => setStep('home')} label="Continue" onClick={() => setStep('about')} />}>
        <div className="photo-grid">
          {[0, 1, 2, 3].map((i) =>
            i < photos ? <img key={i} src={`figma/apartment-${(i % 3) + 1}.png`} alt="" /> : (
              <button key={i} onClick={() => setPhotos(photos + 1)}><ImagePlus size={22} strokeWidth={1.6} />Add photo</button>
            ))}
        </div>
        <p className="pg-sub">Step 1 of 3</p>
      </Page>
    );
  if (step === 'about')
    return (
      <Page title="Tell us about the place" onBack={() => setStep('photos')}
        bar={<ActionBar link="Back" onLink={() => setStep('photos')} label="Continue" onClick={() => setStep('preview')} />}>
        <input className="line-input" value={city} onChange={(e) => setCity(e.target.value)} />
        <input className="line-input" inputMode="numeric" value={price} onChange={(e) => setPrice(e.target.value)} />
        <Chips options={['A room', 'Whole apartment']} value={type} onToggle={(v) => setType([v])} />
        <Chips options={['Furnished', 'Balcony', 'Pets friendly', 'No smoking', 'Quiet house']} value={has} onToggle={(v) => setHas(flip(has, v))} />
        <p className="pg-sub">Step 2 of 3</p>
      </Page>
    );
  if (step === 'preview')
    return (
      <Page title={`Flat in ${city}`} onBack={() => setStep('about')}
        bar={<ActionBar link="Edit" onLink={() => setStep('about')} label="Publish" onClick={() => setStep('home')} />}>
        <img className="pg-photo" src="figma/apartment-1.png" alt="" />
        <p className="pg-sub">{type[0]} · {price} € / month</p>
        <div className="pg-chips">{has.map((t) => <span className="pg-tag" key={t}>{t}</span>)}</div>
      </Page>
    );
  return (
    <Page title="My place" back="Profile" onBack={onBack}>
      <img className="pg-photo" src="figma/apartment-1.png" alt="" />
      <div className="rows">
        <Row icon={ImagePlus} title="Photos" sub={`${photos} added`} onClick={() => setStep('photos')} />
        <Row icon={CalendarDays} title="Edit listing" sub={`${city} · ${price} €`} onClick={() => setStep('about')} />
        <Row icon={Heart} title="Visible to matches" onClick={() => setVisible(!visible)} end={<span className={`switch ${visible ? 'switch--on' : ''}`} />} />
      </div>
    </Page>
  );
}
