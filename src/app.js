const express= require("express");

const app= express();

app.use("/",(req,res)=>{
    res.send("Home page")
})

app.use("/hello",(req,res)=>{
    res.send("hello for server")
})

app.use("/test",(req,res)=>{
    res.send("test for server")
})

app.listen(3000,()=>{
    console.log("server is listening of port 3000")
});
