import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

export default function MagazineCard({ magazine }) {
  const isComingSoon = magazine.comingSoon;

  return (
    <div className={`magazine-card ${isComingSoon ? 'coming-soon' : ''}`}>
      {isComingSoon ? (
        <div className="card-image-wrapper">
          <img 
            src={magazine.coverImage} 
            alt={`${magazine.title} Cover`} 
            className="card-image blurred-cover" 
            loading="lazy" 
          />
          <div className="coming-soon-overlay">
            <span className="coming-soon-badge">COMING SOON</span>
          </div>
        </div>
      ) : (
        <Link to={magazine.path} className="card-image-link" tabIndex={-1} aria-hidden="true">
          <div className="card-image-wrapper">
            <img 
              src={magazine.coverImage} 
              alt={`${magazine.title} Cover`} 
              className="card-image" 
              loading="lazy" 
            />
          </div>
        </Link>
      )}
      <div className="card-content">
        <h4 className="card-title">
          {isComingSoon ? (
            magazine.title
          ) : (
            <Link to={magazine.path} style={{ color: 'inherit', textDecoration: 'none' }}>
              {magazine.title}
            </Link>
          )}
        </h4>
        <p className="card-year">{magazine.year} • {magazine.totalPages} Pages</p>
        {isComingSoon ? (
          <span className="btn-secondary card-btn coming-soon-btn">Coming Soon</span>
        ) : (
          <Link to={magazine.path} className="btn-secondary card-btn">Read Now</Link>
        )}
      </div>
    </div>
  );
}
