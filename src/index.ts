import { Socket } from "node:dgram";
import * as net from "node:net";

console.log("Hello, world!");

let server = net.createServer();

server.on("connection", newConnection);

server.on("error", (err: Error) => {
  throw err;
});

server.listen(
  {
    host: "localhost",
    port: 1234,
  },
  () => {
    console.log("Server is listening on port 1234");
  }
);

function newConnection(socket: net.Socket): void {
  console.log("new connection", socket.remoteAddress, socket.remotePort);

  socket.on("end", () => {
    console.log("FIN received. Closing connection.");
  });

  socket.on("data", (data: Buffer) => {
    console.log("data", data);
    socket.write("Hello, client!");
    socket.end();
  });
}
