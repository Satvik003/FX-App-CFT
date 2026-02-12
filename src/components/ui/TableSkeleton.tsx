type Props = { rows?: number; cols?: number }

export function TableSkeleton({ rows = 8, cols = 12 }: Props) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[800px] border-collapse text-sm">
        <thead>
          <tr className="border-b border-ion-border">
            {Array.from({ length: cols }).map((_, i) => (
              <th key={i} className="px-3 py-2 text-left">
                <div className="h-4 w-20 animate-pulse rounded bg-ion-border/60" />
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {Array.from({ length: rows }).map((_, r) => (
            <tr key={r} className="border-b border-ion-border/60">
              {Array.from({ length: cols }).map((_, c) => (
                <td key={c} className="px-3 py-2">
                  <div
                    className="h-4 animate-pulse rounded bg-ion-border/40"
                    style={{ width: c === 0 ? 48 : 60 + (c % 3) * 20 }}
                  />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
