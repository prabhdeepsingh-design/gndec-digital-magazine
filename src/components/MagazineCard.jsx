import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

export default function MagazineCard({ magazine, editionIndex, totalEditions }) {
  const isComingSoon = magazine.comingSoon;
  const issueNumber =
    typeof editionIndex === 'number' && typeof totalEditions === 'number'
      ? String(totalEditions - editionIndex).padStart(2, '0')
      : null;

  return (
    <article className={`magazine-card ${isComingSoon ? 'coming-soon' : ''}`}>
      <div className="card-meta-top">
        <span>{issueNumber ? `Vol. ${issueNumber} · ${magazine.year}` : magazine.year}</span>
        {magazine.featured ? (
          <span className="card-badge-current">Current</span>
        ) : (
          <span>{magazine.totalPages} Pages</span>
        )}
      </div>

      {isComingSoon ? (
        <div className="card-image-wrapper">
          <img
            src={magazine.coverImage}
            alt={`${magazine.title} Cover`}
            className="card-image blurred-cover"
            width="1241"
            height="1754"
            loading="lazy"
          />
          <div className="coming-soon-overlay">
            <span className="coming-soon-badge">Coming Soon</span>
          </div>
        </div>
      ) : (
        <Link to={magazine.path} className="card-image-link" tabIndex={-1} aria-hidden="true">
          <div className="card-image-wrapper">
            <img
              src={magazine.coverImage}
              alt={`${magazine.title} Cover`}
              className="card-image"
              width="1241"
              height="1754"
              loading="lazy"
            />
          </div>
        </Link>
      )}

      <div className="card-content">
        <h3 className="card-title">
          {isComingSoon ? (
            magazine.title
          ) : (
            <Link to={magazine.path}>{magazine.title}</Link>
          )}
        </h3>
        <p className="card-year">
          {magazine.subtitle} · {magazine.totalPages} Pages
        </p>

        <div className="card-action-row">
          {isComingSoon ? (
            <span className="card-status-upcoming">Forthcoming Edition</span>
          ) : (
            <Link to={magazine.path} className="editorial-link">
              Read Edition <span aria-hidden="true">→</span>
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}
