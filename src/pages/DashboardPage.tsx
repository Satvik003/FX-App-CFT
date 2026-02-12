import { useStats, useFrontOfficeDistribution, useMFDistribution } from '../queries/stats'
import { PieChart } from '../components/charts/PieChart'
import { BarChart } from '../components/charts/BarChart'

const FRONT_OFFICE_COLORS: Record<string, string> = {
  bfx: '#2196F3',
  aph: '#26A69A',
  trad: '#66BB6A',
  oms: '#EF5350',
  ionfx: '#42A5F5',
  sp: '#78909C',
  wss: '#29B6F6',
}

export function DashboardPage() {
  const { data: stats } = useStats()
  const { data: frontOfficeDist } = useFrontOfficeDistribution()
  const { data: mfDist } = useMFDistribution()

  const frontOfficeData =
    frontOfficeDist
      ? Object.entries(frontOfficeDist)
        .map(([key, value]) => ({
          label: key.toUpperCase(),
          value,
          color: FRONT_OFFICE_COLORS[key] || '#6B7280',
        }))
        .filter((d) => d.value > 0)
      : []

  const mfData = mfDist
    ? [
      { label: 'With MF', value: mfDist.withMF, color: '#26A69A' },
      { label: 'Without MF', value: mfDist.withoutMF, color: '#78909C' },
    ]
    : []

  const barData = frontOfficeDist
    ? Object.entries(frontOfficeDist).map(([key, value]) => ({
      label: key.toUpperCase(),
      value,
      color: FRONT_OFFICE_COLORS[key] || '#6B7280',
    }))
    : []

  return (
    <section className="dashboard-page space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-ion-text">Dashboard</h1>
          <p className="mt-0.5 text-sm text-ion-muted">Overview of your FX connectivity data</p>
        </div>
      </div>

      {/* 3 KPIs */}
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="kpi-card kpi-card--blue">
          <div className="kpi-card-icon kpi-card-icon--blue">
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 3h18v18H3z" /><path d="M3 9h18" /><path d="M9 3v18" /></svg>
          </div>
          <div className="kpi-card-content">
            <div className="text-xs font-medium uppercase tracking-wide text-ion-muted">
              Functional Connections
            </div>
            <div className="mt-1 text-3xl font-bold tabular-nums text-ion-text">
              {stats?.totalFunctional ?? '—'}
            </div>
          </div>
        </div>

        <div className="kpi-card kpi-card--green">
          <div className="kpi-card-icon kpi-card-icon--green">
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></svg>
          </div>
          <div className="kpi-card-content">
            <div className="text-xs font-medium uppercase tracking-wide text-ion-muted">
              Client Usage Connections
            </div>
            <div className="mt-1 text-3xl font-bold tabular-nums text-ion-text">
              {stats?.totalClientUsage ?? '—'}
            </div>
          </div>
        </div>

        <div className="kpi-card kpi-card--amber">
          <div className="kpi-card-icon kpi-card-icon--amber">
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" /><line x1="12" y1="9" x2="12" y2="13" /><line x1="12" y1="17" x2="12.01" y2="17" /></svg>
          </div>
          <div className="kpi-card-content">
            <div className="text-xs font-medium uppercase tracking-wide text-ion-muted">
              Flagged (Insufficient data)
            </div>
            <div className="mt-1 text-3xl font-bold tabular-nums text-[#FFA726]">
              {stats?.flagged ?? '—'}
            </div>
          </div>
        </div>
      </div>

      {/* Charts row */}
      <div className="grid gap-6 lg:grid-cols-2">
        <PieChart
          data={frontOfficeData}
          title="Front Office Distribution"
          size={180}
        />
        <PieChart data={mfData} title="MF (Integration Adapter) Distribution" size={180} />
      </div>

      <BarChart data={barData} title="Front Office Support — Bar View" height={260} />
    </section>
  )
}
