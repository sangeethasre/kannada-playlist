# Live listener counter setup

This implementation requires the site to be hosted on Cloudflare Pages so its Pages Function can reach the Durable Object. If the site is hosted elsewhere, the counter backend needs to be adapted to that host.

The counter reports browsers that are actively playing audio. All open playlist pages receive live count updates, but paused players do not count as listeners.

## Deploy the counter backend

1. In a terminal, enter `listener-counter/` and run `npx wrangler deploy`.
2. In Cloudflare, open the **Pages** project for this site and go to **Settings → Bindings → Add → Durable Object**.
3. Set the variable name to `LISTENER_COUNTER`, then choose the `ListenerCounter` namespace from the `kannada-listener-counter` Worker.
4. Save the binding and redeploy the Pages project.

The Pages Function at `functions/api/listeners.js` serves the same-origin WebSocket endpoint used by the player. Until the Worker is deployed and bound, the indicator shows an unavailable state instead of inventing a listener count.
