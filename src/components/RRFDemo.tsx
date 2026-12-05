import { useId, useMemo, useState } from 'react';
import './rrf.css';

/**
 * Interactive illustration of Reciprocal Rank Fusion — the rule EchoGraph uses
 * to merge its keyword and semantic retrievers. Documents are made-up examples.
 */
const docs = {
  lease: 'Lease agreement.pdf',
  renew: 'Email · “Lease renewal terms”',
  landlord: 'Calendar · Landlord visit',
  move: 'Voice note · moving plans',
  rent: 'Email · Rent receipt, March',
  photo: 'Photo · signed contract page',
} as const;
type Doc = keyof typeof docs;

const keyword: Doc[] = ['lease', 'rent', 'landlord', 'renew', 'photo'];
const semantic: Doc[] = ['renew', 'lease', 'move', 'photo', 'landlord'];

export function RRFDemo() {
  const [k, setK] = useState(60);
  const [hot, setHot] = useState<Doc | null>(null);
  const sliderId = useId();

  const fused = useMemo(() => {
    const score = new Map<Doc, number>();
    for (const list of [keyword, semantic]) {
      list.forEach((d, i) => score.set(d, (score.get(d) ?? 0) + 1 / (k + i + 1)));
    }
    return [...score.entries()].sort((a, b) => b[1] - a[1]);
  }, [k]);

  const item = (d: Doc, i: number, extra?: React.ReactNode) => (
    <li
      key={d}
      data-hot={hot === d}
      data-dim={hot !== null && hot !== d}
      onPointerEnter={() => setHot(d)}
      onPointerLeave={() => setHot(null)}
      onFocus={() => setHot(d)}
      onBlur={() => setHot(null)}
      tabIndex={0}
    >
      <span className="rrf__r mono">{i + 1}</span>
      <span className="rrf__d">{docs[d]}</span>
      {extra}
    </li>
  );

  return (
    <figure className="rrf">
      <figcaption className="rrf__cap">
        <span className="mono">illustration · reciprocal rank fusion</span>
        <span className="rrf__q">
          <span className="red">›</span> when does my lease end?
        </span>
      </figcaption>

      <div className="rrf__cols">
        <div>
          <p className="rrf__h mono">keyword</p>
          <ol className="rrf__list">{keyword.map((d, i) => item(d, i))}</ol>
        </div>
        <div>
          <p className="rrf__h mono">semantic</p>
          <ol className="rrf__list">{semantic.map((d, i) => item(d, i))}</ol>
        </div>
      </div>

      <div className="rrf__fused">
        <p className="rrf__h mono">fused · Σ 1 / (k + rank)</p>
        <ol className="rrf__list rrf__list--fused" style={{ height: `${fused.length * 38}px` }}>
          {fused.map(([d, s], i) => (
            <li
              key={d}
              style={{ transform: `translateY(${i * 38}px)` }}
              data-hot={hot === d}
              data-dim={hot !== null && hot !== d}
              data-top={i === 0}
              onPointerEnter={() => setHot(d)}
              onPointerLeave={() => setHot(null)}
            >
              <span className="rrf__r mono">{i + 1}</span>
              <span className="rrf__d">{docs[d]}</span>
              <span className="rrf__s mono">{s.toFixed(4)}</span>
            </li>
          ))}
        </ol>
      </div>

      <div className="rrf__k">
        <label htmlFor={sliderId} className="mono">k = {k}</label>
        <input
          id={sliderId}
          type="range"
          min={1}
          max={100}
          value={k}
          onChange={(e) => setK(Number(e.target.value))}
          aria-describedby={`${sliderId}-hint`}
        />
        <span id={`${sliderId}-hint`} className="rrf__hint">
          Small k rewards the top of each list; EchoGraph uses the standard k = 60. Documents found by both retrievers rise.
        </span>
      </div>
    </figure>
  );
}
