import { useAuth } from '@kitr/auth'
import { useNavigate } from '@kitr/router'
import { useState } from 'react'
import type { User } from '#app/abilities'

/** What config/auth.ts sends: `create` goes to /api/auth/sign-up instead of /api/auth/sign-in. */
type Credentials = { email: string; password: string; create?: boolean }

/** Only a path on this site: never send someone to another origin after signing in. */
function redirectTarget() {
  const to = new URLSearchParams(location.search).get('redirect') ?? '/'
  return to.startsWith('/') && !to.startsWith('//') ? to : '/'
}

/** Sign in, or create an account with the same form. The logic is one `auth.signIn()` call: restyle the rest freely. */
export default function SignInPage() {
  const auth = useAuth<User, Credentials>()
  const navigate = useNavigate()
  const [create, setCreate] = useState(false)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)
  return (
    <main className="mx-auto max-w-sm space-y-6 px-6 py-16">
      <h1 className="text-2xl font-semibold tracking-tight">{create ? 'Create an account' : 'Sign in'}</h1>
      <form
        className="space-y-4"
        onSubmit={async (event) => {
          event.preventDefault()
          const form = new FormData(event.currentTarget)
          setBusy(true)
          setError(null)
          try {
            await auth.signIn({ email: String(form.get('email')), password: String(form.get('password')), create })
            await navigate({ to: redirectTarget() })
          } catch (e) {
            setError(e instanceof Error ? e.message : 'Something went wrong. Try again.')
          } finally {
            setBusy(false)
          }
        }}
      >
        <label className="block space-y-1.5 text-sm font-medium">
          Email
          <input name="email" type="email" autoComplete="email" required className="flex h-9 w-full rounded-md border border-border bg-background px-3 py-1 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" />
        </label>
        <label className="block space-y-1.5 text-sm font-medium">
          Password
          <input
            name="password"
            type="password"
            autoComplete={create ? 'new-password' : 'current-password'}
            minLength={create ? 8 : undefined}
            required
            className="flex h-9 w-full rounded-md border border-border bg-background px-3 py-1 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          />
        </label>
        {create ? <p className="text-sm text-muted-foreground">At least 8 characters.</p> : null}
        {error ? (
          <p role="alert" className="text-sm text-destructive">
            {error}
          </p>
        ) : null}
        <button
          type="submit"
          disabled={busy}
          className="inline-flex h-9 w-full items-center justify-center rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground disabled:opacity-50"
        >
          {busy ? 'One moment' : create ? 'Create account' : 'Sign in'}
        </button>
      </form>
      <p className="text-sm text-muted-foreground">
        {create ? 'Already have an account?' : 'No account yet?'}{' '}
        <button
          type="button"
          className="font-medium text-foreground underline underline-offset-4"
          onClick={() => {
            setCreate(!create)
            setError(null)
          }}
        >
          {create ? 'Sign in' : 'Create one'}
        </button>
      </p>
    </main>
  )
}
