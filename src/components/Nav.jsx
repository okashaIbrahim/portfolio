import { useEffect, useState } from 'react';
import { NAV } from '../data.js';

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState('');

  useEffect(() => {
    const spy = () => {
      let found = '';
      NAV.forEach(([id]) => {
        const section = document.getElementById(id);
        if (section && section.getBoundingClientRect().top <= 120) found = id;
      });
      setCurrent(found);
    };
    window.addEventListener('scroll', spy, { passive: true });
    spy();
    return () => window.removeEventListener('scroll', spy);
  }, []);

  // Scroll in script so the address stays clean.
  const go = (event, id) => {
    event.preventDefault();
    setOpen(false);
    document.getElementById(id)?.scrollIntoView();
  };

  return (
    <nav className="nav" aria-label="Sections">
      <div className="wrap">
        <a className="brand" href="#top" onClick={(e) => go(e, 'top')}><b>OI</b><span>Okasha Ibrahim</span></a>
        <button className="burger" aria-label="Open menu" aria-expanded={open} onClick={() => setOpen(!open)}>☰</button>
        <div className={`menu ${open ? 'open' : ''}`}>
          {NAV.map(([id, label]) => (
            <a key={id} href={`#${id}`} className={current === id ? 'on' : ''} onClick={(e) => go(e, id)}>{label}</a>
          ))}
        </div>
      </div>
    </nav>
  );
}
