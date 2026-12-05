import { employer, runs, type Run } from '../data/content';
import { useInView } from '../hooks/useInView';
import './runs.css';

/** A run trace: steps light up in sequence along a red line once in view. */
function Trace({ steps, vertical = false }: { steps: string[]; vertical?: boolean }) {
  const [ref, inView] = useInView<HTMLOListElement>({ threshold: 0.4 });
  return (
    <ol
      ref={ref}
      className="trace"
      data-vertical={vertical}
      data-on={inView}
      style={{ '--n': steps.length } as React.CSSProperties}
      aria-label="Pipeline steps"
    >
      {steps.map((s, i) => (
        <li key={s} style={{ '--i': i } as React.CSSProperties}>
          <span className="trace__node" aria-hidden="true" />
          <span className="trace__i mono">{String(i + 1).padStart(2, '0')}</span>
          <span className="trace__s">{s}</span>
        </li>
      ))}
    </ol>
  );
}

function RunHead({ run, n }: { run: Run; n: number }) {
  return (
    <header className="run__head">
      <p className="run__id mono">run_{String(n).padStart(2, '0')} · {run.kind}</p>
      <h3 className="run__name serif">{run.name}</h3>
      <p className="run__role mono">{run.role}</p>
    </header>
  );
}

function Metric({ m }: { m: NonNullable<Run['metric']> }) {
  return (
    <div className="metric">
      <span className="metric__v serif">{m.value}</span>
      <span className="metric__l">{m.label}</span>
      {m.sub && <span className="metric__s mono">{m.sub}</span>}
    </div>
  );
}

export function Runs() {
  const [lead, ...rest] = runs;

  return (
    <section id="runs" className="section runs" aria-labelledby="runs-title">
      <div className="wrap">
        <div className="sh">
          <span className="sh__ghost" aria-hidden="true">02</span>
          <p className="sh__tag rv"><b>02</b> / Runs</p>
          <h2 id="runs-title" className="sh__title">
            <span className="mask rv"><span>Shipped inside</span></span>
            <span className="mask rv" style={{ '--d': '90ms' } as React.CSSProperties}><span>a real <em>team</em>.</span></span>
          </h2>
        </div>

        <div className="employer rv">
          <span className="employer__co">{employer.company}</span>
          <span className="mono">{employer.title}</span>
          <span className="mono red">{employer.period}</span>
        </div>

        {/* Lead run — Atlas — gets the widest composition */}
        <article id={lead.id} className="run run--lead">
          <div className="run--lead__top">
            <div className="rv"><RunHead run={lead} n={1} /></div>
            <p className="run__summary rv" style={{ '--d': '100ms' } as React.CSSProperties}>{lead.summary}</p>
          </div>
          <Trace steps={lead.steps} />
          <div className="run--lead__bottom">
            <ul className="run__details rv">
              {lead.details.map((d) => <li key={d}>{d}</li>)}
              <li className="run__tags"><ul className="stack">{lead.tags.map((t) => <li key={t}>{t}</li>)}</ul></li>
            </ul>
            {lead.metric && <div className="rv" style={{ '--d': '120ms' } as React.CSSProperties}><Metric m={lead.metric} /></div>}
          </div>
        </article>

        <div className="runs__pair">
          {rest.map((run, i) => (
            <article id={run.id} key={run.id} className="run run--side rv" style={{ '--d': `${i * 120}ms` } as React.CSSProperties}>
              <RunHead run={run} n={i + 2} />
              <p className="run__summary">{run.summary}</p>
              {run.metric && <Metric m={run.metric} />}
              <Trace steps={run.steps} vertical />
              {run.invariant && (
                <p className="invariant">
                  <span className="mono">invariant</span>
                  <span className="serif it">{run.invariant}</span>
                </p>
              )}
              <ul className="run__details">
                {run.details.map((d) => <li key={d}>{d}</li>)}
              </ul>
              <ul className="stack">{run.tags.map((t) => <li key={t}>{t}</li>)}</ul>
            </article>
          ))}
        </div>

        <p className="runs__note label rv">Internal products — no public code or client names are shown.</p>
      </div>
    </section>
  );
}
