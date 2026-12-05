import { useState } from 'react';
import { site } from '../data/content';
import './contact.css';

export function Contact() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${site.email}`;
    }
  };

  return (
    <section id="respond" className="contact" aria-labelledby="respond-title">
      <div className="wrap">
        <p className="sh__tag rv contact__tag"><b>06</b> / Respond</p>
        <h2 id="respond-title" className="contact__title serif">
          <span className="mask rv"><span>Let’s build AI</span></span>
          <span className="mask rv" style={{ '--d': '90ms' } as React.CSSProperties}><span>that <em>shows its work</em>.</span></span>
        </h2>
        <p className="contact__lede rv">
          Open to conversations about AI/ML engineering, agentic systems, research collaborations and product work.
        </p>

        <div className="contact__mail rv">
          <a href={`mailto:${site.email}`} className="contact__email serif" data-cursor="write">
            {site.email}
          </a>
          <button type="button" className="contact__copy mono" onClick={copy} aria-live="polite">
            {copied ? 'Copied ✓' : 'Copy'}
          </button>
        </div>

        <ul className="contact__links rv">
          <li><a href={site.linkedin} target="_blank" rel="noopener noreferrer"><span>LinkedIn</span><span className="mono">/in/yashimishra29 ↗</span></a></li>
          <li><a href={site.github} target="_blank" rel="noopener noreferrer"><span>GitHub</span><span className="mono">/yashi-29 ↗</span></a></li>
          <li><a href={site.resume} download><span>Resume</span><span className="mono">PDF ↓</span></a></li>
        </ul>
      </div>

      <footer className="foot">
        <div className="wrap foot__in">
          <span>© {new Date().getFullYear()} {site.name}</span>
          <span>AI that shows its work.</span>
          <a href="#query" className="link">Back to the query <span className="arr" aria-hidden="true">↑</span></a>
        </div>
      </footer>
    </section>
  );
}
