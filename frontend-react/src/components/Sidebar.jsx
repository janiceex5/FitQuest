
import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import {
  Activity,
  LayoutDashboard,
  Dumbbell,
  LogOut,
  Menu,
  X,
} from "lucide-react";

export default function Sidebar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <header className="mobile-dashboard-header">
        <Link to="/" className="logo">
          <Activity size={26} />
          FitQuest
        </Link>

        <button
          className="sidebar-toggle"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle sidebar"
          aria-expanded={isOpen}
        >
          {isOpen ? <X /> : <Menu />}
        </button>
      </header>

      {isOpen && (
        <div
          className="sidebar-overlay"
          onClick={() => setIsOpen(false)}
        />
      )}

      <aside className={`sidebar ${isOpen ? "sidebar-open" : ""}`}>
        <Link to="/" className="logo sidebar-logo">
          <Activity size={30} />
          FitQuest
        </Link>

        <p className="sidebar-label">MAIN MENU</p>

        <nav className="sidebar-nav">
          <NavLink
            to="/dashboard"
            onClick={() => setIsOpen(false)}
          >
            <LayoutDashboard size={21} />
            Dashboard
          </NavLink>

          <NavLink
            to="/tracker"
            onClick={() => setIsOpen(false)}
          >
            <Dumbbell size={21} />
            Activity Tracker
          </NavLink>
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-message">
            <h4>Keep going!</h4>
            <p>Every small step brings you closer to your goals.</p>
          </div>

          <Link to="/login" className="logout-link">
            <LogOut size={20} />
            Logout
          </Link>
        </div>
      </aside>
    </>
  );
}
