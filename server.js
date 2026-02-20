const express = require("express")

const app = express() //server instance create krna 

app.get("/", (req, res)=>{
    res.send("Hello world")
})


app.get("/about", function(req, res){
    res.send("This is about page")
})

app.get("/home", (req, res)=>{
    res.send("this is home page")
})

app.get("/contact", (req, res)=>{
    res.send("This is contact us page")
})
app.listen(3000)  //server start krna 3000-port number, like gate number to communicate

//generally used port : 8080, 3000, 8000, 7000, 5173 