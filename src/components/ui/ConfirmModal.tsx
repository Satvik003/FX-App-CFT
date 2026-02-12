import { Modal } from './Modal'

type Props = {
  open: boolean
  onClose: () => void
  onConfirm: () => void
  title: string
  message: string
  confirmLabel?: string
  danger?: boolean
  loading?: boolean
}

export function ConfirmModal({
  open,
  onClose,
  onConfirm,
  title,
  message,
  confirmLabel = 'Confirm',
  danger = true,
  loading = false,
}: Props) {
  return (
    <Modal open={open} onClose={onClose} title={title}>
      <p className="text-sm text-ion-muted">{message}</p>
      <div className="mt-4 flex justify-end gap-2">
        <button
          type="button"
          onClick={onClose}
          className="rounded-md border border-ion-border bg-ion-bg/40 px-3 py-2 text-sm text-ion-text hover:bg-ion-border/30 focus-visible:shadow-focus"
        >
          Cancel
        </button>
        <button
          type="button"
          onClick={onConfirm}
          disabled={loading}
          className={
            danger
              ? 'rounded-md bg-[#E5534B]/80 px-3 py-2 text-sm font-medium text-white hover:bg-[#E5534B] disabled:opacity-60 focus-visible:shadow-focus'
              : 'rounded-md bg-ion-primary px-3 py-2 text-sm font-medium text-ion-text hover:opacity-95 disabled:opacity-60 focus-visible:shadow-focus'
          }
        >
          {loading ? '…' : confirmLabel}
        </button>
      </div>
    </Modal>
  )
}
