# Frozen web builds

`ascent-web-1.0.html` is a snapshot of the browser version, kept so that
mobile work cannot break the web app.

It is a complete, standalone file: 800 items, no dependencies, no network
calls, fonts embedded. Double-click it and it runs.

Progress is saved to that browser's local storage under the key `ascent`.
Opening a *different* copy of the file from the same browser shares that
storage; opening it in a different browser does not.

The living web build is still `../ascent.html`, which keeps improving. This
directory is the safety net, not the product.
