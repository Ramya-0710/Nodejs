import express from "express";
const app=express();
app.listen(3000);
app.get("/",(req,res)=>{
    res.send("hello world");
});
//request parameter
app.get("/:id",(req,res)=>{
    const id=req.params.id
    res.send(id)
})
app.get("/:id/:name",(req,res)=>{
    const id=req.params.id
    const name=req.params.name
    res.send(id+name)
})
app.get("/id/:id/name/:name",(req,res)=>{
    const id=req.params.id
    const name=req.params.name
    res.send(id+name)
})
