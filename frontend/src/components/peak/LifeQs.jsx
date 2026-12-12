// How you live now: the habit questions of the first run (Setup, step 3) and Settings. One tap per
// question; tapping the chosen answer again clears it. The answers shape the life graph on Home
// (peak/lifemodel.js): a habit you do not have is left out, one that pulls the wrong way is marked.
import { LIFE_QS } from '../../peak/engine/person.js'

export default function LifeQs({ value = {}, onChange }) {
  const set = (q, v) => {
    const next = Object.assign({}, value)
    if (next[q] === v) delete next[q]; else next[q] = v
    onChange(next)
  }
  return (
    <div className="lq">
      {LIFE_QS.map((q, i) => (
        <div key={q.id} className="lq-q" role="group" aria-labelledby={'lq-' + q.id}>
          {(i === 0 || LIFE_QS[i - 1].g !== q.g) && <h3 className="lq-g">{q.g}</h3>}
          <span className="lq-t" id={'lq-' + q.id}>{q.t}</span>
          <div className="lq-o">
            {q.o.map(([id, t]) => (
              <button key={id} type="button" className={'lq-b' + (value[q.id] === id ? ' on' : '')} aria-pressed={value[q.id] === id} onClick={() => set(q.id, id)}>{t}</button>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}
