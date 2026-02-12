import { useMemo } from 'react'

type BarData = { label: string; value: number; color: string }

type Props = {
  data: BarData[]
  title: string
  height?: number
}

export function BarChart({ data, title, height = 240 }: Props) {
  const maxValue = Math.max(...data.map((d) => d.value), 1)

  // Generate nice gridline values
  const gridLines = useMemo(() => {
    const step = Math.ceil(maxValue / 4)
    const lines: number[] = []
    for (let v = step; v <= maxValue; v += step) {
      lines.push(v)
    }
    if (!lines.includes(maxValue) && maxValue > 0) {
      lines.push(maxValue)
    }
    return lines
  }, [maxValue])

  const chartHeight = height - 48 // space for labels below

  return (
    <div className="bar-chart-card">
      <h3 className="mb-5 text-sm font-semibold text-ion-text">{title}</h3>
      <div className="relative" style={{ height }}>
        {/* Grid lines */}
        {gridLines.map((val) => {
          const bottom = (val / maxValue) * chartHeight
          return (
            <div key={val} className="bar-chart-gridline" style={{ bottom: bottom + 48 }}>
              <span className="bar-chart-gridlabel">{val}</span>
            </div>
          )
        })}
        {/* Zero baseline */}
        <div
          className="absolute left-8 right-0 border-t border-ion-border/60"
          style={{ bottom: 48 }}
        />

        {/* Bars container – all bars aligned to bottom baseline */}
        <div
          className="absolute left-8 right-0 flex items-end justify-around gap-3"
          style={{ bottom: 48, height: chartHeight }}
        >
          {data.map((d, i) => {
            const barH = d.value > 0 ? Math.max((d.value / maxValue) * chartHeight, 4) : 0
            return (
              <div key={i} className="bar-chart-col group">
                {/* Value label */}
                {d.value > 0 && (
                  <div className="bar-chart-value">{d.value}</div>
                )}
                {/* Bar */}
                <div
                  className="bar-chart-bar"
                  style={{
                    height: barH,
                    backgroundColor: d.color,
                    animationDelay: `${i * 60}ms`,
                  }}
                />
              </div>
            )
          })}
        </div>

        {/* X-axis labels */}
        <div
          className="absolute left-8 right-0 flex justify-around gap-3"
          style={{ bottom: 0, height: 44 }}
        >
          {data.map((d, i) => (
            <div key={i} className="bar-chart-xlabel">
              {d.label}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
