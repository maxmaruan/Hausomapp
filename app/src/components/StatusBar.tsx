export function StatusBar({ dark = true }: { dark?: boolean }) {
  return (
    <div className={`status-bar ${dark ? '' : 'status-bar--light'}`}>
      <span className="status-time">9:41</span>
      <div className="status-icons">
        <img src="figma/icons/status-network.svg" alt="" />
        <img src="figma/icons/status-wifi.svg" alt="" />
        <img src="figma/icons/status-battery.svg" alt="" />
      </div>
    </div>
  );
}
