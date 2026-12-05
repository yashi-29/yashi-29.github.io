import { useEffect, useRef, useState } from 'react';
import { signals, type Signal } from '../data/content';
import { stopScroll } from '../hooks/useMotion';
import './signals.css';

/** Full-size certificate viewer built on the native <dialog> (focus trap + Esc for free). */
function ProofViewer({ item, onClose }: { item: Signal | null; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement | null>(null);
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (item && !d.open) {
      d.showModal();
      stopScroll(true);
    }
    if (!item && d.open) d.close();
  }, [item]);

  return (
    <dialog
      ref={ref}
      className="proofv"
      aria-labelledby="proofv-title"
      onClose={() => {
        stopScroll(false);
        onClose();
      }}
      onClick={(e) => e.target === e.currentTarget && ref.current?.close()}
    >
      {item?.proof && (
        <div className="proofv__in">
          <header className="proofv__head">
            <div>
              <p className="mono proofv__k">{item.proof.label} · {item.proof.issuer}</p>
              <h3 id="proofv-title" className="serif proofv__t">{item.title}</h3>
            </div>
            <button type="button" className="proofv__x mono" onClick={() => ref.current?.close()} autoFocus>
              Close ✕
            </button>
          </header>
          <img src={item.proof.img} alt={`${item.proof.label} — ${item.title}, issued to Yashi Mishra`} width={1400} height={990} />
          <footer className="proofv__foot">
            <span className="mono">Each certificate carries the issuer’s QR code for verification.</span>
            <a className="link" href={item.proof.pdf} target="_blank" rel="noopener noreferrer">
              Open original PDF <span className="arr" aria-hidden="true">↗</span>
            </a>
          </footer>
        </div>
      )}
    </dialog>
  );
}

export function Signals() {
  const [open, setOpen] = useState<Signal | null>(null);

  return (
    <section id="signals" className="section signals" aria-labelledby="signals-title">
      <div className="wrap">
        <div className="sh">
          <span className="sh__ghost" aria-hidden="true">05</span>
          <p className="sh__tag rv"><b>05</b> / Signals</p>
          <h2 id="signals-title" className="sh__title">
            <span className="mask rv"><span>Tested</span></span>
            <span className="mask rv" style={{ '--d': '90ms' } as React.CSSProperties}><span><em>in the room</em>.</span></span>
          </h2>
          <p className="sh__kicker rv">Recognition, with receipts — open any certificate to see the original.</p>
        </div>

        <ol className="ledger">
          {signals.map((s, i) => (
            <li key={s.title} className="ledger__row rv" style={{ '--d': `${i * 90}ms` } as React.CSSProperties}>
              <span className="ledger__year serif">{s.year}</span>
              <div className="ledger__main">
                <h3 className="ledger__title">{s.title}</h3>
                <p className="ledger__body">{s.body}</p>
                <span className="ledger__stamp mono">{s.stamp}</span>
              </div>
              {s.proof ? (
                <button
                  type="button"
                  className="proof"
                  onClick={() => setOpen(s)}
                  data-cursor="view"
                  aria-label={`View ${s.proof.label.toLowerCase()} for ${s.title}`}
                >
                  <img src={s.proof.img} alt="" width={1400} height={990} loading="lazy" decoding="async" />
                  <span className="proof__cap mono">
                    <span>{s.proof.label}</span>
                    <span aria-hidden="true">↗</span>
                  </span>
                </button>
              ) : (
                <a href="#echograph" className="proof proof--none" data-cursor="open">
                  <span className="mono">presented live</span>
                  <span className="proof__proj serif">EchoGraph <span aria-hidden="true">→</span></span>
                </a>
              )}
            </li>
          ))}
        </ol>
      </div>

      <ProofViewer item={open} onClose={() => setOpen(null)} />
    </section>
  );
}
