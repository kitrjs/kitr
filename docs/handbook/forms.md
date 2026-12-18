---
title: Forms
description: Build a form that checks its input in the browser and on the server with one schema, shows errors on the right field and saves through your API.
type: how-to
---

# Forms

Write the rules once as a schema, use it in the form and on the server, and send the values with a mutation. The [tutorial's form step](/learn/add-a-form) builds this end to end; this page is the short version.

```sh
npx kitr make:validator project
```

```ts
// app/validators/project.ts
import { z } from 'zod'

export const projectSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
})

export type ProjectInput = z.infer<typeof projectSchema>
```

```tsx
// app/pages/projects.tsx
import { useSchemaForm } from '@kitr/forms'
import { useMutation } from '@kitr/query'
import { FieldInput, Form, FormField, FormMessage, SubmitButton } from '#components/ui/form'
import { createProject } from '#app/queries/projects'
import { projectSchema } from '#app/validators/project'

export function NewProject() {
  const create = useMutation(createProject)
  const form = useSchemaForm(projectSchema, { defaultValues: { name: '' } })
  return (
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
  )
}
```

On the server, the controller checks the same schema before your code runs:

```ts
// server/controllers/projects-controller.ts
static validation = { store: { body: projectSchema } }
```

## What you get without writing it

| You see | Because |
| --- | --- |
| "Name must be at least 2 characters" under the field, before any request | `useSchemaForm` runs the schema in the browser |
| The same message after a request that skipped your form | The controller answers `422` with `fieldErrors`, and `Form` puts each one on its field |
| "Wrong email or password" above the fields | `FormMessage` shows an error the server sent for the whole form |
| A disabled **Adding…** button while it saves | `SubmitButton` follows the form's submit |

## Start from a generator

`npx kitr make:form new-project` writes `app/components/forms/new-project-form.tsx`: a form component with its own schema and an `onSubmit` prop. Swap its schema for the one in `app/validators/` so the server and the form agree.

<details>
<summary>Options: edit a record, repeat fields, your own inputs</summary>

- **Edit an existing record**: pass the record as `defaultValues` and call an update mutation. See [Forms: edit a record](/packages/forms/guide#edit-an-existing-record).
- **Repeat fields** (several emails, line items): [Forms: repeat fields](/packages/forms/guide#repeat-fields).
- **Your own inputs or a date picker**: [Forms: use your own inputs](/packages/forms/guide#use-your-own-inputs).
- **Submit to a server action instead of an API route**: [Forms: server actions](/packages/forms/guide#submit-to-a-server-action).

</details>

## Next steps

- [Forms](/packages/forms/guide): every form task, with tests.
- [Load and save data](/docs/data): the queries and mutations the form calls.
