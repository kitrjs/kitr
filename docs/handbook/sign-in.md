---
title: Add sign-in
description: Email and password sign-in with a cookie session, a sign-in page, and pages and endpoints only signed-in people can reach.
type: how-to
---

# Add sign-in

**Starting a new app?** Create it with `npx @kitr/kitr new my-app --kit saas`. It comes with sign-in, sign-up, password reset and protected pages already working.

**Adding sign-in to an app you have?** This page adds email and password sign-in to an app made with the `fullstack` kit, such as the one from the [tutorial](/learn). The session is a cookie the browser cannot read, so there is no token to steal or store. It takes six files.

## 1. Protect requests from other sites

Cookie sessions need a CSRF check, so another site cannot send requests as your user. [Shield](/packages/shield) adds it, with security headers:

```sh
npx kitr add shield
```

## 2. Users and sessions on the server

```ts
// server/auth.ts
import { createCookieSession, createMemorySessionStore, createMemoryUserProvider, hashPassword } from '@kitr/auth/server'
import type { User } from '#app/abilities'

/** Sessions live in a signed cookie. Set SESSION_SECRET in production. */
export const sessions = createCookieSession({
  secret: process.env.SESSION_SECRET ?? 'development-only-secret-not-for-production',
  store: createMemorySessionStore(),
})

/** One demo account, in memory. Swap in your database later. */
export const users = createMemoryUserProvider<User>({
  build: (input, id) => ({ id, email: input.email, role: 'member' }),
  seed: [
    {
      user: { id: '1', email: 'demo@example.com', role: 'admin' },
      passwordHash: await hashPassword('password'),
      emailVerified: true,
    },
  ],
})

export const auth = { sessions, users }
```

## 3. The sign-in endpoints

kitr ships the controller. Create it and list three of its methods:

```ts
// server/controllers/auth-controller.ts
import { createSessionController } from '@kitr/auth/server'
import { auth } from '#server/auth'

export default createSessionController(auth)
```

```ts
// server/routes.ts
import { sessionMiddleware } from '@kitr/auth/server'
import { auth } from '#server/auth'
import AuthController from '#server/controllers/auth-controller'

// ...inside the '/api' group:
r.get('/auth/session', [AuthController, 'session'], { name: 'auth.session' })
  .post('/auth/sign-in', [AuthController, 'signIn'], { name: 'auth.signIn' })
  .post('/auth/sign-out', [AuthController, 'signOut'], { name: 'auth.signOut' })
  .resource('projects', ProjectsController, { middleware: [sessionMiddleware(auth)] }),
```

`sessionMiddleware` answers `401` to any request to `/api/projects` without a session. This is the check that keeps the data safe; the page guard below is only for the visitor.

## 4. Tell the browser where the session is

Replace the kit's `config/auth.ts`:

```ts
// config/auth.ts
import { defineConfig, sessionAdapter } from '@kitr/auth'
import { abilities, type User } from '#app/abilities'

// Imported when first used: config/ also loads on the server.
const client = () => import('#app/api/client').then((m) => m.api)

const adapter = sessionAdapter<User>({
  abilities,
  fetchSession: async () => (await client()).auth.session(),
  signIn: async (credentials) => (await client()).auth.signIn({ body: credentials }),
  signOut: async () => (await client()).auth.signOut(),
})

export default defineConfig({ adapter, signInPath: '/sign-in' })
```

## 5. The sign-in page

```sh
npx kitr make:page sign-in
```

```tsx
// app/pages/sign-in.tsx
import { useAuth } from '@kitr/auth'
import { useSchemaForm } from '@kitr/forms'
import { useNavigate } from '@kitr/router'
import { z } from 'zod'
import { FieldInput, Form, FormField, FormMessage, SubmitButton } from '#components/ui/form'
import { PageHeader } from '#components/ui/page-header'

const signInSchema = z.object({
  email: z.email('Enter a valid email'),
  password: z.string().min(1, 'Enter your password'),
})

export default function SignInPage() {
  const auth = useAuth()
  const navigate = useNavigate()
  const form = useSchemaForm(signInSchema, { defaultValues: { email: '', password: '' } })
  return (
    <main className="mx-auto max-w-sm p-6">
      <PageHeader title="Sign in" description="Try demo@example.com with the password “password”." />
      <Form
        form={form}
        className="grid gap-4"
        onSubmit={async (values) => {
          await auth.signIn(values)
          await navigate({ to: '/projects' })
        }}
      >
        <FormMessage />
        <FormField name="email" label="Email">
          <FieldInput type="email" autoComplete="email" />
        </FormField>
        <FormField name="password" label="Password">
          <FieldInput type="password" autoComplete="current-password" />
        </FormField>
        <SubmitButton pendingText="Signing in…">Sign in</SubmitButton>
      </Form>
    </main>
  )
}
```

A wrong password shows "Wrong email or password" above the fields. `FormMessage` displays what the server answered.

## 6. Guard the page

Add a `beforeLoad` to the route. Signed-out visitors go to `/sign-in?redirect=/projects`:

```ts
// app/routes.ts
import type { Session } from '@kitr/auth'
import { requireAuth } from '@kitr/router'
import { ssrRoute } from '@kitr/seo'
import type { User } from '#app/abilities'

// ...
.page('/projects', {
  // Renders in the browser, where the session is.
  ...ssrRoute(false),
  beforeLoad: async ({ context, location }) => {
    await context.app.boot()
    const session = context.app.container.use('auth').session as Session<User>
    return requireAuth()({ context: { session }, location })
  },
  loader: ({ context }) => context.queryClient.ensureQueryData(projectsQuery.options({})),
  lazy: () => import('./pages/projects'),
}),
```

To guard many pages at once, put them under one `.layout('_app', { beforeLoad }, ...)`.

## Check it

- [ ] `/projects` sends you to `/sign-in` when signed out.
- [ ] `demo@example.com` with `password` takes you back to the list.
- [ ] `curl localhost:3000/api/projects` answers `401`.

<details>
<summary>Before you go to production</summary>

- Set `SESSION_SECRET` to 32 random characters (`openssl rand -base64 32`).
- Replace `createMemoryUserProvider` with users from your [database](/docs/database), and the memory session store with Redis when you run more than one server.
- Serve over HTTPS: the cookie is `Secure` in production.
- Sign-up, email verification and password reset are methods of the same controller: list them in `server/routes.ts` when you need them. They send email through [Mail](/packages/mail).

</details>

## Next steps

- [Add sign-in, end to end](/guides/authentication): the same flow written by hand, with a database, permissions and tests.
- [Auth](/packages/auth): adapters, permissions and every guard.
