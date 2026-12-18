import { NavTab } from '../types';

const items: { id: NavTab; label: string; icon: string }[] = [
  { id: 'meet', label: 'Meet', icon: 'figma/icons/nav-meet.svg' },
  { id: 'favorite', label: 'Favorite', icon: 'figma/icons/nav-favorite.svg' },
  { id: 'chat', label: 'Chat', icon: 'figma/icons/nav-chat.svg' },
  { id: 'profile', label: 'Profile', icon: 'figma/icons/nav-profile.svg' },
];

export function BottomNav({ active, onNavigate }: { active: NavTab; onNavigate: (tab: NavTab) => void }) {
  return (
    <nav className="bottom-nav">
      {items.map(({ id, label, icon }) => (
        <button className={`nav-item ${active === id ? 'nav-item--active' : ''}`} key={id} onClick={() => onNavigate(id)}>
          <img className="nav-icon" src={icon} alt="" />
          <span>{label}</span>
        </button>
      ))}
    </nav>
  );
}
