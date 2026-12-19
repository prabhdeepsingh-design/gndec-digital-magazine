import React from 'react';
import { Link } from 'react-router-dom';
import { magazines } from '../data/magazines';
import './Home.css';

export default function MagazineFooter() {
  return (
    <footer className="magazine-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <div className="footer-brand-lockup">
              <img
                src="/Gndec_logo.png"
                alt="Guru Nanak Dev Engineering College crest"
                className="footer-crest"
                width="38"
                height="38"
                loading="lazy"
              />
              <div>
                <h2 className="footer-logo">HARMONY</h2>
                <p className="footer-brand-subtitle">Annual College Magazine</p>
              </div>
            </div>
            <p className="footer-brand-desc">
              Guru Nanak Dev Engineering College, Gill Park, Gill Road, Ludhiana — celebrating student creativity, innovation, and expression.
            </p>
          </div>

          <div className="footer-column">
            <h3 className="footer-heading">Publication</h3>
            <nav className="footer-links" aria-label="Footer publication links">
              <Link to="/" className="footer-link">Home</Link>
              <Link to="/about" className="footer-link">About HARMONY</Link>
              <Link to="/magazines" className="footer-link">Archive</Link>
              <Link to="/digital-team" className="footer-link">Digital Team</Link>
            </nav>
          </div>

          <div className="footer-column">
            <h3 className="footer-heading">Editions</h3>
            <nav className="footer-links" aria-label="Magazine editions">
              {magazines.map((mag) => (
                mag.comingSoon ? (
                  <span key={mag.id} className="footer-link footer-link-muted">
                    {mag.title}
                  </span>
                ) : (
                  <Link key={mag.id} to={mag.path} className="footer-link">
                    {mag.title}
                  </Link>
                )
              ))}
            </nav>
          </div>

          <div className="footer-column">
            <h3 className="footer-heading">Institution</h3>
            <nav className="footer-links" aria-label="Institutional links">
              <a
                href="https://www.gndec.ac.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-link"
              >
                GNDEC Website ↗
              </a>
              <a
                href="https://gndec.ac.in/?q=node/53"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-link"
              >
                Contact GNDEC ↗
              </a>
            </nav>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-copyright">
            &copy; HARMONY — Guru Nanak Dev Engineering College, Ludhiana
          </p>
          <p className="footer-credit">
            A digital publication experience by{' '}
            <a
              href="https://manrashproductions.com"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-credit-link"
            >
              MANRASH PRODUCTIONS
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
