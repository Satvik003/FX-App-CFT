import { useId } from 'react'
import type {
  FunctionalConnection,
  SupportFlag,
  VenueType,
  TradingModel,
  ProductType,
} from '../../api/types'

const VENUE_OPTIONS: VenueType[] = ['Direct', 'Indirect']
const TRADING_OPTIONS: TradingModel[] = ['Order', 'Market Data', 'Algo Order', 'Drop Copy']
const PRODUCT_OPTIONS: ProductType[] = ['FX Spot', 'FX NDF', 'FX FWD', 'FX Swap', 'FX NDS']
const SUPPORT_OPTIONS: SupportFlag[] = ['Y', 'N', 'CN', 'CY']
const FLAG_KEYS = ['mf', 'bfx', 'aph', 'trad', 'oms', 'ionfx', 'sp', 'wss'] as const

export type FunctionalFormState = Partial<
  Omit<FunctionalConnection, 'id' | 'last_updated_by' | 'last_updated_at' | 'created_by' | 'created_at'>
> & {
  organization?: string
  venue_type?: VenueType
  trading_model?: TradingModel
  product_type?: ProductType
  notes?: string
  flag_record?: boolean
  flag_reason?: string
  flag_expires_at?: string
}

type Props = {
  state: FunctionalFormState
  onChange: (next: FunctionalFormState) => void
  errors?: Record<string, string>
  /** When true, mandatory fields are not required (partial-save / flag mode) */
  flagged?: boolean
}

function Label({ id, children, required }: { id: string; children: React.ReactNode; required?: boolean }) {
  return (
    <label htmlFor={id} className="mb-1 block text-xs font-medium text-ion-muted">
      {children}
      {required ? ' *' : ''}
    </label>
  )
}

export function FunctionalConnectionForm({ state, onChange, errors = {}, flagged }: Props) {
  const uid = useId()

  const set = (key: keyof FunctionalFormState, value: unknown) => {
    onChange({ ...state, [key]: value })
  }

  const required = !flagged
  const orgError = errors.organization

  return (
    <div className="space-y-4">
      <div>
        <Label id={`${uid}-org`} required={required}>
          Organization
        </Label>
        <input
          id={`${uid}-org`}
          value={state.organization ?? ''}
          onChange={(e) => set('organization', e.target.value)}
          className="mt-1 w-full rounded-md border border-ion-border bg-ion-bg/40 px-3 py-2 text-sm text-ion-text focus-visible:shadow-focus"
          placeholder="2–120 characters"
          minLength={2}
          maxLength={120}
        />
        {orgError ? <p className="mt-1 text-xs text-[#E5534B]">{orgError}</p> : null}
      </div>

      <div>
        <Label id={`${uid}-venue`} required={required}>
          Venue type
        </Label>
        <select
          id={`${uid}-venue`}
          value={state.venue_type ?? ''}
          onChange={(e) => set('venue_type', e.target.value as VenueType)}
          className="mt-1 w-full rounded-md border border-ion-border bg-ion-bg/40 px-3 py-2 text-sm text-ion-text focus-visible:shadow-focus"
        >
          <option value="">Select</option>
          {VENUE_OPTIONS.map((v) => (
            <option key={v} value={v}>{v}</option>
          ))}
        </select>
      </div>

      <div>
        <Label id={`${uid}-trading`} required={required}>
          Trading model
        </Label>
        <select
          id={`${uid}-trading`}
          value={state.trading_model ?? ''}
          onChange={(e) => set('trading_model', e.target.value as TradingModel)}
          className="mt-1 w-full rounded-md border border-ion-border bg-ion-bg/40 px-3 py-2 text-sm text-ion-text focus-visible:shadow-focus"
        >
          <option value="">Select</option>
          {TRADING_OPTIONS.map((m) => (
            <option key={m} value={m}>{m}</option>
          ))}
        </select>
      </div>

      <div>
        <Label id={`${uid}-product`} required={required}>
          Product type
        </Label>
        <select
          id={`${uid}-product`}
          value={state.product_type ?? ''}
          onChange={(e) => set('product_type', e.target.value as ProductType)}
          className="mt-1 w-full rounded-md border border-ion-border bg-ion-bg/40 px-3 py-2 text-sm text-ion-text focus-visible:shadow-focus"
        >
          <option value="">Select</option>
          {PRODUCT_OPTIONS.map((p) => (
            <option key={p} value={p}>{p}</option>
          ))}
        </select>
      </div>

      <div>
        <div className="mb-2 text-xs font-medium text-ion-muted">
          MF (integration adapter): Y/N · 7 Front offices (BFX, APH, TRAD, OMS, IONFX, SP, WSS): Y/N/CN/CY
        </div>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {FLAG_KEYS.map((key) => (
            <div key={key}>
              <Label id={`${uid}-${key}`}>
                {key === 'mf' ? 'MF (integration adapter)' : key.toUpperCase()}
              </Label>
            <select
              id={`${uid}-${key}`}
              value={state[key] ?? ''}
              onChange={(e) => set(key, e.target.value as SupportFlag)}
              className="mt-1 w-full rounded-md border border-ion-border bg-ion-bg/40 px-2 py-1.5 text-sm text-ion-text focus-visible:shadow-focus"
            >
              {SUPPORT_OPTIONS.map((f) => (
                <option key={f} value={f}>{f}</option>
              ))}
            </select>
          </div>
        ))}
        </div>
      </div>

      <div>
        <Label id={`${uid}-notes`}>Notes</Label>
        <textarea
          id={`${uid}-notes`}
          value={state.notes ?? ''}
          onChange={(e) => set('notes', e.target.value)}
          rows={2}
          className="mt-1 w-full rounded-md border border-ion-border bg-ion-bg/40 px-3 py-2 text-sm text-ion-text focus-visible:shadow-focus"
        />
      </div>

      <div className="border-t border-ion-border pt-4">
        <label className="flex cursor-pointer items-start gap-2">
          <input
            type="checkbox"
            checked={state.flag_record ?? false}
            onChange={(e) => set('flag_record', e.target.checked)}
            className="mt-1 rounded border-ion-border focus-visible:shadow-focus"
          />
          <span className="text-sm text-ion-text">
            Flag now – will enter data later (insufficient data). Selecting this skips mandatory
            fields.
          </span>
        </label>
        {(state.flag_record ?? false) && (
          <div className="mt-3 space-y-2">
            <div>
              <Label id={`${uid}-flag-reason`}>Flag reason</Label>
              <input
                id={`${uid}-flag-reason`}
                value={state.flag_reason ?? ''}
                onChange={(e) => set('flag_reason', e.target.value)}
                className="mt-1 w-full rounded-md border border-ion-border bg-ion-bg/40 px-3 py-2 text-sm text-ion-text focus-visible:shadow-focus"
              />
            </div>
            <div>
              <Label id={`${uid}-flag-expires`}>Flag expires at</Label>
              <input
                id={`${uid}-flag-expires`}
                type="datetime-local"
                value={state.flag_expires_at ?? ''}
                onChange={(e) => set('flag_expires_at', e.target.value || null)}
                className="mt-1 w-full rounded-md border border-ion-border bg-ion-bg/40 px-3 py-2 text-sm text-ion-text focus-visible:shadow-focus"
              />
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
