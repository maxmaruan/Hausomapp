import { useState } from 'react';
import { BadgeCheck, Bell, ChevronRight, CreditCard, HelpCircle, House, LogOut, MapPin, Settings, ShieldCheck, Sparkles, UserRound } from 'lucide-react';
import { NavTab } from '../types';
import { BottomNav } from '../components/BottomNav';
import { StatusBar } from '../components/StatusBar';

export function ProfileScreen({
  onNavigate,
  onOpenProfileSetup,
  onOpenRequest,
  onOpen,
}: {
  onNavigate: (tab: NavTab) => void;
  onOpenProfileSetup: () => void;
  onOpenRequest: () => void;
  onOpen: (screen: 'myPlace' | 'verification' | 'notifications' | 'subscription') => void;
}) {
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
            <strong>90%</strong>
            <span>Match rate</span>
          </div>
          <div className="profile-stat">
            <strong>4.9</strong>
            <span>Trust score</span>
          </div>
          <div className="profile-stat">
            <strong>12</strong>
            <span>Saved homes</span>
          </div>
        </div>

        <div className="profile-actions">
          <button className="profile-action-card profile-action-card--primary" onClick={onOpenRequest}>
            <span className="profile-action-icon">
              <Sparkles size={22} />
            </span>
            <span className="profile-action-text">
              <strong>Create request</strong>
              <small>Tell us what you’re looking for — matching starts here</small>
            </span>
            <ChevronRight size={20} />
          </button>

          <button className="profile-action-card" onClick={onOpenProfileSetup}>
            <span className="profile-action-icon">
              <UserRound size={22} />
            </span>
            <span className="profile-action-text">
              <strong>Work on my profile</strong>
              <small>Stand out in about 2 minutes</small>
            </span>
            <ChevronRight size={20} />
          </button>

          {([
            ['myPlace', House, 'My place', 'Photos, details and visibility'],
            ['verification', ShieldCheck, 'Trust & verification', 'Identity, work and social profile'],
            ['notifications', Bell, 'Notifications', 'Requests and replies'],
          ] as const).map(([id, Icon, title, sub]) => (
            <button className="profile-action-card" key={id} onClick={() => onOpen(id)}>
              <span className="profile-action-icon"><Icon size={22} /></span>
              <span className="profile-action-text"><strong>{title}</strong><small>{sub}</small></span>
              <ChevronRight size={20} />
            </button>
          ))}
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
