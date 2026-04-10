import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

function isRunningStandalone(): boolean {
  // Standards-based (Chrome/Edge/Android/Desktop)
  if (window.matchMedia?.('(display-mode: standalone)').matches) return true
  // iOS Safari (non-standard)
  return (navigator as unknown as { standalone?: boolean }).standalone === true
}

async function bumpPwaMetric(
  key: 'installs' | 'standaloneSessions' | 'webSessions',
): Promise<void> {
  try {
    const { isFirebaseConfigured, getFirestoreDb } = await import('./lib/firebase')
    if (!isFirebaseConfigured()) return

    const { doc, increment, serverTimestamp, setDoc } = await import('firebase/firestore')
    const db = getFirestoreDb()
    await setDoc(
      doc(db, 'metrics', 'pwa'),
      { [key]: increment(1), updatedAt: serverTimestamp() },
      { merge: true },
    )
  } catch {
    // best-effort metrics; never block or crash startup
  }
}

if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch(() => {
      // best-effort; app should still run without SW
    })
  })
}

// Track "downloads" (PWA installs) + standalone usage.
if (import.meta.env.PROD) {
  window.addEventListener('appinstalled', () => {
    void bumpPwaMetric('installs')
  })

  try {
    const standalone = isRunningStandalone()
    const dayKey = new Date().toISOString().slice(0, 10)
    const dedupeKey = `pwa:sessionCounted:${standalone ? 'standalone' : 'web'}:${dayKey}`

    if (!localStorage.getItem(dedupeKey)) {
      localStorage.setItem(dedupeKey, '1')
      void bumpPwaMetric(standalone ? 'standaloneSessions' : 'webSessions')
    }
  } catch {
    // Some environments (e.g. strict Safari privacy modes) can throw on storage access.
    // Metrics must never break app startup.
  }
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
