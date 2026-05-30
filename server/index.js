const http = require("http");
const fs = require("fs");
const path = require("path");
const { Server } = require("socket.io");

const PORT = process.env.PORT || 3000;
const CLIENT_DIR = path.resolve(__dirname, "..", "client");

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".json": "application/json; charset=utf-8"
};

const ALLOWED_AVATARS = new Set([
  "avatar-aurora.svg",
  "avatar-neon.svg",
  "avatar-luna.svg",
  "avatar-brisa.svg",
  "avatar-cosmos.svg",
  "avatar-rayo.svg"
]);

const connectedUsers = new Map();

const createMessage = ({ type, username, avatar, text }) => ({
  id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
  type,
  username,
  avatar,
  text,
  timestamp: new Date().toISOString()
});

const sendJson = (response, statusCode, payload) => {
  const content = JSON.stringify(payload);
  response.writeHead(statusCode, {
    "Content-Type": "application/json; charset=utf-8",
    "Content-Length": Buffer.byteLength(content)
  });
  response.end(content);
};

const serveFile = (response, filePath) => {
  const extension = path.extname(filePath).toLowerCase();
  const contentType = MIME_TYPES[extension] || "application/octet-stream";

  fs.readFile(filePath, (error, content) => {
    if (error) {
      response.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
      response.end("Archivo no encontrado");
      return;
    }

    response.writeHead(200, { "Content-Type": contentType });
    response.end(content);
  });
};

const resolveRequestPath = (requestPath) => {
  if (requestPath === "/") {
    return path.join(CLIENT_DIR, "index.html");
  }

  const safePath = path
    .normalize(requestPath)
    .replace(/^(\.\.(\/|\\|$))+/, "");

  return path.join(CLIENT_DIR, safePath);
};

const server = http.createServer((request, response) => {
  if (!request.url) {
    sendJson(response, 400, { error: "Solicitud invalida" });
    return;
  }

  const requestPath = request.url.split("?")[0];

  if (requestPath === "/api/health") {
    sendJson(response, 200, { ok: true, message: "Servidor activo" });
    return;
  }

  const filePath = resolveRequestPath(requestPath);

  if (!filePath.startsWith(CLIENT_DIR)) {
    sendJson(response, 403, { error: "Acceso no permitido" });
    return;
  }

  serveFile(response, filePath);
});

const io = new Server(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"]
  }
});

const emitConnectedUsers = () => {
  const users = Array.from(connectedUsers.values()).map((user) => ({
    socketId: user.socketId,
    username: user.username,
    avatar: user.avatar
  }));

  io.emit("users:update", users);
};

io.on("connection", (socket) => {
  socket.emit("connection:status", { status: "connected" });

  socket.on("user:join", (payload) => {
    const username = typeof payload?.username === "string" ? payload.username.trim() : "";
    const avatar = typeof payload?.avatar === "string" ? payload.avatar.trim() : "";

    if (!username || username.length < 2) {
      socket.emit("chat:error", {
        code: "INVALID_USERNAME",
        message: "Nombre de usuario invalido"
      });
      return;
    }

    if (!ALLOWED_AVATARS.has(avatar)) {
      socket.emit("chat:error", {
        code: "INVALID_AVATAR",
        message: "Avatar invalido"
      });
      return;
    }

    connectedUsers.set(socket.id, {
      socketId: socket.id,
      username,
      avatar
    });

    emitConnectedUsers();

    io.emit(
      "system:message",
      createMessage({
        type: "system",
        username: "Sistema",
        avatar: "",
        text: `${username} se ha conectado al chat.`
      })
    );
  });

  socket.on("chat:send", (payload) => {
    const user = connectedUsers.get(socket.id);
    const text = typeof payload?.text === "string" ? payload.text.trim() : "";

    if (!user) {
      socket.emit("chat:error", {
        code: "NOT_REGISTERED",
        message: "Debes elegir nombre y avatar antes de enviar mensajes."
      });
      return;
    }

    if (!text) {
      return;
    }

    const message = createMessage({
      type: "user",
      username: user.username,
      avatar: user.avatar,
      text
    });

    io.emit("chat:new", message);
  });

  socket.on("disconnect", () => {
    const user = connectedUsers.get(socket.id);

    if (!user) {
      return;
    }

    connectedUsers.delete(socket.id);
    emitConnectedUsers();

    io.emit(
      "system:message",
      createMessage({
        type: "system",
        username: "Sistema",
        avatar: "",
        text: `${user.username} se ha desconectado.`
      })
    );
  });
});

server.listen(PORT, () => {
  const appUrl = `http://localhost:${PORT}`;
  console.log(`Servidor iniciado en ${appUrl}`);
});
