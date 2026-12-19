---
'@kitr/cli': patch
'@kitr/auth': patch
'@kitr/kit-fullstack': minor
---

The fullstack kit signs people in out of the box: cookie sessions, shield's CSRF check, and a sign-in page that also creates accounts. `kitr new` now applies the edits a package makes to the server entry and app/server.ts once the platforms have written them, so the session wraps server rendering and the API client carries the visitor's cookie, and a reload keeps you signed in. `kitr add` writes its edited files again after installing, so a running `kitr dev` reloads them instead of stopping on a missing module.
