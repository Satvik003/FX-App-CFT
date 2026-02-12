import { useState, useEffect, useCallback } from 'react'
import { useOutletContext, useSearchParams } from 'react-router-dom'
import type { AppShellOutletContext } from '../components/layout/AppShell'
import {
  useFunctionalConnectionsList,
  useCreateFunctionalConnection,
  useUpdateFunctionalConnection,
  useDeleteFunctionalConnection,
} from '../queries/functionalConnections'
import { useCan } from '../auth/useCan'
import { useAuth } from '../auth/useAuth'
import { useToast } from '../components/ui/toast/useToast'
import type { ListParams } from '../api/types'
import type { FunctionalConnection, FunctionalConnectionCreate } from '../api/types'
import { Chip } from '../components/ui/Chip'
import { TableSkeleton } from '../components/ui/TableSkeleton'
import { Drawer } from '../components/ui/Drawer'
import { ConfirmModal } from '../components/ui/ConfirmModal'
import { JsonModal } from '../components/ui/JsonModal'
import { ExpandableNotes } from '../components/ui/ExpandableNotes'
import { FunctionalConnectionForm } from '../components/forms/FunctionalConnectionForm'
import type { FunctionalFormState } from '../components/forms/FunctionalConnectionForm'
import { rowTintClass } from '../utils/rowTint'
import { validateFunctionalForm } from '../utils/validateFunctionalForm'

const PAGE_SIZES = [10, 25, 50]
const COLUMNS = [
  'Organization',
  'Venue',
  'Trading',
  'Product',
  'MF',
  'BFX',
  'APH',
  'TRAD',
  'OMS',
  'IONFX',
  'SP',
  'WSS',
  'Notes',
  'Last Updated By',
  'Last Updated At',
  'Actions',
]

function toFormState(row: FunctionalConnection | null): FunctionalFormState {
  if (!row) {
    return {
      organization: '',
      venue_type: 'Direct',
      trading_model: 'Order',
      product_type: 'FX Spot',
      mf: 'N',
      bfx: 'N',
      aph: 'N',
      trad: 'N',
      oms: 'N',
      ionfx: 'N',
      sp: 'N',
      wss: 'N',
      notes: '',
      flag_record: false,
      flag_reason: '',
      flag_expires_at: '',
    }
  }
  return {
    organization: row.organization,
    venue_type: row.venue_type,
    trading_model: row.trading_model,
    product_type: row.product_type,
    mf: row.mf,
    bfx: row.bfx,
    aph: row.aph,
    trad: row.trad,
    oms: row.oms,
    ionfx: row.ionfx,
    sp: row.sp,
    wss: row.wss,
    notes: row.notes ?? '',
    flag_record: row.flag_record,
    flag_reason: row.flag_reason ?? '',
    flag_expires_at: row.flag_expires_at ?? '',
  }
}

function toCreatePayload(state: FunctionalFormState, username: string): FunctionalConnectionCreate {
  return {
    organization: (state.organization ?? '').trim(),
    venue_type: state.venue_type ?? 'Direct',
    trading_model: state.trading_model ?? 'Order',
    product_type: state.product_type ?? 'FX Spot',
    mf: state.mf ?? 'N',
    bfx: state.bfx ?? 'N',
    aph: state.aph ?? 'N',
    trad: state.trad ?? 'N',
    oms: state.oms ?? 'N',
    ionfx: state.ionfx ?? 'N',
    sp: state.sp ?? 'N',
    wss: state.wss ?? 'N',
    notes: state.notes?.trim() || null,
    flag_record: state.flag_record ?? false,
    flag_reason: state.flag_reason?.trim() || null,
    flag_expires_at: state.flag_expires_at || null,
    created_by: username,
  }
}

export function FunctionalMatrixPage() {
  const { debouncedGlobalSearch } = useOutletContext<AppShellOutletContext>()
  const [params, setParams] = useSearchParams()
  const { user } = useAuth()
  const toast = useToast()
  const canCreate = useCan('create')
  const canUpdate = useCan('update')
  const canDelete = useCan('delete')

  const limit = Math.min(50, Math.max(10, Number(params.get('limit')) || 10))
  const offset = Math.max(0, Number(params.get('offset')) || 0)
  const sort = params.get('sort') ?? ''

  const listParams: ListParams = {
    search: debouncedGlobalSearch || undefined,
    limit,
    offset,
    sort: sort || undefined,
    venueType: params.getAll('venueType[]') as ListParams['venueType'],
    tradingModel: params.getAll('tradingModel[]') as ListParams['tradingModel'],
    productType: params.getAll('productType[]') as ListParams['productType'],
    supports: params.get('supports[oms]')
      ? { oms: params.get('supports[oms]') as any }
      : undefined,
  }

  const { data, isLoading, isError, error } = useFunctionalConnectionsList(listParams)
  const createMutation = useCreateFunctionalConnection()
  const updateMutation = useUpdateFunctionalConnection()
  const deleteMutation = useDeleteFunctionalConnection()

  const [drawerOpen, setDrawerOpen] = useState(false)
  const [drawerRow, setDrawerRow] = useState<FunctionalConnection | null>(null)
  const [formState, setFormState] = useState<FunctionalFormState>(() => toFormState(null))
  const [formErrors, setFormErrors] = useState<Record<string, string>>({})
  const [deleteTarget, setDeleteTarget] = useState<FunctionalConnection | null>(null)
  const [jsonRow, setJsonRow] = useState<FunctionalConnection | null>(null)

  useEffect(() => {
    const handler = () => {
      setDrawerRow(null)
      setFormState(toFormState(null))
      setFormErrors({})
      setDrawerOpen(true)
    }
    window.addEventListener('fxcm:add-connection', handler)
    return () => window.removeEventListener('fxcm:add-connection', handler)
  }, [])

  const openAddDrawer = useCallback(() => {
    setDrawerRow(null)
    setFormState(toFormState(null))
    setFormErrors({})
    setDrawerOpen(true)
  }, [])

  const handleEdit = useCallback((row: FunctionalConnection) => {
    setDrawerRow(row)
    setFormState(toFormState(row))
    setFormErrors({})
    setDrawerOpen(true)
  }, [])

  const handleSaveDrawer = useCallback(() => {
    const flagged = formState.flag_record ?? false
    const err = validateFunctionalForm(formState, flagged)
    if (Object.keys(err).length) {
      setFormErrors(err)
      return
    }
    const username = user?.username ?? ''
    if (drawerRow) {
      updateMutation.mutate(
        {
          id: drawerRow.id,
          body: {
            ...toCreatePayload(formState, username),
            last_updated_by: username,
          },
        },
        {
          onSuccess: () => {
            toast.success('Updated', 'Connection updated successfully.')
            setDrawerOpen(false)
          },
          onError: (e: any) => {
            if (e?.response?.status === 403) {
              toast.error("Your role can't perform this action.")
            } else {
              toast.error('Update failed', e?.message ?? 'Unknown error')
            }
          },
        },
      )
    } else {
      createMutation.mutate(toCreatePayload(formState, username), {
        onSuccess: () => {
          toast.success('Created', 'Connection created successfully.')
          setDrawerOpen(false)
        },
        onError: (e: any) => {
          if (e?.response?.status === 403) {
            toast.error("Your role can't perform this action.")
          } else {
            toast.error('Create failed', e?.message ?? 'Unknown error')
          }
        },
      })
    }
  }, [formState, drawerRow, user?.username, updateMutation, createMutation, toast])

  const handleDeleteConfirm = useCallback(() => {
    if (!deleteTarget) return
    deleteMutation.mutate(deleteTarget.id, {
      onSuccess: () => {
        toast.success('Deleted', 'Connection removed.')
        setDeleteTarget(null)
      },
      onError: (e: any) => {
        if (e?.response?.status === 403) {
          toast.error("Your role can't perform this action.")
        } else {
          toast.error('Delete failed', e?.message ?? 'Unknown error')
        }
      },
    })
  }, [deleteTarget, deleteMutation, toast])

  const setPageSize = (size: number) => {
    setParams((p) => {
      const next = new URLSearchParams(p)
      next.set('limit', String(size))
      next.set('offset', '0')
      return next
    })
  }

  const listData = data as { data?: FunctionalConnection[]; total?: number } | undefined
  const rows = listData?.data ?? []
  const total = listData?.total ?? 0
  const pageCount = Math.ceil(total / limit) || 1
  const currentPage = Math.floor(offset / limit) + 1

  return (
    <section className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-base font-semibold">Functional Matrix</h1>
        {canCreate && (
          <button
            type="button"
            onClick={openAddDrawer}
            className="rounded-lg bg-gradient-to-r from-ion-primary to-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white shadow-lg transition-all hover:shadow-xl hover:scale-[1.02] focus-visible:shadow-focus active:scale-[0.98]"
          >
            + Add Connection
          </button>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <select
          value={limit}
          onChange={(e) => setPageSize(Number(e.target.value))}
          className="rounded-md border border-ion-border bg-ion-bg/40 px-2 py-1.5 text-sm text-ion-text focus-visible:shadow-focus"
          aria-label="Page size"
        >
          {PAGE_SIZES.map((s) => (
            <option key={s} value={s}>{s} per page</option>
          ))}
        </select>
        <span className="text-xs text-ion-muted">
          Page {currentPage} of {pageCount} ({total} total)
        </span>
      </div>

      <div className="table-container">
        {isLoading && <TableSkeleton rows={limit} cols={16} />}
        {isError && (
          <div className="p-4 text-sm text-[#E5534B]">
            {(error as Error)?.message ?? 'Failed to load data'}
          </div>
        )}
        {!isLoading && !isError && rows.length === 0 && (
          <div className="p-8 text-center text-sm text-ion-muted">No connections found.</div>
        )}
        {!isLoading && !isError && rows.length > 0 && (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[1000px] border-collapse text-sm">
              <thead className="sticky top-0 z-10 border-b-2 border-ion-border bg-ion-surface">
                <tr>
                  {COLUMNS.map((col) => (
                    <th
                      key={col}
                      className="whitespace-nowrap px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-ion-muted"
                    >
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((row: FunctionalConnection) => (
                  <tr
                    key={row.id}
                    className={`border-b border-ion-border/50 transition-colors hover:bg-ion-surface/80 ${rowTintClass(row)}`}
                  >
                    <td className="px-4 py-3">{row.organization}</td>
                    <td className="px-4 py-3">{row.venue_type}</td>
                    <td className="px-4 py-3">{row.trading_model}</td>
                    <td className="px-4 py-3">{row.product_type}</td>
                    <td className="px-4 py-3"><Chip value={row.mf} /></td>
                    <td className="px-4 py-3"><Chip value={row.bfx} /></td>
                    <td className="px-4 py-3"><Chip value={row.aph} /></td>
                    <td className="px-4 py-3"><Chip value={row.trad} /></td>
                    <td className="px-4 py-3"><Chip value={row.oms} /></td>
                    <td className="px-4 py-3"><Chip value={row.ionfx} /></td>
                    <td className="px-4 py-3"><Chip value={row.sp} /></td>
                    <td className="px-4 py-3"><Chip value={row.wss} /></td>
                    <td className="min-w-[200px] max-w-[300px] px-4 py-3">
                      <ExpandableNotes notes={row.notes} maxLength={60} />
                    </td>
                    <td className="px-4 py-3 text-ion-muted">{row.last_updated_by ?? '—'}</td>
                    <td className="px-4 py-3 text-ion-muted">
                      {row.last_updated_at
                        ? new Date(row.last_updated_at).toLocaleString()
                        : '—'}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex flex-wrap gap-1">
                        {canUpdate && (
                          <button
                            type="button"
                            onClick={() => handleEdit(row)}
                            className="rounded px-2 py-1 text-xs text-ion-primary hover:underline focus-visible:shadow-focus"
                            aria-label={`Edit ${row.organization}`}
                          >
                            Edit
                          </button>
                        )}
                        {canDelete && (
                          <button
                            type="button"
                            onClick={() => setDeleteTarget(row)}
                            className="rounded px-2 py-1 text-xs text-[#E5534B] hover:underline focus-visible:shadow-focus"
                            aria-label={`Delete ${row.organization}`}
                          >
                            Delete
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => setJsonRow(row)}
                          className="rounded px-2 py-1 text-xs text-ion-muted hover:text-ion-text focus-visible:shadow-focus"
                          aria-label={`View JSON for ${row.organization}`}
                        >
                          JSON
                        </button>
                        {canUpdate && (
                          <button
                            type="button"
                            onClick={() => {
                              updateMutation.mutate(
                                {
                                  id: row.id,
                                  body: {
                                    flag_record: !row.flag_record,
                                    last_updated_by: user?.username ?? '',
                                  },
                                },
                                {
                                  onSuccess: () =>
                                    toast.success(
                                      row.flag_record ? 'Flag removed' : 'Flag set',
                                    ),
                                  onError: (e: any) => {
                                    if (e?.response?.status === 403)
                                      toast.error("Your role can't perform this action.")
                                    else toast.error('Update failed')
                                  },
                                },
                              )
                            }}
                            className="rounded px-2 py-1 text-xs text-ion-muted hover:text-ion-text focus-visible:shadow-focus"
                            aria-label={row.flag_record ? 'Unmark flag' : 'Mark flag'}
                          >
                            {row.flag_record ? 'Unmark flag' : 'Mark flag'}
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <Drawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        title={drawerRow ? 'Edit connection' : 'Add connection'}
      >
        <FunctionalConnectionForm
          state={formState}
          onChange={setFormState}
          errors={formErrors}
          flagged={formState.flag_record}
        />
        <div className="mt-6 flex justify-end gap-2">
          <button
            type="button"
            onClick={() => setDrawerOpen(false)}
            className="rounded-md border border-ion-border px-3 py-2 text-sm text-ion-text focus-visible:shadow-focus"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleSaveDrawer}
            disabled={createMutation.isPending || updateMutation.isPending}
            className="rounded-md bg-ion-primary px-3 py-2 text-sm font-medium text-ion-text hover:opacity-95 disabled:opacity-60 focus-visible:shadow-focus"
          >
            {createMutation.isPending || updateMutation.isPending ? 'Saving…' : 'Save'}
          </button>
        </div>
      </Drawer>

      <ConfirmModal
        open={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDeleteConfirm}
        title="Delete connection"
        message={
          deleteTarget
            ? `Delete connection "${deleteTarget.organization}"? This cannot be undone.`
            : ''
        }
        confirmLabel="Delete"
        danger
        loading={deleteMutation.isPending}
      />

      <JsonModal
        open={!!jsonRow}
        onClose={() => setJsonRow(null)}
        title="Connection (JSON)"
        data={jsonRow ?? {}}
      />
    </section>
  )
}
