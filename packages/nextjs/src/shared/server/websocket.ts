import WebSocket, { WebSocketServer } from "ws";

export class WebsocketService {
  wss: WebSocketServer;

  constructor() {
    const existingWSS = Reflect.get(globalThis, "__websocketService__");

    if (existingWSS) {
      existingWSS.close();
    }

    const wss = new WebSocketServer({ port: 8080, path: "/ws" });
    Reflect.set(globalThis, "__websocketService__", wss);

    this.wss = wss;

    wss.on("connection", (ws) => {
      console.log("New WebSocket connection established");
      ws.on("message", (message) => {
        console.log("Received message:", message.toString());

        ws.send("Hello from the server! " + new Date().toLocaleString());
      });
      ws.on("close", () => {
        console.log("WebSocket connection closed");
      });
    });
  }

  onConnection(callback: (ws: WebSocket) => void) {
    this.wss.on("connection", (ws, message) => {
      console.log(message);

      callback(ws);
    });
  }

  sendMessage(message: string) {
    this.wss.clients.forEach((client) => {
      if (client.readyState === WebSocket.OPEN) {
        client.send(message);
      }
    });
  }
}
