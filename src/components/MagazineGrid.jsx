import React from 'react';
import MagazineCard from './MagazineCard';
import './Home.css';

export default function MagazineGrid({ magazines, title = 'Publication Archive', eyebrow = 'The Library' }) {
  return (
    <section id="magazines" className="grid-section" aria-labelledby="archive-heading">
      <div className="container">
        <div className="section-header">
          <div className="section-header-stack">
            <span className="eyebrow">{eyebrow}</span>
            <h2 id="archive-heading" className="section-title">{title}</h2>
          </div>
          <p className="section-lead">
            Browse every digitized annual edition of HARMONY and read cover to cover in the interactive viewer.
          </p>
        </div>

        <div className="magazine-grid">
          {magazines.map((mag, index) => (
            <MagazineCard
              key={mag.id}
              magazine={mag}
              editionIndex={index}
              totalEditions={magazines.length}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
