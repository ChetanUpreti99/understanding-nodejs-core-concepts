import net from "node:net";
import * as readline from 'node:readline/promises';
import { stdin as input, stdout as output } from 'node:process';

const rl = readline.createInterface({ input, output });


const socket = net.createConnection({ host: "127.0.0.1", port: 8000 }, async () => {
    const write  = await rl.question('Enter a message >');
    socket.write(write)
});


socket.on("data",(data)=>{
    console.log(data.toString("utf-8"))
})

socket.on("close",()=>{
    console.log("Connection closed")
})



socket.on("end",()=>{
    console.log("Connection ended")
})