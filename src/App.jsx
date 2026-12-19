import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useParams, useLocation, Link } from 'react-router-dom';
import MagazineViewer from './components/MagazineViewer';
import MagazineHeader from './components/MagazineHeader';
import MagazineFooter from './components/MagazineFooter';
import Home from './components/Home';
import About from './components/About';
import Magazines from './components/Magazines';
import DigitalTeam from './components/DigitalTeam';
import { magazines } from './data/magazines';
import './App.css';

function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const targetId = hash.slice(1);
      const timer = setTimeout(() => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 60);
      return () => clearTimeout(timer);
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, hash]);

  return null;
}

function NotFoundView({ title, message }) {
  return (
    <div className="home-page">
      <MagazineHeader />
      <main id="main-content" className="not-found-container">
        <span className="not-found-eyebrow">Error 404</span>
        <h1>{title}</h1>
        <p>{message}</p>
        <div className="not-found-actions">
          <Link to="/magazines" className="btn-primary">Browse Archive</Link>
          <Link to="/" className="btn-secondary">Return Home</Link>
        </div>
      </main>
      <MagazineFooter />
    </div>
  );
}

function MagazineWrapper() {
  const { id } = useParams();
  const magazine = magazines.find(m => m.id === id);

  if (!magazine) {
    return (
      <NotFoundView
        title="Edition Not Found"
        message="The publication you are looking for does not exist or may have been moved from the archive."
      />
    );
  }

  return <MagazineViewer magazine={magazine} />;
}

function App() {
  return (
    <BrowserRouter>
      <ScrollManager />
      <div className="App">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/magazines" element={<Magazines />} />
          <Route path="/digital-team" element={<DigitalTeam />} />
          <Route path="/magazine/:id" element={<MagazineWrapper />} />
          <Route
            path="*"
            element={
              <NotFoundView
                title="Page Not Found"
                message="The page you requested could not be found in the HARMONY digital publication."
              />
            }
          />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
