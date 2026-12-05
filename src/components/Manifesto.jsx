import { useEffect, useRef, useState } from 'react';
import { MANIFESTO } from '../data.js';

const WORDS = MANIFESTO.split(' ');

// Words light up as you scroll past.
export default function Manifesto() {
  const r = useRef(null);
  const [n, setN] = useState(0);
  useEffect(() => {
    const f = () => {
      const b = r.current.getBoundingClientRect();
      const pr = Math.max(
        0,
        Math.min(1, (innerHeight * 0.85 - b.top) / (b.height + innerHeight * 0.35))
      );
      setN(Math.round(pr * WORDS.length * 1.15));
    };
    addEventListener('scroll', f, { passive: true });
    addEventListener('resize', f);
    f();
    return () => {
      removeEventListener('scroll', f);
      removeEventListener('resize', f);
    };
  }, []);
  return (
    <section id="belief">
      <p className="mf" ref={r}>
        {WORDS.map((w, i) => (
          <span
            key={i}
            className={(/habits|data|delight/.test(w) ? 'hl ' : '') + (i < n ? 'on' : '')}
          >
            {w}{' '}
          </span>
        ))}
      </p>
    </section>
  );
}
