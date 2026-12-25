import { useEffect, useState } from 'react';
import {
  Ban, BadgeCheck, Briefcase, CalendarDays, Check, FileText, Flag, Heart, ImagePlus, MessageSquare, Phone,
  ShieldAlert, ShieldCheck, UserRound, Wallet,
} from 'lucide-react';
import { ActionBar, Hero, Page, Row } from '../components/Page';
import { RequestData } from '../types';

type Go = () => void;

const Chips = ({ options, value, onToggle }: { options: string[]; value: string[]; onToggle: (v: string) => void }) => (
  <div className="pg-chips">
    {options.map((o) => (
      <button key={o} className={`pg-chip ${value.includes(o) ? 'pg-chip--on' : ''}`} onClick={() => onToggle(o)}>{o}</button>
    ))}
  </div>
);
const flip = (list: string[], v: string) => (list.includes(v) ? list.filter((x) => x !== v) : [...list, v]);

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
const trustSteps = [
  ['id', ShieldCheck, 'Passport', 'Prove you are who you say'],
  ['social', BadgeCheck, 'Social profiles', 'Link Instagram or LinkedIn'],
  ['work', Briefcase, 'Work email', 'Confirm where you work'],
  ['reference', MessageSquare, 'References', 'Ask someone who knows you'],
] as const;

export function Verification({ done, onDone, onBack, back = 'Profile', bar }: {
  done: string[]; onDone: (id: string) => void; onBack: Go; back?: string; bar?: React.ReactNode;
}) {
  const [step, setStep] = useState<'list' | 'id' | 'checking' | 'social' | 'work' | 'code' | 'reference'>('list');
  const [email, setEmail] = useState('');
  const [code, setCode] = useState('');
  const list = () => setStep('list');
  const mark = (id: string) => {
    onDone(id);
    list();
  };
  if (step === 'id') return <IdDocument onBack={list} onPhoto={() => setStep('checking')} />;
  if (step === 'checking') return <Checked verified={false} onNext={() => mark('id')} />;
  if (step === 'work')
    return (
      <Hero title="Where do you work?" text="We send a code to your work email."
        bar={<ActionBar link="Back" onLink={list} label="Send code" onClick={() => setStep('code')} />}>
        <input className="line-input" placeholder="name@company.com" value={email} onChange={(e) => setEmail(e.target.value)} />
      </Hero>
    );
  if (step === 'code')
    return (
      <Hero title="Check your inbox" text="Type the 6-digit code we sent you."
        bar={<ActionBar link="Back" onLink={() => setStep('work')} label="Confirm" onClick={() => mark('work')} />}>
        <input className="line-input" placeholder="000000" inputMode="numeric" maxLength={6} value={code} onChange={(e) => setCode(e.target.value)} />
      </Hero>
    );
  if (step === 'social')
    return (
      <Hero title="Connect a profile" text="Shown on your profile only if you connect it."
        bar={<ActionBar link="Back" onLink={list} label="Done" onClick={list} />}>
        <div className="rows rows--wide">
          <Row icon={UserRound} title="Instagram" sub="Sign in to connect" onClick={() => mark('social')} />
          <Row icon={Briefcase} title="LinkedIn" sub="Sign in to connect" onClick={() => mark('social')} />
        </div>
      </Hero>
    );
  if (step === 'reference')
    return (
      <Hero title="Ask for a reference" text="A friend, host or former flatmate writes a few lines about you."
        bar={<ActionBar link="Back" onLink={list} label="Send request" onClick={() => mark('reference')} />}>
        <input className="line-input" type="email" placeholder="Their email" />
      </Hero>
    );
  return (
    <Page title="Add more trust" sub="Every step makes people more likely to say yes. You choose what to share." back={back} onBack={onBack} bar={bar}>
      <div className="big-tiles">
        {trustSteps.map(([id, Icon, title, text]) => (
          <button key={id} onClick={() => setStep(id)}>
            <Icon size={36} strokeWidth={1.4} />
            {done.includes(id) && <span className="check check--on big-tiles-check"><Check size={14} /></span>}
            <strong>{title}</strong>
            <small>{id === 'reference' && done.includes(id) ? 'Request sent' : text}</small>
          </button>
        ))}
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

/* The person's own request, with the place when there is one. */
export function MyRequest({ request, onBack, onEdit, onRequests, onToggleVisible }: {
  request: RequestData; onBack: Go; onEdit: Go; onRequests: Go; onToggleVisible: Go;
}) {
  const hasPlace = request.lookingFor === 'entire-home';
  return (
    <Page title="My request" back="Profile" onBack={onBack}>
      {hasPlace && <img className="pg-photo" src="figma/apartment-1.png" alt="Your place" />}
      <div className="rows">
        <Row icon={MessageSquare} title="Requests" sub="1 new" onClick={onRequests} />
        <Row icon={CalendarDays} title="Edit request" sub={hasPlace ? 'Photos, dates, price' : 'Dates, area, budget'} onClick={onEdit} />
        <Row icon={Heart} title="Visible to matches" onClick={onToggleVisible} end={<span className={`switch ${request.visible ? 'switch--on' : ''}`} />} />
      </div>
    </Page>
  );
}

export function Scanning({ onDone }: { onDone: Go }) {
  useEffect(() => {
    const timer = window.setTimeout(onDone, 1800);
    return () => window.clearTimeout(timer);
  }, [onDone]);
  return (
    <Hero title="Hold still." text="Keep your face inside the oval." image="figma/verify-portrait.png">
      <p><strong>Scanning</strong><br />This takes a few seconds.</p>
    </Hero>
  );
}

export function Welcome({ onRequest }: { onRequest: Go }) {
  return (
    <Hero title="Welcome to the community" text="Create your first request to find the best match."
      bar={<ActionBar label="Create request" onClick={onRequest} />} />
  );
}

export function IdDocument({ onBack, onPhoto }: { onBack: Go; onPhoto: Go }) {
  return (
    <Hero title="Show your ID." text="Passport, ID card or residence permit."
      bar={<ActionBar link="Back" onLink={onBack} label="Take photo" onClick={onPhoto} />}>
      <div className="id-frame" />
      <p><strong>Photo of your document</strong><br />All four corners visible, no glare.</p>
    </Hero>
  );
}

export function EditProfile({ onBack }: { onBack: Go }) {
  return (
    <Page title="Edit profile" back="Profile" onBack={onBack} bar={<ActionBar label="Save changes" onClick={onBack} />}>
      <Row icon={ImagePlus} title="Photo" end={<img className="edit-avatar" src="figma/avatar-1.png" alt="Your photo" />} />
      <input className="line-input" aria-label="Name" defaultValue="Marie" />
      <input className="line-input" aria-label="Age" inputMode="numeric" defaultValue="44" />
      <input className="line-input" aria-label="City" defaultValue="Berlin, Kreuzberg" />
    </Page>
  );
}
