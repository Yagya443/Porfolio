import { useEffect, useRef, useState } from 'react';
import { Rv, Nx } from '../ui.jsx';

function Counter({ n, d = 0 }) {
  const r = useRef(null);
  const [v, setV] = useState(0);
  useEffect(() => {
    let raf;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        const st = performance.now();
        const f = (now) => {
          const k = Math.min((now - st) / 1200, 1);
          setV(n * (1 - Math.pow(1 - k, 3)));
          if (k < 1) raf = requestAnimationFrame(f);
        };
        raf = requestAnimationFrame(f);
      },
      { threshold: 0.2 }
    );
    io.observe(r.current);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [n]);
  return <b ref={r}>{d ? v.toFixed(d) : Math.round(v)}</b>;
}

export default function About() {
  return (
    <section id="about">
      <div className="about">
        <Rv>
          <h2>Consistent by design.</h2>
          <p className="sub" style={{ maxWidth: 'none' }}>
            I’m a second-year BE Computer Engineering student at Thakur College of Engineering,
            Kandivali East. I like the full journey of a product: designing the screen in Figma,
            building the API, and shipping it live. I solve DSA problems for fun, help run a coding
            club’s research team, and volunteer with EWT to support underprivileged students in
            Mumbai.
          </p>
        </Rv>
        <Rv className="stats">
          <div className="stat">
            <Counter n={9.45} d={2} />
            <span>CGPI till Sem IV</span>
          </div>
          <div className="stat">
            <Counter n={3} />
            <span>Full-stack apps shipped</span>
          </div>
          <div className="stat">
            <Counter n={3} />
            <span>Leadership roles</span>
          </div>
          <div className="stat">
            <Counter n={2028} />
            <span>Graduating</span>
          </div>
        </Rv>
      </div>
      <Nx to="path">Next: find the fastest route for you</Nx>
    </section>
  );
}
