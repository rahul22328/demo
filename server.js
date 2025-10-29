const express = require("express");
const sum = require("./sum.js");
const app=express();
const PORT=8080;
app.listen(PORT,()=>{console.log(`listening on port no ${PORT}`)} );
app.get("/message",async(req,res)=>{
    res.json({
        msg: "I am Root"
    })
});

app.get("/sum/:a/:b",async(req,res)=>{
    const {a,b}=req.params;
    res.json({
        result: sum(parseInt(a),parseInt(b))
    });
})