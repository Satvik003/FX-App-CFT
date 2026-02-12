import type { FunctionalFormState } from '../components/forms/FunctionalConnectionForm'

export function validateFunctionalForm(
  state: FunctionalFormState,
  flagged: boolean,
): Record<string, string> {
  const err: Record<string, string> = {}
  if (flagged) return err

  const org = (state.organization ?? '').trim()
  if (org.length < 2) err.organization = 'Organization must be 2–120 characters.'
  if (org.length > 120) err.organization = 'Organization must be at most 120 characters.'
  if (!state.venue_type) err.venue_type = 'Venue type is required.'
  if (!state.trading_model) err.trading_model = 'Trading model is required.'
  if (!state.product_type) err.product_type = 'Product type is required.'

  return err
}
