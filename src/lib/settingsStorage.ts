export type AppSettings = {
  mainApiBaseUrl: string
  cvApiBaseUrl: string
}

const KEY = 'aura_companion_web_settings_v1'

const DEFAULTS: AppSettings = {
  mainApiBaseUrl:
    process.env.NEXT_PUBLIC_MAIN_API_BASE_URL ?? 'http://127.0.0.1:3000',
  cvApiBaseUrl: process.env.NEXT_PUBLIC_CV_API_BASE_URL ?? 'http://127.0.0.1:8002',
}

export function getSettings(): AppSettings {
  if (typeof window === 'undefined') return DEFAULTS
  try {
    const raw = window.localStorage.getItem(KEY)
    if (!raw) return DEFAULTS
    const parsed = JSON.parse(raw) as Partial<AppSettings>
    return {
      mainApiBaseUrl: parsed.mainApiBaseUrl || DEFAULTS.mainApiBaseUrl,
      cvApiBaseUrl: parsed.cvApiBaseUrl || DEFAULTS.cvApiBaseUrl,
    }
  } catch {
    return DEFAULTS
  }
}

export function setSettings(next: AppSettings) {
  if (typeof window === 'undefined') return
  window.localStorage.setItem(KEY, JSON.stringify(next))
}

export function getDefaultSettings(): AppSettings {
  return DEFAULTS
}

