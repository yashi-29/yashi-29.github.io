import { useEffect, useRef, useState } from 'react';
import { sections, site } from '../data/content';
import { stopScroll } from '../hooks/useMotion';
import './chrome.css';

/** Tracks which section currently owns the middle of the viewport. */
function useActiveSection() {
  const [active, setActive] = useState<string>(sections[0].id);
  useEffect(() => {
    const els = sections.map((s) => document.getElementById(s.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return active;
}

/**
 * Writes scroll progress (0–1) to a CSS variable without re-rendering React,
 * and flags the surface behind the rail (paper / dark / red) so it stays legible.
 */
function useScrollProgress(ref: React.RefObject<HTMLElement | null>) {
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = ref.current;
      if (!el) return;
      const max = document.documentElement.scrollHeight - innerHeight;
      const p = max > 0 ? Math.min(1, Math.max(0, scrollY / max)) : 0;
      el.style.setProperty('--p', p.toFixed(4));
      const probe = (y: number) => {
        const under = document.elementsFromPoint(4, y).find((n) => !el.contains(n) && !n.closest('.hdr, .cursor'));
        return under?.closest('.proj--vega') ? 'dark' : under?.closest('.contact') ? 'red' : 'paper';
      };
      el.dataset.tone = probe(innerHeight / 2);
      document.documentElement.dataset.hdrTone = probe(40);
    };
    const on = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    addEventListener('scroll', on, { passive: true });
    addEventListener('resize', on);
    return () => {
      removeEventListener('scroll', on);
      removeEventListener('resize', on);
      cancelAnimationFrame(raf);
    };
  }, [ref]);
}

function Clock() {
  const [t, setT] = useState('');
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat('en-GB', {
      hour: '2-digit',
      minute: '2-digit',
      timeZone: site.timezone,
    });
    const tick = () => setT(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, 15000);
    return () => clearInterval(id);
  }, []);
  return (
    <span className="hdr__clock">
      Local time <span aria-hidden="true">·</span> <time>{t}</time> IST
    </span>
  );
}

export function Chrome() {
  const active = useActiveSection();
  const railRef = useRef<HTMLElement | null>(null);
  useScrollProgress(railRef);
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);
  const btnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    stopScroll(open);
    if (!open) return;
    const first = menuRef.current?.querySelector<HTMLElement>('a');
    first?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        btnRef.current?.focus();
      }
      if (e.key === 'Tab' && menuRef.current) {
        const f = Array.from(menuRef.current.querySelectorAll<HTMLElement>('a, button'));
        const i = f.indexOf(document.activeElement as HTMLElement);
        if (e.shiftKey && i <= 0) {
          e.preventDefault();
          btnRef.current?.focus();
        } else if (!e.shiftKey && i === f.length - 1) {
          e.preventDefault();
          btnRef.current?.focus();
        }
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  const activeIdx = sections.findIndex((s) => s.id === active);

  return (
    <>
      <header className="hdr" data-open={open}>
        <a href="#query" className="hdr__mark" aria-label="Yashi Mishra — back to top">
          <span className="hdr__ym">YM</span>
          <span className="hdr__dot" aria-hidden="true" />
        </a>
        <div className="hdr__mid">
          <span className="hdr__now">
            <b>{sections[activeIdx]?.num}</b> {sections[activeIdx]?.label}
          </span>
          <Clock />
        </div>
        <button
          ref={btnRef}
          className="hdr__menu"
          aria-expanded={open}
          aria-controls="site-menu"
          onClick={() => setOpen((o) => !o)}
        >
          <span>{open ? 'Close' : 'Index'}</span>
          <span className="hdr__burger" aria-hidden="true" />
        </button>
      </header>

      {/* The thread: a fixed red line that fills with scroll, with one node per section. */}
      <nav ref={railRef} className="rail" aria-label="Sections">
        <div className="rail__track" aria-hidden="true">
          <div className="rail__fill" />
        </div>
        <ol>
          {sections.map((s, i) => (
            <li key={s.id} data-active={s.id === active} data-past={i < activeIdx}>
              <a href={`#${s.id}`} aria-current={s.id === active ? 'true' : undefined}>
                <span className="rail__node" aria-hidden="true" />
                <span className="rail__num">{s.num}</span>
                <span className="rail__label">{s.label}</span>
              </a>
            </li>
          ))}
        </ol>
      </nav>

      <div
        id="site-menu"
        ref={menuRef}
        className="menu"
        data-open={open}
        role="dialog"
        aria-modal="true"
        aria-label="Site index"
        inert={!open}
      >
        <ol className="menu__list">
          {sections.map((s, i) => (
            <li key={s.id} style={{ '--d': `${80 + i * 45}ms` } as React.CSSProperties}>
              <a href={`#${s.id}`} onClick={() => setOpen(false)} data-active={s.id === active}>
                <span className="menu__num">{s.num}</span>
                <span className="menu__label">{s.label}</span>
              </a>
            </li>
          ))}
        </ol>
        <div className="menu__foot">
          <a className="link" href={`mailto:${site.email}`}>{site.email}</a>
          <a className="link" href={site.github} target="_blank" rel="noopener noreferrer">GitHub <span className="arr">↗</span></a>
          <a className="link" href={site.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn <span className="arr">↗</span></a>
          <a className="link" href={site.resume} download>Resume (PDF) <span className="arr">↓</span></a>
        </div>
      </div>
    </>
  );
}
