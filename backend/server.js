const express=require('express');
const authRouter = require('./routes/auth.route');
const taskRouter=require('./routes/task.route');
const errorHandlerMiddleware=require('./middleware/error.middleware');
require('dotenv').config();


const app=express();
app.use(express.json());

const PORT=process.env.PORT;

app.use('/api/auth',authRouter);
app.use('/api/tasks',taskRouter);

app.get('/',(req,res)=>{

     return res.status(200).json({
        message:"welcome to 1 taskflow API"
    })
})

app.use(errorHandlerMiddleware.errorHandler);           

app.listen(PORT,()=>{
    console.log("listen on port 8000");
})