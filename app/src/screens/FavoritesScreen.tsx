import { Heart } from 'lucide-react';
import { matches } from '../data/matches';
import { MatchKind, NavTab } from '../types';
import { BottomNav } from '../components/BottomNav';
import { MatchCard } from '../components/MatchCard';
import { StatusBar } from '../components/StatusBar';

const filters: { id: MatchKind; label: string }[] = [
  { id: 'landlord', label: 'Landlord' },
  { id: 'tenant', label: 'Tenant' },
  { id: 'roommate', label: 'Roommate' },
];

export function FavoritesScreen({
  activeFilter,
  setActiveFilter,
  likedIds,
  onToggleLike,
  onOpenMatch,
  onNavigate,
  onImprove,
}: {
  activeFilter: MatchKind;
  setActiveFilter: (filter: MatchKind) => void;
  likedIds: Set<string>;
  onToggleLike: (id: string) => void;
  onOpenMatch: (id: string) => void;
  onNavigate: (tab: NavTab) => void;
  onImprove: () => void;
}) {
  const favorites = matches.filter((match) => match.kind === activeFilter && likedIds.has(match.id));

  if (likedIds.size === 0)
    return (
      <main className="app-shell app-shell--with-nav app-shell--mint">
        <StatusBar />
        <section className="hero-screen">
          <h1 className="ob-h1">No favorites yet</h1>
          <p>Tap the heart on a match to save it here.</p>
          <img className="hero-image" src="mascot-home.png" alt="" />
          <button className="primary-button" onClick={onImprove}>Improve matches</button>
        </section>
        <BottomNav active="favorite" onNavigate={onNavigate} />
      </main>
    );

  return (
    <main className="app-shell app-shell--with-nav app-shell--app">
      <StatusBar dark={false} />
      <section className="screen-content favorites-screen">
        <header className="favorites-header">
          <h1>Favourite</h1>
        </header>
        <div className="filter-tabs">
          {filters.map(({ id, label }) => (
            <button
              className={activeFilter === id ? 'filter-tab filter-tab--active' : 'filter-tab'}
              onClick={() => setActiveFilter(id)}
              key={id}
            >
              {label}
            </button>
          ))}
        </div>
        {favorites.length === 0 ? (
          <div className="empty-favorites">
            <div className="empty-favorites-icon"><Heart size={28} strokeWidth={1.6} /></div>
            <p>No favorites yet</p>
            <small>Tap the heart on a match to save it here.</small>
          </div>
        ) : (
          <div className="feed-list favorites-list">
            {favorites.map((match) => (
              <MatchCard
                key={match.id}
                match={match}
                liked
                onLike={() => onToggleLike(match.id)}
                onOpen={() => onOpenMatch(match.id)}
              />
            ))}
          </div>
        )}
      </section>
      <BottomNav active="favorite" onNavigate={onNavigate} />
    </main>
  );
}
