---
'@kitr/api': patch
---

Routes written as `[Controller, 'method']` now carry the method's output type to the client. The method name was widened to `string`, so every call through such a route was typed `never`.
