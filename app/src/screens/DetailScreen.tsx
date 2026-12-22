import { BedDouble, Briefcase, Building2, CalendarDays, Check, Heart, Ruler, Wallet, X } from 'lucide-react';
import { Match, NavTab } from '../types';
import { palette } from '../theme';
import { BottomNav } from '../components/BottomNav';

function buildMatchPoints(match: Match): { label: string; ok: boolean }[] {
  const pts: { label: string; ok: boolean }[] = [];
  const has = (tag: string) => match.tags.includes(tag);

  if (has('Similar budget')) pts.push({ label: 'Within your budget range', ok: true });
  if (has('Date matched')) pts.push({ label: 'Move-in dates line up', ok: true });
  if (has('Pets friendly')) pts.push({ label: 'Pets are welcome', ok: true });
  if (has('Aligned Living Habits')) pts.push({ label: 'Living habits align', ok: true });
  if (has('No smoking')) pts.push({ label: 'Non-smoking home', ok: true });
  if (has('Smoking tolerant')) pts.push({ label: 'Smoking-friendly', ok: true });
  if (has('Remote worker')) pts.push({ label: 'Set up for working from home', ok: true });
  if (has('Early bird')) pts.push({ label: 'Early-riser friendly', ok: true });
  if (has('Night owl')) pts.push({ label: 'Night-owl friendly', ok: true });
  if (has('Social')) pts.push({ label: 'Sociable household', ok: true });
  if (has('Vegan')) pts.push({ label: 'Vegan-friendly kitchen', ok: true });

  // Honest gaps, drawn from the listing's own facts
  if (match.floor && /no elevator/i.test(match.floor)) {
    pts.push({ label: 'Walk-up — no elevator', ok: false });
  }
  if (!has('Similar budget')) {
    pts.push({ label: 'A touch above your target budget', ok: false });
  }
  if (!has('Date matched') && !/no elevator/i.test(match.floor ?? '')) {
    pts.push({ label: 'Move-in is a little later than asked', ok: false });
  }

  return pts;
}

export function DetailScreen({
  match,
  liked,
  onToggleLike,
  expanded,
  setExpanded,
  onBack,
  onRequest,
  onNavigate,
}: {
  match: Match;
  liked: boolean;
  onToggleLike: () => void;
  expanded: boolean;
  setExpanded: (value: boolean) => void;
  onBack: () => void;
  onRequest: () => void;
  onNavigate: (tab: NavTab) => void;
}) {
  const isListing = match.kind === 'landlord';
  const photos = isListing
    ? Array.from(new Set([match.image, 'figma/apartment-2.png', 'figma/apartment-3.png']))
    : [match.image];
  const matchPoints = isListing ? buildMatchPoints(match) : [];

  return (
    <main className="app-shell app-shell--with-nav">
      <section className="screen-content detail-screen">
        <button className="back-link" onClick={onBack}>
          <img src="figma/icons/arrow-circle-left.svg" alt="" width={24} height={24} />
          Back to offers
        </button>

        <div className={`detail-gallery ${photos.length === 1 ? 'detail-gallery--single' : ''}`}>
          {photos.map((src, i) => (
            <div className="detail-gallery-item" key={i}>
              <img src={src} alt={isListing ? `Flat in ${match.location} — photo ${i + 1}` : `${match.name}'s photo`} />
            </div>
          ))}
        </div>

        {isListing ? (
          <>
            <h1 className="detail-title">Flat in {match.location}</h1>
            <div className="detail-meta-row">
              <span>
                <img src="figma/icons/calendar.svg" alt="" width={24} height={24} /> {match.dates}
              </span>
              <span>
                <img src="figma/icons/coins-hand-24.svg" alt="" width={24} height={24} /> {match.price}
              </span>
            </div>
          </>
        ) : (
          <>
            <div className="detail-person-head">
              <div className="detail-person-name">
                <h1>{match.name}</h1>
                <span>{match.age} y.o.</span>
              </div>
              <div className="detail-person-seek">
                <p>Looking for {match.kind === 'roommate' ? 'a room' : 'a flat'} in Berlin</p>
                <p>{match.location.replace('Berlin, ', '').replace('Berlin', 'Flexible area')}</p>
              </div>
            </div>
            <div className="detail-person-facts">
              <span>
                <CalendarDays size={18} strokeWidth={1.7} /> {match.dates}
              </span>
              <span>
                <Wallet size={18} strokeWidth={1.7} /> {match.price}
              </span>
            </div>
          </>
        )}

        {isListing ? (
          <>
            {/* 1 — About the home */}
            <section className="detail-section">
              {(match.rooms != null || match.size || match.floor || match.deposit) && (
                <div className="detail-facts">
                  {match.rooms != null && (
                    <div className="detail-fact">
                      <BedDouble size={16} strokeWidth={1.7} />
                      <div className="detail-fact-text">
                        <strong>{match.rooms} {match.rooms === 1 ? 'room' : 'rooms'}</strong>
                        <span>Layout</span>
                      </div>
                    </div>
                  )}
                  {match.size && (
                    <div className="detail-fact">
                      <Ruler size={16} strokeWidth={1.7} />
                      <div className="detail-fact-text">
                        <strong>{match.size}</strong>
                        <span>Size</span>
                      </div>
                    </div>
                  )}
                  {match.floor && (
                    <div className="detail-fact">
                      <Building2 size={16} strokeWidth={1.7} />
                      <div className="detail-fact-text">
                        <strong>{match.furnished ? 'Furnished' : 'Unfurnished'}</strong>
                        <span>{match.floor}</span>
                      </div>
                    </div>
                  )}
                  {match.deposit && (
                    <div className="detail-fact">
                      <Wallet size={16} strokeWidth={1.7} />
                      <div className="detail-fact-text">
                        <strong>{match.deposit.replace(' deposit', '')}</strong>
                        <span>Deposit</span>
                      </div>
                    </div>
                  )}
                </div>
              )}

              <p className="detail-description">{match.about}</p>
              <button className="expand-button" onClick={() => setExpanded(!expanded)}>
                <img
                  src="figma/icons/chevron-left.svg"
                  alt=""
                  width={18}
                  height={18}
                  className={expanded ? '' : 'rotate-icon'}
                />
                {expanded ? 'Hide description' : 'Full description'}
              </button>
              {expanded && (
                <p className="expanded-copy">
                  A bright, calm home ready for someone considerate and curious. Close to cafés, parks, and everything you need
                  for an easy stay.
                </p>
              )}

              {match.features && match.features.length > 0 && (
                <div className="detail-features">
                  {match.features.map((feature) => (
                    <span className="detail-feature" key={feature}>
                      <Check size={14} strokeWidth={2} /> {feature}
                    </span>
                  ))}
                </div>
              )}
            </section>

            {/* 2 — About the owner */}
            <section className="detail-section">
              <div className="landlord-card">
                <img className="landlord-avatar" src={match.avatar} alt={`${match.name}'s avatar`} />
                <div className="landlord-card-top">
                  <p className="landlord-label">
                    <img src="figma/icons/fingerprint-03.svg" alt="" width={18} height={18} /> Authorised landlord
                  </p>
                  <strong>{match.name}</strong>
                  <div className="landlord-meta">
                    <span>{match.age} y.o.</span>
                    <span>{match.languages}</span>
                    <span>Owner</span>
                  </div>
                </div>
                {match.quote && <p className="landlord-quote">“{match.quote}”</p>}
              </div>
            </section>

            {/* 3 — Match */}
            <section className="detail-section">
              <div className="detail-match">
                <div className="detail-match-head">
                  <strong className="match-score match-score--inline">
                    <img src="figma/icons/fire-dark.svg" alt="" width={24} height={24} /> {match.matchScore}% Match
                  </strong>
                  <span>How this home fits your request</span>
                </div>
                <ul className="match-points">
                  {matchPoints.map((point) => (
                    <li className={`match-point ${point.ok ? 'match-point--ok' : 'match-point--no'}`} key={point.label}>
                      {point.ok ? <Check size={16} strokeWidth={2.2} /> : <X size={16} strokeWidth={2.2} />}
                      {point.label}
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          </>
        ) : (
          <>
            {/* 1 — About the person + profession */}
            {match.about && (
              <div className="detail-about-box">
                <p>{match.about}</p>
                {match.occupation && (
                  <p className="detail-about-job">
                    <Briefcase size={15} strokeWidth={1.8} /> {match.occupation}
                  </p>
                )}
              </div>
            )}

            {/* 2 — Good to know */}
            {match.highlights && match.highlights.length > 0 && (
              <section className="detail-section">
                <div className="detail-features">
                  {match.highlights.map((highlight) => (
                    <span className="detail-feature" key={highlight}>
                      <Check size={14} strokeWidth={2} /> {highlight}
                    </span>
                  ))}
                </div>
              </section>
            )}

            {/* 3 — Match */}
            <section className="detail-section">
              <div className="detail-match">
                <div className="detail-match-head">
                  <strong className="match-score match-score--inline">
                    <img src="figma/icons/fire-dark.svg" alt="" width={24} height={24} /> {match.matchScore}% Match
                  </strong>
                  <span>How you two fit together</span>
                </div>
                <ul className="match-points">
                  {buildMatchPoints(match).map((point) => (
                    <li className={`match-point ${point.ok ? 'match-point--ok' : 'match-point--no'}`} key={point.label}>
                      {point.ok ? <Check size={16} strokeWidth={2.2} /> : <X size={16} strokeWidth={2.2} />}
                      {point.label}
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          </>
        )}
      </section>

      <div className="detail-actions">
        <button className="primary-button" onClick={onRequest}>
          Send a request
          <img src="figma/icons/message-chat-square.svg" alt="" width={24} height={24} />
        </button>
        <button className={`secondary-button ${liked ? 'secondary-button--liked' : ''}`} onClick={onToggleLike}>
          Add to favorites
          {liked ? <Heart size={20} fill={palette.red} /> : <img src="figma/icons/heart-outline.svg" alt="" width={24} height={24} />}
        </button>
      </div>

      <BottomNav active="meet" onNavigate={onNavigate} />
    </main>
  );
}
