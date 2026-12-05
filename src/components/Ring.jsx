import { useEffect, useState } from 'react';
import { useApp } from '../ctx.js';
import { RING_SECTIONS, EMAIL } from '../data.js';

const NAMES = {
  about: 'About',
  skills: 'Toolbox',
  projects: 'Projects',
  journey: 'Journey',
  contact: 'Contact',
};

// Fills as the visitor explores sections; completing it unlocks a badge and a thank-you card.
export default function Ring() {
  const { setModal, award } = useApp();
  const [seen, setSeen] = useState([]);
  const [tip, setTip] = useState(false);
  const [done, setDone] = useState(false);
  const [unlock, setUnlock] = useState(false);

  useEffect(() => {
    const io = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (e.isIntersecting) setSeen((s) => (s.includes(e.target.id) ? s : [...s, e.target.id]));
        }),
      { threshold: 0.35 }
    );
    RING_SECTIONS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (seen.length !== RING_SECTIONS.length) return;
    setDone(true);
    award('explorer');
    const a = setTimeout(() => setUnlock(true), 700);
    const b = setTimeout(() => setUnlock(false), 9000);
    const cs = ['#ff5c8a', '#ffd23f', '#6ee7f9', '#a78bfa'];
    for (let i = 0; i < 70; i++) {
      const d = document.createElement('i');
      d.style.cssText =
        'position:fixed;z-index:70;width:12px;height:12px;border-radius:3px;pointer-events:none;right:50px;bottom:50px;background:' +
        cs[i % 4];
      document.body.appendChild(d);
      const ang = Math.random() * Math.PI,
        r = 200 + Math.random() * 500;
      d.animate(
        [
          { transform: 'none', opacity: 1 },
          {
            transform: `translate(${-Math.cos(ang) * r}px,${-Math.sin(ang) * r}px) rotate(${Math.random() * 720}deg)`,
            opacity: 0,
          },
        ],
        { duration: 1400 + Math.random() * 800, easing: 'cubic-bezier(.1,.8,.3,1)' }
      ).onfinish = () => d.remove();
    }
    return () => {
      clearTimeout(a);
      clearTimeout(b);
    };
  }, [seen.length, award]);

  return (
    <>
      <button
        id="ring"
        className={done ? 'done' : ''}
        aria-label="Your exploration streak"
        onClick={() => setModal('shelf')}
        onMouseEnter={() => setTip(true)}
        onMouseLeave={() => setTip(false)}
      >
        <svg viewBox="0 0 44 44" width="64" height="64">
          <circle className="bg" cx="22" cy="22" r="18" />
          <circle
            className="fg"
            cx="22"
            cy="22"
            r="18"
            style={{ strokeDashoffset: 113.1 * (1 - seen.length / RING_SECTIONS.length) }}
          />
        </svg>
        <span id="rc">
          {seen.length}/{RING_SECTIONS.length}
        </span>
      </button>
      <div id="tip" className={tip ? 'on' : ''} role="status">
        {RING_SECTIONS.map((id) => (
          <div key={id}>
            {seen.includes(id) ? '✓ ' : '○ '}
            {NAMES[id]}
          </div>
        ))}
      </div>
      <div id="unlock" className={unlock ? 'on' : ''} role="dialog" aria-label="Streak complete">
        <h3>Streak complete!</h3>
        <p>
          You explored all 5 sections. That’s exactly the consistency I bring to every project.
          Let’s build something together.
        </p>
        <a className="btn p" href={'mailto:' + EMAIL}>
          Say hi
        </a>
      </div>
    </>
  );
}
