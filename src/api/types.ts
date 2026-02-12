/** Support flag values: Y / N / CN (conditional no) / CY (conditional yes) */
export type SupportFlag = 'Y' | 'N' | 'CN' | 'CY'

export type VenueType = 'Direct' | 'Indirect'
export type TradingModel =
  | 'Order'
  | 'Market Data'
  | 'Algo Order'
  | 'Drop Copy'
  | 'MakerESP'
export type ProductType =
  | 'FX Spot'
  | 'FX NDF'
  | 'FX FWD'
  | 'FX Swap'
  | 'FX NDS'

export type SupportsMap = {
  oms?: SupportFlag
  mf?: SupportFlag
  bfx?: SupportFlag
  aph?: SupportFlag
  trad?: SupportFlag
  ionfx?: SupportFlag
  sp?: SupportFlag
  wss?: SupportFlag
}

export type FunctionalConnection = {
  id: number
  organization: string
  venue_type: VenueType
  trading_model: TradingModel
  product_type: ProductType
  mf: SupportFlag
  bfx: SupportFlag
  aph: SupportFlag
  trad: SupportFlag
  oms: SupportFlag
  ionfx: SupportFlag
  sp: SupportFlag
  wss: SupportFlag
  notes: string | null
  flag_record: boolean
  flag_reason: string | null
  flag_expires_at: string | null
  last_updated_by: string | null
  last_updated_at: string | null
  created_by: string | null
  created_at: string | null
}

export type ClientUsageRow = {
  id: number
  serial_no: number
  organization: string
  trading_model: TradingModel
  mf: SupportFlag
  bfx: SupportFlag
  aph: SupportFlag
  trad: SupportFlag
  oms: SupportFlag
  ionfx: SupportFlag
  sp: SupportFlag
  wss: SupportFlag
  product_type: ProductType | null
  notes: string | null
  flag_record: boolean
  flag_reason: string | null
  flag_expires_at: string | null
  last_updated_by: string | null
  last_updated_at: string | null
  created_by: string | null
  created_at: string | null
}

export type FunctionalConnectionCreate = Omit<
  FunctionalConnection,
  'id' | 'last_updated_by' | 'last_updated_at' | 'created_by' | 'created_at'
> & {
  created_by?: string
}

export type FunctionalConnectionUpdate = Partial<
  Omit<FunctionalConnection, 'id' | 'created_by' | 'created_at'>
> & {
  last_updated_by?: string
}

export type ClientUsageCreate = Omit<
  ClientUsageRow,
  'id' | 'serial_no' | 'last_updated_by' | 'last_updated_at' | 'created_by' | 'created_at'
> & {
  created_by?: string
}

export type ClientUsageUpdate = Partial<
  Omit<ClientUsageRow, 'id' | 'serial_no' | 'created_by' | 'created_at'>
> & {
  last_updated_by?: string
}

export type PaginatedResponse<T> = {
  data: T[]
  total: number
  limit: number
  offset: number
}

export type ListParams = {
  search?: string
  venueType?: VenueType[]
  tradingModel?: TradingModel[]
  productType?: ProductType[]
  supports?: Partial<Record<string, SupportFlag>>
  limit?: number
  offset?: number
  sort?: string
}

export type ImportSummary = {
  created: number
  updated: number
  skipped: number
  errors: Array<{ row?: number; message: string }>
}

export type PermissionUser = {
  username: string
  role: string
}
