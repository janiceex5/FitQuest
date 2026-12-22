
import { useState } from "react";
import { Link } from "react-router-dom";
import { Activity, Menu, X } from "lucide-react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="navbar">
      <div className="nav-container">
        <Link to="/" className="logo">
          <Activity size={30} />
          FitQuest
        </Link>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

        <nav className={`nav-links ${menuOpen ? "active" : ""}`}>
          <Link to="/" onClick={() => setMenuOpen(false)}>
            Home
          </Link>

          <a href="/#features" onClick={() => setMenuOpen(false)}>
            Features
          </a>

          <Link to="/login" onClick={() => setMenuOpen(false)}>
            Login
          </Link>

          <Link
            to="/register"
            className="btn-primary"
            onClick={() => setMenuOpen(false)}
          >
            Get Started
          </Link>
        </nav>
      </div>
    </header>
  );
}
