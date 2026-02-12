import { Modal } from '../ui/Modal'

type Props = {
  open: boolean
  onClose: () => void
  onChooseFunctional: () => void
  onChooseClientUsage: () => void
}

export function AddConnectionChooserModal({
  open,
  onClose,
  onChooseFunctional,
  onChooseClientUsage,
}: Props) {
  return (
    <Modal open={open} onClose={onClose} title="Add Connection">
      <p className="mb-4 text-sm text-ion-muted">
        Choose the matrix type for the new connection.
      </p>
      <div className="flex flex-col gap-2">
        <button
          type="button"
          onClick={() => {
            onChooseFunctional()
            onClose()
          }}
          className="rounded-md border border-ion-border bg-ion-bg/40 px-4 py-3 text-left text-sm font-medium text-ion-text hover:bg-ion-border/30 focus-visible:shadow-focus"
        >
          Functional Matrix
        </button>
        <button
          type="button"
          onClick={() => {
            onChooseClientUsage()
            onClose()
          }}
          className="rounded-md border border-ion-border bg-ion-bg/40 px-4 py-3 text-left text-sm font-medium text-ion-text hover:bg-ion-border/30 focus-visible:shadow-focus"
        >
          Client Usage Matrix
        </button>
      </div>
    </Modal>
  )
}
