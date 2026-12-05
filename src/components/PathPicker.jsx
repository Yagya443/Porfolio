import { useState } from 'react';
import { useApp } from '../ctx.js';
import { PATHS } from '../data.js';
import { Rv, Nx, go } from '../ui.jsx';

export default function PathPicker() {
  const { setModal, award } = useApp();
  const [k, setK] = useState(null);
  const d = k && PATHS[k];
  const pick = (name) => {
    setK(name);
    award('path');
  };
  const run = (id) => (id === 'chat' ? setModal('chat') : go(id));
  return (
    <section id="path">
      <Rv as="h2">Who’s visiting?</Rv>
      <Rv as="p" className="sub">
        Pick one and I’ll show you the fastest route through this page.
      </Rv>
      <Rv className="chips">
        {Object.keys(PATHS).map((name) => (
          <button key={name} className="chip" aria-pressed={k === name} onClick={() => pick(name)}>
            {name}
          </button>
        ))}
      </Rv>
      <div className="pp" aria-live="polite">
        {d ? (
          <div key={k}>
            <h3>{d.t}</h3>
            <ul>
              {d.li.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
            <div className="cta">
              {d.btn.map(([t, id]) => (
                <button key={t} className="btn" onClick={() => run(id)}>
                  {t}
                </button>
              ))}
            </div>
          </div>
        ) : (
          'Pick one above and I will show you the fastest route.'
        )}
      </div>
      <Nx to="skills">Next: the toolbox</Nx>
    </section>
  );
}
