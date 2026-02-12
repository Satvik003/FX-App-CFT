import type { Action, Role } from './authTypes'

const ROLE_ACTIONS: Record<Role, Set<Action>> = {
  viewer: new Set(['read', 'export']),
  editor: new Set(['read', 'export', 'create', 'update', 'import']),
  admin: new Set([
    'read',
    'export',
    'create',
    'update',
    'delete',
    'import',
    'reset',
    'manage_permissions',
  ]),
}

export function can(role: Role, action: Action): boolean {
  return ROLE_ACTIONS[role].has(action)
}

