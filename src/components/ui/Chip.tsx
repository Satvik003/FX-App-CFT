import type { SupportFlag } from '../../api/types'

const CHIP_CLASS: Record<SupportFlag, string> = {
  Y: 'bg-[#28A745]/20 text-[#28A745] border-[#28A745]/40',
  N: 'bg-[#E5534B]/20 text-[#E5534B] border-[#E5534B]/40',
  CN: 'bg-[#FFC107]/20 text-[#FFC107] border-[#FFC107]/40',
  CY: 'bg-[#FFC107]/20 text-[#FFC107] border-[#FFC107]/40',
}

type Props = { value: SupportFlag | null | undefined; label?: string }

export function Chip({ value, label }: Props) {
  const v = value ?? '—'
  const isFlag = v === 'Y' || v === 'N' || v === 'CN' || v === 'CY'
  const cls = isFlag ? CHIP_CLASS[v] : 'bg-ion-surface text-ion-muted border-ion-border'
  const text = label ?? (isFlag ? v : String(v))
  return (
    <span
      className={`inline-flex items-center rounded border px-1.5 py-0.5 text-xs font-medium ${cls}`}
    >
      {text}
    </span>
  )
}
