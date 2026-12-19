import type { KitrApp } from '@kitr/kitr/app'
import type { Session } from '@kitr/auth'
import { createKitrRouter } from '@kitr/router'
import type { User } from '#app/abilities'
import { app } from './app'
import { routes } from './routes'

export function getRouter() {
  const scope: { app: KitrApp } = { app }
  const live = new Proxy({} as Session<User>, {
    get(_target, key) {
      const { container } = scope.app
      const session = container.has('auth') ? (container.use('auth').session as Session<User>) : null
      return session ? Reflect.get(session, key) : key === 'user' ? null : undefined
    },
  })
  const router = createKitrRouter({ routes, app, context: { session: live } })
  scope.app = router.options.context.app
  return router
}

declare module '@tanstack/react-router' {
  interface Register {
    router: ReturnType<typeof getRouter>
  }
}

declare module '@kitr/router' {
  interface KitrRouterContext {
    session: Session<User> | null
  }
}
