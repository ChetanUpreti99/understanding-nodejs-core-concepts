const {spawn, exec} = require('node:child_process');

// const subprocess = spawn("ls");

// subprocess.stdout.on("data", (data) => {
//     console.log(`Output: ${data}`);
// })


exec("disown", {
    "shell"
    : "/bin/zsh"
}, (error, stdout, stderr) => {
    if (error) {
        console.error(`Error: ${error.message}`);
        return;
    }

    if (stderr) {
        console.error(`Stderr: ${stderr}`);
        return;
    }
    
    console.log(`Exec Output: ${stdout}`);
    
   
});
