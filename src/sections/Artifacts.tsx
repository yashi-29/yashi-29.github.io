import { useEffect, useState } from 'react';
import { asl, bench, docu, docuPipeline, echograph, vega, type Project } from '../data/content';
import { useInView } from '../hooks/useInView';
import { prefersReducedMotion } from '../hooks/useMotion';
import { RRFDemo } from '../components/RRFDemo';
import { EchoArch } from '../components/EchoArch';
import { HandLandmarks } from '../components/HandLandmarks';
import './artifacts.css';

function ProjectLinks({ p, dark = false }: { p: Project; dark?: boolean }) {
  return (
    <div className="plinks" data-dark={dark}>
      {p.repo ? (
        <>
          <a className="link" href={p.repo} target="_blank" rel="noopener noreferrer" data-cursor="code">
            Repository <span className="arr" aria-hidden="true">↗</span>
          </a>
          {p.demo && (
            <a className="link" href={p.demo} target="_blank" rel="noopener noreferrer">
              Demo <span className="arr" aria-hidden="true">↗</span>
            </a>
          )}
        </>
      ) : (
        <span className="plinks__none mono">{p.status}</span>
      )}
      {p.repo && <span className="plinks__status mono">{p.status}</span>}
    </div>
  );
}

function PHead({ p, dark = false }: { p: Project; dark?: boolean }) {
  return (
    <header className="phead" data-dark={dark}>
      <p className="phead__idx mono">
        <span className="phead__letter">{p.index}</span> {p.full}
      </p>
      <h3 className="phead__name serif">
        <span className="mask rv"><span>{p.name}</span></span>
      </h3>
      <p className="phead__one rv" style={{ '--d': '120ms' } as React.CSSProperties}>{p.oneLiner}</p>
    </header>
  );
}

/** Counts from `from` to `to` once visible. */
function Count({ from, to, suffix = '', prefix = '' }: { from: number; to: number; suffix?: string; prefix?: string }) {
  const [ref, on] = useInView<HTMLSpanElement>({ threshold: 0.6 });
  const [v, setV] = useState(prefersReducedMotion() ? to : from);
  useEffect(() => {
    if (!on || prefersReducedMotion()) return;
    const start = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / 1400);
      setV(Math.round(from + (to - from) * (1 - Math.pow(1 - p, 4))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [on, from, to]);
  return (
    <span ref={ref} aria-label={`${prefix}${to}${suffix}`}>
      <span aria-hidden="true">{prefix}{v}{suffix}</span>
    </span>
  );
}

function EchoGraph() {
  const p = echograph;
  return (
    <article id={p.id} className="proj proj--echo" aria-label={p.name}>
      <div className="echo__grid">
        <div className="echo__text">
          <PHead p={p} />
          <p className="proj__problem rv"><span className="mono">problem</span>{p.problem}</p>
          <p className="stamp stamp--echo rv"><span className="stamp__mark" aria-hidden="true" />{p.recognition}</p>
        </div>
        <div className="echo__demo rv" style={{ '--d': '150ms' } as React.CSSProperties}>
          <RRFDemo />
        </div>
      </div>

      <EchoArch />

      <dl className="figures">
        {p.figures.map((f, i) => (
          <div key={f.k} className="rv" style={{ '--d': `${i * 80}ms` } as React.CSSProperties}>
            <dt className="figures__k">{f.k}</dt>
            <dd className="figures__v serif">{f.v}</dd>
          </div>
        ))}
      </dl>

      <div className="proj__foot">
        <ul className="stack">{p.stack.map((s) => <li key={s}>{s}</li>)}</ul>
        <ProjectLinks p={p} />
      </div>
    </article>
  );
}

function Vega() {
  const p = vega;
  const total = p.audit.reduce((s, a) => s + a.count, 0);
  const [barRef, barOn] = useInView<HTMLDivElement>({ threshold: 0.4 });
  return (
    <article id={p.id} className="proj proj--vega" aria-label={p.name}>
      <div className="vega__in">
        <div className="vega__top">
          <PHead p={p} dark />
          <p className="proj__problem rv" data-dark="true"><span className="mono">problem</span>{p.problem}</p>
        </div>

        <ol className="vega__pipe">
          {p.pipeline.map((s, i) => (
            <li key={s.k} className="rv" style={{ '--d': `${i * 90}ms` } as React.CSSProperties} data-key={i === 3}>
              <span className="mono">{String(i + 1).padStart(2, '0')}</span>
              <strong>{s.k}</strong>
              <span>{s.v}</span>
            </li>
          ))}
        </ol>

        <div className="vega__study">
          <section className="audit" aria-labelledby="audit-h">
            <h4 id="audit-h" className="vega__h serif">The audit</h4>
            <p className="vega__p">
              Every one of the 93 “shoplifting” training clips was reviewed through contact sheets of its frames. The first labeller had tagged entire clips with the
              folder name — a model trained on it learns the scene, not the act.
            </p>
            <div ref={barRef} className="audit__bar" data-on={barOn} role="img"
              aria-label={p.audit.map((a) => `${a.label}: ${a.count}`).join('; ') + '; plus 1 out-of-domain clip'}>
              {p.audit.map((a, i) => (
                <span key={a.label} data-tone={a.tone}
                  style={{ '--w': `${(a.count / total) * 100}%`, '--i': i } as React.CSSProperties}>
                  <b>{a.count}</b>
                </span>
              ))}
            </div>
            <ul className="audit__legend">
              {p.audit.map((a) => (
                <li key={a.label} data-tone={a.tone}><i aria-hidden="true" />{a.label}</li>
              ))}
              <li><i aria-hidden="true" data-tone="none" />1 out-of-domain outlier</li>
            </ul>
          </section>

          <section className="honest" aria-labelledby="honest-h">
            <h4 id="honest-h" className="vega__h serif">Reading the numbers honestly</h4>
            <table className="honest__t">
              <caption className="sr-only">Validation mAP@50 for two YOLOv8 training runs</caption>
              <thead>
                <tr><th scope="col">run</th><th scope="col">data & split</th><th scope="col">mAP@50</th></tr>
              </thead>
              <tbody>
                {p.honesty.map((h) => (
                  <tr key={h.run} data-run={h.run}>
                    <th scope="row" className="mono">{h.run}</th>
                    <td>
                      <span>{h.split}</span>
                      <span className="honest__note">{h.note}</span>
                    </td>
                    <td>
                      <span className="honest__v serif">{h.map}</span>
                      <span className="honest__bar" style={{ '--w': h.map } as React.CSSProperties} aria-hidden="true" />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="honest__q serif">The lower number is the one I trust.</p>
          </section>
        </div>

        <div className="vega__foot">
          <ol className="built built--dark">
            {p.built.map((b) => <li key={b}>{b}</li>)}
          </ol>
          <div className="vega__meta">
            <ul className="stack">{p.stack.map((s) => <li key={s}>{s}</li>)}</ul>
            <ProjectLinks p={p} dark />
          </div>
        </div>
      </div>
    </article>
  );
}

function Docu() {
  const p = docu;
  return (
    <article id={p.id} className="proj proj--docu" aria-label={p.name}>
      <div className="docu__grid">
        <div className="docu__text">
          <PHead p={p} />
          <p className="proj__problem rv"><span className="mono">problem</span>{p.problem}</p>
          <p className="docu__note rv">
            Gains came from data-centric work: experiments on preprocessing, encoder selection and augmentation.
          </p>
          <ul className="stack">{p.stack.map((s) => <li key={s}>{s}</li>)}</ul>
          <ProjectLinks p={p} />
        </div>
        <div className="docu__nums">
          <div className="docu__n rv">
            <span className="label">extraction accuracy</span>
            <span className="docu__big serif">
              <span className="docu__from">82</span>
              <span className="docu__arrow" aria-hidden="true">→</span>
              <span className="red"><Count from={82} to={94} suffix="%" /></span>
            </span>
          </div>
          <div className="docu__n rv" style={{ '--d': '140ms' } as React.CSSProperties}>
            <span className="label">inference latency · ONNX Runtime quantization</span>
            <span className="docu__big serif red"><Count from={0} to={35} prefix="−" suffix="%" /></span>
          </div>
        </div>
      </div>
      <ol className="docpipe" aria-label="Pipeline">
        {docuPipeline.map((s, i) => (
          <li key={s.k} className="rv" style={{ '--d': `${i * 90}ms` } as React.CSSProperties}>
            <span className="mono">{String(i + 1).padStart(2, '0')}</span>
            <strong>{s.k}</strong>
            <span>{s.v}</span>
          </li>
        ))}
      </ol>
    </article>
  );
}

function Asl() {
  const p = asl;
  const flow = ['Webcam', '21 landmarks', 'Features', 'Classifier', 'Buffer + cooldown', 'Sentence', 'Speech'];
  return (
    <article id={p.id} className="proj proj--asl" aria-label={p.name}>
      <div className="asl__grid">
        <div className="asl__fig rv">
          <HandLandmarks />
          <p className="label">MediaPipe hand topology · 21 points</p>
        </div>
        <div className="asl__text">
          <PHead p={p} />
          <p className="proj__problem rv"><span className="mono">problem</span>{p.problem}</p>
          <ol className="asl__flow rv" aria-label="Pipeline">
            {flow.map((f) => <li key={f}>{f}</li>)}
          </ol>
          <ol className="built rv">{p.built.map((b) => <li key={b}>{b}</li>)}</ol>
          <ul className="stack">{p.stack.map((s) => <li key={s}>{s}</li>)}</ul>
          <ProjectLinks p={p} />
        </div>
      </div>
    </article>
  );
}

function Bench() {
  return (
    <aside className="bench rv" aria-label="Also on the bench">
      <span className="label">Also on the bench</span>
      <a href={bench.repo} target="_blank" rel="noopener noreferrer" className="bench__row" data-cursor="code">
        <span className="bench__name serif">{bench.name}</span>
        <span className="bench__one">{bench.oneLiner}</span>
        <span className="bench__meta mono">{bench.lang} <span aria-hidden="true">↗</span></span>
      </a>
    </aside>
  );
}

export function Artifacts() {
  return (
    <section id="artifacts" className="section artifacts" aria-labelledby="artifacts-title">
      <div className="wrap">
        <div className="sh">
          <span className="sh__ghost" aria-hidden="true">03</span>
          <p className="sh__tag rv"><b>03</b> / Artifacts</p>
          <h2 id="artifacts-title" className="sh__title">
            <span className="mask rv"><span>Four systems,</span></span>
            <span className="mask rv" style={{ '--d': '90ms' } as React.CSSProperties}><span>each <em>grounded</em>.</span></span>
          </h2>
          <p className="sh__kicker rv">
            Case studies, not cards. Each one says what it does, how it’s built, and — where it matters — what it doesn’t do yet.
          </p>
        </div>
        <EchoGraph />
      </div>
      <Vega />
      <div className="wrap">
        <Docu />
        <Asl />
        <Bench />
      </div>
    </section>
  );
}
