// "Your plan": the definition by section, each row "label · value · why", tappable to change it.
// The rows come from mentorHomeModel().plan (peak/mentor/home.js), which says how each value is
// edited; every edit is edit(path, value) through actPlanEdit, so it is checked by the schema and
// recorded as the person's own change. A value that holds objects is edited with the form its path
// declares (FormEditor, the same one the area pages use). Values with no editor here open the page
// that owns them.
import { useState } from 'react'
import Icon from '../../Icon.jsx'
import { Button, NumberField, Switch } from '../../ui.jsx'
import { EditSheet, PickSheet } from '../system/AreaParts.jsx'
import { openForm, DaysSheet } from '../FormEditor.jsx'
import { openArrange } from './Arrange.jsx'
import { useUI, confirmSheet } from '../../../store/useUI.js'
import { actPlanEdit, actEndTrade, actFloor, mentorHomeModel } from '../../../peak/mentor/home.js'
import { usePeak } from '../../../peak/store.js'
import { go } from '../../../lib/nav.js'
import '../../../styles/areas.css'
import '../../../styles/mentor.css'

const sheet = render => useUI.getState().openSheet(render)

// one of a set: the option list, with the reason the value has now
function ChoiceSheet({ r, close }) {
  return (
    <div className="ar-sheet">
      <h3>{r.label}</h3>
      {(r.explain || r.why) && <p className="small muted ar-hint">{r.explain || r.why}</p>}
      <div className="sect-b">
        {r.options.map(o => (
          <button key={String(o.id)} type="button" className="lrow tap" aria-pressed={o.id === r.value} onClick={() => { if (!actPlanEdit(r.path, o.id).error) close() }}>
            <span className="lrow-m"><span className="lrow-t">{o.t}</span></span>
            {o.id === r.value && <Icon name="check" className="lrow-k" />}
          </button>
        ))}
      </div>
      <div className="ar-sheetf"><Button type="button" onClick={close}>Cancel</Button></div>
    </div>
  )
}

// the sleep floor: two numbers that are one value
function FloorSheet({ r, close }) {
  const f = r.floor
  const [week, setWeek] = useState(f.week)
  const [night, setNight] = useState(f.night)
  const submit = e => {
    e.preventDefault()
    if (!actFloor(week, night).error) close()
  }
  return (
    <form className="ar-sheet" onSubmit={submit}>
      <h3>{r.label}</h3>
      <p className="small muted ar-hint">{r.explain} Hours, to the nearest quarter: {f.weekMin} to {f.weekMax} on average, and from {f.nightMin} up to that on any one night.</p>
      <label className="ar-numrow">
        <span className="mn-floorl">A night, averaged over a week</span>
        <NumberField className="field" value={week} nullable onChange={setWeek} />
        <span className="muted">h</span>
      </label>
      <label className="ar-numrow">
        <span className="mn-floorl">On any single night</span>
        <NumberField className="field" value={night} nullable onChange={setNight} />
        <span className="muted">h</span>
      </label>
      <p className="pk-tiny">No driving tired, whatever the floor.</p>
      <div className="ar-sheetf">
        <Button type="button" onClick={close}>Cancel</Button>
        <Button variant="primary" type="submit">Save</Button>
      </div>
    </form>
  )
}

// a value that cannot be changed here: why it is set that way, and where it can be changed
function InfoSheet({ r, close }) {
  const why = r.explain || r.why
  const goTo = r.link ? () => { close(); go(r.link.v, r.link.to) } : null
  return (
    <div className="ar-sheet">
      <h3>{r.label}</h3>
      <p className="mn-infov">{r.valueTxt}</p>
      {why && <p className="small muted ar-hint">{why}</p>}
      <div className="ar-sheetf">
        <Button type="button" onClick={close}>Close</Button>
        {goTo && <Button variant="primary" type="button" onClick={goTo}>Open {r.link.t}</Button>}
      </div>
    </div>
  )
}

// what tapping a row does, or null when there is nothing to do
function opener(r) {
  if (r.kind === 'link' && r.link) return (r.explain || r.why) ? () => sheet(close => <InfoSheet r={r} close={close} />) : () => go(r.link.v, r.link.to)
  if (r.kind === 'arrange' && r.arrange) return () => openArrange(r.arrange)
  if (!r.can) return (r.explain || r.why) ? () => sheet(close => <InfoSheet r={r} close={close} />) : null
  if (r.kind === 'choice') return () => sheet(close => <ChoiceSheet r={r} close={close} />)
  if (r.kind === 'days') return () => sheet(close => <DaysSheet title={r.label} hint={r.hint} value={r.value} save={v => actPlanEdit(r.path, v)} close={close} />)
  if (r.kind === 'form') return () => openForm(r.path)
  if (r.kind === 'floor') return () => sheet(close => <FloorSheet r={r} close={close} />)
  if (r.kind === 'list' && r.options) return () => sheet(close => <PickSheet title={r.label} options={r.options} value={r.value} save={v => actPlanEdit(r.path, v)} close={close} />)
  if (r.kind === 'trade') {
    if (!r.running) return () => openForm(r.path)
    return () => confirmSheet({ title: 'End the sleep trade?', message: r.tradeNote, confirmText: r.action.label, onConfirm: () => { actEndTrade() } })
  }
  if (['number', 'time', 'text', 'long', 'list'].includes(r.kind)) {
    return () => sheet(close => <EditSheet title={r.label} hint={[r.explain || r.why, r.hint && `Allowed: ${r.hint}.`].filter(Boolean).join(' ')} kind={r.kind} value={r.value} maxLen={r.maxLen} save={v => actPlanEdit(r.path, v)} close={close} />)
  }
  return null
}

// One line per value: its name and what it is now. Why it is set that way, and the change itself,
// are in the sheet a tap opens; a switch says why in its row, since it has no sheet.
function PlanRow({ r }) {
  const main = (
    <span className="lrow-m">
      <span className="lrow-t">{r.label}</span>
      {r.wide && <span className="mn-wide">{r.valueTxt}</span>}
      {r.kind === 'bool' && (r.explain || r.why) && <span className="lrow-s">{r.explain || r.why}</span>}
    </span>
  )
  if (r.kind === 'bool' && r.can) {
    return (
      <div className="lrow mn-prow">
        {main}
        <label className="mn-sw"><span className="mn-sr">{r.label}</span><Switch checked={!!r.value} onChange={v => actPlanEdit(r.path, v)} /></label>
      </div>
    )
  }
  const open = opener(r)
  const value = !r.wide && <span className="lrow-v">{r.valueTxt}</span>
  if (!open) return <div className="lrow mn-prow">{main}{value}</div>
  return (
    <button type="button" className="lrow tap mn-prow" onClick={open}>
      {main}{value}<Icon name="chevronRight" className="lrow-c" />
    </button>
  )
}

function Section({ s }) {
  return (
    <section className="sect mn-plans" aria-label={s.t}>
      <h3 className="sect-t">{s.t}</h3>
      {s.groups ? s.groups.map(g => (
        <details className="mn-grp" key={g.id}>
          <summary>
            <Icon name={g.id} />
            <b>{g.t}</b>
            <span className="pk-tiny">{g.line}</span>
          </summary>
          <div className="sect-b">
            {g.onRow && <PlanRow r={g.onRow} />}
            {g.rows.map(r => <PlanRow key={r.path} r={r} />)}
          </div>
        </details>
      )) : (
        <div className="sect-b">
          {s.rows.map(r => <PlanRow key={r.path} r={r} />)}
        </div>
      )}
      {s.note && <p className="sect-f">{s.note}</p>}
    </section>
  )
}

// One tile's values in a sheet, read fresh from the model so an edit shows at once: a section of
// the plan, or the values of one life area being worked on.
function TileSheet({ id, close }) {
  usePeak()
  const m = mentorHomeModel()
  const t = (m.tiles || []).find(x => x.id === id)
  if (!t) { close(); return null }
  return (
    <div className="mn-secsheet">
      <section className="sect mn-plans" aria-label={t.t}>
        <h3 className="sect-t">{t.t}</h3>
        <div className="sect-b">{t.rows.map(r => <PlanRow key={r.path} r={r} />)}</div>
      </section>
      <div className="ar-sheetf"><Button type="button" onClick={close}>Done</Button></div>
    </div>
  )
}

/** The plan at a glance: one tile per part of it, life areas included, in the order of the
    person's goals (mentor/home.js planTiles); a tap opens that part. */
export function PlanTiles({ tiles }) {
  return (
    <div className="mn-tiles">
      {tiles.map(t => (
        <button key={t.id} type="button" className="mn-tile" onClick={() => sheet(close => <TileSheet id={t.id} close={close} />)}>
          <span className="mn-tilei"><Icon name={t.icon} /></span>
          <b>{t.t}</b>
          {t.lines.map(l => (
            <span key={l.label} className="mn-tilel"><span>{l.label}</span> {l.value}</span>
          ))}
        </button>
      ))}
    </div>
  )
}

// The plan a person reads; the rest (identity, each area's values, the engine's own settings,
// the layout) is folded under More on the Mentor page.
export const CORE = ['food', 'sleep', 'train', 'day']
const LEFT = ['food', 'sleep']

/** plan = mentorHomeModel().plan; only = which section ids to show */
export default function PlanList({ plan, only, note = true }) {
  const list = plan.sections.filter(s => !only || only.includes(s.id))
  return (
    <>
      {note && <p className="pk-note">{plan.note}</p>}
      <div className="cols mn-cols">
        <div>{list.filter(s => LEFT.includes(s.id)).map(s => <Section key={s.id} s={s} />)}</div>
        <div>{list.filter(s => !LEFT.includes(s.id)).map(s => <Section key={s.id} s={s} />)}</div>
      </div>
    </>
  )
}
