// Links between habits and outcomes in the person's own days (legacy part_links.js views).
// The numbers and every sentence come from peak/links.js; nothing here claims cause.
import { linkRowsModel, drinkChainModel } from '../../peak/links.js'
import '../../styles/system.css'

export function LinkRows({ shown, n = 5, rows }) {
  const list = rows || linkRowsModel(shown, n)
  if (!list.length) return null
  return (
    <ul className="sy-lkl">
      {list.map(x => (
        <li key={x.lv + x.oc} className="sy-lkr">
          <span><b>{x.lbl}</b> <span aria-hidden="true">→</span><span className="sy-vh"> goes with </span> {x.outcome}</span>
          <span className="small muted">{x.txt} · {x.days} · {x.strength}</span>
        </li>
      ))}
    </ul>
  )
}

// Tonight → tomorrow, under the drink-limit step: what a dry night went with in his own days.
export function DrinkChain({ k }) {
  const m = drinkChainModel(k)
  if (!m) return null
  return (
    <p className="sy-chain pk-tiny">
      <span className="sy-chain-d" aria-hidden="true" />
      {m.txt}
    </p>
  )
}
