// The demo build's guide. On the first visit a welcome card says what Peak System is and offers
// a short tour; after that a banner at the top says what the current page is for and one thing
// to try, with Back and Next through the tour. It can be folded to one line, and "Start again"
// puts the sample person back as they started.
import { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { DEMO, DEMO_KEY } from '../lib/demo.js'
import { pageFor, tourStep, TOUR } from '../lib/demo-guide.js'
import { confirmSheet, useUI } from '../store/useUI.js'
import { Button } from './ui.jsx'

const GUIDE_KEY = 'peak-demo-guide'   // 'open' | 'folded'; absent until the welcome card is answered
const read = () => { try { return localStorage.getItem(GUIDE_KEY) } catch { return null } }
const write = v => { try { localStorage.setItem(GUIDE_KEY, v) } catch { /* not kept */ } }

const TABS = [
  ['Today', 'what to do right now, hour by hour.'],
  ['Mentor', 'an AI coach that proposes changes; you accept or decline each one.'],
  ['System', 'the engine underneath: life areas, a 12-week rehearsal, the gym and the evidence.'],
]

function Welcome({ close, onTour, onLook }) {
  return (
    <div className="dg-welcome" role="dialog" aria-label="Welcome to the Peak System sample">
      <h3>Peak System, with sample data</h3>
      <p>An app that plans your whole life (sleep, training, food, focus, learning, career) and coaches you through each day.</p>
      <p className="muted">You are looking at a made-up 24-year-old who wants to get lean, think sharper and grow a career. It is the real app; only the person is invented.</p>
      <ul>{TABS.map(([t, d]) => <li key={t}><b>{t}</b>: {d}</li>)}</ul>
      <Button variant="primary" onClick={() => { close(); onTour() }}>Take the tour ({TOUR.length} short steps)</Button>
      <div style={{ height: 8 }} />
      <Button variant="ghost" className="dim" onClick={() => { close(); onLook() }}>Look around on my own</Button>
    </div>
  )
}

export default function DemoBar() {
  const loc = useLocation()
  const nav = useNavigate()
  const [mode, setMode] = useState(read)
  const set = v => { write(v); setMode(v) }

  useEffect(() => {
    if (!DEMO || mode) return
    const sheet = useUI.getState().openSheet(close => (
      <Welcome close={close} onTour={() => { set('open'); nav(TOUR[0]) }} onLook={() => set('open')} />
    ), { kind: 'center' })
    return () => sheet.close()
  }, [mode])

  if (!DEMO) return null

  const reset = () => confirmSheet({
    title: 'Start the sample again?',
    message: 'Everything you changed in this preview is dropped and the sample person comes back as they started.',
    confirmText: 'Start again',
    onConfirm: () => {
      try {
        localStorage.removeItem(DEMO_KEY)
        localStorage.removeItem('peak-system-v1')
      } catch { /* nothing stored */ }
      location.hash = '#/today'
      location.reload()
    },
  })

  if (mode !== 'open') {
    return (
      <div className="demobar folded" role="note">
        <span><b>Sample data.</b> A preview with a made-up person.</span>
        <button type="button" onClick={() => set('open')}>What is this page?</button>
        <button type="button" onClick={reset}>Start again</button>
      </div>
    )
  }

  const page = pageFor(loc.pathname)
  const step = tourStep(loc.pathname)
  const go = i => { window.scrollTo(0, 0); nav(TOUR[i]) }
  return (
    <div className="demobar" role="region" aria-label="Guide to this page">
      <div className="dg-head">
        <span className="dg-step">{step >= 0 ? `Tour ${step + 1} of ${TOUR.length}` : 'Sample data'}</span>
        <b>{page ? page.title : 'Peak System'}</b>
        <button type="button" className="dg-fold" onClick={() => set('folded')} aria-label="Hide the guide">Hide</button>
      </div>
      <p>{page ? page.what : 'A preview of Peak System with a made-up person.'}</p>
      {page && page.try && <p className="dg-try"><b>Try:</b> {page.try}</p>}
      <div className="dg-nav">
        {step > 0 && <button type="button" onClick={() => go(step - 1)}>‹ Back</button>}
        {step < 0 && <button type="button" onClick={() => go(0)}>Take the tour</button>}
        {step >= 0 && step < TOUR.length - 1 && <button type="button" className="dg-next" onClick={() => go(step + 1)}>Next: {pageFor(TOUR[step + 1]).title} ›</button>}
        {step === TOUR.length - 1 && <button type="button" className="dg-next" onClick={() => { set('folded'); nav(TOUR[0]) }}>Finish</button>}
        <button type="button" onClick={reset}>Start again</button>
      </div>
    </div>
  )
}
