import { useEffect, useRef, useState } from 'react';
import { useApp } from '../ctx.js';
import { ROLES } from '../data.js';

function useTyped() {
  const [t, setT] = useState('');
  useEffect(() => {
    let ri = 0,
      ci = 0,
      del = false,
      id;
    const tick = () => {
      const w = ROLES[ri];
      setT(w.slice(0, ci));
      if (!del && ci++ === w.length) {
        del = true;
        id = setTimeout(tick, 1400);
        return;
      }
      if (del && --ci === 0) {
        del = false;
        ri = (ri + 1) % ROLES.length;
      }
      id = setTimeout(tick, del ? 35 : 70);
    };
    tick();
    return () => clearTimeout(id);
  }, []);
  return t;
}

export default function Hero() {
  const { setModal } = useApp();
  const typed = useTyped();
  const hero = useRef(null),
    cv = useRef(null),
    slot = useRef(null);

  // Pixel name: squares fly in, form the name, and spring away from the cursor.
  useEffect(() => {
    const c = cv.current,
      g = c.getContext('2d'),
      h0 = hero.current,
      sl = slot.current;
    const R = matchMedia('(prefers-reduced-motion:reduce)').matches;
    let P = [],
      w = 0,
      h = 0,
      col = ['#ff5c8a', '#ffd23f'],
      fr = 0,
      raf;
    const m = { x: -999, y: -999 };

    const build = () => {
      const r = c.getBoundingClientRect(),
        d = devicePixelRatio || 1;
      w = Math.floor(r.width);
      h = Math.floor(r.height);
      c.width = w * d;
      c.height = h * d;
      g.setTransform(d, 0, 0, d, 0, 0);
      const o = document.createElement('canvas');
      o.width = w;
      o.height = h;
      const x = o.getContext('2d'),
        sm = w < 700,
        L = sm ? ['YAGNA', 'VYAS'] : ['YAGNA VYAS'];
      const av = sl.offsetHeight,
        sw = sl.offsetWidth,
        sx = sl.offsetLeft,
        cy = sl.offsetTop + av / 2;
      x.font = "800 100px 'Bricolage Grotesque',sans-serif";
      const fs = Math.min(
        (100 * sw * 0.98) / Math.max(...L.map((t) => x.measureText(t).width)),
        (av * 0.95) / (L.length * 0.9)
      );
      x.font = `800 ${fs}px 'Bricolage Grotesque',sans-serif`;
      x.textAlign = 'left';
      x.textBaseline = 'middle';
      x.fillStyle = '#000';
      L.forEach((t, i) => x.fillText(t, sx, cy + (i - (L.length - 1) / 2) * fs));
      const st = sm ? 7 : 9,
        im = x.getImageData(0, 0, w, h).data;
      P = [];
      for (let y = 0; y < h; y += st)
        for (let a = 0; a < w; a += st)
          if (im[(y * w + a) * 4 + 3] > 128)
            P.push({
              hx: a,
              hy: y,
              x: R ? a : Math.random() * w,
              y: R ? y : -50 - Math.random() * h,
              vx: 0,
              vy: 0,
              s: st - 2,
              k: Math.random() < 0.35 ? 1 : 0,
            });
    };
    const start = () => document.fonts.load("800 100px 'Bricolage Grotesque'").then(build, build);
    start();

    const move = (e) => {
      const r = c.getBoundingClientRect();
      m.x = e.clientX - r.left;
      m.y = e.clientY - r.top;
    };
    const leave = () => {
      m.x = m.y = -999;
    };
    const down = () =>
      P.forEach((p) => {
        p.vx += (Math.random() - 0.5) * 40;
        p.vy += (Math.random() - 0.5) * 40;
      });
    h0.addEventListener('pointermove', move);
    h0.addEventListener('pointerleave', leave);
    h0.addEventListener('pointerdown', down);
    addEventListener('resize', build);

    const loop = () => {
      if (fr++ % 30 === 0) {
        const s = getComputedStyle(document.documentElement);
        col = [s.getPropertyValue('--hot').trim(), s.getPropertyValue('--sun').trim()];
      }
      g.clearRect(0, 0, w, h);
      for (const p of P) {
        const dx = p.x - m.x,
          dy = p.y - m.y,
          d = Math.hypot(dx, dy);
        if (d < 110) {
          const f = ((110 - d) / 110) * 6;
          p.vx += (dx / d) * f;
          p.vy += (dy / d) * f;
        }
        p.vx += (p.hx - p.x) * 0.055;
        p.vy += (p.hy - p.y) * 0.055;
        p.vx *= 0.84;
        p.vy *= 0.84;
        p.x += p.vx;
        p.y += p.vy;
        g.fillStyle = col[p.k];
        g.beginPath();
        g.roundRect(p.x, p.y, p.s, p.s, 2);
        g.fill();
      }
      raf = requestAnimationFrame(loop);
    };
    loop();

    return () => {
      cancelAnimationFrame(raf);
      h0.removeEventListener('pointermove', move);
      h0.removeEventListener('pointerleave', leave);
      h0.removeEventListener('pointerdown', down);
      removeEventListener('resize', build);
    };
  }, []);

  return (
    <header id="hero" ref={hero}>
      <canvas id="grid" ref={cv} aria-hidden="true" />
      <p className="hi" id="hi">
        Hi, I’m
      </p>
      <div className="nameslot" id="slot" ref={slot} />
      <div className="hero-in">
        <div className="badge">
          <i />
          Open to internships · Mumbai, India
        </div>
        <h1>Yagna Vyas</h1>
        <p className="role">
          I build <i>{typed}</i>
        </p>
        <p className="tag">
          Computer Engineering student in Mumbai who turns ideas into full-stack apps people use
          every day: habit trackers, AI trip planners and money managers.
        </p>
        <div className="cta">
          <a className="btn p" href="#projects">
            See my work
          </a>
          <button
            className="btn"
            onClick={() => setModal('chat')}
            style={{
              background: 'none',
              color: 'var(--ink)',
              font: 'inherit',
              fontWeight: 500,
              cursor: 'pointer',
            }}
          >
            Ask me anything
          </button>
          <a className="btn" href="#contact">
            Let’s talk
          </a>
        </div>
        <div className="facts">
          <span>
            <b>9.45</b> CGPI
          </span>
          <span>
            <b>3</b> full-stack apps
          </span>
          <span>
            MERN + <b>AI</b>
          </span>
          <span>DSA &amp; System Design</span>
        </div>
      </div>
      <a className="scue" href="#about" aria-label="Scroll to About">
        Scroll
      </a>
      <p className="hint">
        Push the letters with your cursor. Click to scatter them. Press Ctrl+K for shortcuts, or `
        for the terminal.
      </p>
    </header>
  );
}
