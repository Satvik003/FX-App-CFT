import { useState, useCallback } from 'react'
import { useCan } from '../auth/useCan'
import { useToast } from '../components/ui/toast/useToast'
import {
  useImportFunctionalConnections,
  useExportFunctionalConnections,
} from '../queries/functionalConnections'
import {
  useImportClientUsage,
  useExportClientUsage,
} from '../queries/clientUsage'
import { ImportSummaryModal } from '../components/ui/ImportSummaryModal'
import type { ImportSummary } from '../api/types'
import { downloadBlob } from '../utils/download'

export function ImportExportPage() {
  const toast = useToast()
  const canImport = useCan('import')
  const canExport = useCan('export')

  const [funcSummary, setFuncSummary] = useState<ImportSummary | null>(null)
  const [funcSummaryOpen, setFuncSummaryOpen] = useState(false)
  const [clientSummary, setClientSummary] = useState<ImportSummary | null>(null)
  const [clientSummaryOpen, setClientSummaryOpen] = useState(false)

  const importFunc = useImportFunctionalConnections((data) => {
    setFuncSummary(data as ImportSummary)
    setFuncSummaryOpen(true)
  })
  const exportFunc = useExportFunctionalConnections()
  const importClient = useImportClientUsage((data) => {
    setClientSummary(data as ImportSummary)
    setClientSummaryOpen(true)
  })
  const exportClient = useExportClientUsage()

  const handleImportFunctional = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0]
      if (!file || !canImport) {
        if (!canImport) toast.error("Your role can't perform this action.")
        return
      }
      importFunc.mutate(file, {
        onError: (err: any) => {
          if (err?.response?.status === 403) {
            toast.error("Your role can't perform this action.")
          } else {
            toast.error('Import failed', err?.message ?? 'Unknown error')
          }
        },
      })
      e.target.value = ''
    },
    [canImport, importFunc, toast],
  )

  const handleExportFunctional = useCallback(
    (format: 'json' | 'csv') => {
      if (!canExport) {
        toast.error("Your role can't perform this action.")
        return
      }
      exportFunc.mutate(format, {
        onSuccess: (blob) => {
          downloadBlob(blob, `functional-connections.${format}`)
          toast.success('Export complete', `Downloaded functional-connections.${format}`)
        },
        onError: (err: any) => {
          if (err?.response?.status === 403) {
            toast.error("Your role can't perform this action.")
          } else {
            toast.error('Export failed', err?.message ?? 'Unknown error')
          }
        },
      })
    },
    [canExport, exportFunc, toast],
  )

  const handleImportClient = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0]
      if (!file || !canImport) {
        if (!canImport) toast.error("Your role can't perform this action.")
        return
      }
      importClient.mutate(file, {
        onError: (err: any) => {
          if (err?.response?.status === 403) {
            toast.error("Your role can't perform this action.")
          } else {
            toast.error('Import failed', err?.message ?? 'Unknown error')
          }
        },
      })
      e.target.value = ''
    },
    [canImport, importClient, toast],
  )

  const handleExportClient = useCallback(
    (format: 'json' | 'csv') => {
      if (!canExport) {
        toast.error("Your role can't perform this action.")
        return
      }
      exportClient.mutate(format, {
        onSuccess: (blob) => {
          downloadBlob(blob, `client-usage.${format}`)
          toast.success('Export complete', `Downloaded client-usage.${format}`)
        },
        onError: (err: any) => {
          if (err?.response?.status === 403) {
            toast.error("Your role can't perform this action.")
          } else {
            toast.error('Export failed', err?.message ?? 'Unknown error')
          }
        },
      })
    },
    [canExport, exportClient, toast],
  )

  return (
    <section className="space-y-6">
      <h1 className="text-base font-semibold">Import / Export</h1>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="rounded-lg border border-ion-border bg-ion-surface p-4">
          <h2 className="mb-3 text-sm font-semibold text-ion-text">Functional Matrix</h2>
          <div className="flex flex-wrap gap-3">
            {canImport && (
              <label className="cursor-pointer rounded-md border border-ion-border bg-ion-bg/40 px-3 py-2 text-sm text-ion-text hover:bg-ion-border/30 focus-visible:shadow-focus">
                <span className="mr-2">Upload JSON/CSV</span>
                <input
                  type="file"
                  accept=".json,.csv"
                  className="sr-only"
                  onChange={handleImportFunctional}
                  disabled={importFunc.isPending}
                />
                {importFunc.isPending ? 'Uploading…' : 'Import'}
              </label>
            )}
            {canExport && (
              <>
                <button
                  type="button"
                  onClick={() => handleExportFunctional('json')}
                  disabled={exportFunc.isPending}
                  className="rounded-md border border-ion-border bg-ion-bg/40 px-3 py-2 text-sm text-ion-text hover:bg-ion-border/30 disabled:opacity-60 focus-visible:shadow-focus"
                >
                  {exportFunc.isPending ? '…' : 'Export JSON'}
                </button>
                <button
                  type="button"
                  onClick={() => handleExportFunctional('csv')}
                  disabled={exportFunc.isPending}
                  className="rounded-md border border-ion-border bg-ion-bg/40 px-3 py-2 text-sm text-ion-text hover:bg-ion-border/30 disabled:opacity-60 focus-visible:shadow-focus"
                >
                  {exportFunc.isPending ? '…' : 'Export CSV'}
                </button>
              </>
            )}
          </div>
        </div>

        <div className="rounded-lg border border-ion-border bg-ion-surface p-4">
          <h2 className="mb-3 text-sm font-semibold text-ion-text">Client Usage Matrix</h2>
          <div className="flex flex-wrap gap-3">
            {canImport && (
              <label className="cursor-pointer rounded-md border border-ion-border bg-ion-bg/40 px-3 py-2 text-sm text-ion-text hover:bg-ion-border/30 focus-visible:shadow-focus">
                <span className="mr-2">Upload JSON/CSV</span>
                <input
                  type="file"
                  accept=".json,.csv"
                  className="sr-only"
                  onChange={handleImportClient}
                  disabled={importClient.isPending}
                />
                {importClient.isPending ? 'Uploading…' : 'Import'}
              </label>
            )}
            {canExport && (
              <>
                <button
                  type="button"
                  onClick={() => handleExportClient('json')}
                  disabled={exportClient.isPending}
                  className="rounded-md border border-ion-border bg-ion-bg/40 px-3 py-2 text-sm text-ion-text hover:bg-ion-border/30 disabled:opacity-60 focus-visible:shadow-focus"
                >
                  {exportClient.isPending ? '…' : 'Export JSON'}
                </button>
                <button
                  type="button"
                  onClick={() => handleExportClient('csv')}
                  disabled={exportClient.isPending}
                  className="rounded-md border border-ion-border bg-ion-bg/40 px-3 py-2 text-sm text-ion-text hover:bg-ion-border/30 disabled:opacity-60 focus-visible:shadow-focus"
                >
                  {exportClient.isPending ? '…' : 'Export CSV'}
                </button>
              </>
            )}
          </div>
        </div>
      </div>

      {!canImport && !canExport && (
        <p className="text-sm text-ion-muted">
          Your role does not have import or export permissions.
        </p>
      )}

      <ImportSummaryModal
        open={funcSummaryOpen}
        onClose={() => setFuncSummaryOpen(false)}
        title="Functional Matrix – Import summary"
        summary={funcSummary}
      />
      <ImportSummaryModal
        open={clientSummaryOpen}
        onClose={() => setClientSummaryOpen(false)}
        title="Client Usage – Import summary"
        summary={clientSummary}
      />
    </section>
  )
}
