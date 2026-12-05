import { useEffect, useState } from 'react';
import { prefersReducedMotion } from '../hooks/useMotion';
import './chrome.css';

const KEY = 'ym-intro-seen';

function shouldPlay() {
  if (prefersReducedMotion()) return false;
  try {
    return sessionStorage.getItem(KEY) !== '1';
  } catch {
    return true;
  }
}

/**
 * Brief "context loading" intro: a counter and the red thread drawing across the screen.
 * Plays once per session, never for reduced-motion users, and never blocks for more than ~1.6s.
 */
export function Loader({ onDone }: { onDone: () => void }) {
  const [play] = useState(shouldPlay);
  const [n, setN] = useState(0);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    if (!play) {
      onDone();
      return;
    }
    try {
      sessionStorage.setItem(KEY, '1');
    } catch {
      /* storage unavailable — fine */
    }
    const start = performance.now();
    const dur = 1100;
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / dur);
      setN(Math.round((1 - Math.pow(1 - p, 3)) * 100));
      if (p < 1) raf = requestAnimationFrame(tick);
      else {
        setLeaving(true);
        onDone();
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const [gone, setGone] = useState(!play);
  useEffect(() => {
    if (!leaving) return;
    const t = setTimeout(() => setGone(true), 900);
    return () => clearTimeout(t);
  }, [leaving]);

  if (gone) return null;

  return (
    <div className="loader" data-leaving={leaving} aria-hidden="true">
      <div className="loader__row">
        <span className="loader__label">retrieving context</span>
        <span className="loader__n">{String(n).padStart(3, '0')}</span>
      </div>
      <div className="loader__line" style={{ transform: `scaleX(${n / 100})` }} />
      <div className="loader__row loader__row--b">
        <span>yashi mishra</span>
        <span>ai · ml · agents</span>
      </div>
    </div>
  );
}
