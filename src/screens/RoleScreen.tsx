import { StatusBar } from '../components/StatusBar';

const roles: [string, string, string, string][] = [
  [
    'figma/icons/key-square.svg',
    'figma/icons/key-square-dark.svg',
    'I’m looking for a home',
    'Find a landlord and a place that feels right.',
  ],
  ['figma/icons/house-white.svg', 'figma/icons/house.svg', 'I have a home to share', 'Meet tenants who match your space.'],
  ['figma/icons/users-white.svg', 'figma/icons/users.svg', 'I’m looking for a roommate', 'Connect with people you’ll enjoy living with.'],
];

export function RoleScreen({
  selectedRole,
  setSelectedRole,
  onContinue,
}: {
  selectedRole: number;
  setSelectedRole: (role: number) => void;
  onContinue: () => void;
}) {
  return (
    <main className="stage-host">
      <div className="stage stage--mint">
        <StatusBar />
        <img className="ob-tile" src="figma/icons/h-tile.svg" alt="Hausom" />

        <div className="rl-main">
          <div className="rl-head">
            <h1 className="ob-h1">What brings you to Hausom?</h1>
            <p>Choose the role that fits you best. You can change this later.</p>
          </div>

          <div className="rl-group">
            <div className="rl-options">
              {roles.map(([iconWhite, iconDark, title, subtitle], index) => {
                const selected = selectedRole === index;
                return (
                  <button className={`rl-card ${selected ? 'rl-card--on' : ''}`} key={title} onClick={() => setSelectedRole(index)}>
                    <span className="rl-icon">
                      <img src={selected ? iconWhite : iconDark} alt="" width={22} height={22} />
                    </span>
                    <span className="rl-copy">
                      <strong>{title}</strong>
                      <small>{subtitle}</small>
                    </span>
                    <img
                      className="rl-radio"
                      src={selected ? 'figma/icons/selection-active.svg' : 'figma/icons/selection-inactive.svg'}
                      alt=""
                      width={20}
                      height={20}
                    />
                  </button>
                );
              })}
            </div>

            <button className="rl-start" onClick={onContinue}>
              Start
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
