export type StoredUser = {
  id: string
  email?: string
  phone?: string
  name?: string
  avatar?: string
}

export type StoredAuth = {
  token: string
  refreshToken?: string
  user?: StoredUser
}

const KEY = 'aura_companion_web_auth_v1'

export function getStoredAuth(): StoredAuth | null {
  if (typeof window === 'undefined') return null
  try {
    const raw = window.localStorage.getItem(KEY)
    if (!raw) return null
    return JSON.parse(raw) as StoredAuth
  } catch {
    return null
  }
}

export function setStoredAuth(auth: StoredAuth) {
  if (typeof window === 'undefined') return
  window.localStorage.setItem(KEY, JSON.stringify(auth))
}

export function clearStoredAuth() {
  if (typeof window === 'undefined') return
  window.localStorage.removeItem(KEY)
}

