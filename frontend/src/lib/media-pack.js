// Exercise stills for builds that cannot ship 1,300 separate files (a claude.ai artifact holds
// at most 512). `npm run pack:media` packs img/ into a few sprite sheets plus an index; with
// VITE_MEDIA_PACK=1 the app loads a sheet when one of its stills is first shown, cuts the
// stills out and serves them as blob: URLs. Every other build uses img/ as before.
import { useEffect, useSyncExternalStore } from 'react'
import { imgSrc } from './media-src.js'

export const PACKED = (import.meta.env || {}).VITE_MEDIA_PACK === '1'
const BASE = 'img-pack/'

const urls = new Map()      // still name -> blob: URL
const packs = new Map()     // sheet number -> Promise
const subs = new Set()
let index = null            // Promise of { tile, cols, files: { name: [sheet, slot] } }
let version = 0

const subscribe = fn => { subs.add(fn); return () => subs.delete(fn) }
const snapshot = () => version

const cut = (img, tile, x, y) => new Promise(resolve => {
  const c = document.createElement('canvas')
  c.width = c.height = tile
  c.getContext('2d').drawImage(img, x, y, tile, tile, 0, 0, tile, tile)
  c.toBlob(b => resolve(b && URL.createObjectURL(b)), 'image/jpeg', 0.9)
})

function loadSheet(n, { tile, cols, files }) {
  if (!packs.has(n)) {
    const img = new Image()
    img.src = `${BASE}sheet-${n}.jpg`
    packs.set(n, img.decode()
      .then(() => Promise.all(Object.entries(files).filter(([, [s]]) => s === n).map(async ([name, [, i]]) => {
        const url = await cut(img, tile, (i % cols) * tile, Math.floor(i / cols) * tile)
        if (url) urls.set(name, url)
      })))
      .then(() => { version++; subs.forEach(fn => fn()) })
      .catch(() => packs.delete(n)))   // a sheet that failed is tried again the next time it is needed
  }
  return packs.get(n)
}

function request(name) {
  index ??= fetch(BASE + 'index.json').then(r => r.json()).catch(() => { index = null; return { files: {} } })
  index.then(ix => { const at = ix.files[name]; if (at) loadSheet(at[0], ix) })
}

// The still's URL, or undefined while its pack loads (the component renders again once it has).
export function useStill(ex) {
  useSyncExternalStore(subscribe, snapshot)
  const name = ex?.img
  const url = !name ? undefined : PACKED ? urls.get(name) : imgSrc(ex)
  useEffect(() => { if (PACKED && name && !url) request(name) }, [name, url])
  return url
}
