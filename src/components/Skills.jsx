import { useState } from 'react';
import { SKILLS } from '../data.js';
import { Rv, Nx } from '../ui.jsx';

export default function Skills() {
  const [active, setActive] = useState(null);
  return (
    <section id="skills">
      <Rv as="h2">Toolbox</Rv>
      <Rv as="p" className="sub">
        Tap a category to light up what I use.
      </Rv>
      <Rv className="chips">
        {Object.keys(SKILLS).map((k) => (
          <button
            key={k}
            className="chip"
            aria-pressed={active === k}
            onClick={() => setActive((a) => (a === k ? null : k))}
          >
            {k}
          </button>
        ))}
      </Rv>
      <Rv className="skills">
        {Object.entries(SKILLS).flatMap(([k, v]) =>
          v.map((s) => (
            <span key={k + s} className={'sk' + (active && active !== k ? ' off' : '')}>
              {s}
            </span>
          ))
        )}
      </Rv>
      <Nx to="projects">Next: what I built with it</Nx>
    </section>
  );
}
