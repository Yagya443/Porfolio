import { useEffect, useRef, useState } from 'react';
import { JOURNEY } from '../data.js';
import { Rv, Nx } from '../ui.jsx';

export default function Journey() {
  const tl = useRef(null);
  const [p, setP] = useState(0);
  useEffect(() => {
    const f = () => {
      const r = tl.current.getBoundingClientRect();
      setP(Math.max(0, Math.min(100, ((innerHeight * 0.6 - r.top) / r.height) * 100)));
    };
    addEventListener('scroll', f, { passive: true });
    f();
    return () => removeEventListener('scroll', f);
  }, []);
  return (
    <section id="journey">
      <Rv as="h2">Journey</Rv>
      <Rv as="p" className="sub">
        Where I’ve led and contributed on campus.
      </Rv>
      <div className="tl" id="tl" ref={tl} style={{ '--p': p + '%' }}>
        {JOURNEY.map(([d, t, x]) => (
          <Rv className="tli" key={t}>
            <small>{d}</small>
            <h3>{t}</h3>
            <p>{x}</p>
          </Rv>
        ))}
      </div>
      <Nx to="contact">Last stop: let’s talk</Nx>
    </section>
  );
}
