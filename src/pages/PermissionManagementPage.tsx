import { SEEDED_USERS } from '../auth/dummyAuth'
import { useCan } from '../auth/useCan'
import { usePermissions } from '../queries/permissions'
import { TableSkeleton } from '../components/ui/TableSkeleton'
import type { PermissionUser } from '../api/types'

export function PermissionManagementPage() {
  const canManage = useCan('manage_permissions')
  const { data: apiUsers, isLoading, isError } = usePermissions()

  if (!canManage) {
    return (
      <section className="space-y-3">
        <h1 className="text-base font-semibold">Permission Management</h1>
        <div className="rounded-md border border-ion-border bg-ion-surface p-4 text-sm text-ion-muted">
          Admin only.
        </div>
      </section>
    )
  }

  const users: PermissionUser[] =
    Array.isArray(apiUsers) && apiUsers.length > 0
      ? apiUsers
      : SEEDED_USERS.map((u) => ({ username: u.username, role: u.role }))

  return (
    <section className="space-y-3">
      <h1 className="text-base font-semibold">Permission Management</h1>
      <div className="rounded-md border border-ion-border bg-ion-surface p-4">
        <div className="text-sm font-semibold">Users and roles</div>
        {isLoading && <TableSkeleton rows={5} cols={3} />}
        {isError && (
          <p className="mt-3 text-sm text-ion-muted">
            Could not load from API; showing seeded users.
          </p>
        )}
        {!isLoading && (
          <table className="mt-3 w-full text-sm">
            <thead className="text-left text-xs text-ion-muted">
              <tr className="border-b border-ion-border">
                <th className="py-2">Username</th>
                <th className="py-2">Role</th>
                <th className="py-2">Status</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u.username} className="border-b border-ion-border/60">
                  <td className="py-2">{u.username}</td>
                  <td className="py-2">{u.role}</td>
                  <td className="py-2 text-ion-muted">
                    {Array.isArray(apiUsers) && apiUsers.length > 0 ? 'From API' : 'Seeded (stub)'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
        <p className="mt-3 text-xs text-ion-muted">
          GET/PUT /api/admin/permissions are wired; role editing is a non-functional stub for
          Phase-1.
        </p>
      </div>
    </section>
  )
}
