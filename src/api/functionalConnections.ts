import { getApiClient } from './client'
import { buildListQuery } from './params'
import type {
  FunctionalConnection,
  FunctionalConnectionCreate,
  FunctionalConnectionUpdate,
  ListParams,
  PaginatedResponse,
  ImportSummary,
} from './types'
import {
  mockFetchFunctionalConnections,
  mockFetchFunctionalConnection,
  mockCreateFunctionalConnection,
  mockUpdateFunctionalConnection,
  mockDeleteFunctionalConnection,
  mockImportFunctionalConnections,
  mockExportFunctionalConnectionsBlob,
} from './mockStore'

const useMock = () => !import.meta.env.VITE_BASE_URL || import.meta.env.VITE_USE_MOCK === 'true'

const client = () => getApiClient()
const base = '/api/functional-connections'

export async function fetchFunctionalConnections(
  params: ListParams,
): Promise<PaginatedResponse<FunctionalConnection>> {
  if (useMock()) return mockFetchFunctionalConnections(params)
  try {
    const q = buildListQuery(params)
    const res = await client().get<PaginatedResponse<FunctionalConnection>>(`${base}?${q}`)
    return res.data
  } catch {
    return mockFetchFunctionalConnections(params)
  }
}

export async function fetchFunctionalConnection(id: number): Promise<FunctionalConnection> {
  if (useMock()) return mockFetchFunctionalConnection(id)
  try {
    const res = await client().get<FunctionalConnection>(`${base}/${id}`)
    return res.data
  } catch {
    return mockFetchFunctionalConnection(id)
  }
}

export async function createFunctionalConnection(
  body: FunctionalConnectionCreate,
): Promise<FunctionalConnection> {
  if (useMock()) return mockCreateFunctionalConnection(body)
  try {
    const res = await client().post<FunctionalConnection>(base, body)
    return res.data
  } catch {
    return mockCreateFunctionalConnection(body)
  }
}

export async function updateFunctionalConnection(
  id: number,
  body: FunctionalConnectionUpdate,
): Promise<FunctionalConnection> {
  if (useMock()) return mockUpdateFunctionalConnection(id, body)
  try {
    const res = await client().put<FunctionalConnection>(`${base}/${id}`, body)
    return res.data
  } catch {
    return mockUpdateFunctionalConnection(id, body)
  }
}

export async function deleteFunctionalConnection(id: number): Promise<void> {
  if (useMock()) return mockDeleteFunctionalConnection(id)
  try {
    await client().delete(`${base}/${id}`)
  } catch {
    return mockDeleteFunctionalConnection(id)
  }
}

export async function importFunctionalConnections(file: File): Promise<ImportSummary> {
  if (useMock()) return mockImportFunctionalConnections(file)
  try {
    const form = new FormData()
    form.append('file', file)
    const res = await client().post<ImportSummary>(`${base}/import`, form, {
      headers: { 'Content-Type': 'multipart/form-data' },
    })
    return res.data
  } catch {
    return mockImportFunctionalConnections(file)
  }
}

export async function exportFunctionalConnectionsBlob(format: 'json' | 'csv'): Promise<Blob> {
  if (useMock()) return mockExportFunctionalConnectionsBlob(format)
  try {
    const res = await client().get(`${base}/export.${format}`, { responseType: 'blob' })
    return res.data
  } catch {
    return mockExportFunctionalConnectionsBlob(format)
  }
}
