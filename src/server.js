dotenv.config();
import dotenv from "dotenv";



import http from "http";
import { Server } from "socket.io";

import app from "./app.js";
console.log("KEY =", process.env.RAZORPAY_KEY_ID);

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: process.env.FRONTEND_URL,
    methods: ["GET", "POST"],
  },
});

global.io = io;

io.on("connection", (socket) => {
  console.log("User Connected:", socket.id);

  socket.on("join_room", (userId) => {
    socket.join(userId);
  });

  socket.on("send_message", (message) => {
    io.emit("receive_message", message);
  });

  socket.on("disconnect", () => {
    console.log("Disconnected");
  });
});
const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`Server running on ${PORT}`);
});