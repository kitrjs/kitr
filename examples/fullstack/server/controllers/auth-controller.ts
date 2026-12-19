import { createSessionController } from '@kitr/auth/server'
import { auth } from '#server/auth'

/**
 * Session, sign-in, sign-up, sign-out as one controller.
 * `server/routes.ts` links its methods; every state-changing one checks the CSRF token.
 */
export default createSessionController({
  ...auth,
})
