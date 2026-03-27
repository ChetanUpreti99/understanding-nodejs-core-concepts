// Import Node.js TCP module to create a basic socket server.
const net = require("node:net");
// Create a TCP server instance that will accept client connections.
const server = net.createServer()


// Store connected clients along with their generated chat user IDs.
const clients = [];

// Run this callback every time a new client connects to the server.
server.on("connection", (socket) => {
    // Log each new incoming client connection on the server console.
    console.log("A new connection to the server!");
  
    // Assign a simple incremental ID to the newly connected client.
    const clientId = clients.length + 1;
  
    // Notify all already connected clients that a new user has joined.
    clients.map((client) => {
      client.socket.write(`User ${clientId} joined!`);
    });
  
    // Send the generated user ID back to the newly connected client.
    socket.write(`id-${clientId}`);
  
    // Listen for messages sent by this client.
    socket.on("data", (data) => {
      // Convert the raw buffer data into a readable string.
      const dataString = data.toString("utf-8");
      // Extract the sender ID from the incoming message format.
      const id = dataString.substring(0, dataString.indexOf("-"));
      // Extract only the chat message portion from the incoming payload.
      const message = dataString.substring(dataString.indexOf("-message-") + 9);
  
      // Broadcast the received message to every connected client.
      clients.map((client) => {
        client.socket.write(`> User ${id}: ${message}`);
      });
    });
  
    // Notify all connected clients when this user disconnects.
    socket.on("end", () => {
      clients.map((client) => {
        client.socket.write(`User ${clientId} left!`);
      });
    });
  
    // Save the connected client so future join/leave/messages can be broadcast.
    clients.push({ id: clientId.toString(), socket });
  });


// Start the TCP server on localhost port 8000.
server.listen(8000,"127.0.0.1" ,()=>{
    // Confirm the server is running and print the bound address details.
    console.log("server is on", server.address());
})