import { getApiClient } from './client'
import type { PermissionUser } from './types'

const client = () => getApiClient()
const base = '/api/admin/permissions'

export async function fetchPermissions(): Promise<PermissionUser[]> {
  const res = await client().get<PermissionUser[]>(base)
  return res.data
}

export async function updatePermissions(users: PermissionUser[]): Promise<PermissionUser[]> {
  const res = await client().put<PermissionUser[]>(base, users)
  return res.data
}
