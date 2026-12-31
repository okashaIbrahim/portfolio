import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';

export default function ProjectSheet({ project: p, onClose }) {
  const closeButton = useRef(null);

  useEffect(() => {
    const before = document.activeElement;
    const key = (e) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', key);
    document.body.style.overflow = 'hidden';
    closeButton.current.focus();
    return () => {
      document.removeEventListener('keydown', key);
      document.body.style.overflow = '';
      before?.focus({ preventScroll: true });
    };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  return createPortal(
    <div className="veil" onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="sheet" role="dialog" aria-modal="true" aria-labelledby="sheet-title">
        <button className="x" ref={closeButton} aria-label="Close" onClick={onClose}>✕</button>
        <div className="tag">{p.tag}</div>
        <h2 id="sheet-title">{p.title}</h2>
        <p className="lede2">{p.intro}</p>

        <div className="kpis">
          {p.kpis.map(([value, label], i) => (
            <div className={`kpi ${i === 0 ? 'lead' : ''}`} key={label}><b>{value}</b><span>{label}</span></div>
          ))}
        </div>

        {p.bars && (
          <div className="split">
            <h4>{p.barTitle}</h4>
            <div className="bar" role="img" aria-label={p.bars.map(([n, c]) => `${n} ${c}`).join(', ')}>
              {p.bars.map(([name, count, color]) => <i key={name} style={{ flex: count, background: `var(--${color})` }} />)}
            </div>
            <div className="legend">
              {p.bars.map(([name, count, color]) => (
                <span key={name}><u style={{ background: `var(--${color})` }} />{name} <em>{count}</em></span>
              ))}
            </div>
          </div>
        )}

        {p.story && <div className="story"><h4>{p.story[0]}</h4><p>{p.story[1]}</p></div>}

        <div className="cols">
          {p.columns.map(([title, items]) => (
            <div key={title}><h3>{title}</h3><ul>{items.map((t) => <li key={t}>{t}</li>)}</ul></div>
          ))}
        </div>
        <p className="note">{p.note}</p>
      </div>
    </div>,
    document.body,
  );
}
