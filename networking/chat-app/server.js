const net = require("node:net");
const server = net.createServer((socket)=>{
})

server.on("connection", (socket)=>{
    console.log("New connection in server")

    socket.on("data", (data)=>{
        socket.write(data);
    })
    
})



server.listen(8000,"127.0.0.1" ,()=>{
    console.log("server is on", server.address());
})