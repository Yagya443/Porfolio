import { useEffect, useRef, useState } from 'react';
import { useApp } from '../ctx.js';
import { QA, QA_FALLBACK, CHAT_CHIPS } from '../data.js';
import { Ov } from '../ui.jsx';

// A keyword router over resume facts. No AI or backend involved.
export default function Chat() {
  const { modal, setModal, award } = useApp();
  const on = modal === 'chat';
  const [msgs, setMsgs] = useState([
    { t: 'Hi, I am Yagna. Ask me anything about my work, or tap a suggestion.' },
  ]);
  const [typing, setTyping] = useState(false);
  const [v, setV] = useState('');
  const box = useRef(null),
    inp = useRef(null),
    timers = useRef([]);

  useEffect(() => {
    if (on) {
      const t = setTimeout(() => inp.current?.focus(), 50);
      return () => clearTimeout(t);
    }
  }, [on]);
  useEffect(() => {
    if (box.current) box.current.scrollTop = box.current.scrollHeight;
  }, [msgs, typing]);
  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const ask = (q) => {
    q = q.trim();
    if (!q) return;
    setMsgs((m) => [...m, { t: q, u: true }]);
    setTyping(true);
    award('chatter');
    const a = (QA.find((x) => x[0].test(q.toLowerCase())) || [0, QA_FALLBACK])[1];
    timers.current.push(
      setTimeout(() => {
        setTyping(false);
        setMsgs((m) => [...m, { t: a }]);
      }, 500)
    );
  };

  return (
    <Ov id="chat" on={on} onClose={() => setModal(null)} label="Ask Yagna">
      <div className="gh">
        <b>Ask Yagna</b>
        <button className="tb" onClick={() => setModal(null)}>
          Close
        </button>
      </div>
      <div id="msgs" ref={box} aria-live="polite">
        {msgs.map((m, i) => (
          <div key={i} className={'m ' + (m.u ? 'u' : 'b')}>
            {m.t}
          </div>
        ))}
        {typing && <div className="m b">...</div>}
      </div>
      <div className="sg">
        {CHAT_CHIPS.map((s) => (
          <button key={s} onClick={() => ask(s)}>
            {s}
          </button>
        ))}
      </div>
      <div className="cr">
        <input
          ref={inp}
          value={v}
          onChange={(e) => setV(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              ask(v);
              setV('');
            }
          }}
          placeholder="Type a question"
          aria-label="Your question"
          autoComplete="off"
        />
        <button
          className="btn p"
          style={{ padding: '8px 18px', cursor: 'pointer', font: 'inherit' }}
          onClick={() => {
            ask(v);
            setV('');
          }}
        >
          Send
        </button>
      </div>
    </Ov>
  );
}
