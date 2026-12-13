// The demo build's guide. On the first visit a welcome card says what Peak System is and offers
// a short tour; after that one slim line at the top names the page in a few words, with Back and
// Next through the tour. A tap on the line shows what the page is for and one thing to try. It can
// be hidden, and "Start again" puts the sample person back as they started.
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
  ['Peak', 'a short briefing, the one move that matters for your goal, and a box to ask anything.'],
  ['Map', 'how what you do reaches how you perform and your goals, from research.'],
  ['Progress', 'how it is going.'],
]

function Welcome({ close, onTour, onLook, onFresh }) {
  return (
    <div className="dg-welcome" role="dialog" aria-label="Welcome to the Peak System sample">
      <h3>Peak System</h3>
      <p>An app that plans your whole life and coaches you through each day. This is the real app, set up with a real career plan and made-up logs: 22, an eTrading engineer at a bank in Perth, working through fixed income and AI engineering toward a quant developer role, while staying fit and studying every day.</p>
      <ul>{TABS.map(([t, d]) => <li key={t}><b>{t}</b>: {d}</li>)}</ul>
      <Button variant="primary" onClick={() => { close(); onTour() }}>Take the tour ({TOUR.length} short steps)</Button>
      <div style={{ height: 8 }} />
      <Button variant="ghost" className="dim" onClick={() => { close(); onLook() }}>Look around on my own</Button>
      <Button variant="ghost" className="dim" onClick={() => { close(); onFresh() }}>Build your own plan in a minute</Button>
    </div>
  )
}

export default function DemoBar() {
  const loc = useLocation()
  const nav = useNavigate()
  const [mode, setMode] = useState(read)
  const [more, setMore] = useState(false)
  const set = v => { write(v); setMode(v) }

  useEffect(() => {
    if (!DEMO || mode) return
    const sheet = useUI.getState().openSheet(close => (
      <Welcome close={close} onTour={() => { set('open'); nav(TOUR[0]) }} onLook={() => set('open')} onFresh={() => { set('open'); freshNow() }} />
    ), { kind: 'center' })
    return () => sheet.close()
  }, [mode])

  if (!DEMO) return null

  const freshNow = () => {
    try {
      localStorage.removeItem('peak-system-v1')
      localStorage.setItem(DEMO_KEY, '1')
    } catch { /* nothing stored */ }
    location.hash = '#/today'
    location.reload()
  }
  // your own plan instead of the sample person's: the 60-second start, kept in this browser only
  const fresh = () => confirmSheet({
    title: 'Start fresh as yourself?',
    message: 'The sample person is cleared and you answer three short questions to build your own plan. It stays in this browser; "Start the sample again" brings the sample back.',
    confirmText: 'Start fresh',
    onConfirm: freshNow,   // seeded already: the sample does not come back on its own
  })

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
      <div className="demobar slim folded" role="note">
        <span>Sample data</span>
        <button type="button" onClick={() => set('open')}>Guide</button>
        <button type="button" onClick={reset}>Start again</button>
      </div>
    )
  }

  const page = pageFor(loc.pathname)
  const step = tourStep(loc.pathname)
  const go = i => { setMore(false); window.scrollTo(0, 0); nav(TOUR[i]) }
  const last = step === TOUR.length - 1
  return (
    <div className="demobar slim" role="region" aria-label="Guide to this page">
      <div className="dg-row">
        {step >= 0 && <span className="dg-n">{step + 1}/{TOUR.length}</span>}
        <button type="button" className="dg-line" aria-expanded={more} onClick={() => setMore(v => !v)}>
          <b>{page ? page.title : 'Sample'}</b> <span>{page ? page.short : 'A made-up person.'}</span>
        </button>
        {step > 0 && <button type="button" className="dg-i" aria-label="Back" onClick={() => go(step - 1)}>‹</button>}
        {step < 0 && <button type="button" className="dg-t" onClick={() => go(0)}>Tour</button>}
        {step >= 0 && !last && <button type="button" className="dg-i dg-go" aria-label={`Next: ${pageFor(TOUR[step + 1]).title}`} onClick={() => go(step + 1)}>›</button>}
        {last && <button type="button" className="dg-t" onClick={() => { set('folded'); nav(TOUR[0]) }}>Done</button>}
        <button type="button" className="dg-i" aria-label="Hide the guide" onClick={() => set('folded')}>×</button>
      </div>
      {more && (
        <div className="dg-more">
          {page && <p>{page.what}</p>}
          {page && page.try && <p className="dg-try">Try: {page.try}</p>}
          <div className="dg-acts">
            <button type="button" onClick={fresh}>Start fresh as yourself</button>
            <button type="button" onClick={reset}>Start the sample again</button>
          </div>
        </div>
      )}
    </div>
  )
}
