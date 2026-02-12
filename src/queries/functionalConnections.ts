import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import {
  fetchFunctionalConnections,
  fetchFunctionalConnection,
  createFunctionalConnection,
  updateFunctionalConnection,
  deleteFunctionalConnection,
  importFunctionalConnections,
  exportFunctionalConnectionsBlob,
} from '../api/functionalConnections'
import type { ListParams } from '../api/types'
import type { FunctionalConnectionCreate, FunctionalConnectionUpdate } from '../api/types'

const LIST_KEY = ['functional-connections'] as const
const DETAIL_KEY = (id: number) => ['functional-connections', id] as const

export function useFunctionalConnectionsList(params: ListParams) {
  return useQuery({
    queryKey: [...LIST_KEY, params],
    queryFn: () => fetchFunctionalConnections(params),
    placeholderData: (prev) => prev,
  })
}

export function useFunctionalConnection(id: number | null) {
  return useQuery({
    queryKey: DETAIL_KEY(id ?? 0),
    queryFn: () => fetchFunctionalConnection(id!),
    enabled: id != null && id > 0,
    placeholderData: (prev) => prev,
  })
}

export function useCreateFunctionalConnection(onSuccess?: () => void) {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (body: FunctionalConnectionCreate) => createFunctionalConnection(body),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: LIST_KEY })
      qc.invalidateQueries({ queryKey: ['stats'] })
      onSuccess?.()
    },
  })
}

export function useUpdateFunctionalConnection(onSuccess?: () => void) {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ id, body }: { id: number; body: FunctionalConnectionUpdate }) =>
      updateFunctionalConnection(id, body),
    onSuccess: (_, { id }) => {
      qc.invalidateQueries({ queryKey: LIST_KEY })
      qc.invalidateQueries({ queryKey: DETAIL_KEY(id) })
      qc.invalidateQueries({ queryKey: ['stats'] })
      onSuccess?.()
    },
  })
}

export function useDeleteFunctionalConnection(onSuccess?: () => void) {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (id: number) => deleteFunctionalConnection(id),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: LIST_KEY })
      qc.invalidateQueries({ queryKey: ['stats'] })
      onSuccess?.()
    },
  })
}

export function useImportFunctionalConnections(onSuccess?: (summary: unknown) => void) {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (file: File) => importFunctionalConnections(file),
    onSuccess: (data) => {
      qc.invalidateQueries({ queryKey: LIST_KEY })
      onSuccess?.(data)
    },
  })
}

export function useExportFunctionalConnections() {
  return useMutation({
    mutationFn: (format: 'json' | 'csv') => exportFunctionalConnectionsBlob(format),
  })
}
