import { about, education, site } from '../data/content';
import './about.css';

export function About() {
  return (
    <section id="context" className="section about" aria-labelledby="context-title">
      <div className="wrap">
        <div className="sh">
          <p className="sh__tag rv"><b>01</b> / Context</p>
        </div>

        <div className="about__grid">
          <aside className="about__side">
            <figure className="portrait rv" data-reveal>
              <div className="portrait__frame">
                <picture>
                  <source srcSet={site.photo.webp} type="image/webp" />
                  <img
                    src={site.photo.jpg}
                    alt="Portrait of Yashi Mishra"
                    width={960}
                    height={1200}
                    loading="lazy"
                    decoding="async"
                  />
                </picture>
                {/* a detection box — a nod to the vision work */}
                <span className="portrait__box" aria-hidden="true">
                  <span className="portrait__tag mono">subject · yashi_mishra</span>
                </span>
              </div>
              <figcaption className="label">Yashi Mishra — AI/ML engineer</figcaption>
            </figure>

            <dl className="edu rv" style={{ '--d': '120ms' } as React.CSSProperties}>
              <dt className="label">Education</dt>
              <dd>
                <strong>{education.school}</strong>
                <span>{education.degree}</span>
                <span className="mono edu__p">{education.period}</span>
              </dd>
            </dl>
          </aside>

          <div className="about__main">
            <h2 id="context-title" className="about__lede serif">
              <span className="rv" style={{ display: 'block' }}>{about.lede}</span>
            </h2>
            <div className="about__body">
              {about.body.map((p, i) => (
                <p key={i} className="rv" style={{ '--d': `${i * 90}ms` } as React.CSSProperties}>{p}</p>
              ))}
            </div>

            <ol className="principles">
              {about.principles.map((p, i) => (
                <li key={p.k} className="rv" style={{ '--d': `${i * 80}ms` } as React.CSSProperties}>
                  <span className="principles__n mono">{String(i + 1).padStart(2, '0')}</span>
                  <span className="principles__k serif">{p.k}</span>
                  <span className="principles__v">{p.v}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
