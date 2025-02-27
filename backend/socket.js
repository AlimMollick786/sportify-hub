import { Server } from "socket.io";

const initializeSocket = (server) => {
  const io = new Server(server, {
    cors: { origin: "*", methods: ["GET", "POST"] },
  });

  io.on("connection", (socket) => {
    console.log("New client connected:", socket.id);

    socket.on("matchUpdated", (match) => {
      io.emit("matchUpdated", match); // Broadcast to all clients
    });

    socket.on("disconnect", () => {
      console.log("Client disconnected:", socket.id);
    });
  });

  return io;
};

export default initializeSocket;
