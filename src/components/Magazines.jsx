import React from 'react';
import MagazineHeader from './MagazineHeader';
import FeaturedMagazine from './FeaturedMagazine';
import MagazineGrid from './MagazineGrid';
import MagazineFooter from './MagazineFooter';
import { magazines } from '../data/magazines';
import './Home.css';

export default function Magazines() {
  const featured = magazines.find(m => m.featured) || magazines[0];
  const published = magazines.filter(m => !m.comingSoon && typeof m.totalPages === 'number');
  const totalDigitizedPages = published.reduce((sum, m) => sum + m.totalPages, 0);

  return (
    <div className="home-page">
      <MagazineHeader />
      <main id="main-content">
        <section className="page-masthead" aria-labelledby="magazines-page-title">
          <div className="container">
            <div className="page-masthead-grid fade-in">
              <div>
                <span className="eyebrow">Publication Archive</span>
                <h1 id="magazines-page-title" className="page-masthead-title">
                  Annual Editions
                </h1>
                <p className="page-masthead-subtitle">
                  Explore the complete digital library of HARMONY — Guru Nanak Dev Engineering College’s annual publication.
                </p>
              </div>
              <div className="page-masthead-stats">
                <div className="masthead-stat">
                  <span className="masthead-stat-value">{published.length}</span>
                  <span className="masthead-stat-label">Editions</span>
                </div>
                <div className="masthead-stat">
                  <span className="masthead-stat-value">{totalDigitizedPages}</span>
                  <span className="masthead-stat-label">Pages</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <FeaturedMagazine magazine={featured} />

        <MagazineGrid
          magazines={magazines}
          eyebrow="Complete Library"
          title="All Editions"
        />

        <section className="archive-note-section" aria-label="Reading experience note">
          <div className="container">
            <div className="archive-note-grid">
              <div>
                <span className="eyebrow">Digital Reader</span>
                <h2 className="archive-note-title">Built for Reading</h2>
              </div>
              <p className="archive-note-text">
                Every edition opens in an interactive flipbook reader supporting two-page desktop spreads, single-page mobile reading, pinch-to-zoom, page jumping, keyboard arrow navigation, and fullscreen viewing.
              </p>
            </div>
          </div>
        </section>
      </main>
      <MagazineFooter />
    </div>
  );
}
