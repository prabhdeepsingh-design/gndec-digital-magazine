import React from 'react';
import MagazineHeader from './MagazineHeader';
import MagazineFooter from './MagazineFooter';
import './DigitalTeam.css';

const TEAM_MEMBERS = [
  {
    name: 'Ishmeet Singh',
    image: '/images/ishmeet%20singh.webp',
    alt: 'Ishmeet Singh — Digital Team'
  },
  {
    name: 'Prabhdeep Singh',
    image: '/images/Prabhdeepsingh.webp',
    alt: 'Prabhdeep Singh — Digital Team'
  },
  {
    name: 'Armaanjot Singh',
    image: '/images/armaanjot.webp',
    alt: 'Armaanjot Singh — Digital Team'
  }
];

export default function DigitalTeam() {
  return (
    <div className="home-page">
      <MagazineHeader />
      <main id="main-content" className="digital-team-main">
        <section className="page-masthead" aria-labelledby="team-page-title">
          <div className="container">
            <div className="fade-in">
              <span className="eyebrow">Digital Publication</span>
              <h1 id="team-page-title" className="page-masthead-title">
                Digital Team
              </h1>
              <p className="page-masthead-subtitle">
                The team behind the digital experience of HARMONY.
              </p>
            </div>
          </div>
        </section>

        <section className="team-statements-section" aria-label="Team message and goal">
          <div className="container">
            <div className="team-statements-grid">
              <article className="team-statement">
                <span className="eyebrow">01 · Note</span>
                <h2 className="team-statement-title">Team’s Message</h2>
                <p className="team-statement-text">
                  Welcome to the digital home of HARMONY. We are proud to present the vibrant creativity, thoughtful articles and artistic expressions of our student community in an accessible, modern digital format. Our endeavor is to bring the timeless tradition of our college magazine to screens everywhere.
                </p>
              </article>

              <article className="team-statement">
                <span className="eyebrow">02 · Purpose</span>
                <h2 className="team-statement-title">Team’s Goal</h2>
                <p className="team-statement-text">
                  Our goal is simple: to make HARMONY accessible digitally, preserve student creativity for future generations and provide a clean, professional platform for the college magazine that reflects the excellence of Guru Nanak Dev Engineering College.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section className="digital-team-section" aria-labelledby="team-members-heading">
          <div className="container">
            <div className="section-header">
              <div className="section-header-stack">
                <span className="eyebrow">Contributors</span>
                <h2 id="team-members-heading" className="section-title">Members</h2>
              </div>
              <p className="section-lead">
                Guru Nanak Dev Engineering College, Ludhiana
              </p>
            </div>

            <div className="team-grid">
              {TEAM_MEMBERS.map((member, index) => (
                <article key={member.name} className="team-card">
                  <div className="team-card-index">
                    {String(index + 1).padStart(2, '0')}
                  </div>
                  <div className="team-image-wrapper">
                    <img
                      src={member.image}
                      alt={member.alt}
                      className="team-image"
                      width="800"
                      height="1000"
                      loading="lazy"
                    />
                  </div>
                  <h3 className="team-name">{member.name}</h3>
                </article>
              ))}
            </div>

            <p className="team-closing">
              Bringing HARMONY to the digital space.
            </p>
          </div>
        </section>
      </main>
      <MagazineFooter />
    </div>
  );
}
