---
title: Save data in a database
description: Connect Postgres with Drizzle, read and write it from a controller, and run migrations.
type: how-to
---

# Save data in a database

kitr opens the database connection when the server starts and hands the same client to every controller. It does not ship its own ORM: you bring [Drizzle](https://orm.drizzle.team), [Prisma](https://www.prisma.io/docs) or [Kysely](https://kysely.dev). This page uses Drizzle and Postgres.

## 1. Add it

```sh
npx kitr add db
npm install drizzle-orm postgres
npm install -D drizzle-kit
```

Put the connection string in `.env`:

```sh
DATABASE_URL=postgres://ada@localhost:5432/tracker
```

## 2. Describe the table

```ts
// server/db/schema.ts
import { pgTable, text } from 'drizzle-orm/pg-core'

export const projects = pgTable('projects', {
  id: text('id').primaryKey(),
  name: text('name').notNull(),
})
```

## 3. Connect

`kitr add db` wrote `config/db.ts`. Fill it in:

```ts
// config/db.ts
import { drizzle } from 'drizzle-orm/postgres-js'
import postgres from 'postgres'
import { defineDb } from '@kitr/db'
import * as schema from '#server/db/schema'

const createDb = () => drizzle(postgres(process.env.DATABASE_URL!), { schema })

/** The client every controller gets from useDb<AppDb>(). */
export type AppDb = ReturnType<typeof createDb>

export default defineDb({
  connect: () => createDb(),
  disconnect: (db) => db.$client.end(),
})
```

If Postgres is not running, the server does not start, and the terminal shows the driver's error, such as `ECONNREFUSED`.

## 4. Use it in a controller

```ts
// server/controllers/projects-controller.ts
import type { HttpContext } from '@kitr/api'
import { useDb } from '@kitr/db'
import type { AppDb } from '#config/db'
import { type ProjectInput, projectSchema } from '#app/validators/project'
import { projects } from '#server/db/schema'

export default class ProjectsController {
  static validation = { store: { body: projectSchema } }

  async index({ app }: HttpContext) {
    return useDb<AppDb>(app).select().from(projects)
  }

  async store({ app, body }: HttpContext<{}, {}, ProjectInput>) {
    const [project] = await useDb<AppDb>(app)
      .insert(projects)
      .values({ id: crypto.randomUUID(), name: body.name })
      .returning()
    return project
  }
}
```

Pages and queries stay as they are: they only see what the controller returns.

## 5. Create the table

```ts
// drizzle.config.ts
import { defineConfig } from 'drizzle-kit'

export default defineConfig({
  schema: './server/db/schema.ts',
  out: './server/db/migrations',
  dialect: 'postgresql',
  dbCredentials: { url: process.env.DATABASE_URL! },
})
```

```sh
npx drizzle-kit generate
npx drizzle-kit migrate
```

> [!WARNING]
> Run migrations once, from your deploy step, before the new version starts. Don't run them from `connect`: two servers migrating at once can leave the database half done.

<details>
<summary>Options: Prisma, Kysely, SQLite, transactions</summary>

- **Prisma, Kysely or a plain `pg` pool**: return that client from `connect`. See [Database: other ORMs](/packages/db/guide#connect-other-orms).
- **SQLite** for a desktop app or a prototype: [Database: SQLite](/packages/db/guide#sqlite-with-drizzle).
- **Transactions**: [Database: use a transaction](/packages/db/guide#use-a-transaction).
- **A test database**: [Test your app](/guides/testing#give-the-tests-their-own-database).

</details>

## Next steps

- [Database](/packages/db/guide): server actions, jobs, startup checks and errors.
- [Deploy](/docs/deploy): set `DATABASE_URL` and run migrations in production.
