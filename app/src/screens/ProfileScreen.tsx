import { useState } from 'react';
import { ChevronDown, CreditCard, HelpCircle, Leaf, LogOut, Pencil, Plus, Send, Settings, ShieldCheck, UserRound, Video } from 'lucide-react';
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
}: {
  onNavigate: (tab: NavTab) => void;
  onOpenProfileSetup: (step: number) => void;
  requests: RequestData[];
  activeRequest: number;
  onSelectRequest: (index: number) => void;
  onEditRequest: (index: number) => void;
  onNewRequest: () => void;
  onOpen: (screen: 'verification' | 'subscription' | 'editProfile') => void;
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
            <button className="cab-head" aria-expanded={pickerOpen} onClick={() => setPickerOpen(!pickerOpen)}>
              <img src="figma/apartment-1.png" alt="" />
              <span>
                <small>Searching with</small>
                <strong>{requests[activeRequest] ? summary(requests[activeRequest]).title : 'New request'}</strong>
              </span>
              <ChevronDown size={28} />
            </button>
            {pickerOpen && (
              <>
                {requests.map((request, index) => (
                  <div className={`cab-request ${index === activeRequest ? 'cab-request--on' : ''}`} key={index}>
                    <button className="cab-request-select" role="radio" aria-checked={index === activeRequest} onClick={() => {
                      onSelectRequest(index);
                      setPickerOpen(false);
                    }}>
                      <span className="profile-action-text">
                        <strong>{summary(request).title}</strong>
                        <small>{summary(request).sub}</small>
                      </span>
                    </button>
                    <button className="cab-request-edit" aria-label={`Edit ${summary(request).title}`} onClick={() => onEditRequest(index)}>
                      <Pencil size={24} strokeWidth={1.6} />
                    </button>
                  </div>
                ))}
                <button className="cab-new" onClick={onNewRequest}>
                  <Plus size={22} /> New request
                </button>
              </>
            )}
          </div>

          <div className="cab-card">
            <button className="cab-head" aria-expanded={workOpen} onClick={() => setWorkOpen(!workOpen)}>
              <img src="figma/mascot-chair.png" alt="" />
              <span>
                <small>2 minutes to stand out</small>
                <strong>Work on my profile</strong>
              </span>
              <ChevronDown size={28} />
            </button>
            {workOpen && (
              <div className="cab-tiles">
                {([
                  [UserRound, 'Edit profile', () => onOpen('editProfile')],
                  [Leaf, 'About you', () => onOpenProfileSetup(1)],
                  [Video, 'Video intro', () => onOpenProfileSetup(2)],
                  [ShieldCheck, 'Trust & verification', () => onOpen('verification')],
                ] as const).map(([Icon, title, go]) => (
                  <button key={title} onClick={go}>
                    <Icon size={36} strokeWidth={1.4} />
                    {title}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {settingsOpen && (
        <>
          <button className="settings-overlay" onClick={() => setSettingsOpen(false)} aria-label="Close settings" />
          <div className="settings-sheet">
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
