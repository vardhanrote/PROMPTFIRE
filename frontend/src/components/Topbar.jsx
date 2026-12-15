import { useLocation } from "react-router-dom";
import { Search, Bell, CircleHelp } from "lucide-react";

const pageTitles = {
  "/": "Overview",
  "/game-arena": "Game Arena",
  "/attack-console": "Attack Console",
  "/threat-intelligence": "Threat Intelligence",
  "/attack-history": "Attack History",
  "/leaderboard": "Leaderboard",
  "/research-lab": "Research Lab",
};

function Topbar() {
  const location = useLocation();

  const currentTitle = pageTitles[location.pathname] || "PROMPTFIRE";

  return (
    <header className="topbar">

      <div className="topbar-breadcrumb">
        <span className="breadcrumb-root">PROMPTFIRE</span>

        <span className="breadcrumb-divider">/</span>

        <span className="breadcrumb-current">{currentTitle}</span>
      </div>

      <div className="topbar-actions">

        <button
          className="topbar-icon-button"
          type="button"
          aria-label="Search"
          title="Search"
        >
          <Search size={17} strokeWidth={1.7} />
        </button>

        <button
          className="topbar-icon-button"
          type="button"
          aria-label="Help"
          title="Help"
        >
          <CircleHelp size={17} strokeWidth={1.7} />
        </button>

        <button
          className="topbar-icon-button notification-button"
          type="button"
          aria-label="Notifications"
          title="Notifications"
        >
          <Bell size={17} strokeWidth={1.7} />
          <span className="notification-indicator" />
        </button>

        <span className="topbar-divider" />

        <div className="topbar-environment">
          <span className="environment-dot" />
          <span>LOCAL ENVIRONMENT</span>
        </div>

      </div>

    </header>
  );
}

export default Topbar;