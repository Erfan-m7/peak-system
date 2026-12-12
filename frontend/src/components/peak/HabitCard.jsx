// Home's habit card: the habit you're building, today's step of it, one tap to mark the day, the
// week as dots and the days kept toward the ~66 it takes to become automatic. With no habit yet,
// the one your life map suggests, ready to start. Model: peak/habit.js habitModel.
import { Link } from 'react-router-dom'
import { habitModel, actHabitDay, actStartHabit } from '../../peak/habit.js'
import { ROUTES } from '../../lib/nav.js'

const list3 = a => (a.length > 1 ? `${a.slice(0, -1).join(', ')} and ${a[a.length - 1]}` : a[0] || '')

export function HabitDots({ week, label }) {
  return (
    <span className="hb-dots" role="img" aria-label={label}>
      {week.map(d => <span key={d.k} className={'hm-dot ' + (d.ok === 1 ? 'y' : d.ok === 0 ? 'n' : d.ok === undefined ? 'x' : 'o')} />)}
    </span>
  )
}

export default function HabitCard({ k }) {
  const m = habitModel(k)
  if (!m.active) {
    const s = m.suggest
    return (
      <section className="hb-card" aria-label="Build a habit">
        <span className="hm-eyebrow">Build a habit</span>
        {s ? (
          <>
            <h2 className="hb-t">{s.t}</h2>
            <p className="hb-why">Suggested from your life map: it’s your biggest lever.</p>
            <div className="hm-nowa">
              <button type="button" className="btn primary" onClick={() => actStartHabit({preset: s.preset, time: s.time, k})}>Start this</button>
              <Link className="hm-later" to={ROUTES.habit}>Choose another</Link>
            </div>
          </>
        ) : (
          <>
            <h2 className="hb-t">One habit at a time</h2>
            <p className="hb-why">Pick one, like waking up at 5 am, and build it step by step.</p>
            <div className="hm-nowa"><Link className="btn primary" to={ROUTES.habit}>Choose a habit</Link></div>
          </>
        )}
      </section>
    )
  }
  return (
    <section className="hb-card on" aria-label="The habit you're building">
      <Link className="hb-head" to={ROUTES.habit}>
        <span className="hm-eyebrow">Habit you’re building · {m.soon ? 'starts tomorrow' : `day ${m.day}`}</span>
        <h2 className="hb-t">{m.todayT}{m.soon ? ' tomorrow' : m.ramp ? ' today' : ''}</h2>
        {m.ramp
          ? <p className="hb-why">Aiming for {m.ramp.goal} by {m.ramp.by}, 15 minutes at a time.</p>
          : m.cue && <p className="hb-why">{m.cue}.</p>}
        {m.node && m.node.feeds.length > 0 && <p className="hm-feeds">Feeds your <b>{list3(m.node.feeds.map(x => x.toLowerCase()))}</b></p>}
      </Link>
      {!m.soon && <div className="hm-nowa">
        {m.today === 1
          ? <><span className="hb-kept">Kept today{m.auto ? ', from your sleep log' : ''}</span>{!m.auto && <button type="button" className="hm-later" onClick={() => actHabitDay(k, null)}>Undo</button>}</>
          : m.today === 0 && m.auto
            ? <><span className="hb-miss">Not today, from your sleep log</span><button type="button" className="hm-later" onClick={() => actHabitDay(k, 1)}>I did it</button></>
            : <>
                <button type="button" className="btn primary" onClick={() => actHabitDay(k, 1)}>Done</button>
                <button type="button" className="hm-later" onClick={() => actHabitDay(k, m.today === 0 ? null : 0)}>{m.today === 0 ? 'Undo' : 'Not today'}</button>
              </>}
      </div>}
      <div className="hb-prog">
        <HabitDots week={m.week} label={`Last 7 days: kept on ${m.week.filter(d => d.ok === 1).length}`} />
        <span className="hb-count"><b>{m.kept}</b> of ~{m.of} days to automatic</span>
        <span className="hb-bar" aria-hidden="true"><i style={{width: `${Math.round(m.progress * 100)}%`}} /></span>
      </div>
    </section>
  )
}
