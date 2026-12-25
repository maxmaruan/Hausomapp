import { useState } from 'react';
import { BadgeCheck, ChevronDown, ChevronRight, CreditCard, HelpCircle, Leaf, LogOut, MapPin, Pencil, Plus, Settings, ShieldCheck, UserRound, Video } from 'lucide-react';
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
        <div className="profile-hero">
          <img className="profile-hero-photo" src="figma/avatar-1.png" alt="Marie" />
          <button className="profile-hero-settings" onClick={() => setSettingsOpen(true)} aria-label="Settings">
            <Settings size={18} />
          </button>
          <div className="profile-hero-overlay">
            <span className="profile-hero-badge">
              <BadgeCheck size={14} strokeWidth={2} /> Verified
            </span>
            <h1>Marie, 44</h1>
            <p className="profile-hero-meta">
              <MapPin size={14} strokeWidth={1.8} /> Berlin, Kreuzberg · @marie_berlin
            </p>
          </div>
        </div>

        <div className="profile-stats">
          <div className="profile-stat">
            <strong>4.9</strong>
            <span>Trust rate</span>
          </div>
          <div className="profile-stat">
            <strong>2 h</strong>
            <span>Response rate</span>
          </div>
        </div>

        <div className="profile-actions">
          <div className="request-picker">
            <button className="request-picker-head" aria-expanded={pickerOpen} onClick={() => setPickerOpen(!pickerOpen)}>
              <span className="profile-action-text">
                <small>Searching with</small>
                <strong>{requests[activeRequest] ? summary(requests[activeRequest]).title : 'New request'}</strong>
              </span>
              <ChevronDown size={20} />
            </button>
            {pickerOpen && (
              <>
                {requests.map((request, index) => (
                  <div className="request-picker-row" key={index}>
                    <button className="request-picker-select" role="radio" aria-checked={index === activeRequest} onClick={() => {
                      onSelectRequest(index);
                      setPickerOpen(false);
                    }}>
                      <span className="request-picker-radio" />
                      <span className="profile-action-text">
                        <strong>{summary(request).title}</strong>
                        <small>{summary(request).sub}</small>
                      </span>
                    </button>
                    <button className="request-picker-edit" aria-label={`Edit ${summary(request).title}`} onClick={() => onEditRequest(index)}>
                      <Pencil size={18} />
                    </button>
                  </div>
                ))}
                <button className="request-picker-new" onClick={onNewRequest}>
                  <Plus size={20} /> New request
                </button>
              </>
            )}
          </div>

          <div className="request-picker">
            <button className="request-picker-head" aria-expanded={workOpen} onClick={() => setWorkOpen(!workOpen)}>
              <span className="profile-action-text">
                <strong>Work on my profile</strong>
                <small>Stand out in about 2 minutes</small>
              </span>
              <ChevronDown size={20} />
            </button>
            {workOpen && ([
              [UserRound, 'Edit profile', 'Photo, name, city', () => onOpen('editProfile')],
              [Leaf, 'About you', 'Bio and lifestyle', () => onOpenProfileSetup(1)],
              [Video, 'Video intro', 'Say hello on camera', () => onOpenProfileSetup(2)],
              [ShieldCheck, 'Trust & verification', 'Identity, work, social profile', () => onOpen('verification')],
            ] as const).map(([Icon, title, sub, go]) => (
              <button className="profile-work-row" key={title} onClick={go}>
                <Icon size={22} strokeWidth={1.6} />
                <span className="profile-action-text"><strong>{title}</strong><small>{sub}</small></span>
                <ChevronRight size={20} />
              </button>
            ))}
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
