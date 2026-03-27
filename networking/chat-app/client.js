/**
 * TCP chat client.
 *
 * Responsibilities:
 * - Connect to the chat server running on localhost:8000.
 * - Prompt the user for input from the terminal.
 * - Send messages to the server using the expected wire format.
 * - Handle incoming server messages and keep the prompt readable.
 */
import net from "node:net";
import * as readline from 'node:readline/promises';
import { stdin as input, stdout as output } from 'node:process';

// Readline interface used to capture user input from the terminal.
const rl = readline.createInterface({ input, output });

/**
 * Clears the current terminal line.
 *
 * This is used to keep the input prompt clean when new server messages
 * arrive while the user is typing.
 */
const clearLine = (dir) => {
    return new Promise((resolve, reject) => {
        // Delegate to the stdout helper and resolve once the line is cleared.
        output.clearLine(dir, () => {
        resolve();
      });
    });
};

/**
 * Moves the terminal cursor relative to its current position.
 *
 * Used together with clearLine() so the prompt can be redrawn neatly.
 */
const moveCursor = (dx, dy) => {
    return new Promise((resolve, reject) => {
        // Move the cursor, then resolve so callers can await terminal updates.
        output.moveCursor(dx, dy, () => {
        resolve();
      });
    });
};

// Client id assigned by the server after the connection is established.
let id;

/**
 * Open a TCP connection to the chat server.
 *
 * Once connected, start the input loop and listen for server responses.
 */
const socket = net.createConnection({ host: "127.0.0.1", port: 8000 }, async () => {
    console.log("Connected to the server!");
    /**
     * Prompt the user for a message and send it to the server.
     *
     * Message format expected by the server:
     *   <clientId>-message-<messageText>
     */
    const ask = async () => {
        // Wait for user input from the terminal.
        const message = await rl.question("Enter a message > ");
        // move the cursor one line up
        await moveCursor(0, -1);
        // clear the current line that the cursor is in
        await clearLine(0);
        // Send the message to the server using the agreed protocol format.
        socket.write(`${id}-message-${message}`);
    };
    
    // Start the first prompt as soon as the socket is connected.
    ask();

    /**
     * Handle data received from the server.
     *
     * The server can send either:
     * - an id assignment message, or
     * - a regular chat message to display in the terminal.
     */
    socket.on("data", async (data) => {
        // log an empty line
        console.log();
        // move the cursor one line up
        await moveCursor(0, -1);
        // clear that line that cursor just moved into
        await clearLine(0);
    
        // Check whether this payload is the initial id assignment.
        if (data.toString("utf-8").substring(0, 2) === "id") {
          // When we are getting the id...
    
          // Extract the id value from the payload after the `id-` prefix.
          id = data.toString("utf-8").substring(3);
    
          console.log(`Your id is ${id}!\n`);
        } else {
          // When we are getting a message...
    
          // Print regular chat messages exactly as received from the server.
          console.log(data.toString("utf-8"));
        }
    
        // Re-open the prompt after the incoming message has been rendered.
        ask();
      });

});

/**
 * Notify the user when the server closes the connection.
 */
socket.on("end",()=>{
    // This event fires when the remote end closes the socket.
    console.log("Connection ended")
})