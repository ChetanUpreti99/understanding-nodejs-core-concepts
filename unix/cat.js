const {stdin,stdout} = require("node:process");
const {createReadStream} = require("node:fs");
const filePath = process.argv[2];

if (filePath) {
    const readStream = createReadStream(filePath, {encoding: "utf8"});
    readStream.pipe(stdout);
    readStream.on("end", () => {
        stdout.write("\n");
        process.exit(0);
    });
}   

stdin.pipe(stdout);
