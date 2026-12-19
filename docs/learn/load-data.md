---
title: Load data
description: Serve a list of projects from the server and show it on the page, typed from end to end.
type: tutorial
step: 3
time: 8 min
---

# Load data

The app has two halves: pages in `app/`, and a server in `server/` that answers `/api/...` requests. In this step the server hands out a list of projects and the page shows it. You write four small pieces, and the types flow through all of them without any extra step.

## 1. The server: a controller

A **controller** is a class whose methods answer requests. Create it:

```ts
// server/controllers/projects-controller.ts
export interface Project {
  id: string
  name: string
}

/** In memory for now: the list resets when the server restarts. */
const projects: Project[] = [
  { id: '1', name: 'Website relaunch' },
  { id: '2', name: 'Mobile beta' },
]

export default class ProjectsController {
  async index() {
    return projects
  }
}
```

## 2. The server: a route

`server/routes.ts` lists every endpoint. Add the controller as a **resource**: kitr maps its methods to the usual URLs, so `index` answers `GET /api/projects`.

```ts
// server/routes.ts
import ProjectsController from '#server/controllers/projects-controller'

// ...inside the '/api' group:
r.get('/health', [HealthController, 'show'], { name: 'health' })
  .resource('projects', ProjectsController),
```

Open [http://localhost:3000/api/projects](http://localhost:3000/api/projects). You see the two projects as JSON.

## 3. The page: a query

A **query** describes one piece of data the page needs, so it is fetched once and cached. Put it next to your other queries:

```ts
// app/queries/projects.ts
import { queryFrom } from '@kitr/query'
import { api } from '#app/api/client'

export const projectsQuery = queryFrom(api.projects.index.query())
```

`api` is a client made from `server/routes.ts`. `api.projects.index` exists because you added the resource, and it returns `Project[]` because `index()` does.

## 4. The page: load and show it

Tell the route to load the query before the page renders, so the HTML arrives with the list already in it:

```ts
// app/routes.ts
import { projectsQuery } from '#app/queries/projects'

// ...
.page('/projects', {
  loader: ({ context }) =>
    context.queryClient.ensureQueryData(projectsQuery.options({})),
  lazy: () => import('./pages/projects'),
}),
```

Then read it in the page:

```tsx
// app/pages/projects.tsx
import { useSuspenseQuery } from '@kitr/query'
import { PageHeader } from '#components/ui/page-header'
import { projectsQuery } from '#app/queries/projects'

export default function ProjectsPage() {
  const { data: projects } = useSuspenseQuery(projectsQuery.options({}))
  return (
    <main className="mx-auto max-w-2xl p-6">
      <PageHeader title="Projects" description="Everything your team is working on." />
      <ul className="mt-6 divide-y divide-border rounded-md border border-border">
        {projects.map((project) => (
          <li key={project.id} className="px-4 py-3">
            {project.name}
          </li>
        ))}
      </ul>
    </main>
  )
}
```

Hover `project` in your editor: it is a `Project`, all the way from the controller.

## Check your work

- [ ] [/projects](http://localhost:3000/projects) lists **Website relaunch** and **Mobile beta**.
- [ ] `npx kitr typecheck` finishes without errors.

Next, [add a form](/learn/add-a-form) to create projects.
