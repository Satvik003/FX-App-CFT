import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import {
  fetchClientUsageList,
  fetchClientUsage,
  createClientUsage,
  updateClientUsage,
  deleteClientUsage,
  importClientUsage,
  exportClientUsageBlob,
} from '../api/clientUsage'
import type { ListParams } from '../api/types'
import type { ClientUsageCreate, ClientUsageUpdate } from '../api/types'

const LIST_KEY = ['client-usage'] as const
const DETAIL_KEY = (id: number) => ['client-usage', id] as const

export function useClientUsageList(params: ListParams) {
  return useQuery({
    queryKey: [...LIST_KEY, params],
    queryFn: () => fetchClientUsageList(params),
    placeholderData: (prev) => prev,
  })
}

export function useClientUsage(id: number | null) {
  return useQuery({
    queryKey: DETAIL_KEY(id ?? 0),
    queryFn: () => fetchClientUsage(id!),
    enabled: id != null && id > 0,
    placeholderData: (prev) => prev,
  })
}

export function useCreateClientUsage(onSuccess?: () => void) {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (body: ClientUsageCreate) => createClientUsage(body),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: LIST_KEY })
      qc.invalidateQueries({ queryKey: ['stats'] })
      onSuccess?.()
    },
  })
}

export function useUpdateClientUsage(onSuccess?: () => void) {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ id, body }: { id: number; body: ClientUsageUpdate }) =>
      updateClientUsage(id, body),
    onSuccess: (_, { id }) => {
      qc.invalidateQueries({ queryKey: LIST_KEY })
      qc.invalidateQueries({ queryKey: DETAIL_KEY(id) })
      qc.invalidateQueries({ queryKey: ['stats'] })
      onSuccess?.()
    },
  })
}

export function useDeleteClientUsage(onSuccess?: () => void) {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (id: number) => deleteClientUsage(id),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: LIST_KEY })
      qc.invalidateQueries({ queryKey: ['stats'] })
      onSuccess?.()
    },
  })
}

export function useImportClientUsage(onSuccess?: (summary: unknown) => void) {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (file: File) => importClientUsage(file),
    onSuccess: (data) => {
      qc.invalidateQueries({ queryKey: LIST_KEY })
      onSuccess?.(data)
    },
  })
}

export function useExportClientUsage() {
  return useMutation({
    mutationFn: (format: 'json' | 'csv') => exportClientUsageBlob(format),
  })
}
