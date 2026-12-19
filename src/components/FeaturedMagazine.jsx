import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

export default function FeaturedMagazine({ magazine, showArchiveLink = false }) {
  if (!magazine) return null;

  return (
    <section className="featured-section" aria-labelledby="featured-edition-heading">
      <div className="container">
        <div className="featured-spread">
          <Link
            to={magazine.path}
            className="featured-cover-link"
            aria-label={`Open ${magazine.title} flipbook`}
          >
            <div className="featured-cover-frame">
              <img
                src={magazine.coverImage}
                alt={`${magazine.title} Cover`}
                className="featured-image"
                width="1241"
                height="1754"
                loading="lazy"
              />
            </div>
          </Link>

          <div className="featured-info">
            <div className="featured-eyebrow-row">
              <span className="featured-rule" aria-hidden="true" />
              <span className="eyebrow">Current Edition · {magazine.year}</span>
            </div>

            <h2 id="featured-edition-heading" className="featured-title">
              {magazine.title}
            </h2>
            <p className="featured-subtitle">{magazine.subtitle}</p>
            <p className="featured-desc">{magazine.description}</p>

            <div className="featured-meta-grid">
              <div className="featured-meta-item">
                <span className="featured-meta-label">Year</span>
                <span className="featured-meta-value">{magazine.year}</span>
              </div>
              <div className="featured-meta-item">
                <span className="featured-meta-label">Length</span>
                <span className="featured-meta-value">{magazine.totalPages} Pages</span>
              </div>
              <div className="featured-meta-item">
                <span className="featured-meta-label">Format</span>
                <span className="featured-meta-value">Digital Reader</span>
              </div>
            </div>

            <div className="featured-actions">
              <Link to={magazine.path} className="btn-primary">
                Open Flipbook <span aria-hidden="true">→</span>
              </Link>
              {showArchiveLink && (
                <Link to="/magazines" className="editorial-link">
                  View Archive <span aria-hidden="true">→</span>
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
