import { defineRoutes } from '@kitr/kitr/app'
import api from '@kitr/api/routes'
import realtime from '@kitr/realtime/routes'
import HealthController from '#server/controllers/health-controller'
import { exampleChannel } from '#app/channels/example'
import AuthController from '#server/controllers/auth-controller'

/**
 * Endpoints and sockets of this app. `kitr add` keeps the extension list current; `createServer({ routes })`
 * in server/main.ts serves it.
 */
export const routes = defineRoutes([api, realtime], (root) =>
  root.group('/api', (r) =>
    r.get('/health', [HealthController, 'show'], { name: 'health' }),
    // r.resource('projects', () => import('#server/controllers/projects-controller'))
  )
    .ws('/api/ws', { channels: [exampleChannel] /* , authorize: (request) => ... */ })
    .get('/api/auth/session', [AuthController, 'session'], { name: 'auth.session' })
    .post('/api/auth/sign-in', [AuthController, 'signIn'], { name: 'auth.signIn' })
    .post('/api/auth/sign-up', [AuthController, 'signUp'], { name: 'auth.signUp' })
    .post('/api/auth/sign-out', [AuthController, 'signOut'], { name: 'auth.signOut' })
    .post('/api/auth/sign-out-all', [AuthController, 'signOutAll'], { name: 'auth.signOutAll' }),
)

/** Pass to createApiClient<ServerRoutes>() on the client. */
export type ServerRoutes = typeof routes.$types