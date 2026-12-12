const AppError = require('../utils/AppError');  

exports.errorHandler=(err,req,res,next)=>{

    if(err instanceof AppError){
        return res.status(err.statuscode).json({
            message:err.message
        })
    }

    if(err.code==='23505'){
        return res.status(409).json({
            message:"Email already exists"
        })
    }

    console.error(" UNEXPECTED ERROR ",err);
    return res.status(500).json({
        message:"Server Error"
    });


}
