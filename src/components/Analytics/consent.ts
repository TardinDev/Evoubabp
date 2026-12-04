// Consentement aux cookies de mesure d'audience (Google Analytics).
// Le choix est conservé 6 mois, durée recommandée par la CNIL, puis redemandé.

export type ConsentValue = 'granted' | 'denied'

const STORAGE_KEY = 'evoubap-cookie-consent'
const MAX_AGE_MS = 1000 * 60 * 60 * 24 * 182 // ~6 mois

export const CONSENT_CHANGED_EVENT = 'evoubap:consent-changed'
export const OPEN_SETTINGS_EVENT = 'evoubap:open-cookie-settings'

export function readConsent(): ConsentValue | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return null
    const { value, date } = JSON.parse(raw) as { value: ConsentValue; date: number }
    if (value !== 'granted' && value !== 'denied') return null
    if (Date.now() - date > MAX_AGE_MS) return null
    return value
  } catch {
    return null
  }
}

export function saveConsent(value: ConsentValue) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ value, date: Date.now() }))
  } catch {
    // stockage indisponible : le choix vaut pour la page en cours
  }
  window.dispatchEvent(new CustomEvent(CONSENT_CHANGED_EVENT, { detail: value }))
}

export function openCookieSettings() {
  window.dispatchEvent(new Event(OPEN_SETTINGS_EVENT))
}
