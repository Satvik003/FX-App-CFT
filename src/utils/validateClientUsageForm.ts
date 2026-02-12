import type { ClientUsageFormState } from '../components/forms/ClientUsageForm'

export function validateClientUsageForm(
  state: ClientUsageFormState,
  flagged: boolean,
): Record<string, string> {
  const err: Record<string, string> = {}
  if (flagged) return err

  const org = (state.organization ?? '').trim()
  if (org.length < 2) err.organization = 'Organization must be 2–120 characters.'
  if (org.length > 120) err.organization = 'Organization must be at most 120 characters.'
  if (!state.trading_model) err.trading_model = 'Trading model is required.'

  return err
}
