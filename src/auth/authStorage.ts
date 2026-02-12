import type { AuthState } from './authTypes'

const KEY = 'fxcm_auth_v1'

export function loadAuth(): AuthState | null {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw) as AuthState
    if (!parsed?.token || !parsed?.user?.username || !parsed?.user?.role) return null
    return parsed
  } catch {
    return null
  }
}

export function saveAuth(state: AuthState): void {
  localStorage.setItem(KEY, JSON.stringify(state))
}

export function clearAuth(): void {
  localStorage.removeItem(KEY)
}

export function getStoredToken(): string | null {
  const state = loadAuth()
  return state?.token ?? null
}

