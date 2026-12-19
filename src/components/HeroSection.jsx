import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

export default function HeroSection({ featured }) {
  return (
    <section className="hero-section" aria-label="HARMONY masthead">
      <div className="container">
        <div className="hero-meta-bar fade-in">
          <span>Guru Nanak Dev Engineering College, Ludhiana</span>
          <span className="hero-meta-hide-mobile">Annual College Magazine</span>
          {featured && (
            <span className="hero-meta-accent">Current Edition · {featured.year}</span>
          )}
        </div>

        <div className="hero-masthead fade-in-delay-1">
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
            <Link to="/#magazines" className="btn-secondary">
              Explore Archive
            </Link>
          </div>
        </div>

        <figure className="hero-figure fade-in-delay-2">
          <div className="hero-image-frame">
            <img
              src="/images/gndec-campus-wide.webp"
              alt="Guru Nanak Dev Engineering College campus lawn, palm trees, fountain, and main building at dusk"
              className="hero-campus-image"
              width="1413"
              height="942"
              fetchPriority="high"
            />
          </div>
          <figcaption className="editorial-caption">
            <span className="editorial-caption-label">Campus View</span>
            <span>Guru Nanak Dev Engineering College, Gill Park, Ludhiana</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
