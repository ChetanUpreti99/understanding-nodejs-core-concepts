const express = require("express");
const app =  express();


const PORT = process.env.PORT || 5001;

app.listen(PORT, (err)=>{
    if(err){
        console.log(err);
    }
    console.log(`Server is listening on port ${PORT}`);
})

app.get("/", (req, res)=>{
    res.send(`Hi there from server with pid ${process.pid}`);
})

app.get("/some", (req, res)=>{
    res.send(`Hi there from server with pid ${process.pid}`);
})

app.get("/heavy", (req, res)=>{
    for (let index = 0; index < 10_000_000_000_000; index++) {   
    }
    res.send("heavy task");
})