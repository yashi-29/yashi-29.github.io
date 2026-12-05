import { useEffect, useState } from 'react';
import { hero, site, type AnswerFrag } from '../data/content';
import { prefersReducedMotion } from '../hooks/useMotion';
import './hero.css';

/** Expand answer fragments into word-level tokens so the response "streams". */
const tokens: AnswerFrag[] = hero.answer.flatMap((f): AnswerFrag[] =>
  'text' in f ? f.text.split(/(?<=\s)/).map((w) => ({ text: w })) : [f],
);

function useQueryStream(ready: boolean) {
  const reduced = prefersReducedMotion();
  const [q, setQ] = useState(reduced ? hero.query.length : 0);
  const [a, setA] = useState(reduced ? tokens.length : 0);

  useEffect(() => {
    if (!ready || reduced) return;
    let alive = true;
    const timers: number[] = [];
    const at = (ms: number, fn: () => void) => timers.push(window.setTimeout(() => alive && fn(), ms));
    let t = 900;
    for (let i = 1; i <= hero.query.length; i++) {
      at(t, () => setQ(i));
      t += 38 + (i % 4 === 0 ? 30 : 0);
    }
    t += 420;
    for (let i = 1; i <= tokens.length; i++) {
      at(t, () => setA(i));
      t += 'cite' in tokens[i - 1] ? 120 : 34;
    }
    return () => {
      alive = false;
      timers.forEach(clearTimeout);
    };
  }, [ready, reduced]);

  return { q, a, done: a >= tokens.length };
}

export function Hero({ ready }: { ready: boolean }) {
  const { q, a, done } = useQueryStream(ready);

  return (
    <section id="query" className="hero" data-ready={ready} aria-labelledby="hero-name">
      <div className="wrap hero__wrap">
        <div className="hero__meta">
          <span className="label"><b className="red">00</b> / Query</span>
          <ul className="hero__roles" aria-label="Focus areas">
            {site.roles.map((r) => <li key={r}>{r}</li>)}
          </ul>
        </div>

        <h1 id="hero-name" className="hero__name">
          <span className="mask"><span style={{ '--d': '0ms' } as React.CSSProperties}>Yashi</span></span>
          <span className="mask hero__last"><span style={{ '--d': '110ms' } as React.CSSProperties}>Mishra<i className="hero__sq" aria-hidden="true" /></span></span>
        </h1>

        <div className="hero__grid">
          <div className="hero__left">
            <p className="hero__thesis serif">
              <span className="sr-only">Thesis: </span>{hero.thesis}
            </p>
            <p className="hero__intro">{hero.intro}</p>
            <div className="hero__ctas">
              <a href="#artifacts" className="btn" data-cursor="view">
                View the work <span aria-hidden="true">↓</span>
              </a>
              <a href="#respond" className="btn btn--ghost">
                Let’s connect <span aria-hidden="true">→</span>
              </a>
            </div>
            <ul className="hero__social">
              <li><a className="link" href={site.github} target="_blank" rel="noopener noreferrer">GitHub <span className="arr" aria-hidden="true">↗</span></a></li>
              <li><a className="link" href={site.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn <span className="arr" aria-hidden="true">↗</span></a></li>
              <li><a className="link" href={site.resume} download>Resume <span className="arr" aria-hidden="true">↓</span></a></li>
            </ul>
          </div>

          <div className="console" role="group" aria-label="What Yashi builds">
            {/* Accessible, static version of the streamed answer */}
            <p className="sr-only">
              {hero.answer.map((f) => ('text' in f ? f.text : '')).join('')}
            </p>

            <div className="console__head" aria-hidden="true">
              <span>query</span>
              <span>grounded · 3 sources</span>
            </div>
            <p className="console__q" aria-hidden="true">
              <span className="console__prompt">›</span>
              {hero.query.slice(0, q)}
              {q < hero.query.length && <span className="console__caret" />}
            </p>
            <p className="console__a serif" aria-hidden="true">
              {tokens.slice(0, a).map((t, i) =>
                'cite' in t ? (
                  <a key={i} href={t.href} className="cite" tabIndex={-1}>[{t.cite}]</a>
                ) : (
                  <span key={i}>{t.text}</span>
                ),
              )}
              {q >= hero.query.length && !done && <span className="console__caret console__caret--a" />}
            </p>
            <ol className="console__src" data-show={done}>
              {hero.sources.map((s, i) => (
                <li key={s.n} style={{ '--d': `${i * 90}ms` } as React.CSSProperties}>
                  <a href={s.href} data-cursor="open">
                    <span className="console__n">[{s.n}]</span>
                    <span className="console__t">{s.title}</span>
                    <span className="console__note">{s.note}</span>
                  </a>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <a href="#context" className="hero__scroll" aria-label="Scroll to context">
          <span className="hero__scroll-line" aria-hidden="true" />
          <span className="label">Follow the thread</span>
        </a>
      </div>
    </section>
  );
}
