import React from 'react';
import { Link } from 'react-router-dom';
import MagazineHeader from './MagazineHeader';
import MagazineFooter from './MagazineFooter';
import './Home.css';

export default function About() {
  return (
    <div className="home-page">
      <MagazineHeader />
      <main id="main-content">
        <section className="page-masthead" aria-labelledby="about-page-title">
          <div className="container">
            <div className="fade-in">
              <span className="eyebrow">About the Publication</span>
              <h1 id="about-page-title" className="page-masthead-title">
                HARMONY &amp; GNDEC
              </h1>
              <p className="page-masthead-subtitle">
                Ideas, creativity, achievement, and the diverse voices shaping Guru Nanak Dev Engineering College, Ludhiana.
              </p>
            </div>
          </div>
        </section>

        <section className="about-photo-section" aria-label="Campus photograph">
          <div className="container">
            <figure className="hero-figure fade-in-delay-1">
              <div className="about-campus-frame">
                <img
                  src="/images/gndec-campus-wide.webp"
                  alt="Guru Nanak Dev Engineering College campus lawn, palm trees, fountain, and main building at dusk"
                  className="about-campus-image"
                  width="1413"
                  height="942"
                />
              </div>
              <figcaption className="editorial-caption">
                <span className="editorial-caption-label">Guru Nanak Dev Engineering College</span>
                <span>Gill Park, Gill Road, Ludhiana</span>
              </figcaption>
            </figure>
          </div>
        </section>

        <section className="editorial-intro-section" aria-labelledby="about-harmony-heading">
          <div className="container">
            <div className="editorial-split">
              <div>
                <span className="eyebrow">Editorial Philosophy</span>
                <h2 id="about-harmony-heading" className="editorial-pullquote">
                  A celebration of creativity, imagination and diverse student voices.
                </h2>
              </div>
              <div className="editorial-body">
                <p className="editorial-dropcap">
                  HARMONY is a celebration of creativity, imagination and the diverse voices of our student community. It brings together ideas, experiences, achievements and artistic expressions that reflect the vibrant spirit of our college.
                </p>
                <p>
                  As technology continues to evolve, HARMONY aims to preserve the importance of human creativity and original thought. Each edition is shaped by the dedication of students, contributors, the editorial team, creating a platform to inspire, connect and showcase the talent within our community.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="about-institution-section" aria-labelledby="about-college-heading">
          <div className="container">
            <div className="editorial-split">
              <div>
                <span className="eyebrow">Publishing Institution</span>
                <h2 id="about-college-heading" className="section-title section-title-spaced">
                  About the College
                </h2>
              </div>
              <div className="editorial-body">
                <p>
                  Guru Nanak Dev Engineering College (GNDEC), Ludhiana, is one of the oldest and most premier engineering institutions of northern India. The college has been playing a pivotal role in shaping the careers of young engineers and technologists since its inception. It continues to be a center of excellence, fostering a spirit of innovation, research, and holistic development among its students.
                </p>
                <div className="editorial-body-cta">
                  <Link to="/magazines" className="editorial-link">
                    Explore Published Editions <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="leadership-section" aria-labelledby="about-leadership-heading">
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
                <h2 id="about-leadership-heading" className="profile-name">Dr. Harpreet Kaur Grewal</h2>
                <p className="profile-designation">President – College Magazine</p>
                <div className="profile-meta">
                  <p className="profile-department">Head – Department of Applied Sciences</p>
                  <p className="profile-college">Guru Nanak Dev Engineering College, Ludhiana</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <MagazineFooter />
    </div>
  );
}
