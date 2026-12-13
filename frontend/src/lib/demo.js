// The demo build (`npm run build:demo`): the app with no server, as a guest, on a sample person.
// Everything else is the real app. Used for a shareable preview, e.g. a claude.ai artifact.
export const DEMO = (import.meta.env || {}).VITE_DEMO === '1'   // guarded: plain Node (e2e) has no import.meta.env
export const DEMO_KEY = 'peak-demo-v14'   // raise it when the sample person changes: every viewer is seeded again
