import { useEffect, useRef, useState } from 'react';
import { useApp } from '../ctx.js';
import { FLOW, CACHE_HIT, CONCEPTS } from '../data.js';
import { Rv, Nx } from '../ui.jsx';

const NODES = [
  ['Browser', 'React + TanStack Query'],
  ['API server', 'Express + JWT'],
  ['Database', 'MongoDB'],
];

export default function SystemDesign() {
  const { setModal, award } = useApp();
  const [lit, setLit] = useState(-1);
  const [log, setLog] = useState(
    'Press the button and follow the request. Send it twice to see caching.'
  );
  const cached = useRef(false),
    busy = useRef(false),
    tm = useRef();
  useEffect(() => () => clearTimeout(tm.current), []);

  const step = (list, i = 0) => {
    if (i >= list.length) {
      setLit(-1);
      busy.current = false;
      return;
    }
    setLit(list[i][0]);
    setLog(list[i][1]);
    tm.current = setTimeout(() => step(list, i + 1), 1600);
  };
  const send = () => {
    if (busy.current) return;
    busy.current = true;
    if (cached.current) {
      award('cache');
      step([[0, CACHE_HIT]]);
    } else {
      cached.current = true;
      step(FLOW);
    }
  };
  const clear = () => {
    cached.current = false;
    setLog('Cache cleared. The next request goes all the way to the database.');
  };

  return (
    <section id="design">
      <Rv as="h2">System design, live</Rv>
      <Rv as="p" className="sub">
        Send a request through the architecture my projects use, then see which system design ideas
        power this very page.
      </Rv>
      <Rv className="arch">
        {NODES.map(([t, s], i) => (
          <span key={t} style={{ display: 'contents' }}>
            <div className={'nd' + (lit === i ? ' on' : '')}>
              {t}
              <small>{s}</small>
            </div>
            {i < 2 && <i className="ar" />}
          </span>
        ))}
      </Rv>
      <Rv className="ctl">
        <button className="btn p" onClick={send}>
          Send a request
        </button>
        <button className="btn" onClick={clear}>
          Clear cache
        </button>
        <p id="log" aria-live="polite">
          {log}
        </p>
      </Rv>
      <div className="cards">
        {CONCEPTS.map(([t, d, u, b, act]) => (
          <div className="cd" key={t}>
            <h3>{t}</h3>
            <p>{d}</p>
            <small>{u}</small>
            {b && (
              <button className="tb" onClick={() => setModal(act)}>
                {b}
              </button>
            )}
          </div>
        ))}
      </div>
      <Nx to="journey">Next: the people side</Nx>
    </section>
  );
}
