import type { SupportFlag } from '../api/types'

const FLAG_WEIGHT: Record<SupportFlag, number> = {
  Y: 1,
  N: -1,
  CN: 0,
  CY: 0,
}

const FLAGS = [
  'mf', 'bfx', 'aph', 'trad', 'oms', 'ionfx', 'sp', 'wss',
] as const

/** Returns Tailwind class for row background: green (majority Y), red (majority N), amber (else) */
export function rowTintClass(row: Record<string, unknown>): string {
  let sum = 0
  let count = 0
  for (const k of FLAGS) {
    const v = row[k] as SupportFlag | undefined
    if (v === 'Y' || v === 'N' || v === 'CN' || v === 'CY') {
      sum += FLAG_WEIGHT[v]
      count += 1
    }
  }
  if (count === 0) return ''
  const avg = sum / count
  if (avg > 0.3) return 'bg-[#28A745]/10'
  if (avg < -0.3) return 'bg-[#E5534B]/10'
  return 'bg-[#FFC107]/10'
}
