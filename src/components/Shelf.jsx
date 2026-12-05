import { useApp } from '../ctx.js';
import { BADGES } from '../data.js';
import { Ov } from '../ui.jsx';

export default function Shelf() {
  const { modal, setModal, got } = useApp();
  return (
    <Ov id="shelf" on={modal === 'shelf'} onClose={() => setModal(null)} box="bw" label="Badges">
      <div className="gh">
        <b>
          Your badges {Object.keys(got).length}/{BADGES.length}
        </b>
        <button className="tb" onClick={() => setModal(null)}>
          Close
        </button>
      </div>
      <div className="bgrid">
        {BADGES.map(([id, t, d]) => (
          <div key={id} className={'bd' + (got[id] ? ' on' : '')}>
            <b>
              {got[id] ? '★ ' : '○ '}
              {t}
            </b>
            <span>{d}</span>
          </div>
        ))}
      </div>
    </Ov>
  );
}
