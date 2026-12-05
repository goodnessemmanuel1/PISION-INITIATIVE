import { useEffect } from 'react';
import { TITLES } from './data/content.js';
import { useHashRoute, usePlatform } from './lib/hooks.js';
import { Header, Footer } from './components/Layout.jsx';
import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import Programmes from './pages/Programmes.jsx';
import Schools from './pages/Schools.jsx';
import Board from './pages/Board.jsx';
import Resources from './pages/Resources.jsx';
import Faq from './pages/Faq.jsx';
import Contact from './pages/Contact.jsx';

const PAGES = { home: Home, about: About, programmes: Programmes, schools: Schools, board: Board, resources: Resources, faq: Faq, contact: Contact };

export default function App() {
  const route = useHashRoute();
  const platform = usePlatform();
  const Page = PAGES[route];

  useEffect(() => {
    document.title = route === 'home' ? 'PISHON Initiative' : `${TITLES[route]} · PISHON`;
  }, [route]);

  return (
    <>
      <a className="skip" href="#main" onClick={(e) => { e.preventDefault(); document.getElementById('main')?.focus(); }}>Skip to content</a>
      <Header route={route} />
      <main id="main" tabIndex={-1} style={{ outline: 'none' }}><Page platform={platform} /></main>
      <Footer />
    </>
  );
}
