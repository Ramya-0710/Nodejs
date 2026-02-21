import express from "express"
const app=express()
app.listen(8080)
app.get("/",(req,res)=>{
    res.send("Hello WORLD")
})
app.get("/user",(req,res)=>{
    res.send("Good Morning")
})
app.get("/home",(req,res)=>{
    res.send("Good Evening")
})
app.post("/",(req,res)=>{
    console.log(req.body);
    res.send("this is a post request")
})
