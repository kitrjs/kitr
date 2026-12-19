import { defineConfig, type SessionPayload, sessionAdapter } from '@kitr/auth'
import { type User, abilities } from '#app/abilities'

/** shield's double-submit token: the readable cookie, echoed in a header on writes. */
const csrfToken = () => {
  const value = /(?:^|;\s*)kitr-csrf=([^;]+)/.exec(document.cookie)?.[1]
  return value ? decodeURIComponent(value) : ''
}

async function call<T>(method: 'GET' | 'POST', path: string, body?: unknown): Promise<T> {
  const res = await fetch(`/api/auth/${path}`, {
    method,
    credentials: 'same-origin',
    headers: {
      accept: 'application/json',
      ...(body === undefined ? {} : { 'content-type': 'application/json' }),
      ...(method === 'POST' ? { 'x-csrf-token': csrfToken() } : {}),
    },
    body: body === undefined ? undefined : JSON.stringify(body),
  })
  const data = res.status === 204 ? undefined : await res.json().catch(() => undefined)
  if (!res.ok) throw new Error((data as { message?: string } | undefined)?.message ?? 'Request failed')
  return data as T
}

/**
 * The session lives in an HttpOnly cookie the server sets (server/controllers/auth-controller.ts);
 * this adapter never sees a token. Server rendering reads the same session from the request.
 */
const adapter = sessionAdapter<User, { email: string; password: string; create?: boolean }>({
  abilities,
  fetchSession: () => call<SessionPayload<User>>('GET', 'session'),
  // The sign-in page also creates accounts: `create: true` signs up, and the server signs the new user in.
  signIn: ({ create, ...credentials }) =>
    call('POST', create ? 'sign-up' : 'sign-in', credentials),
  signOut: () => call('POST', 'sign-out'),
})

export default defineConfig({ adapter, signInPath: '/sign-in' })
