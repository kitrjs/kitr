---
title: Sign-in
description: Protect endpoints and pages, read the signed-in user, and decide who may do what, with the sign-in the fullstack and saas kits ship.
type: how-to
---

# Sign-in

Apps made with the `fullstack` or `saas` kit already sign people in. They have a sign-in page at `/sign-in` that also creates accounts, and the session is an HttpOnly cookie the browser cannot read, so there is no token to steal or store. This page shows how to put that session to work. The [tutorial](/learn/add-sign-in) walks through the first two tasks step by step.

| You want to | Use |
| --- | --- |
| Refuse API requests without a session | `sessionMiddleware(auth)` on the route |
| Send signed-out visitors to the sign-in page | `ensureSession` and `requireAuth()` in `beforeLoad` |
| Know who is calling, on the server | `requireUser(ctx)` in a controller |
| Know who is signed in, in a component | `useAuth()` |
| Let only some people do something | Rules in `app/abilities.ts`, checked with `can()` and `useCan()` |

## Protect an endpoint

The server is where data is protected, because anyone can send a request without your pages. `sessionMiddleware` answers `401` to every request without a session:

```ts
// server/routes.ts
import { sessionMiddleware } from '@kitr/auth/server'
import { auth } from '#server/auth'

const signedIn = sessionMiddleware(auth)

// ...inside the '/api' group:
r.resource('projects', ProjectsController, { middleware: [signedIn] })
```

To protect many routes at once, wrap them in a group: `r.group({ middleware: [signedIn] }, (g) => g.resource(...).resource(...))`.

## Protect a page

A route's `beforeLoad` runs before the page loads, on the server and in the browser:

```ts
// app/routes.ts
import { ensureSession } from '@kitr/auth'
import { requireAuth } from '@kitr/router'

.page('/projects', {
  beforeLoad: async (ctx) => {
    await ensureSession(ctx)
    requireAuth()(ctx)
  },
  lazy: () => import('./pages/projects'),
})
```

`ensureSession` reads the session from the cookie. `requireAuth` sends anyone without one to `/sign-in?redirect=/projects`, and the sign-in page sends them back afterwards. To guard a whole area, put the `beforeLoad` on a layout: `.layout('_app', { beforeLoad }, (r) => r.page(...).page(...))`.

The page guard is for the visitor's sake. Always protect the endpoints too: a guard on a page does not stop a request to the API.

## Read the signed-in user

On the server, behind `sessionMiddleware`:

```ts
// server/controllers/projects-controller.ts
import type { HttpContext } from '@kitr/api'
import { requireUser } from '@kitr/auth/server'
import type { User } from '#app/abilities'

async store(ctx: HttpContext<{}, {}, ProjectInput>) {
  const user = requireUser<User>(ctx)
  // ...save the project with ownerId: user.id
}
```

In a component, `useAuth()` gives the session and the sign-in and sign-out calls:

```tsx
import { useAuth } from '@kitr/auth'
import type { User } from '#app/abilities'

const auth = useAuth<User>()
auth.session.user?.email
await auth.signOut()
```

## Decide who may do what

Write each rule once, in `app/abilities.ts`. `User` there is also the shape of the signed-in user everywhere else:

```ts
// app/abilities.ts
import { defineAbilities } from '@kitr/auth'

export interface User {
  id: string
  email: string
  role: 'admin' | 'member'
}

export const abilities = defineAbilities({
  'projects.update': (user: User, project: { ownerId: string }) =>
    user.role === 'admin' || project.ownerId === user.id,
})
```

Check it on the server with `can()`, which answers `403` when the rule says no. Pass the abilities to `sessionMiddleware` so it knows the rules:

```ts
// server/routes.ts
import { can, sessionMiddleware } from '@kitr/auth/server'
import { abilities } from '#app/abilities'

const signedIn = sessionMiddleware({ ...auth, abilities })

r.patch('/projects/:id', [ProjectsController, 'update'], {
  middleware: [signedIn, can('projects.update', (ctx) => findProject(ctx.params.id))],
})
```

Check the same rule in a component, to hide what the user cannot do:

```tsx
import { useCan } from '@kitr/auth'

const can = useCan()
{can('projects.update', project) && <Button>Rename</Button>}
```

## Add sign-in to an app without it

Apps made with another kit add it with two commands. The app needs a server (`kitr add server api` adds one):

```sh
kitr add shield
kitr add auth --provider session
```

`shield` adds the CSRF check that cookie sessions need. `auth` writes the same files the kits have: `server/auth.ts`, the controller and its routes, `config/auth.ts` and `app/pages/sign-in.tsx`.

<details>
<summary>Before you go to production</summary>

- Set `SESSION_SECRET` to 32 random bytes, for example `openssl rand -base64 32`. kitr refuses to start in production without it.
- Users and sessions live in memory, so a restart signs everyone out. Implement `UserProvider` over your [database](/docs/database) in `server/auth.ts`, and keep sessions in Redis when you run more than one server.
- Serve over HTTPS: the cookie is `Secure` in production.
- Email verification and password reset are methods of the same controller and need [Mail](/packages/mail) to send their links. The `saas` kit has them wired: copy its `server/controllers/auth-controller.ts` and routes, or start from it.

</details>

## Next steps

- [Add sign-in, end to end](/guides/authentication): users in a database, teams, permissions in server actions, and tests.
- [Auth](/packages/auth): every adapter, guard and hook.
