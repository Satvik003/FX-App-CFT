import { useEffect, useMemo, useRef, useState } from 'react'
import { NavLink, Outlet, useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import { useAuth } from '../../auth/useAuth'
import { useCan } from '../../auth/useCan'
import { useDebouncedValue } from '../../utils/useDebouncedValue'

export type AppShellOutletContext = {
  globalSearch: string
  debouncedGlobalSearch: string
}

function navLinkClass({ isActive }: { isActive: boolean }) {
  return [
    'nav-link flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm font-medium transition-all',
    isActive
      ? 'nav-link--active bg-ion-primary/15 text-ion-text border-l-2 border-ion-primary'
      : 'text-ion-muted hover:bg-ion-surface hover:text-ion-text border-l-2 border-transparent',
    'focus-visible:shadow-focus',
  ].join(' ')
}

/** Pages where the search bar should NOT be shown */
const HIDE_SEARCH_PATHS = ['/app/dashboard', '/app/import-export']

function shouldShowSearch(pathname: string) {
  return !HIDE_SEARCH_PATHS.some((p) => pathname.startsWith(p))
}

export function AppShell() {
  const { user, logout } = useAuth()
  const canManagePermissions = useCan('manage_permissions')
  const [params, setParams] = useSearchParams()
  const navigate = useNavigate()
  const location = useLocation()

  const initialQ = params.get('q') ?? ''
  const [globalSearch, setGlobalSearch] = useState(initialQ)
  const debouncedGlobalSearch = useDebouncedValue(globalSearch, 300)

  const searchRef = useRef<HTMLInputElement | null>(null)

  const showSearch = shouldShowSearch(location.pathname)

  useEffect(() => {
    // Keep URL persisted search (non-destructive).
    setParams((prev) => {
      const next = new URLSearchParams(prev)
      if (debouncedGlobalSearch) next.set('q', debouncedGlobalSearch)
      else next.delete('q')
      return next
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedGlobalSearch])

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === '/' && !e.metaKey && !e.ctrlKey && !e.altKey) {
        if (showSearch) {
          e.preventDefault()
          searchRef.current?.focus()
        }
      }
      if (e.key.toLowerCase() === 'n' && !e.metaKey && !e.ctrlKey && !e.altKey) {
        if (!location.pathname.includes('/app/')) return
        e.preventDefault()
        if (location.pathname.includes('client-usage-matrix')) {
          window.dispatchEvent(new CustomEvent('fxcm:add-client-usage'))
        } else if (location.pathname.includes('functional-matrix')) {
          window.dispatchEvent(new CustomEvent('fxcm:add-connection'))
        } else {
          navigate('/app/functional-matrix')
          setTimeout(() => window.dispatchEvent(new CustomEvent('fxcm:add-connection')), 50)
        }
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [navigate, location.pathname, showSearch])

  const outletCtx = useMemo<AppShellOutletContext>(
    () => ({ globalSearch, debouncedGlobalSearch }),
    [globalSearch, debouncedGlobalSearch],
  )

  return (
    <div className="flex h-full min-h-screen bg-ion-bg text-ion-text">
      {/* Sidebar */}
      <aside className="app-sidebar w-[260px] shrink-0 border-r border-ion-border bg-ion-surface/50 backdrop-blur-sm">
        <div className="px-4 py-5">
          <div className="flex items-center gap-2.5">
            <img src="/fx-logo.png" alt="FX Logo" className="h-9 w-auto object-contain" />
            <div>
              <div className="text-sm font-bold tracking-tight text-ion-text">FX Connectivity</div>
              <div className="text-[10px] uppercase tracking-wider text-ion-muted">Dashboard</div>
            </div>
          </div>
        </div>

        <div className="px-4 pb-2">
          <div className="text-[10px] font-semibold uppercase tracking-widest text-ion-muted/60">Navigation</div>
        </div>
        <nav className="space-y-0.5 px-2 pb-4">
          <NavLink to="/app/dashboard" className={navLinkClass}>
            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" /></svg>
            <span>Dashboard</span>
          </NavLink>
          <NavLink to="/app/functional-matrix" className={navLinkClass}>
            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 3h18v18H3z" /><path d="M3 9h18" /><path d="M9 3v18" /></svg>
            <span>Functional Matrix</span>
          </NavLink>
          <NavLink to="/app/client-usage-matrix" className={navLinkClass}>
            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></svg>
            <span>Client Usage Matrix</span>
          </NavLink>
          <NavLink to="/app/import-export" className={navLinkClass}>
            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" y1="15" x2="12" y2="3" /></svg>
            <span>Import / Export</span>
          </NavLink>
          {canManagePermissions ? (
            <NavLink to="/app/permissions" className={navLinkClass}>
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></svg>
              <span>Permissions</span>
            </NavLink>
          ) : null}
        </nav>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top header */}
        <header className="app-header sticky top-0 z-40 border-b border-ion-border bg-ion-surface/80 backdrop-blur-xl shadow-sm">
          <div className="flex items-center justify-between gap-3 px-6 py-3">
            <div className="flex items-center gap-4">
              {showSearch && (
                <div className="hidden items-center gap-2 md:flex">
                  <label className="sr-only" htmlFor="global-search">
                    Global search
                  </label>
                  <div className="relative">
                    <svg className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ion-muted" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" /></svg>
                    <input
                      id="global-search"
                      ref={searchRef}
                      value={globalSearch}
                      onChange={(e) => setGlobalSearch(e.target.value)}
                      placeholder="Search connections…"
                      className="header-search-input"
                    />
                    {globalSearch && (
                      <button
                        type="button"
                        onClick={() => setGlobalSearch('')}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-ion-muted hover:text-ion-text"
                        aria-label="Clear search"
                      >
                        <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>

            <div className="flex items-center gap-3">
              <div className="hidden items-center gap-2 text-xs text-ion-muted sm:flex">
                <div className="flex h-7 w-7 items-center justify-center rounded-full bg-ion-primary/20 text-[10px] font-bold uppercase text-ion-primary">
                  {user?.username?.charAt(0) ?? '?'}
                </div>
                <span>
                  <span className="font-medium text-ion-text">{user?.username}</span>
                  <span className="ml-1 rounded bg-ion-bg/60 px-1.5 py-0.5 text-[10px] uppercase tracking-wider">
                    {user?.role}
                  </span>
                </span>
              </div>
              <button
                type="button"
                onClick={logout}
                className="h-9 rounded-lg border border-ion-border bg-ion-surface/60 px-4 text-xs font-medium text-ion-muted transition-all hover:border-red-500/50 hover:bg-red-500/10 hover:text-red-400 focus-visible:shadow-focus"
              >
                Logout
              </button>
            </div>
          </div>
        </header>

        <main className="min-w-0 flex-1 px-6 py-5">
          <Outlet context={outletCtx} />
        </main>
      </div>
    </div>
  )
}
