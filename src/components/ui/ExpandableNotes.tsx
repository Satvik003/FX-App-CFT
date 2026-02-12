import { useState } from 'react'

type Props = {
  notes: string | null
  maxLength?: number
}

export function ExpandableNotes({ notes, maxLength = 50 }: Props) {
  const [expanded, setExpanded] = useState(false)

  if (!notes || notes.trim() === '') {
    return <span className="text-ion-muted">—</span>
  }

  const shouldTruncate = notes.length > maxLength
  const displayText = expanded || !shouldTruncate ? notes : `${notes.slice(0, maxLength)}...`

  return (
    <div className="group relative">
      <div className="break-words text-sm text-ion-text">{displayText}</div>
      {shouldTruncate && (
        <button
          type="button"
          onClick={() => setExpanded(!expanded)}
          className="mt-1 text-xs font-medium text-ion-primary hover:underline focus-visible:shadow-focus"
          aria-label={expanded ? 'Show less' : 'Show more'}
        >
          {expanded ? 'Show less' : 'Show more'}
        </button>
      )}
    </div>
  )
}
