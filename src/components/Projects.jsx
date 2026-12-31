import { useEffect, useRef, useState } from 'react';
import { PROJECTS } from '../projects.js';
import Reveal from './Reveal.jsx';
import ProjectSheet from './ProjectSheet.jsx';

// Card row: mouse wheel and drag move it sideways, with no scrollbar.
function useRail() {
  const ref = useRef(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  useEffect(() => {
    const rail = ref.current;
    const update = () => setEdge({
      start: rail.scrollLeft <= 2,
      end: rail.scrollLeft >= rail.scrollWidth - rail.clientWidth - 2,
    });

    const wheel = (e) => {
      if (e.ctrlKey || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
      const delta = e.deltaMode === 1 ? e.deltaY * 32 : e.deltaY;
      const max = rail.scrollWidth - rail.clientWidth;
      // At either end, let the page scroll as usual.
      if ((delta < 0 && rail.scrollLeft <= 1) || (delta > 0 && rail.scrollLeft >= max - 1)) return;
      e.preventDefault();
      rail.scrollLeft += delta;
    };

    let drag = null;
    let dragged = false;
    const down = (e) => {
      if (e.pointerType !== 'mouse' || e.button !== 0) return;
      drag = { x: e.clientX, left: rail.scrollLeft };
      dragged = false;
    };
    const move = (e) => {
      if (!drag) return;
      const dx = e.clientX - drag.x;
      if (Math.abs(dx) > 6) { dragged = true; rail.classList.add('dragging'); }
      if (dragged) rail.scrollLeft = drag.left - dx;
    };
    const up = () => { drag = null; rail.classList.remove('dragging'); };
    // A drag must not also count as a click on a card button.
    const click = (e) => { if (dragged) { e.preventDefault(); e.stopPropagation(); dragged = false; } };

    rail.addEventListener('wheel', wheel, { passive: false });
    rail.addEventListener('scroll', update, { passive: true });
    rail.addEventListener('pointerdown', down);
    rail.addEventListener('click', click, true);
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
    window.addEventListener('resize', update);
    update();
    return () => {
      rail.removeEventListener('wheel', wheel);
      rail.removeEventListener('scroll', update);
      rail.removeEventListener('pointerdown', down);
      rail.removeEventListener('click', click, true);
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
      window.removeEventListener('resize', update);
    };
  }, []);

  const step = (dir) => ref.current.scrollBy({ left: dir * 356, behavior: 'smooth' });
  return [ref, edge, step];
}

export default function Projects() {
  const [rail, edge, step] = useRail();
  const [open, setOpen] = useState(null);

  return (
    <section className="s" id="projects">
      <div className="wrap">
        <Reveal className="sh">
          <h2>Projects</h2>
          <div className="arrows">
            <span className="badge">{PROJECTS.length} projects</span>
            <button aria-label="Previous projects" disabled={edge.start} onClick={() => step(-1)}>←</button>
            <button aria-label="Next projects" disabled={edge.end} onClick={() => step(1)}>→</button>
          </div>
        </Reveal>
        <p className="hint">Project names are generalized. Scroll or drag to see more, and open a card for the full numbers.</p>
        <div className={`rail ${edge.start ? 'at-start' : ''} ${edge.end ? 'at-end' : ''}`} ref={rail} tabIndex={0} aria-label="Project cards">
          {PROJECTS.map((p, i) => (
            <Reveal as="article" className="card" key={p.id} delay={Math.min(i, 3) * 100}>
              <div className="tag">{p.tag}</div>
              <h3>{p.title}</h3>
              <div className="big">{p.big[0]}<small>{p.big[1]}</small></div>
              <div className="mini">{p.mini}</div>
              <div className="chips">{p.chips.map((c) => <span key={c}>{c}</span>)}</div>
              <button className="btn line" onClick={() => setOpen(p)}>View numbers</button>
            </Reveal>
          ))}
        </div>
      </div>
      {open && <ProjectSheet project={open} onClose={() => setOpen(null)} />}
    </section>
  );
}
