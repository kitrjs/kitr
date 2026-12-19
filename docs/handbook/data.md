---
title: Load and save data
description: Serve data from the server, load it before a page renders, and save changes so every screen updates.
type: how-to
---

# Load and save data

Data takes four small pieces, and the types flow through all of them: a **controller** on the server, a **route** that exposes it, a **query** or **mutation** that names it on the page, and the **page** that uses it. The [tutorial's data step](/learn/load-data) builds them one at a time.

## Load a list

```ts
// server/controllers/projects-controller.ts
export default class ProjectsController {
  async index() {
    return [{ id: '1', name: 'Website relaunch' }]
  }
}
```

```ts
// server/routes.ts
r.resource('projects', ProjectsController)
```

```ts
// app/queries/projects.ts
import { queryFrom } from '@kitr/query'
import { api } from '#app/api/client'

export const projectsQuery = queryFrom(api.projects.index.query())
```

```ts
// app/routes.ts
.page('/projects', {
  loader: ({ context }) =>
    context.queryClient.ensureQueryData(projectsQuery.options({})),
  lazy: () => import('./pages/projects'),
})
```

```tsx
// app/pages/projects.tsx
import { useSuspenseQuery } from '@kitr/query'
import { projectsQuery } from '#app/queries/projects'

export default function ProjectsPage() {
  const { data: projects } = useSuspenseQuery(projectsQuery.options({}))
  return <ul>{projects.map((project) => <li key={project.id}>{project.name}</li>)}</ul>
}
```

The loader fetches before the page renders, so the first HTML already contains the list. The query caches it, so coming back to the page shows it at once.

`npx kitr make:controller projects --resource` writes a controller with all five methods.

## What a resource answers

| Controller method | Request | Client call |
| --- | --- | --- |
| `index` | `GET /api/projects` | `api.projects.index()` |
| `store` | `POST /api/projects` | `api.projects.store({ body })` |
| `show` | `GET /api/projects/:id` | `api.projects.show({ params: { id } })` |
| `update` | `PATCH /api/projects/:id` | `api.projects.update({ params: { id }, body })` |
| `destroy` | `DELETE /api/projects/:id` | `api.projects.destroy({ params: { id } })` |

Only the methods your controller has become routes. For anything else, add a single route: `r.get('/projects/:id/stats', [ProjectsController, 'stats'], { name: 'projects.stats' })`.

## Save a change

A mutation sends the change and says which cached data it makes stale. Every screen that shows that data refetches; no component has to know about the others.

```ts
// app/queries/projects.ts
export const createProject = mutationFrom(
  api.projects.store.mutation({ effects: { invalidate: [api.projects.index.key()] } }),
)
```

```tsx
// in a component
const create = useMutation(createProject)
await create.mutateAsync({ body: { name: 'Docs rewrite' } })
```

Don't call `queryClient.invalidateQueries` in the component; declare the effect on the mutation, so every place that saves gets it right.

## Keep it in a database

The controller is where data comes from. Swap the in-memory list for a [database](/docs/database) and nothing else changes.

<details>
<summary>Options: server actions, an existing REST API, live updates</summary>

| Instead of API routes | Use it when | Start here |
| --- | --- | --- |
| Server actions (`kitr add actions`) | Only your own pages call the server, and you want no URLs to design | [Actions](/packages/actions) |
| An existing REST API (`kitr add http`) | Someone else owns the API | [HTTP](/packages/http) |
| Realtime channels (`kitr add realtime`) | Changes must appear in other browsers at once | [Live updates](/guides/live-updates) |

All of them produce the same queries and mutations, so pages do not change when you switch. [How data works](/docs/how-data-works) explains why.

</details>

## Next steps

- [Forms](/docs/forms): save what people type.
- [API routes](/packages/api/guide): validation, middleware, groups and OpenAPI.
