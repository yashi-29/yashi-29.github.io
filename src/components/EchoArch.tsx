import { useInView } from '../hooks/useInView';
import './echoarch.css';

const read = [
  { k: 'Sources', t: 'Your data', items: ['Mail', 'Calendar', 'Docs', 'Images', 'Voice notes'] },
  { k: 'Ingest', t: 'Normalise', items: ['OCR · Tesseract', 'Whisper', 'Chunking', 'Idempotent sync'] },
  { k: 'Store', t: 'One Postgres', items: ['Records', 'pgvector', 'Knowledge graph'] },
  { k: 'Retrieve', t: 'Hybrid', items: ['Keyword ∥ semantic', 'RRF · k = 60', 'Floor · 0.36'] },
  { k: 'Answer', t: 'Grounded', items: ['Cited response', 'or “nothing relevant”'] },
];
const write = ['Agent drafts', 'Pending action', 'You confirm', 'Execute'];

/** EchoGraph's architecture as a diagram: the read path, and the gated write path. */
export function EchoArch() {
  const [ref, on] = useInView<HTMLDivElement>({ threshold: 0.3 });
  return (
    <figure className="arch" ref={ref} data-on={on} aria-label="EchoGraph architecture">
      <figcaption className="arch__cap mono">architecture · read path</figcaption>
      <ol className="arch__read">
        {read.map((n, i) => (
          <li key={n.k} className="arch__node" style={{ '--i': i } as React.CSSProperties} data-key={n.k === 'Retrieve'}>
            <span className="arch__k mono">{String(i + 1).padStart(2, '0')} · {n.k}</span>
            <strong className="arch__t">{n.t}</strong>
            <ul>{n.items.map((x) => <li key={x}>{x}</li>)}</ul>
          </li>
        ))}
      </ol>
      <p className="arch__cap mono arch__cap--w">write path · confirmation-gated</p>
      <ol className="arch__write">
        {write.map((w, i) => (
          <li key={w} data-gate={w === 'You confirm'} style={{ '--i': i } as React.CSSProperties}>{w}</li>
        ))}
      </ol>
    </figure>
  );
}
