import { useMemo } from 'react'
import type { Action } from './authTypes'
import { useAuth } from './useAuth'
import { can } from './permissions'

export function useCan(action: Action): boolean {
  const { user } = useAuth()
  return useMemo(() => {
    if (!user) return false
    return can(user.role, action)
  }, [user, action])
}

