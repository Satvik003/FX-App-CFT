import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { fetchPermissions, updatePermissions } from '../api/admin'
import type { PermissionUser } from '../api/types'

const KEY = ['admin', 'permissions'] as const

function is304(e: unknown): boolean {
  return (e as { response?: { status?: number } })?.response?.status === 304
}

export function usePermissions() {
  const queryClient = useQueryClient()
  return useQuery({
    queryKey: KEY,
    queryFn: async ({ queryKey }) => {
      const prev = queryClient.getQueryData(queryKey)
      try {
        return await fetchPermissions()
      } catch (e) {
        if (is304(e) && prev) return prev
        throw e
      }
    },
    placeholderData: (prev) => prev,
  })
}

export function useUpdatePermissions(onSuccess?: () => void) {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (users: PermissionUser[]) => updatePermissions(users),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: KEY })
      onSuccess?.()
    },
  })
}
