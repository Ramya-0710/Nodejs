import express from 'express'
const app=express()
app.listen(8080)
 app.get("/",(req,res)=>{
    res.send("Hello World")
 })
 app.get("/home",(req,res)=>{
    res.send("This is home API")
 })