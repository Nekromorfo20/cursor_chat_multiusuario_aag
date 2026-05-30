export const createSocketClient = ({
  onStatusChange,
  onUsersUpdate,
  onMessage,
  onError
}) => {
  const socket = io({
    autoConnect: false,
    reconnection: true,
    reconnectionAttempts: Infinity,
    reconnectionDelay: 1000,
    reconnectionDelayMax: 8000
  });

  socket.on("connect", () => {
    onStatusChange("online");
  });

  socket.on("disconnect", () => {
    onStatusChange("offline");
  });

  socket.io.on("reconnect_attempt", () => {
    onStatusChange("reconnecting");
  });

  socket.on("users:update", (users) => {
    onUsersUpdate(Array.isArray(users) ? users : []);
  });

  socket.on("chat:new", (message) => {
    onMessage(message);
  });

  socket.on("system:message", (message) => {
    onMessage(message);
  });

  socket.on("chat:error", (error) => {
    onError(error?.message || "Error no controlado en el chat.");
  });

  socket.on("connect_error", () => {
    onError("No se pudo establecer conexion con el servidor.");
    onStatusChange("offline");
  });

  return {
    connect: () => socket.connect(),
    disconnect: () => socket.disconnect(),
    join: (identity) => socket.emit("user:join", identity),
    sendMessage: (text) => socket.emit("chat:send", { text })
  };
};
