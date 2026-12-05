import { useState, useEffect, useCallback, useRef } from 'react';
import { Ctx } from './ctx.js';
import { BADGES, EMAIL } from './data.js';
import Nav from './components/Nav.jsx';
import Hero from './components/Hero.jsx';
import Manifesto from './components/Manifesto.jsx';
import About from './components/About.jsx';
import PathPicker from './components/PathPicker.jsx';
import Skills from './components/Skills.jsx';
import Projects from './components/Projects.jsx';
import SystemDesign from './components/SystemDesign.jsx';
import Journey from './components/Journey.jsx';
import Contact from './components/Contact.jsx';
import Ring from './components/Ring.jsx';
import Palette from './components/Palette.jsx';
import Game from './components/Game.jsx';
import Chat from './components/Chat.jsx';
import Terminal from './components/Terminal.jsx';
import Shelf from './components/Shelf.jsx';

const load = () => {
  try {
    return JSON.parse(localStorage.getItem('yv_badges') || '{}');
  } catch {
    return {};
  }
};

export default function App() {
  const [modal, setModal] = useState(null); // 'palette' | 'game' | 'chat' | 'term' | 'shelf' | null
  const [toast, setToast] = useState('');
  const [got, setGot] = useState(load);
  const gotRef = useRef(got);
  const timer = useRef();

  const say = useCallback((m) => {
    setToast(m);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setToast(''), 2200);
  }, []);

  const award = useCallback(
    (id) => {
      const b = BADGES.find((x) => x[0] === id);
      if (!b || gotRef.current[id]) return;
      const next = { ...gotRef.current, [id]: 1 };
      gotRef.current = next;
      setGot(next);
      try {
        localStorage.setItem('yv_badges', JSON.stringify(next));
      } catch {
        /* storage blocked */
      }
      say(
        'Badge unlocked: ' +
          b[1] +
          (Object.keys(next).length === 1 ? '. Tap the ring to see them all' : '')
      );
    },
    [say]
  );

  const toggleTheme = useCallback(() => {
    const root = document.documentElement;
    const dark = matchMedia('(prefers-color-scheme: dark)').matches;
    const cur = root.dataset.theme || (dark ? 'dark' : 'light');
    root.dataset.theme = cur === 'dark' ? 'light' : 'dark';
  }, []);

  const copyEmail = useCallback(() => {
    try {
      navigator.clipboard.writeText(EMAIL);
      say('Email copied');
    } catch {
      /* clipboard blocked */
    }
  }, [say]);

  // Global keys: Ctrl/Cmd+K menu, ` terminal, Esc closes.
  useEffect(() => {
    const kd = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setModal('palette');
      } else if (e.key === '`' && !/INPUT|TEXTAREA/.test(document.activeElement.tagName)) {
        e.preventDefault();
        setModal('term');
      } else if (e.key === 'Escape') setModal(null);
    };
    addEventListener('keydown', kd);
    return () => removeEventListener('keydown', kd);
  }, []);

  // Cursor spotlight
  useEffect(() => {
    const mv = (e) => {
      const s = document.documentElement.style;
      s.setProperty('--mx', e.clientX + 'px');
      s.setProperty('--my', e.clientY + 'px');
    };
    addEventListener('pointermove', mv, { passive: true });
    return () => removeEventListener('pointermove', mv);
  }, []);

  // Time-on-page badges
  useEffect(() => {
    const a = setTimeout(() => award('patient'), 60000);
    const b = setTimeout(() => award('devoted'), 180000);
    return () => {
      clearTimeout(a);
      clearTimeout(b);
    };
  }, [award]);

  const value = { modal, setModal, say, award, got, toggleTheme, copyEmail };

  return (
    <Ctx.Provider value={value}>
      <Nav />
      <Hero />
      <Manifesto />
      <About />
      <PathPicker />
      <Skills />
      <Projects />
      <SystemDesign />
      <Journey />
      <Contact />
      <footer>Designed and built by Yagna Vyas</footer>
      <Ring />
      <Palette />
      <Game />
      <Chat />
      <Terminal />
      <Shelf />
      <div id="toast" className={toast ? 'on' : ''} role="status">
        {toast}
      </div>
    </Ctx.Provider>
  );
}
