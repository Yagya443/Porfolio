import { useRef, useEffect } from 'react';
import { useApp } from './ctx.js';

// Fades an element in the first time it scrolls into view.
export function Rv({ as: T = 'div', className = '', children, ...p }) {
  const r = useRef(null);
  useEffect(() => {
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          io.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    io.observe(r.current);
    return () => io.disconnect();
  }, []);
  return (
    <T ref={r} className={('rv ' + className).trim()} {...p}>
      {children}
    </T>
  );
}

// A link that opens in a new tab, or shows "Link coming soon" until you fill it in (src/data.js).
export function Ext({ href, className, children }) {
  const { say } = useApp();
  if (href)
    return (
      <a className={className} href={href} target="_blank" rel="noreferrer">
        {children}
      </a>
    );
  return (
    <a
      className={className}
      href="#"
      onClick={(e) => {
        e.preventDefault();
        say('Link coming soon');
      }}
    >
      {children}
    </a>
  );
}

// Full-screen overlay used by the menu, game, chat, terminal and badge shelf.
export function Ov({ id, on, onClose, box = '', label, children }) {
  return (
    <div
      id={id}
      className={'ov' + (on ? ' on' : '')}
      role="dialog"
      aria-label={label}
      onPointerDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className={('box ' + box).trim()}>{children}</div>
    </div>
  );
}

export const Nx = ({ to, children }) => (
  <a className="nx" href={'#' + to}>
    {children} →
  </a>
);

export const go = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
