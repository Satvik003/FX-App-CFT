import type { ListParams, SupportFlag } from './types'

export function buildListQuery(params: ListParams): URLSearchParams {
  const q = new URLSearchParams()
  if (params.search) q.set('search', params.search)
  ;(params.venueType ?? []).forEach((v) => q.append('venueType[]', v))
  ;(params.tradingModel ?? []).forEach((m) => q.append('tradingModel[]', m))
  ;(params.productType ?? []).forEach((p) => q.append('productType[]', p))
  if (params.supports) {
    Object.entries(params.supports).forEach(([k, v]) => {
      if (v) q.set(`supports[${k}]`, v)
    })
  }
  if (params.limit != null) q.set('limit', String(params.limit))
  if (params.offset != null) q.set('offset', String(params.offset))
  if (params.sort) q.set('sort', params.sort)
  return q
}

export function parseSort(sortParam: string | null): { field: string; dir: 'asc' | 'desc' } | null {
  if (!sortParam || !sortParam.includes(':')) return null
  const [field, dir] = sortParam.split(':')
  if (dir === 'asc' || dir === 'desc') return { field, dir }
  return null
}

export function supportFlags(): SupportFlag[] {
  return ['Y', 'N', 'CN', 'CY']
}
