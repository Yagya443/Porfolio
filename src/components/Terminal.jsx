import { useEffect, useRef, useState } from 'react';
import { useApp } from '../ctx.js';
import { SECTIONS, BADGES, EMAIL } from '../data.js';
import { Ov, go } from '../ui.jsx';

const HELP = [
  ['Commands:', 'c'],
  ['  about  skills  projects  education  leadership'],
  ['  contact  goto <section>  play  chat  badges'],
  ['  theme  whoami  ls  date  clear  exit'],
  ['Sections: ' + SECTIONS.join(', '), 'd'],
];
const CHIPS = ['help', 'about', 'skills', 'projects', 'badges', 'sudo hire yagna'];

export default function Terminal() {
  const { modal, setModal, got, toggleTheme, award } = useApp();
  const on = modal === 'term';
  const [lines, setLines] = useState([]);
  const [v, setV] = useState('');
  const hist = useRef([]),
    hx = useRef(0),
    out = useRef(null),
    inp = useRef(null),
    booted = useRef(false);

  useEffect(() => {
    if (!on) return;
    if (!booted.current) {
      booted.current = true;
      setLines([
        ['Welcome! This is an interactive terminal all about me.', 'g'],
        ['Type a command and press Enter, or tap one of the buttons below.', 'c'],
        ...HELP,
      ]);
    }
    const t = setTimeout(() => inp.current?.focus(), 60);
    return () => clearTimeout(t);
  }, [on]);
  useEffect(() => {
    if (out.current) out.current.scrollTop = out.current.scrollHeight;
  }, [lines]);

  const C = {
    help: () => HELP,
    about: () => [
      [
        'Yagna Vyas. Second-year Computer Engineering student in Mumbai who builds full-stack apps with MERN and the Gemini API.',
      ],
    ],
    whoami: () => [['a builder who likes streaks, clean APIs and small details.']],
    skills: () => [
      ['Languages : Java, Python, JavaScript'],
      ['Frontend  : React, Redux Toolkit, TanStack Query, Tailwind, GSAP'],
      ['Backend   : Node.js, Express, REST, JWT, Socket.IO'],
      ['Data      : MongoDB, MySQL'],
      ['CS        : DSA, OOP, DBMS, OS, Networks, System Design basics'],
    ],
    projects: () => [
      ['1. HabitGrid - habit tracker with AI weekly reports', 'g'],
      ['2. WixTravel - AI travel planner and budget audit', 'g'],
      ['3. SpendIQ   - income and expense manager', 'g'],
      ['Type: goto projects', 'd'],
    ],
    education: () => [
      [
        'BE Computer Engineering, Thakur College of Engineering, Mumbai (2024-2028). CGPI 9.45 till Sem IV.',
      ],
    ],
    leadership: () => [
      ['Secretary, EWT TCET (07/2025 - 08/2025)'],
      ['Working Committee, Research Team, TCET Shastra Coding Club'],
      ['Working Committee, Creative Team, Green Club'],
    ],
    contact: () => [[EMAIL]],
    play: () => {
      setModal('game');
      return [];
    },
    chat: () => {
      setModal('chat');
      return [];
    },
    theme: () => {
      toggleTheme();
      return [['theme switched', 'd']];
    },
    badges: () =>
      BADGES.map((b) => [
        (got[b[0]] ? '[x] ' : '[ ] ') + b[1] + ' - ' + b[2],
        got[b[0]] ? 'g' : 'd',
      ]),
    clear: () => null,
    exit: () => {
      setModal(null);
      return [];
    },
    ls: () => [[SECTIONS.join('  ')]],
    date: () => [[new Date().toString()]],
    sudo: (a) => {
      const ok = a.join(' ') === 'hire yagna';
      return [
        [
          ok
            ? 'Permission granted. Email me to make it official: ' + EMAIL
            : 'Nice try. Hint: sudo hire yagna',
          ok ? 'g' : 'e',
        ],
      ];
    },
    goto: (a) => {
      if (SECTIONS.includes(a[0])) {
        setModal(null);
        go(a[0]);
        return [];
      }
      return [['usage: goto <' + SECTIONS.join('|') + '>', 'e']];
    },
  };

  const run = (s) => {
    s = s.trim();
    if (!s) return;
    const p = s.split(/\s+/),
      k = p[0].toLowerCase();
    hist.current.push(s);
    hx.current = hist.current.length;
    const f = Object.prototype.hasOwnProperty.call(C, k) ? C[k] : null;
    const r = f ? f(p.slice(1)) : [['command not found: ' + p[0] + '. Type help', 'e']];
    if (r === null) setLines([]);
    else setLines((l) => [...l, ['$ ' + s, 'c'], ...r]);
    award('hacker');
  };

  const key = (e) => {
    if (e.key === 'Enter') {
      run(v);
      setV('');
    } else if (e.key === 'ArrowUp') {
      hx.current = Math.max(0, hx.current - 1);
      setV(hist.current[hx.current] || '');
      e.preventDefault();
    } else if (e.key === 'ArrowDown') {
      hx.current = Math.min(hist.current.length, hx.current + 1);
      setV(hist.current[hx.current] || '');
      e.preventDefault();
    } else if (e.key === 'Tab') {
      const m = Object.keys(C).filter((c) => c.startsWith(v.toLowerCase()));
      if (m.length === 1) setV(m[0]);
      e.preventDefault();
    }
  };

  return (
    <Ov id="term" on={on} onClose={() => setModal(null)} box="tm" label="Terminal">
      <div className="gh">
        <b>yagna@portfolio:~</b>
        <button className="tb" onClick={() => setModal(null)}>
          Close
        </button>
      </div>
      <div id="tout" ref={out} aria-live="polite">
        {lines.map((l, i) => (
          <div key={i} className={l[1]}>
            {l[0]}
          </div>
        ))}
      </div>
      <div className="tsg">
        {CHIPS.map((c) => (
          <button
            key={c}
            onClick={() => {
              run(c);
              inp.current?.focus();
            }}
          >
            {c}
          </button>
        ))}
      </div>
      <div className="tr">
        <span>$</span>
        <input
          id="tin"
          ref={inp}
          value={v}
          onChange={(e) => setV(e.target.value)}
          onKeyDown={key}
          placeholder="Type help and press Enter"
          aria-label="Terminal command"
          autoComplete="off"
          spellCheck="false"
        />
      </div>
    </Ov>
  );
}
