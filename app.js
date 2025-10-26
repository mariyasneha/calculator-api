const express=require("express")
const cors=require("cors")
const mongoose=require("mongoose")

const app=express()
app.use(cors())
app.use(express.json())
app.use(express.urlencoded({extended:true}))


app.post("/add",(request,response)=>{
    const getNo1=parseInt(request.body.num1)
    const getNo2=parseInt(request.body.num2)
    const result=getNo1+getNo2
    response.json({"result":result})})

app.post("/subtract",(request,response)=>{
    const getNo1=parseInt(request.body.num1)
    const getNo2=parseInt(request.body.num2)
    const result=getNo1-getNo2
    response.json({"result":result})})

app.post("/multiply",(request,response)=>{
    const getNo1=parseInt(request.body.num1)
    const getNo2=parseInt(request.body.num2)
    const result=getNo1*getNo2
    response.json({"result":result})})

app.post("/divide",(request,response)=>{
    const getNo1=parseInt(request.body.num1)
    const getNo2=parseInt(request.body.num2)
    const result=getNo1/getNo2
    response.json({"result":result})})


app.listen(4000,()=>{console.log("Server is running....")})