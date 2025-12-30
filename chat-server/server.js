const express = require("express");
const http = require("http");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);
const io = new Server(server);

io.on("connection", (socket) => {
  console.log("Ein Benutzer ist verbunden");

  socket.on("message", (msg) => {
    io.emit("message", msg);
  });

  socket.on("disconnect", () => {
    console.log("Benutzer getrennt");
  });
});

server.listen(3000, () => {
  console.log("Server läuft auf Port 3000");
});