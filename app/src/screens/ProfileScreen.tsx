import { useState } from 'react';
import { ChevronDown, ChevronRight, CreditCard, HelpCircle, House, LogOut, Pencil, Plus, Search, Send, Settings, ShieldCheck, UserRound } from 'lucide-react';
import { NavTab, RequestData } from '../types';
import { BottomNav } from '../components/BottomNav';
import { StatusBar } from '../components/StatusBar';

const summary = (r: RequestData) =>
  r.lookingFor === 'entire-home'
    ? { title: `My flat in ${r.location}`, sub: `People for my place · ${r.placePrice} € / month` }
    : {
        title: `${r.lookingFor === 'room' ? 'Room' : 'Apartment'} in ${r.location}`,
        sub: `${r.moveInDate || 'Flexible move-in'} · ${r.budgetMin}–${r.budgetMax} € / month`,
      };

export function ProfileScreen({
  onNavigate,
  onOpenProfileSetup,
  requests,
  activeRequest,
  onSelectRequest,
  onEditRequest,
  onNewRequest,
  onOpen,
  hasBio,
  askRequest,
  onCloseAsk,
}: {
  onNavigate: (tab: NavTab) => void;
  onOpenProfileSetup: (step: number) => void;
  requests: RequestData[];
  activeRequest: number;
  onSelectRequest: (index: number) => void;
  onEditRequest: (index: number) => void;
  onNewRequest: () => void;
  onOpen: (screen: 'verification' | 'subscription' | 'editProfile') => void;
  hasBio: boolean;
  askRequest: boolean;
  onCloseAsk: () => void;
}) {
  const [pickerOpen, setPickerOpen] = useState(false);
  const [workOpen, setWorkOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);

  return (
    <main className="app-shell app-shell--with-nav app-shell--mint">
      <StatusBar />
      <section className="screen-content profile-screen">
        <div className="cab-preview">
          <img src="figma/avatar-1.png" alt="Marie" />
          <button className="cab-settings" onClick={() => setSettingsOpen(true)} aria-label="Settings">
            <Settings size={26} strokeWidth={1.6} />
          </button>
          <div className="cab-info">
            <h1>Marie, 44</h1>
            <div className="cab-stats">
              <span><ShieldCheck size={26} strokeWidth={1.6} /><span><strong>4.9</strong><small>Trust rate</small></span></span>
              <span><Send size={26} strokeWidth={1.6} /><span><strong>2 h</strong><small>Response rate</small></span></span>
            </div>
          </div>
        </div>

        <div className="profile-actions">
          <div className="cab-card cab-card--requests">
            <button className="cab-head" aria-expanded={pickerOpen} onClick={() => (requests.length ? setPickerOpen(!pickerOpen) : onNewRequest())}>
              {requests.length ? <img src="figma/apartment-1.png" alt="" /> : <span className="cab-empty"><Plus size={44} strokeWidth={1.4} /></span>}
              <span>
                <small>{requests.length ? 'Searching with' : 'We match you by it'}</small>
                <strong>{requests[activeRequest] ? summary(requests[activeRequest]).title : 'Create your request'}</strong>
              </span>
              {requests.length ? <ChevronDown size={28} /> : <ChevronRight size={28} />}
            </button>
            {pickerOpen && (
              <>
                <div className="big-tiles">
                  {requests.map((request, index) => (
                    <div className={`req-tile ${index === activeRequest ? 'req-tile--on' : ''}`} key={index}>
                      <button role="radio" aria-checked={index === activeRequest} onClick={() => {
                        onSelectRequest(index);
                        setPickerOpen(false);
                      }}>
                        {request.lookingFor === 'entire-home' ? <House size={36} strokeWidth={1.4} /> : <Search size={36} strokeWidth={1.4} />}
                        <strong>{summary(request).title}</strong>
                        <small>{summary(request).sub}</small>
                      </button>
                      <button className="req-tile-edit" aria-label={`Edit ${summary(request).title}`} onClick={() => onEditRequest(index)}>
                        <Pencil size={22} strokeWidth={1.6} />
                      </button>
                    </div>
                  ))}
                  <button className="req-add" onClick={onNewRequest}>
                    <Plus size={44} strokeWidth={1.4} />
                    <strong>Add request</strong>
                  </button>
                </div>
              </>
            )}
          </div>

          <div className="cab-card">
            <button className="cab-head" aria-expanded={workOpen} onClick={() => (hasBio ? setWorkOpen(!workOpen) : onOpenProfileSetup(0))}>
              <img src="figma/mascot-chair.png" alt="" />
              <span>
                <small>{hasBio ? '2 minutes to stand out' : 'People read it before they say yes'}</small>
                <strong>{hasBio ? 'Work on my profile' : 'Fill in your profile'}</strong>
              </span>
              {hasBio ? <ChevronDown size={28} /> : <ChevronRight size={28} />}
            </button>
            {workOpen && (
              <div className="big-tiles">
                <button onClick={() => onOpenProfileSetup(1)}>
                  <UserRound size={36} strokeWidth={1.4} />
                  <strong>About you</strong>
                  <small>Bio, work, lifestyle, video</small>
                </button>
                <button onClick={() => onOpen('verification')}>
                  <ShieldCheck size={36} strokeWidth={1.4} />
                  <strong>Trust</strong>
                  <small>Passport, socials, references</small>
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {askRequest && (
        <div className="ask" role="dialog" aria-modal="true" aria-label="Create your first request">
          <div className="vf-card">
            <div className="vf-head">
              <h1 className="ob-h1">Create your first request.</h1>
              <p>Say where you want to live, when and your budget. We match you by it — without it we can only guess.</p>
            </div>
            <div className="vf-portrait">
              <img src="mascot-home.png" alt="" />
            </div>
            <button className="vf-start ask-start" onClick={() => {
              onCloseAsk();
              onNewRequest();
            }}>
              Create request
            </button>
            <button className="ask-skip" onClick={onCloseAsk}>Skip for now</button>
          </div>
        </div>
      )}

      {settingsOpen && (
        <>
          <button className="settings-overlay" onClick={() => setSettingsOpen(false)} aria-label="Close settings" />
          <div className="settings-sheet">
            <button className="settings-sheet-item" onClick={() => onOpen('editProfile')}>
              <UserRound size={16} /> Edit profile
            </button>
            <button className="settings-sheet-item">
              <Settings size={16} /> Settings
            </button>
            <button className="settings-sheet-item" onClick={() => onOpen('subscription')}>
              <CreditCard size={16} /> Subscription
            </button>
            <button className="settings-sheet-item">
              <HelpCircle size={16} /> Help & support
            </button>
            <div className="settings-sheet-divider" />
            <button className="settings-sheet-item settings-sheet-item--danger">
              <LogOut size={16} /> Log out
            </button>
          </div>
        </>
      )}

      <BottomNav active="profile" onNavigate={onNavigate} />
    </main>
  );
}
