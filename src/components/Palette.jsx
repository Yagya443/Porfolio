import { useEffect, useRef, useState } from 'react';
import { useApp } from '../ctx.js';
import { EMAIL } from '../data.js';
import { Ov, go } from '../ui.jsx';

export default function Palette() {
  const { modal, setModal, toggleTheme, copyEmail, award } = useApp();
  const on = modal === 'palette';
  const [q, setQ] = useState('');
  const [sel, setSel] = useState(0);
  const inp = useRef(null);

  const cmds = [
    ['Go to About', () => go('about')],
    ['Go to Toolbox', () => go('skills')],
    ['Go to Projects', () => go('projects')],
    ['Go to System design', () => go('design')],
    ['Go to Journey', () => go('journey')],
    ['Go to Contact', () => go('contact')],
    ['Play Streak Catcher', () => setModal('game')],
    ['Open terminal', () => setModal('term')],
    ['View badges', () => setModal('shelf')],
    ['Ask Yagna anything', () => setModal('chat')],
    ['Switch theme', toggleTheme],
    ['Copy email', copyEmail],
    [
      'Send an email',
      () => {
        location.href = 'mailto:' + EMAIL;
      },
    ],
  ];
  const list = cmds.filter((c) => c[0].toLowerCase().includes(q.toLowerCase()));

  useEffect(() => {
    if (!on) return;
    setQ('');
    setSel(0);
    award('shortcut');
    const t = setTimeout(() => inp.current?.focus(), 50);
    return () => clearTimeout(t);
  }, [on, award]);

  const exec = (c) => {
    setModal(null);
    c[1]();
  };
  const key = (e) => {
    if (e.key === 'ArrowDown') {
      setSel((s) => Math.min(s + 1, list.length - 1));
      e.preventDefault();
    } else if (e.key === 'ArrowUp') {
      setSel((s) => Math.max(s - 1, 0));
      e.preventDefault();
    } else if (e.key === 'Enter' && list[sel]) exec(list[sel]);
  };

  return (
    <Ov id="pal" on={on} onClose={() => setModal(null)} label="Quick menu">
      <input
        id="pin"
        ref={inp}
        value={q}
        onChange={(e) => {
          setQ(e.target.value);
          setSel(0);
        }}
        onKeyDown={key}
        placeholder="Jump to a section or run an action"
        aria-label="Search commands"
        autoComplete="off"
      />
      <ul id="pl2">
        {list.map((c, i) => (
          <li key={c[0]} className={i === sel ? 'sel' : ''} onClick={() => exec(c)}>
            {c[0]}
          </li>
        ))}
      </ul>
    </Ov>
  );
}
