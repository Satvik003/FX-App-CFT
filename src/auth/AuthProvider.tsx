import React, { createContext, useCallback, useMemo, useState } from 'react'
import type { AuthContextValue, AuthState } from './authTypes'
import { clearAuth, loadAuth, saveAuth } from './authStorage'
import { dummyLogin } from './dummyAuth'

export const AuthContext = createContext<AuthContextValue | null>(null)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<AuthState | null>(() => loadAuth())

  const login = useCallback(async (username: string, password: string) => {
    const next = await dummyLogin(username, password)
    saveAuth(next)
    setState(next)
  }, [])

  const logout = useCallback(() => {
    clearAuth()
    setState(null)
  }, [])

  const value = useMemo<AuthContextValue>(
    () => ({
      isAuthenticated: Boolean(state?.token && state?.user),
      token: state?.token ?? null,
      user: state?.user ?? null,
      login,
      logout,
    }),
    [state, login, logout],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

