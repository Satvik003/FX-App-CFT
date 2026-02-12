import { Modal } from './Modal'
import type { ImportSummary } from '../../api/types'

type Props = {
  open: boolean
  onClose: () => void
  title: string
  summary: ImportSummary | null
}

export function ImportSummaryModal({ open, onClose, title, summary }: Props) {
  return (
    <Modal open={open} onClose={onClose} title={title}>
      {summary ? (
        <div className="space-y-3 text-sm">
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            <div className="rounded border border-ion-border bg-ion-bg/30 px-3 py-2">
              <div className="text-xs text-ion-muted">Created</div>
              <div className="font-semibold text-[#28A745]">{summary.created}</div>
            </div>
            <div className="rounded border border-ion-border bg-ion-bg/30 px-3 py-2">
              <div className="text-xs text-ion-muted">Updated</div>
              <div className="font-semibold text-ion-primary">{summary.updated}</div>
            </div>
            <div className="rounded border border-ion-border bg-ion-bg/30 px-3 py-2">
              <div className="text-xs text-ion-muted">Skipped</div>
              <div className="font-semibold text-ion-muted">{summary.skipped}</div>
            </div>
            <div className="rounded border border-ion-border bg-ion-bg/30 px-3 py-2">
              <div className="text-xs text-ion-muted">Errors</div>
              <div className="font-semibold text-[#E5534B]">{summary.errors.length}</div>
            </div>
          </div>
          {summary.errors.length > 0 && (
            <div>
              <div className="mb-1 text-xs font-medium text-ion-muted">Error details</div>
              <ul className="max-h-40 overflow-auto rounded border border-ion-border bg-ion-bg/30 p-2 text-xs">
                {summary.errors.map((e, i) => (
                  <li key={i} className="text-[#E5534B]">
                    {e.row != null ? `Row ${e.row}: ` : ''}{e.message}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      ) : (
        <p className="text-sm text-ion-muted">No summary available.</p>
      )}
    </Modal>
  )
}
