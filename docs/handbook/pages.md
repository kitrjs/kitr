---
title: Pages and links
description: Add a page, link to it, read values from the URL and wrap pages in a shared layout.
type: how-to
---

# Pages and links

Add a page with one command:

```sh
npx kitr make:page projects
```

It writes `app/pages/projects.tsx` and adds `.page('/projects', ...)` to `app/routes.ts`, the one list of every page in your app. Link to it with `Link`, which only accepts paths from that list:

```tsx
// app/document.tsx
import { Link } from '@kitr/router'

<Link to="/projects">Projects</Link>
```

## Common pages

| You want | Write in `app/routes.ts` | URL |
| --- | --- | --- |
| A page | `.page('/about', ...)` | `/about` |
| A page with a value in the URL | `.page('/projects/$id', ...)` | `/projects/42` |
| Pages under one prefix | `.group('/settings', (g) => g.page('/profile', ...))` | `/settings/profile` |
| Pages that share a frame | `.layout('_app', ..., (app) => app.page('/projects', ...))` | `/projects`, inside the layout |

To create a page with a value in its URL, quote the path so your shell leaves the `$` alone: `npx kitr make:page 'projects/$id'`.

## Read a value from the URL

```tsx
// app/pages/project.tsx
import { getRouteApi, Link } from '@kitr/router'

const route = getRouteApi('/projects/$id')

export default function ProjectPage() {
  const { id } = route.useParams() // '/projects/42' → { id: '42' }
  return (
    <main>
      <h1>Project {id}</h1>
      <Link to="/projects">All projects</Link>
    </main>
  )
}
```

Link to it with the template in `to` and the value in `params`: `<Link to="/projects/$id" params={{ id: project.id }}>`. Leaving out `params` is a type error, so a broken link never reaches the browser.

## Go somewhere after an action

Use `Link` for anything people click. After a form or a button finishes, use `useNavigate`:

```tsx
// app/pages/sign-in.tsx
import { useNavigate } from '@kitr/router'

const navigate = useNavigate()
// ...after signing in:
await navigate({ to: '/projects' })
```

## Share a frame between pages

A layout wraps every page inside it without adding to the URL. The component renders `Outlet` where the page goes:

```ts
// app/routes.ts
.layout('_app', { lazy: () => import('./layouts/app') }, (app) =>
  app
    .page('/projects', { lazy: () => import('./pages/projects') })
    .page('/reports', { lazy: () => import('./pages/reports') }),
)
```

```tsx
// app/layouts/app.tsx
import { Link, Outlet } from '@kitr/router'

export default function AppLayout() {
  return (
    <div className="grid gap-6 p-6">
      <nav className="flex gap-4">
        <Link to="/projects">Projects</Link>
        <Link to="/reports">Reports</Link>
      </nav>
      <Outlet />
    </div>
  )
}
```

`npx kitr make:layout app` writes both for you. A `beforeLoad` on the layout runs for every page inside it, which is where a [sign-in guard](/docs/sign-in) goes.

<details>
<summary>Options: search params, loading and error states, page titles</summary>

- **Search params** (`?team=billing&page=2`): declare them with `validateSearch` on the page, then read them with `route.useSearch()`. See [Router: search params](/packages/router/guide#read-and-write-search-params).
- **Loading, error and not-found screens**: `pendingComponent`, `errorComponent` and `notFoundComponent` on any page or layout. See [Router: states](/packages/router/guide#show-loading-error-and-not-found-states).
- **Page titles and meta tags**: `head` on the page. See [Router: meta tags](/packages/router/guide#set-the-page-title-and-meta-tags).

</details>

## Next steps

- [Load and save data](/docs/data): give the page something to show.
- [Router](/packages/router/guide): every routing task, including native-style stacks for phone apps.
