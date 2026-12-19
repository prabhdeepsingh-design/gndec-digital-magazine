import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

export default function HeroSection({ featured }) {
  return (
    <section className="hero-section hero-overlay-section" aria-label="HARMONY masthead">
      <picture className="hero-bg-picture" aria-hidden="true">
        <source media="(max-width: 1024px)" srcSet="/images/gndec-campus-hero-desktop.webp" />
        <img
          src="/images/gndec-campus-wide.webp"
          alt=""
          className="hero-bg-image"
          width="1413"
          height="942"
          fetchPriority="high"
        />
      </picture>
      <div className="hero-scrim-top" aria-hidden="true" />
      <div className="hero-scrim-bottom" aria-hidden="true" />

      <div className="container hero-overlay-inner">
        <div className="hero-masthead hero-masthead-overlay fade-in">
          <h1 className="hero-main-title">HARMONY</h1>
          <p className="hero-keywords">Ideas · Creativity · Achievement · Expression</p>
          <p className="hero-description">
            A celebration of creativity, imagination, achievements and the diverse voices of our student community.
          </p>
          <div className="hero-actions">
            {featured && !featured.comingSoon && (
              <Link to={featured.path} className="btn-primary">
                Read {featured.title} <span aria-hidden="true">→</span>
              </Link>
            )}
            <Link to="/#magazines" className="btn-secondary hero-btn-glass">
              Explore Archive
            </Link>
          </div>
        </div>
      </div>

      <div className="container hero-caption-bar fade-in-delay-2">
        <span className="hero-caption-label">Campus View</span>
        <span>Guru Nanak Dev Engineering College, Gill Park, Ludhiana</span>
      </div>
    </section>
  );
}
