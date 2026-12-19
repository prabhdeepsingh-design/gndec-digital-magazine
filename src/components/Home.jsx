import React from 'react';
import { Link } from 'react-router-dom';
import MagazineHeader from './MagazineHeader';
import HeroSection from './HeroSection';
import FeaturedMagazine from './FeaturedMagazine';
import MagazineGrid from './MagazineGrid';
import MagazineFooter from './MagazineFooter';
import { magazines } from '../data/magazines';
import './Home.css';

const PILLARS = [
  {
    number: '01',
    title: 'Ideas',
    description: 'Original perspectives, thoughtful essays, and reflections from the GNDEC student community.'
  },
  {
    number: '02',
    title: 'Creativity',
    description: 'Imagination brought to life through visual art, photography, literary writing, and design.'
  },
  {
    number: '03',
    title: 'Achievement',
    description: 'Milestones, accomplishments, and campus moments that define each academic year.'
  },
  {
    number: '04',
    title: 'Expression',
    description: 'A lasting platform preserving diverse student voices and human creativity in print and digital form.'
  }
];

export default function Home() {
  const featured = magazines.find(m => m.featured) || magazines[0];

  return (
    <div className="home-page">
      <MagazineHeader />
      <main id="main-content">
        <HeroSection featured={featured} />

        <FeaturedMagazine magazine={featured} showArchiveLink />

        <section className="editorial-intro-section" aria-labelledby="editorial-note-heading">
          <div className="container">
            <div className="editorial-split">
              <div>
                <span className="eyebrow">About HARMONY</span>
                <p id="editorial-note-heading" className="editorial-pullquote">
                  Preserving the importance of human creativity and original thought.
                </p>
              </div>
              <div className="editorial-body">
                <p className="editorial-dropcap">
                  HARMONY is a celebration of creativity, imagination and the diverse voices of our student community. It brings together ideas, experiences, achievements and artistic expressions that reflect the vibrant spirit of our college.
                </p>
                <p>
                  As technology continues to evolve, HARMONY aims to preserve the importance of human creativity and original thought. Each edition is shaped by the dedication of students, contributors, the editorial team, creating a platform to inspire, connect and showcase the talent within our community.
                </p>
                <div className="editorial-body-cta">
                  <Link to="/about" className="editorial-link">
                    More About the Publication <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="pillars-section" aria-label="Editorial pillars">
          <div className="container">
            <div className="pillars-grid">
              {PILLARS.map((pillar) => (
                <div key={pillar.number} className="pillar-item">
                  <span className="pillar-number">{pillar.number}</span>
                  <h3 className="pillar-title">{pillar.title}</h3>
                  <p className="pillar-desc">{pillar.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="leadership-section" aria-labelledby="leadership-heading">
          <div className="container">
            <div className="leadership-layout">
              <div className="profile-image-frame">
                <img
                  src="/images/chief-editor.webp"
                  alt="Dr. Harpreet Kaur Grewal, President of the College Magazine"
                  className="profile-image"
                  width="800"
                  height="609"
                  loading="lazy"
                />
              </div>
              <div className="profile-details">
                <span className="eyebrow">Editorial Leadership</span>
                <h2 id="leadership-heading" className="profile-name">Dr. Harpreet Kaur Grewal</h2>
                <p className="profile-designation">President – College Magazine</p>
                <div className="profile-meta">
                  <p className="profile-department">Head – Department of Applied Sciences</p>
                  <p className="profile-college">Guru Nanak Dev Engineering College, Ludhiana</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <MagazineGrid magazines={magazines} />
      </main>
      <MagazineFooter />
    </div>
  );
}
