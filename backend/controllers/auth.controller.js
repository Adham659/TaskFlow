const authService=require('../services/auth.service');
const AppError = require('../utils/AppError');  

exports.register=async (req,res)=>{

    try {
        const {name,email,password}=req.body;
        const user=await authService.register(name,email,password);

        return res.status(201).json({
            message:"Created successfully",
            user:user
        })
        
    } catch (error) {

        if(error instanceof AppError){
            return res.status(error.statuscode).json({
                message:error.message
            })
        }

        console.log(error);
        return res.status(500).json({
            message:"Server Error"
        })
    }
}