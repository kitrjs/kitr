---
title: Add a page
description: Add a Projects page with one command and link to it from every page.
type: tutorial
step: 2
time: 5 min
---

# Add a page

Every page is a React component in `app/pages`, listed once in `app/routes.ts`. One command writes both. In a second terminal, inside `tracker`:

```sh
npx kitr make:page projects
```

It writes `app/pages/projects.tsx` and adds one line to the list of pages:

```ts
// app/routes.ts
export const routes = defineRoutes([router], (r) =>
  r
    .root({ head, component: RootDocument })
    .page('/', { lazy: () => import('./pages/home') })
    .page('/about', { lazy: () => import('./pages/about') })
    .page('/projects', { lazy: () => import('./pages/projects') }),
)
```

`lazy` means the page's code is downloaded the first time someone opens it, not with the rest of the app.

Open [http://localhost:3000/projects](http://localhost:3000/projects). You see **Projects**.

## Fill in the page

Replace the page with a heading and a short description. `PageHeader` is one of the components the kit put in `app/components/ui`: they are your files, so you can change them.

```tsx
// app/pages/projects.tsx
import { PageHeader } from '#components/ui/page-header'

export default function ProjectsPage() {
  return (
    <main className="mx-auto max-w-2xl p-6">
      <PageHeader title="Projects" description="Everything your team is working on." />
    </main>
  )
}
```

Imports that start with `#` point inside your project: `#components/...` is `app/components/...`, so a file can move without breaking deep `../../` paths.

## Link to it

The links at the top of every page live in `app/document.tsx`. Add one:

```tsx
// app/document.tsx
<nav style={{ display: 'flex', gap: 12, padding: 12 }}>
  <Link to="/">Home</Link>
  <Link to="/about">About</Link>
  <Link to="/projects">Projects</Link>
</nav>
```

`Link` knows every page in `app/routes.ts`. Type `to="/projcts"` and your editor underlines it before you ever click it.

## Check your work

- [ ] Every page has a **Projects** link at the top.
- [ ] Clicking it opens the page without a full reload.

Next, [load data](/learn/load-data) from the server into this page.
