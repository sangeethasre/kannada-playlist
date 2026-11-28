export async function onRequestGet({ request, env }) {
  if (request.headers.get("Upgrade")?.toLowerCase() !== "websocket") {
    return new Response("WebSocket upgrade required.", { status: 426 });
  }

  const origin = request.headers.get("Origin");
  if (!origin || origin !== new URL(request.url).origin) {
    return new Response("Same-origin connections only.", { status: 403 });
  }

  const counterId = env.LISTENER_COUNTER.idFromName("kannada-playlist-listeners");
  const counter = env.LISTENER_COUNTER.get(counterId);
  return counter.fetch(request);
}
