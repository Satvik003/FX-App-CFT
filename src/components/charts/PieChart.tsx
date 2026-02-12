type PieData = { label: string; value: number; color: string }

type Props = {
  data: PieData[]
  title: string
  size?: number
}

export function PieChart({ data, title, size = 200 }: Props) {
  const total = data.reduce((sum, d) => sum + d.value, 0)
  if (total === 0) {
    return (
      <div className="pie-chart-card flex h-[260px] items-center justify-center">
        <p className="text-sm text-ion-muted">No data available</p>
      </div>
    )
  }

  let currentAngle = -90
  const slices = data.map((d) => {
    const percentage = (d.value / total) * 100
    const angle = (d.value / total) * 360
    const startAngle = currentAngle
    currentAngle += angle
    const endAngle = currentAngle

    const x1 = 100 + 85 * Math.cos((startAngle * Math.PI) / 180)
    const y1 = 100 + 85 * Math.sin((startAngle * Math.PI) / 180)
    const x2 = 100 + 85 * Math.cos((endAngle * Math.PI) / 180)
    const y2 = 100 + 85 * Math.sin((endAngle * Math.PI) / 180)
    const largeArc = angle > 180 ? 1 : 0

    return {
      ...d,
      percentage,
      path: `M 100 100 L ${x1} ${y1} A 85 85 0 ${largeArc} 1 ${x2} ${y2} Z`,
    }
  })

  return (
    <div className="pie-chart-card">
      <h3 className="mb-4 text-sm font-semibold text-ion-text">{title}</h3>
      <div className="flex items-center gap-6">
        <div className="pie-chart-svg-wrap">
          <svg viewBox="0 0 200 200" width={size} height={size} className="shrink-0">
            {/* Subtle background circle */}
            <circle cx="100" cy="100" r="88" fill="none" stroke="rgba(255,255,255,0.04)" strokeWidth="1" />
            {slices.map((slice, i) => (
              <path
                key={i}
                d={slice.path}
                fill={slice.color}
                stroke="#0F1720"
                strokeWidth="2"
                className="pie-slice"
                style={{ animationDelay: `${i * 80}ms` }}
              />
            ))}
            {/* Center circle for donut effect */}
            <circle cx="100" cy="100" r="40" fill="#0F172A" />
            <text x="100" y="96" textAnchor="middle" fill="#E8F0F8" fontSize="16" fontWeight="700">
              {total}
            </text>
            <text x="100" y="112" textAnchor="middle" fill="#94A3B8" fontSize="9">
              TOTAL
            </text>
          </svg>
        </div>
        <div className="min-w-0 flex-1 space-y-2.5">
          {slices.map((slice, i) => (
            <div key={i} className="pie-legend-item flex items-center gap-2.5">
              <div
                className="h-3 w-3 shrink-0 rounded-sm"
                style={{ backgroundColor: slice.color }}
              />
              <span className="text-xs text-ion-muted">{slice.label}</span>
              <span className="ml-auto text-xs font-semibold tabular-nums text-ion-text">
                {slice.value}
                <span className="ml-1 font-normal text-ion-muted">
                  ({slice.percentage.toFixed(1)}%)
                </span>
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
