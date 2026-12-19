---
title: Add sign-in
description: Make the projects private, so only people who signed in can see or add them.
type: tutorial
step: 5
time: 6 min
---

# Add sign-in

Right now anyone can open `/projects`, and anyone can add a project by sending a request. In this step you make both private. Sign-in itself is already done: the kit came with a sign-in page and the server code behind it. You only decide what it protects.

## 1. Create an account

Open [http://localhost:3000/sign-in](http://localhost:3000/sign-in), choose **Create one**, and enter any email and a password of eight characters or more. You are signed in and sent to the home page.

These files came with the kit. You do not need to change them, but it helps to know where they are:

```text
tracker/
├── app/pages/sign-in.tsx                 # the sign-in and sign-up form
├── config/auth.ts                        # how the browser talks to the server
├── server/auth.ts                        # where users and sessions are kept
└── server/controllers/auth-controller.ts # /api/auth/sign-in, sign-up and sign-out
```

The session is a cookie the browser cannot read from JavaScript, so there is no token to steal or store. Users are kept in memory for now, like the projects, so restarting `npm run dev` signs you out and forgets your account. You will swap in a database later.

## 2. Protect the API

The server is where data is really protected, because anyone can send a request without using your pages. Add `sessionMiddleware` to the projects resource. It answers `401` to every request without a session:

```ts
// server/routes.ts
import { sessionMiddleware } from '@kitr/auth/server'
import { auth } from '#server/auth'

// ...inside the '/api' group:
r.get('/health', [HealthController, 'show'], { name: 'health' })
  .resource('projects', ProjectsController, {
    middleware: [sessionMiddleware(auth)],
  }),
```

Check it from a terminal. Without a cookie, the server refuses:

```sh
curl localhost:3000/api/projects
```

```text
{"code":"UNAUTHORIZED","message":"Authentication required","status":401}
```

## 3. Protect the page

Signed-out visitors should go to the sign-in page instead of seeing an error. A route's `beforeLoad` runs before the page loads, on the server and in the browser. Give the projects route a `beforeLoad`:

```ts
// app/routes.ts
import { ensureSession } from '@kitr/auth'
import { requireAuth } from '@kitr/router'

// ...
.page('/projects', {
  beforeLoad: async (ctx) => {
    await ensureSession(ctx)
    requireAuth()(ctx)
  },
  loader: ({ context }) =>
    context.queryClient.ensureQueryData(projectsQuery.options({})),
  lazy: () => import('./pages/projects'),
}),
```

`ensureSession` reads the session from the cookie. `requireAuth` sends anyone without one to `/sign-in?redirect=/projects`, and the sign-in page sends them back once they are in.

## 4. Show who is signed in

Add the signed-in email and a **Sign out** button to the page header. `useAuth` gives you the session and the sign-out call:

```tsx
// app/pages/projects.tsx
import { useAuth } from '@kitr/auth'
import { useNavigate } from '@kitr/router'
import { Button } from '#components/ui/button'
import type { User } from '#app/abilities'

// ...inside ProjectsPage, next to the other hooks:
const auth = useAuth<User>()
const navigate = useNavigate()

// ...replace the PageHeader:
<PageHeader
  title="Projects"
  description={`Signed in as ${auth.session.user?.email}`}
  actions={
    <Button
      variant="outline"
      onClick={async () => {
        await auth.signOut()
        await navigate({ to: '/sign-in' })
      }}
    >
      Sign out
    </Button>
  }
/>
```

## Check your work

- [ ] Signed out, the **Projects** link takes you to the sign-in page.
- [ ] After signing in you land back on **Projects**, with your email under the heading.
- [ ] Reloading the page keeps you signed in.
- [ ] **Sign out** takes you to the sign-in page, and `/projects` sends you there again.

Next, [ship it](/learn/ship-it).
