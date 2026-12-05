const express=require('express');
require('dotenv').config();

const app=express();
app.use(express.json());

const PORT=process.env.PORT;

app.get('/',(req,res)=>{

     return res.status(200).json({
        message:"welcome to 1 taskflow API"
    })
})

app.listen(PORT,()=>{
    console.log("listen on port 8000");
})