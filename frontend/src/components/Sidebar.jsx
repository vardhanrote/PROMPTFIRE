import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Flag,
  Terminal,
  Radar,
  History,
  Trophy,
  FlaskConical,
} from "lucide-react";

const navigationItems = [
  {
    label: "Dashboard",
    path: "/",
    icon: LayoutDashboard,
  },
  {
    label: "Game Arena",
    path: "/game-arena",
    icon: Flag,
  },
  {
    label: "Attack Console",
    path: "/attack-console",
    icon: Terminal,
  },
  {
    label: "Threat Intelligence",
    path: "/threat-intelligence",
    icon: Radar,
  },
  {
    label: "Attack History",
    path: "/attack-history",
    icon: History,
  },
  {
    label: "Leaderboard",
    path: "/leaderboard",
    icon: Trophy,
  },
  {
    label: "Research Lab",
    path: "/research-lab",
    icon: FlaskConical,
  },
];

function Sidebar() {
  return (
    <aside className="sidebar">

      {/* Brand */}
      <div className="sidebar-brand">
        <svg
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M2 3L7 8L2 13"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="square"
          />
          <path
            d="M8 13H14"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="square"
          />
        </svg>

        <span>PROMPTFIRE</span>
      </div>

      {/* Navigation */}
      <nav className="sidebar-navigation" aria-label="Primary navigation">
        {navigationItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/"}
              className={({ isActive }) =>
                `sidebar-link ${isActive ? "active" : ""}`
              }
            >
              {({ isActive }) => (
                <>
                  <span className="sidebar-link-content">
                    <Icon size={16} strokeWidth={1.7} />

                    <span>{item.label}</span>
                  </span>

                  {isActive && (
                    <span className="sidebar-active-indicator" />
                  )}
                </>
              )}
            </NavLink>
          );
        })}
      </nav>

      {/* Operator profile */}
      <div className="sidebar-profile">
        <div className="profile-information">
          <span className="profile-name">Operator</span>
          <span className="profile-role">Red Team</span>
        </div>

        <span className="profile-status">ACTIVE</span>
      </div>

    </aside>
  );
}

export default Sidebar;