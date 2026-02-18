const express = require("express");
const app = express();

let leftScore = 80;

app.use(express.static("public"));

app.get("/getScore", (req,res)=>{
    res.json({score:leftScore});
});

app.listen(3000, ()=>{
    console.log("Server chạy ở 3000");
});
