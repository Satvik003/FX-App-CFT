import type { Role, User } from './authTypes'

type SeededUser = { username: string; password: string; role: Role }

export const SEEDED_USERS: SeededUser[] = [
  { username: 'viewer', password: 'viewer123', role: 'viewer' },
  { username: 'editor', password: 'editor123', role: 'editor' },
  { username: 'admin', password: 'admin123', role: 'admin' },
]

function base64UrlEncode(input: string): string {
  return btoa(input).replaceAll('+', '-').replaceAll('/', '_').replaceAll('=', '')
}

export async function dummyLogin(username: string, password: string): Promise<{
  token: string
  user: User
}> {
  // Simulate realistic latency
  await new Promise((r) => setTimeout(r, 250))

  const match = SEEDED_USERS.find((u) => u.username === username && u.password === password)
  if (!match) {
    const err = new Error('Invalid username or password')
    ;(err as any).code = 'INVALID_CREDENTIALS'
    throw err
  }

  const user: User = { username: match.username, role: match.role }
  // Dummy JWT-like token (header.payload.signature-ish). Not cryptographically secure.
  const header = base64UrlEncode(JSON.stringify({ alg: 'none', typ: 'JWT' }))
  const payload = base64UrlEncode(
    JSON.stringify({
      sub: user.username,
      role: user.role,
      iat: Math.floor(Date.now() / 1000),
    }),
  )
  const token = `${header}.${payload}.local`
  return { token, user }
}

