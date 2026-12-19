import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { magazines } from '../data/magazines';
import './Home.css';

export default function MagazineHeader() {
  const [openPath, setOpenPath] = useState(null);
  const { pathname } = useLocation();
  const menuOpen = openPath === pathname;
  const featured = magazines.find(m => m.featured) || magazines[0];

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setOpenPath(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <header className="magazine-header">
        <div className="header-container">
          <Link to="/" className="header-brand" aria-label="HARMONY Home">
            <img
              src="/Gndec_logo.png"
              alt="Guru Nanak Dev Engineering College crest"
              className="brand-crest"
              width="36"
              height="36"
            />
            <span className="brand-divider" aria-hidden="true" />
            <span className="brand-text">
              <span className="brand-title">HARMONY</span>
              <span className="brand-subtitle">Annual College Magazine</span>
            </span>
          </Link>

          <nav className="header-nav" aria-label="Primary navigation">
            <NavLink to="/" end className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
              Home
            </NavLink>
            <NavLink to="/about" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
              About
            </NavLink>
            <NavLink to="/magazines" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
              Magazines
            </NavLink>
            <NavLink to="/digital-team" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
              Team
            </NavLink>
            {featured && !featured.comingSoon && (
              <Link to={featured.path} className="nav-cta">
                Read {featured.year}
              </Link>
            )}
          </nav>

          <button
            type="button"
            className={`menu-toggle ${menuOpen ? 'is-open' : ''}`}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setOpenPath((prev) => (prev === pathname ? null : pathname))}
          >
            <span className="menu-toggle-line" />
            <span className="menu-toggle-line" />
            <span className="menu-toggle-line" />
          </button>
        </div>

        <nav
          id="mobile-nav-drawer"
          className={`mobile-nav ${menuOpen ? 'is-open' : ''}`}
          aria-label="Mobile navigation"
          hidden={!menuOpen}
        >
          <div className="mobile-nav-inner">
            <NavLink to="/" end className={({ isActive }) => isActive ? 'mobile-nav-link active' : 'mobile-nav-link'}>
              Home
            </NavLink>
            <NavLink to="/about" className={({ isActive }) => isActive ? 'mobile-nav-link active' : 'mobile-nav-link'}>
              About
            </NavLink>
            <NavLink to="/magazines" className={({ isActive }) => isActive ? 'mobile-nav-link active' : 'mobile-nav-link'}>
              Magazines
            </NavLink>
            <NavLink to="/digital-team" className={({ isActive }) => isActive ? 'mobile-nav-link active' : 'mobile-nav-link'}>
              Team
            </NavLink>
            {featured && !featured.comingSoon && (
              <Link to={featured.path} className="btn-primary mobile-nav-cta">
                Read {featured.title}
              </Link>
            )}
          </div>
        </nav>
      </header>
    </>
  );
}
