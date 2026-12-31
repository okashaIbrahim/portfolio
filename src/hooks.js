import { useEffect, useRef, useState } from 'react';

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// True once the element has scrolled into view.
export function useInView() {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setSeen(true); observer.disconnect(); }
    }, { threshold: 0.12 });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return [ref, seen];
}

// Types and deletes each word in turn.
export function useTyping(words) {
  const [index, setIndex] = useState(0);
  const [length, setLength] = useState(() => (reducedMotion() ? words[0].length : 0));
  const [deleting, setDeleting] = useState(false);
  useEffect(() => {
    if (reducedMotion()) return undefined;
    const word = words[index];
    let delay = deleting ? 40 : 85;
    if (!deleting && length === word.length) delay = 1600;
    const timer = setTimeout(() => {
      if (!deleting && length === word.length) setDeleting(true);
      else if (deleting && length === 0) { setDeleting(false); setIndex((index + 1) % words.length); }
      else setLength(length + (deleting ? -1 : 1));
    }, delay);
    return () => clearTimeout(timer);
  }, [words, index, length, deleting]);
  return words[index].slice(0, length);
}

export function useCountUp(target, start, duration = 1200) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!start) return undefined;
    if (reducedMotion()) { setValue(target); return undefined; }
    let frame;
    const began = performance.now();
    const step = (now) => {
      const t = Math.min(1, Math.max(0, (now - began) / duration));
      setValue(Math.round(target * (1 - (1 - t) ** 3)));
      if (t < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [target, start, duration]);
  return value;
}
