---
title: Add a form
description: Add projects from a form, with one schema that checks the input in the browser and on the server.
type: tutorial
step: 4
time: 7 min
---

# Add a form

A form needs the same rules in two places: in the browser, so people see mistakes as they type, and on the server, because anyone can send a request without your form. In kitr you write the rules once, as a **schema**, and use it on both sides.

## 1. Write the rules once

```sh
kitr make:validator project
```

It writes the schema with [Zod](https://zod.dev). The name needs at least two characters:

```ts
// app/validators/project.ts
import { z } from 'zod'

export const projectSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
})

export type ProjectInput = z.infer<typeof projectSchema>
```

(The command also writes `createProjectSchema` and `updateProjectSchema` for later. Leave them.)

## 2. Accept new projects on the server

Add a `store` method to the controller, and tell kitr to check its body against the schema. The resource route you added in step 3 already sends `POST /api/projects` to `store`.

```ts
// server/controllers/projects-controller.ts
import type { HttpContext } from '@kitr/api'
import { type ProjectInput, projectSchema } from '#app/validators/project'

// ...Project and projects stay as they are

export default class ProjectsController {
  static validation = {
    store: { body: projectSchema },
  }

  async index() {
    return projects
  }

  async store({ body }: HttpContext<{}, {}, ProjectInput>) {
    const project = { id: String(projects.length + 1), name: body.name }
    projects.push(project)
    return project
  }
}
```

A request with a one-letter name never reaches `store`. kitr answers `422` with the message from your schema: `{ "fieldErrors": { "name": ["Name must be at least 2 characters"] } }`.

## 3. Describe the change

Next to the query from step 3, add a **mutation**: a request that changes data. `invalidate` says which cached data is out of date afterwards, so the list refreshes by itself.

```ts
// app/queries/projects.ts
import { mutationFrom, queryFrom } from '@kitr/query'
import { api } from '#app/api/client'

export const projectsQuery = queryFrom(api.projects.index.query())

export const createProject = mutationFrom(
  api.projects.store.mutation({ effects: { invalidate: [api.projects.index.key()] } }),
)
```

## 4. Add the form to the page

`useSchemaForm` runs the same schema in the browser. `Form`, `FormField` and `SubmitButton` come from the kit's components: they show each field's error, the server's errors and a busy button.

```tsx
// app/pages/projects.tsx
import { useSchemaForm } from '@kitr/forms'
import { useMutation, useSuspenseQuery } from '@kitr/query'
import { FieldInput, Form, FormField, FormMessage, SubmitButton } from '#components/ui/form'
import { PageHeader } from '#components/ui/page-header'
import { createProject, projectsQuery } from '#app/queries/projects'
import { projectSchema } from '#app/validators/project'

export default function ProjectsPage() {
  const { data: projects } = useSuspenseQuery(projectsQuery.options({}))
  const create = useMutation(createProject)
  const form = useSchemaForm(projectSchema, { defaultValues: { name: '' } })

  return (
    <main className="mx-auto max-w-2xl p-6">
      <PageHeader title="Projects" description="Everything your team is working on." />
      <Form
        form={form}
        className="grid max-w-sm gap-3"
        onSubmit={async (values) => {
          await create.mutateAsync({ body: values })
          form.reset()
        }}
      >
        <FormMessage />
        <FormField name="name" label="New project">
          <FieldInput autoComplete="off" />
        </FormField>
        <SubmitButton pendingText="Adding…">Add</SubmitButton>
      </Form>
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

## Check your work

- [ ] Typing one letter and pressing **Add** shows "Name must be at least 2 characters" under the field.
- [ ] Adding **Docs rewrite** puts it at the bottom of the list and clears the field.

Next, [add sign-in](/learn/add-sign-in) so only your team sees the projects.
