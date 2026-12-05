import { Fragment, useState } from 'react';
import { skillGroups, workCols, type WorkId } from '../data/content';
import './index.css';

const anchor: Record<WorkId, string> = {
  atlas: '#run-atlas',
  zyra: '#run-zyra',
  basecamp: '#run-basecamp',
  echograph: '#echograph',
  docu: '#docu',
  vega: '#vega',
  asl: '#asl',
  tiny: '#artifacts',
};

type Hot = { skill?: string; col?: WorkId } | null;

export function Index() {
  const [hot, setHot] = useState<Hot>(null);
  const colLit = (c: WorkId, used: WorkId[], name: string) =>
    hot?.col === c || (hot?.skill === name && used.includes(c));
  const rowLit = (name: string, used: WorkId[]) =>
    hot?.skill === name || (hot?.col !== undefined && used.includes(hot.col));

  return (
    <section id="index" className="section index" aria-labelledby="index-title">
      <div className="wrap">
        <div className="sh">
          <span className="sh__ghost" aria-hidden="true">04</span>
          <p className="sh__tag rv"><b>04</b> / Index</p>
          <h2 id="index-title" className="sh__title">
            <span className="mask rv"><span>Depth,</span></span>
            <span className="mask rv" style={{ '--d': '90ms' } as React.CSSProperties}><span><em>mapped</em>.</span></span>
          </h2>
          <p className="sh__kicker rv">
            Not a badge wall. Every mark is a place a skill was actually used. Hover a skill or a project to trace the
            connections. Skills without marks are ones I work with but haven’t shipped in public work yet.
          </p>
        </div>

        {/* Desktop: interactive matrix */}
        <div className="matrix rv" onPointerLeave={() => setHot(null)}>
          <table>
            <caption className="sr-only">Skills mapped to the work where each was used</caption>
            <thead>
              <tr>
                <th scope="col" className="matrix__corner label">skill ↓ / work →</th>
                {workCols.map((c) => (
                  <th
                    key={c.id}
                    scope="col"
                    data-lit={hot?.col === c.id || (hot?.skill !== undefined && skillGroups.some((g) => g.skills.some((s) => s.name === hot.skill && s.used.includes(c.id))))}
                    onPointerEnter={() => setHot({ col: c.id })}
                  >
                    <a href={anchor[c.id]} onFocus={() => setHot({ col: c.id })} onBlur={() => setHot(null)}>
                      <span>{c.label}</span>
                    </a>
                  </th>
                ))}
                <th scope="col" className="matrix__count label">uses</th>
              </tr>
            </thead>
            <tbody>
              {skillGroups.map((g) => (
                <Fragment key={g.group}>
                  <tr className="matrix__group">
                    <th scope="rowgroup" colSpan={workCols.length + 2}>{g.group}</th>
                  </tr>
                  {g.skills.map((s) => (
                    <tr
                      key={s.name}
                      data-lit={rowLit(s.name, s.used)}
                      data-dim={hot !== null && !rowLit(s.name, s.used)}
                      data-empty={s.used.length === 0}
                      onPointerEnter={() => setHot({ skill: s.name })}
                    >
                      <th scope="row">{s.name}</th>
                      {workCols.map((c) => {
                        const used = s.used.includes(c.id);
                        return (
                          <td key={c.id} data-used={used} data-lit={used && colLit(c.id, s.used, s.name)}>
                            {used ? <span className="matrix__mark"><span className="sr-only">used in {c.label}</span></span> : <span className="matrix__dot" aria-hidden="true" />}
                          </td>
                        );
                      })}
                      <td className="matrix__n mono">{s.used.length || '—'}</td>
                    </tr>
                  ))}
                </Fragment>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile: the same data as a readable list */}
        <div className="skilllist">
          {skillGroups.map((g) => (
            <section key={g.group} className="skilllist__g rv">
              <h3 className="label">{g.group}</h3>
              <ul>
                {g.skills.map((s) => (
                  <li key={s.name}>
                    <span className="skilllist__n">{s.name}</span>
                    <span className="skilllist__u mono">
                      {s.used.length
                        ? s.used.map((u) => workCols.find((c) => c.id === u)!.label).join(' · ')
                        : '—'}
                    </span>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </section>
  );
}
