import { Match } from '../types';
import { MatchTags } from './MatchTags';

export function MatchCard({
  match,
  highlighted = false,
  liked,
  onLike,
  onOpen,
}: {
  match: Match;
  highlighted?: boolean;
  liked: boolean;
  onLike: () => void;
  onOpen: () => void;
}) {
  const hasAvatar = match.kind === 'landlord';

  return (
    <article className={`match-card ${hasAvatar ? 'match-card--listing' : 'match-card--person'}`}>
      <div className="mc-photo">
        <img
          className="mc-photo-img"
          src={match.image}
          alt={hasAvatar ? 'Apartment interior' : `${match.name}'s photo`}
          onClick={onOpen}
        />
        <button className="mc-fav" onClick={onLike} aria-label="Favorite listing">
          <img src={liked ? 'figma/icons/heart-filled.svg' : 'figma/icons/heart.svg'} alt="" width={24} height={24} />
        </button>
      </div>

      {hasAvatar && (
        <div className="mc-avatar">
          <img src={match.avatar} alt={`${match.name}'s avatar`} />
        </div>
      )}

      <div className="mc-body">
        <div className="mc-main">
          <div className="mc-head">
            <div className="mc-identity">
              <h2>{match.name}</h2>
              <p>{match.age} y.o.</p>
            </div>
            <div className="mc-offer">
              <p>
                {match.kind === 'landlord' ? 'Offering flat in ' : 'Looking for a flat in '}
                {match.location}
              </p>
              <p>{match.dates}</p>
            </div>
          </div>
          <MatchTags tags={hasAvatar ? match.cardTags ?? match.tags : match.tags} />
        </div>

        <div className="mc-footer">
          <strong className={`match-score ${highlighted ? 'match-score--highlight' : ''}`}>
            <img src={highlighted ? 'figma/icons/fire.svg' : 'figma/icons/fire-dark.svg'} alt="" width={24} height={24} />
            {match.matchScore}% Match
          </strong>
          <button className="mc-details" onClick={onOpen}>
            More details
            <img src="figma/icons/arrow-circle-broken-right.svg" alt="" width={24} height={24} />
          </button>
        </div>
      </div>
    </article>
  );
}
