import { useEffect, useRef, useState } from 'react';
import { useApp } from '../ctx.js';
import { Ov } from '../ui.jsx';

const W = 320,
  H = 440;
const readBest = () => {
  try {
    return +localStorage.getItem('yv_best') || 0;
  } catch {
    return 0;
  }
};

// Streak Catcher: catch the yellow check-ins, dodge the pink skips.
export default function Game() {
  const { modal, setModal, award } = useApp();
  const on = modal === 'game';
  const cv = useRef(null),
    S = useRef({});
  const [info, setInfo] = useState({ sc: 0, lv: 3, best: readBest() });

  useEffect(() => {
    if (!on) return;
    const c = cv.current,
      g = c.getContext('2d'),
      s = S.current;
    c.width = W;
    c.height = H;
    let best = readBest();
    s.k = {};
    const upd = () => setInfo({ sc: s.sc, lv: s.lv, best });

    const loop = () => {
      if (!s.run) return;
      s.t++;
      if (s.t % Math.max(16, 48 - s.sc) === 0)
        s.it.push({
          x: 20 + Math.random() * (W - 40),
          y: -10,
          v: 2.2 + Math.min(s.sc / 12, 4.5) + Math.random(),
          bad: Math.random() < 0.3,
        });
      if (s.k.ArrowLeft) s.px -= 7;
      if (s.k.ArrowRight) s.px += 7;
      s.px = Math.max(30, Math.min(W - 30, s.px));
      s.it = s.it.filter((o) => {
        o.y += o.v;
        if (o.y > H - 38 && o.y < H - 14 && Math.abs(o.x - s.px) < 38) {
          if (o.bad) s.lv--;
          else s.sc++;
          upd();
          return false;
        }
        if (o.y > H) {
          if (!o.bad) {
            s.lv--;
            upd();
          }
          return false;
        }
        return true;
      });
      g.clearRect(0, 0, W, H);
      s.it.forEach((o) => {
        g.fillStyle = o.bad ? '#ff5c8a' : '#ffd23f';
        g.beginPath();
        g.roundRect(o.x - 11, o.y - 11, 22, 22, 5);
        g.fill();
        g.fillStyle = '#15123d';
        g.font = '800 15px sans-serif';
        g.textAlign = 'center';
        g.fillText(o.bad ? '\u00d7' : '\u2713', o.x, o.y + 5);
      });
      g.fillStyle = '#6ee7f9';
      g.beginPath();
      g.roundRect(s.px - 34, H - 30, 68, 14, 7);
      g.fill();
      if (s.lv <= 0) {
        s.run = false;
        if (s.sc >= 10) award('ace');
        if (s.sc > best) {
          best = s.sc;
          try {
            localStorage.setItem('yv_best', best);
          } catch {
            /* blocked */
          }
        }
        upd();
        g.fillStyle = 'rgba(10,8,40,.7)';
        g.fillRect(0, 0, W, H);
        g.fillStyle = '#fff';
        g.textAlign = 'center';
        g.font = '800 30px sans-serif';
        g.fillText('Streak: ' + s.sc, W / 2, H / 2 - 10);
        g.font = '16px sans-serif';
        g.fillText('Tap to keep it going', W / 2, H / 2 + 22);
        return;
      }
      s.raf = requestAnimationFrame(loop);
    };
    s.reset = () => {
      s.it = [];
      s.sc = 0;
      s.lv = 3;
      s.t = 0;
      s.px = W / 2;
      if (!s.run) {
        s.run = true;
        loop();
      }
      upd();
    };
    s.run = false;
    s.reset();
    award('gamer');

    const kd = (e) => {
      if (e.key.startsWith('Arrow')) {
        s.k[e.key] = 1;
        e.preventDefault();
      }
      if ((e.key === ' ' || e.key === 'Enter') && !s.run) s.reset();
    };
    const ku = (e) => {
      delete s.k[e.key];
    };
    addEventListener('keydown', kd);
    addEventListener('keyup', ku);
    return () => {
      s.run = false;
      cancelAnimationFrame(s.raf);
      removeEventListener('keydown', kd);
      removeEventListener('keyup', ku);
    };
  }, [on, award]);

  const point = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    S.current.px = ((e.clientX - r.left) / r.width) * W;
  };

  return (
    <Ov id="game" on={on} onClose={() => setModal(null)} label="Streak Catcher game">
      <div className="gh">
        <b>
          Streak {info.sc} Best {info.best}
        </b>
        <span style={{ color: 'var(--hot)' }}>{'\u2665'.repeat(Math.max(info.lv, 0))}</span>
        <button className="tb" onClick={() => setModal(null)}>
          Close
        </button>
      </div>
      <canvas
        id="gc"
        ref={cv}
        onPointerMove={point}
        onPointerDown={(e) => {
          point(e);
          if (!S.current.run) S.current.reset?.();
        }}
      />
      <p className="gn">
        Slide to catch the yellow check-ins. Dodge the pink skips. Missing a check-in costs a life.
        Use arrow keys or drag.
      </p>
    </Ov>
  );
}
