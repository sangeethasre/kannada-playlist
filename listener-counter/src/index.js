import { DurableObject } from "cloudflare:workers";

export class ListenerCounter extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    this.ctx.setWebSocketAutoResponse(
      new WebSocketRequestResponsePair("ping", "pong")
    );
  }

  async fetch(request) {
    if (request.headers.get("Upgrade")?.toLowerCase() !== "websocket") {
      return new Response("WebSocket upgrade required.", { status: 426 });
    }

    const pair = new WebSocketPair();
    const [client, server] = Object.values(pair);
    server.serializeAttachment({ active: false });
    this.ctx.acceptWebSocket(server);
    this.broadcastCount();

    return new Response(null, { status: 101, webSocket: client });
  }

  webSocketMessage(socket, message) {
    if (typeof message !== "string") return;

    let payload;
    try {
      payload = JSON.parse(message);
    } catch {
      return;
    }

    if (payload.type !== "activity" || typeof payload.active !== "boolean") return;

    const attachment = socket.deserializeAttachment() || {};
    attachment.active = payload.active;
    socket.serializeAttachment(attachment);
    this.broadcastCount();
  }

  webSocketClose() {
    this.broadcastCount();
  }

  webSocketError(socket) {
    try {
      socket.close(1011, "Listener connection error");
    } catch {
      // The connection may already be closed.
    }
    this.broadcastCount();
  }

  broadcastCount() {
    const sockets = this.ctx.getWebSockets();
    const count = sockets.reduce(function (total, socket) {
      if (socket.readyState !== WebSocket.OPEN) return total;
      const attachment = socket.deserializeAttachment();
      return total + (attachment?.active ? 1 : 0);
    }, 0);
    const message = JSON.stringify({ type: "count", count });

    for (const socket of sockets) {
      if (socket.readyState !== WebSocket.OPEN) continue;
      try {
        socket.send(message);
      } catch {
        // A closing client will be removed by its WebSocket close event.
      }
    }
  }
}

export default {
  fetch() {
    return new Response("Listener counter is accessed through the Pages API.", {
      status: 404
    });
  }
};
