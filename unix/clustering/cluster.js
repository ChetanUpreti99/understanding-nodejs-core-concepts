const cluster = require("node:cluster");
const os  = require("node:os");

if(cluster.isPrimary){
    for(let i=0; i<os.cpus().length; i++){
        const worker = cluster.fork();
    }
}else{
    require("./server.js");
}