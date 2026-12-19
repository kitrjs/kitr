import { definePackage } from '@kitr/core/package'

/**
 * `kitr new --kit fullstack`: The app kit plus a server-rendered web platform, an API server, actions, api and realtime channels.
 */
export default definePackage({
  name: 'fullstack',
  kind: 'kit',
  kit: {
    description:
      'The app kit plus a server-rendered web platform, an API server, actions, api and realtime channels.',
    platforms: {
      site: {
        type: 'web',
        options: {
          mode: 'ssr',
        },
      },
      api: {
        type: 'server',
      },
    },
    packages: [
      'http',
      'forms',
      'table',
      'state',
      'tailwind',
      'theme',
      'toast',
      'storage',
      'testing',
      'seo',
      'actions',
      'api',
      'realtime',
      // Security headers, rate limits and the CSRF check the session's sign-in form needs.
      'shield',
      // Cookie sessions: sign-in, sign-up and server-rendered guards. After api, so its routes join
      // the server table. No email verification until `kitr add mail`.
      { name: 'auth', answers: { provider: 'session', emails: false } },
    ],
    components: [
      'icon',
      'button',
      'input',
      'label',
      'card',
      'form',
      'data-table',
      'page-header',
      'empty-state',
      'theme-toggle',
      'app-shell',
    ],
  },
})
