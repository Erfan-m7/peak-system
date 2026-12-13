// The two lists that come with the Peak System map (peak/research.js, from docs/research/performance):
// popular claims checked against the research, and a base blood panel, what to test and when to act.
// Folded away under the map on the Life page; the panel also opens on its own (`open`).
import { MYTHS, PANEL } from '../../peak/lifemodel.js'

export default function Evidence({ open = '' }) {
  return (
    <section className="sect lm-ev" aria-labelledby="lm-ev-h">
      <h2 className="sect-t" id="lm-ev-h">Checked against the research</h2>
      <details open={open === 'panel'}>
        <summary>A base blood panel: what to test, and when to act</summary>
        <ul>
          {PANEL.map(p => (
            <li key={p.m}>
              <b>{p.m}</b>
              <span>{p.why}</span>
              <span className="lm-act">Act: {p.act}</span>
            </li>
          ))}
        </ul>
      </details>
      <details open={open === 'myths'}>
        <summary>{MYTHS.length} popular claims that the research does not back</summary>
        <ul>
          {MYTHS.map(m => (
            <li key={m.claim}>
              <b>{m.claim}</b>
              <span>{m.t}</span>
              {m.cite && (m.url ? <a href={m.url} target="_blank" rel="noreferrer">{m.cite}</a> : <span>{m.cite}</span>)}
            </li>
          ))}
        </ul>
      </details>
      <p className="sect-f">The blood panel is a guide to talk through with your doctor, not a diagnosis.</p>
    </section>
  )
}
