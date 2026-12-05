import { useEffect, useState } from 'react';
import { useApp } from '../ctx.js';

const LINKS = [
  ['about', 'About'],
  ['skills', 'Skills'],
  ['projects', 'Projects'],
  ['design', 'System design'],
  ['journey', 'Journey'],
  ['contact', 'Contact'],
];

export default function Nav() {
  const { setModal, toggleTheme } = useApp();
  const [p, setP] = useState(0);
  useEffect(() => {
    const f = () => {
      const h = document.documentElement;
      setP((scrollY / (h.scrollHeight - innerHeight || 1)) * 100);
    };
    addEventListener('scroll', f, { passive: true });
    f();
    return () => removeEventListener('scroll', f);
  }, []);
  return (
    <>
      <div id="bar" style={{ width: p + '%' }} />
      <nav>
        <b>YV</b>
        <div>
          {LINKS.map(([id, t]) => (
            <a key={id} href={'#' + id}>
              {t}
            </a>
          ))}
          <button className="tb" aria-label="Open terminal" onClick={() => setModal('term')}>
            &gt;_
          </button>
          <button className="tb" aria-label="Open quick menu" onClick={() => setModal('palette')}>
            Menu
          </button>
          <button className="tb" onClick={() => setModal('game')}>
            Play
          </button>
          <button id="theme" aria-label="Switch light and dark theme" onClick={toggleTheme}>
            Theme
          </button>
        </div>
      </nav>
    </>
  );
}
