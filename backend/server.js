const express=require('express');
const authRouter = require('./routes/auth.route');
require('dotenv').config();

const app=express();
app.use(express.json());
app.use(authRouter);

const PORT=process.env.PORT;

authRouter.use('/api/auth',authRouter);

app.get('/',(req,res)=>{

     return res.status(200).json({
        message:"welcome to 1 taskflow API"
    })
})



app.listen(PORT,()=>{
    console.log("listen on port 8000");
})