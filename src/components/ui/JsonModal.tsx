import { Modal } from './Modal'

type Props = { open: boolean; onClose: () => void; title: string; data: unknown }

export function JsonModal({ open, onClose, title, data }: Props) {
  const str = JSON.stringify(data, null, 2)
  return (
    <Modal open={open} onClose={onClose} title={title}>
      <pre className="max-h-[70vh] overflow-auto rounded border border-ion-border bg-ion-bg/60 p-3 text-xs text-ion-text">
        {str}
      </pre>
    </Modal>
  )
}
