export type Role = 'viewer' | 'editor' | 'admin'

export type User = {
  username: string
  role: Role
}

export type AuthState = {
  token: string
  user: User
}

export type AuthContextValue = {
  isAuthenticated: boolean
  token: string | null
  user: User | null
  login: (username: string, password: string) => Promise<void>
  logout: () => void
}

export type Action =
  | 'read'
  | 'export'
  | 'create'
  | 'update'
  | 'delete'
  | 'import'
  | 'reset'
  | 'manage_permissions'

