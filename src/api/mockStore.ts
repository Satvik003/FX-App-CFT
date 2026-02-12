import type {
  FunctionalConnection,
  FunctionalConnectionCreate,
  ClientUsageRow,
  ClientUsageCreate,
  PaginatedResponse,
  ListParams,
  ImportSummary,
} from './types'

let nextFuncId = 100
let nextClientSerial = 10

const now = () => new Date().toISOString()

const functionalStore: FunctionalConnection[] = [
  {
    id: 1,
    organization: 'XYZ Bank',
    venue_type: 'Direct',
    trading_model: 'Order',
    product_type: 'FX Spot',
    mf: 'Y',
    bfx: 'Y',
    aph: 'N',
    trad: 'Y',
    oms: 'Y',
    ionfx: 'Y',
    sp: 'N',
    wss: 'CN',
    notes: 'Primary venue for spot.',
    flag_record: false,
    flag_reason: null,
    flag_expires_at: null,
    created_by: 'admin',
    created_at: '2025-01-15T10:00:00Z',
    last_updated_by: 'admin',
    last_updated_at: '2025-02-01T14:30:00Z',
  },
  {
    id: 2,
    organization: 'OrgA',
    venue_type: 'Indirect',
    trading_model: 'Market Data',
    product_type: 'FX NDF',
    mf: 'N',
    bfx: 'CN',
    aph: 'Y',
    trad: 'N',
    oms: 'Y',
    ionfx: 'N',
    sp: 'Y',
    wss: 'Y',
    notes: 'NDF flow.',
    flag_record: true,
    flag_reason: 'Will complete config next week',
    flag_expires_at: '2025-02-20T00:00:00Z',
    created_by: 'editor',
    created_at: '2025-01-20T09:00:00Z',
    last_updated_by: 'editor',
    last_updated_at: '2025-02-05T11:00:00Z',
  },
  {
    id: 3,
    organization: 'Global FX Corp',
    venue_type: 'Direct',
    trading_model: 'Drop Copy',
    product_type: 'FX FWD',
    mf: 'Y',
    bfx: 'Y',
    aph: 'Y',
    trad: 'Y',
    oms: 'Y',
    ionfx: 'Y',
    sp: 'Y',
    wss: 'Y',
    notes: null,
    flag_record: false,
    flag_reason: null,
    flag_expires_at: null,
    created_by: 'admin',
    created_at: '2025-01-25T08:00:00Z',
    last_updated_by: 'admin',
    last_updated_at: '2025-02-10T16:00:00Z',
  },
]

const clientUsageStore: ClientUsageRow[] = [
  {
    id: 1,
    serial_no: 1,
    organization: 'XYZ Bank',
    trading_model: 'Order',
    mf: 'Y',
    bfx: 'Y',
    aph: 'N',
    trad: 'Y',
    oms: 'Y',
    ionfx: 'Y',
    sp: 'N',
    wss: 'CN',
    product_type: 'FX Spot',
    notes: 'Client usage for XYZ.',
    flag_record: false,
    flag_reason: null,
    flag_expires_at: null,
    created_by: 'admin',
    created_at: '2025-01-15T10:05:00Z',
    last_updated_by: 'admin',
    last_updated_at: '2025-02-01T14:35:00Z',
  },
  {
    id: 2,
    serial_no: 2,
    organization: 'OrgA',
    trading_model: 'MakerESP',
    mf: 'N',
    bfx: 'CN',
    aph: 'Y',
    trad: 'N',
    oms: 'Y',
    ionfx: 'N',
    sp: 'Y',
    wss: 'Y',
    product_type: null,
    notes: 'MakerESP flow.',
    flag_record: false,
    flag_reason: null,
    flag_expires_at: null,
    created_by: 'editor',
    created_at: '2025-01-20T09:10:00Z',
    last_updated_by: 'editor',
    last_updated_at: '2025-02-05T11:10:00Z',
  },
  {
    id: 3,
    serial_no: 3,
    organization: 'Global FX Corp',
    trading_model: 'Drop Copy',
    mf: 'Y',
    bfx: 'Y',
    aph: 'Y',
    trad: 'Y',
    oms: 'Y',
    ionfx: 'Y',
    sp: 'Y',
    wss: 'Y',
    product_type: 'FX FWD',
    notes: null,
    flag_record: false,
    flag_reason: null,
    flag_expires_at: null,
    created_by: 'admin',
    created_at: '2025-01-25T08:05:00Z',
    last_updated_by: 'admin',
    last_updated_at: '2025-02-10T16:05:00Z',
  },
]

function filterFunc(row: FunctionalConnection, params: ListParams): boolean {
  if (params.search) {
    const q = params.search.toLowerCase()
    if (
      !row.organization.toLowerCase().includes(q) &&
      !row.venue_type.toLowerCase().includes(q) &&
      !row.trading_model.toLowerCase().includes(q) &&
      !row.product_type.toLowerCase().includes(q) &&
      !(row.notes ?? '').toLowerCase().includes(q)
    )
      return false
  }
  if (params.venueType?.length && !params.venueType.includes(row.venue_type)) return false
  if (params.tradingModel?.length && !params.tradingModel.includes(row.trading_model))
    return false
  if (params.productType?.length && !params.productType.includes(row.product_type)) return false
  if (params.supports?.oms && row.oms !== params.supports.oms) return false
  return true
}

function filterClient(row: ClientUsageRow, params: ListParams): boolean {
  if (params.search) {
    const q = params.search.toLowerCase()
    if (
      !row.organization.toLowerCase().includes(q) &&
      !row.trading_model.toLowerCase().includes(q) &&
      !(row.notes ?? '').toLowerCase().includes(q)
    )
      return false
  }
  if (params.venueType?.length) {
    // client doesn't have venue_type; skip or map if needed
  }
  if (params.tradingModel?.length && !params.tradingModel.includes(row.trading_model)) return false
  if (params.productType?.length && row.product_type && !params.productType.includes(row.product_type))
    return false
  if (params.supports?.oms && row.oms !== params.supports.oms) return false
  return true
}

export function mockFetchFunctionalConnections(
  params: ListParams,
): Promise<PaginatedResponse<FunctionalConnection>> {
  const filtered = functionalStore.filter((r) => filterFunc(r, params))
  const limit = params.limit ?? 10
  const offset = params.offset ?? 0
  const data = filtered.slice(offset, offset + limit)
  return Promise.resolve({
    data,
    total: filtered.length,
    limit,
    offset,
  })
}

export function mockFetchFunctionalConnection(id: number): Promise<FunctionalConnection> {
  const row = functionalStore.find((r) => r.id === id)
  if (!row) return Promise.reject(new Error('Not found'))
  return Promise.resolve(row)
}

export function mockCreateFunctionalConnection(
  body: FunctionalConnectionCreate,
): Promise<FunctionalConnection> {
  const id = nextFuncId++
  const row: FunctionalConnection = {
    ...body,
    id,
    last_updated_by: body.created_by ?? null,
    last_updated_at: now(),
    created_by: body.created_by ?? null,
    created_at: now(),
  }
  functionalStore.push(row)
  return Promise.resolve(row)
}

export function mockUpdateFunctionalConnection(
  id: number,
  body: Partial<FunctionalConnection>,
): Promise<FunctionalConnection> {
  const idx = functionalStore.findIndex((r) => r.id === id)
  if (idx === -1) return Promise.reject(new Error('Not found'))
  const updated: FunctionalConnection = {
    ...functionalStore[idx],
    ...body,
    id,
    last_updated_at: now(),
  }
  functionalStore[idx] = updated
  return Promise.resolve(updated)
}

export function mockDeleteFunctionalConnection(id: number): Promise<void> {
  const idx = functionalStore.findIndex((r) => r.id === id)
  if (idx === -1) return Promise.reject(new Error('Not found'))
  functionalStore.splice(idx, 1)
  return Promise.resolve()
}

export function mockFetchClientUsageList(
  params: ListParams,
): Promise<PaginatedResponse<ClientUsageRow>> {
  const filtered = clientUsageStore.filter((r) => filterClient(r, params))
  const limit = params.limit ?? 10
  const offset = params.offset ?? 0
  const data = filtered.slice(offset, offset + limit)
  return Promise.resolve({
    data,
    total: filtered.length,
    limit,
    offset,
  })
}

export function mockFetchClientUsage(id: number): Promise<ClientUsageRow> {
  const row = clientUsageStore.find((r) => r.id === id)
  if (!row) return Promise.reject(new Error('Not found'))
  return Promise.resolve(row)
}

export function mockCreateClientUsage(body: ClientUsageCreate): Promise<ClientUsageRow> {
  const id = Math.max(0, ...clientUsageStore.map((r) => r.id)) + 1
  const serial_no = nextClientSerial++
  const row: ClientUsageRow = {
    ...body,
    id,
    serial_no,
    last_updated_by: body.created_by ?? null,
    last_updated_at: now(),
    created_by: body.created_by ?? null,
    created_at: now(),
  }
  clientUsageStore.push(row)
  return Promise.resolve(row)
}

export function mockUpdateClientUsage(
  id: number,
  body: Partial<ClientUsageRow>,
): Promise<ClientUsageRow> {
  const idx = clientUsageStore.findIndex((r) => r.id === id)
  if (idx === -1) return Promise.reject(new Error('Not found'))
  const updated: ClientUsageRow = {
    ...clientUsageStore[idx],
    ...body,
    id,
    serial_no: clientUsageStore[idx].serial_no,
    last_updated_at: now(),
  }
  clientUsageStore[idx] = updated
  return Promise.resolve(updated)
}

export function mockDeleteClientUsage(id: number): Promise<void> {
  const idx = clientUsageStore.findIndex((r) => r.id === id)
  if (idx === -1) return Promise.reject(new Error('Not found'))
  clientUsageStore.splice(idx, 1)
  return Promise.resolve()
}

export type MockStats = {
  venues: number
  tradingModels: number
  products: number
  flagged: number
  totalFunctional: number
  totalClientUsage: number
}

export type FrontOfficeDistribution = {
  bfx: number
  aph: number
  trad: number
  oms: number
  ionfx: number
  sp: number
  wss: number
}

export type MFDistribution = {
  withMF: number
  withoutMF: number
}

export function mockGetStats(): MockStats {
  const venues = new Set(functionalStore.map((r) => r.venue_type)).size
  const tradingModels = new Set([
    ...functionalStore.map((r) => r.trading_model),
    ...clientUsageStore.map((r) => r.trading_model),
  ]).size
  const products = new Set([
    ...functionalStore.map((r) => r.product_type),
    ...clientUsageStore.filter((r) => r.product_type).map((r) => r.product_type!),
  ]).size
  const flagged =
    functionalStore.filter((r) => r.flag_record).length +
    clientUsageStore.filter((r) => r.flag_record).length
  return {
    venues,
    tradingModels,
    products,
    flagged,
    totalFunctional: functionalStore.length,
    totalClientUsage: clientUsageStore.length,
  }
}

export function mockGetFrontOfficeDistribution(): FrontOfficeDistribution {
  const all = [...functionalStore, ...clientUsageStore]
  return {
    bfx: all.filter((r) => r.bfx === 'Y' || r.bfx === 'CY').length,
    aph: all.filter((r) => r.aph === 'Y' || r.aph === 'CY').length,
    trad: all.filter((r) => r.trad === 'Y' || r.trad === 'CY').length,
    oms: all.filter((r) => r.oms === 'Y' || r.oms === 'CY').length,
    ionfx: all.filter((r) => r.ionfx === 'Y' || r.ionfx === 'CY').length,
    sp: all.filter((r) => r.sp === 'Y' || r.sp === 'CY').length,
    wss: all.filter((r) => r.wss === 'Y' || r.wss === 'CY').length,
  }
}

export function mockGetMFDistribution(): MFDistribution {
  const all = [...functionalStore, ...clientUsageStore]
  return {
    withMF: all.filter((r) => r.mf === 'Y').length,
    withoutMF: all.filter((r) => r.mf !== 'Y').length,
  }
}

export function mockImportFunctionalConnections(_file: File): Promise<ImportSummary> {
  return Promise.resolve({ created: 0, updated: 0, skipped: 0, errors: [] })
}

function toCSV(rows: FunctionalConnection[]): string {
  const headers = [
    'ID',
    'Organization',
    'Venue Type',
    'Trading Model',
    'Product Type',
    'MF',
    'BFX',
    'APH',
    'TRAD',
    'OMS',
    'IONFX',
    'SP',
    'WSS',
    'Notes',
    'Flag Record',
    'Flag Reason',
    'Flag Expires At',
    'Created By',
    'Created At',
    'Last Updated By',
    'Last Updated At',
  ]
  const csvRows = [
    headers.join(','),
    ...rows.map((r) =>
      [
        r.id,
        `"${(r.organization || '').replace(/"/g, '""')}"`,
        r.venue_type,
        r.trading_model,
        r.product_type,
        r.mf,
        r.bfx,
        r.aph,
        r.trad,
        r.oms,
        r.ionfx,
        r.sp,
        r.wss,
        `"${((r.notes || '').replace(/"/g, '""'))}"`,
        r.flag_record ? 'Y' : 'N',
        `"${((r.flag_reason || '').replace(/"/g, '""'))}"`,
        r.flag_expires_at || '',
        r.created_by || '',
        r.created_at || '',
        r.last_updated_by || '',
        r.last_updated_at || '',
      ].join(','),
    ),
  ]
  return csvRows.join('\n')
}

export function mockExportFunctionalConnectionsBlob(format: 'json' | 'csv'): Promise<Blob> {
  const str =
    format === 'json'
      ? JSON.stringify(functionalStore, null, 2)
      : toCSV(functionalStore)
  return Promise.resolve(
    new Blob([str], { type: format === 'json' ? 'application/json' : 'text/csv' }),
  )
}

export function mockImportClientUsage(_file: File): Promise<ImportSummary> {
  return Promise.resolve({ created: 0, updated: 0, skipped: 0, errors: [] })
}

function toCSVClientUsage(rows: ClientUsageRow[]): string {
  const headers = [
    'ID',
    'Serial No',
    'Organization',
    'Trading Model',
    'Product Type',
    'MF',
    'BFX',
    'APH',
    'TRAD',
    'OMS',
    'IONFX',
    'SP',
    'WSS',
    'Notes',
    'Flag Record',
    'Flag Reason',
    'Flag Expires At',
    'Created By',
    'Created At',
    'Last Updated By',
    'Last Updated At',
  ]
  const csvRows = [
    headers.join(','),
    ...rows.map((r) =>
      [
        r.id,
        r.serial_no,
        `"${(r.organization || '').replace(/"/g, '""')}"`,
        r.trading_model,
        r.product_type || '',
        r.mf,
        r.bfx,
        r.aph,
        r.trad,
        r.oms,
        r.ionfx,
        r.sp,
        r.wss,
        `"${((r.notes || '').replace(/"/g, '""'))}"`,
        r.flag_record ? 'Y' : 'N',
        `"${((r.flag_reason || '').replace(/"/g, '""'))}"`,
        r.flag_expires_at || '',
        r.created_by || '',
        r.created_at || '',
        r.last_updated_by || '',
        r.last_updated_at || '',
      ].join(','),
    ),
  ]
  return csvRows.join('\n')
}

export function mockExportClientUsageBlob(format: 'json' | 'csv'): Promise<Blob> {
  const str =
    format === 'json'
      ? JSON.stringify(clientUsageStore, null, 2)
      : toCSVClientUsage(clientUsageStore)
  return Promise.resolve(
    new Blob([str], { type: format === 'json' ? 'application/json' : 'text/csv' }),
  )
}
