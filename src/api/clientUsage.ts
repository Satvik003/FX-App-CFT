import { getApiClient } from './client'
import { buildListQuery } from './params'
import type {
  ClientUsageRow,
  ClientUsageCreate,
  ClientUsageUpdate,
  ListParams,
  PaginatedResponse,
  ImportSummary,
} from './types'
import {
  mockFetchClientUsageList,
  mockFetchClientUsage,
  mockCreateClientUsage,
  mockUpdateClientUsage,
  mockDeleteClientUsage,
  mockImportClientUsage,
  mockExportClientUsageBlob,
} from './mockStore'

const useMock = () => !import.meta.env.VITE_BASE_URL || import.meta.env.VITE_USE_MOCK === 'true'

const client = () => getApiClient()
const base = '/api/client-usage'

export async function fetchClientUsageList(
  params: ListParams,
): Promise<PaginatedResponse<ClientUsageRow>> {
  if (useMock()) return mockFetchClientUsageList(params)
  try {
    const q = buildListQuery(params)
    const res = await client().get<PaginatedResponse<ClientUsageRow>>(`${base}?${q}`)
    return res.data
  } catch {
    return mockFetchClientUsageList(params)
  }
}

export async function fetchClientUsage(id: number): Promise<ClientUsageRow> {
  if (useMock()) return mockFetchClientUsage(id)
  try {
    const res = await client().get<ClientUsageRow>(`${base}/${id}`)
    return res.data
  } catch {
    return mockFetchClientUsage(id)
  }
}

export async function createClientUsage(body: ClientUsageCreate): Promise<ClientUsageRow> {
  if (useMock()) return mockCreateClientUsage(body)
  try {
    const res = await client().post<ClientUsageRow>(base, body)
    return res.data
  } catch {
    return mockCreateClientUsage(body)
  }
}

export async function updateClientUsage(
  id: number,
  body: ClientUsageUpdate,
): Promise<ClientUsageRow> {
  if (useMock()) return mockUpdateClientUsage(id, body)
  try {
    const res = await client().put<ClientUsageRow>(`${base}/${id}`, body)
    return res.data
  } catch {
    return mockUpdateClientUsage(id, body)
  }
}

export async function deleteClientUsage(id: number): Promise<void> {
  if (useMock()) return mockDeleteClientUsage(id)
  try {
    await client().delete(`${base}/${id}`)
  } catch {
    return mockDeleteClientUsage(id)
  }
}

export async function importClientUsage(file: File): Promise<ImportSummary> {
  if (useMock()) return mockImportClientUsage(file)
  try {
    const form = new FormData()
    form.append('file', file)
    const res = await client().post<ImportSummary>(`${base}/import`, form, {
      headers: { 'Content-Type': 'multipart/form-data' },
    })
    return res.data
  } catch {
    return mockImportClientUsage(file)
  }
}

export async function exportClientUsageBlob(format: 'json' | 'csv'): Promise<Blob> {
  if (useMock()) return mockExportClientUsageBlob(format)
  try {
    const res = await client().get(`${base}/export.${format}`, { responseType: 'blob' })
    return res.data
  } catch {
    return mockExportClientUsageBlob(format)
  }
}
