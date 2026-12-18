---
'@kitr/api': patch
'@kitr/auth': patch
---

Routes written as `[Controller, 'method']` now carry the method's output type to the client. The method name was widened to `string`, so every call through such a route was typed `never`.

`createSessionController`'s `signIn` and `signUp` now say they always answer a user, so their client calls fit `sessionAdapter({ signIn })` without a cast.
