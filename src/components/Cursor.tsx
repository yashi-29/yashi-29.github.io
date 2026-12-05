import { useEffect, useRef, useState } from 'react';
import { prefersReducedMotion } from '../hooks/useMotion';
import './chrome.css';

/**
 * A small red cursor that trails the pointer and expands into a label over
 * elements carrying data-cursor="…". Fine pointers only; the native cursor stays.
 */
export function Cursor() {
  const ref = useRef<HTMLDivElement | null>(null);
  const [enabled] = useState(
    () => typeof window !== 'undefined' && matchMedia('(pointer: fine) and (hover: hover)').matches && !prefersReducedMotion(),
  );
  const [label, setLabel] = useState('');

  useEffect(() => {
    if (!enabled) return;
    const el = ref.current!;
    let x = innerWidth / 2, y = innerHeight / 2, cx = x, cy = y, raf = 0, shown = false;

    const move = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      if (!shown) {
        shown = true;
        cx = x; cy = y;
        el.dataset.shown = 'true';
      }
      const t = (e.target as Element | null)?.closest?.('[data-cursor], a, button') as HTMLElement | null;
      el.dataset.hover = t ? 'true' : 'false';
      setLabel(t?.dataset.cursor ?? '');
    };
    const leave = () => {
      shown = false;
      el.dataset.shown = 'false';
    };
    const loop = () => {
      cx += (x - cx) * 0.22;
      cy += (y - cy) * 0.22;
      el.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    addEventListener('pointermove', move, { passive: true });
    document.documentElement.addEventListener('pointerleave', leave);
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener('pointermove', move);
      document.documentElement.removeEventListener('pointerleave', leave);
    };
  }, [enabled]);

  if (!enabled) return null;
  return (
    <div ref={ref} className="cursor" data-label={label ? 'true' : 'false'} aria-hidden="true">
      <span className="cursor__dot">{label && <span className="cursor__txt">{label}</span>}</span>
    </div>
  );
}
