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

exports.login=async (req,res)=>{
   try {
     const body=req.body;
     const login=await authService.loginService(body.email,body.password);
    
     return res.status(200).json({
        message:"login sccessfully",
        accessToken:login.accessToken,
        refreshToken:login.refreshToken,
        user:login.user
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

exports.profile = (req, res) => {
    return res.status(200).json({
        user:req.user
    })
};

exports.admin = (req, res) => {
    return res.status(200).json({
        message: "Welcome Admin"
    });
};

exports.refreshToken = async (req, res) => {
    try {
        const { refreshToken } = req.body || {};

        if (!refreshToken) {
            throw new AppError("Refresh token is required", 400);
        }

        const tokens = await authService.refreshService(refreshToken);

        return res.status(200).json({
            message: "Token refreshed successfully",
            accessToken: tokens.accessToken,
            refreshToken: tokens.refreshToken
        });

    } catch (error) {
        if (error instanceof AppError) {
            return res.status(error.statuscode).json({
                message: error.message
            });
        }

        console.log(error);
        return res.status(500).json({
            message: "Server error"
        });
    }
};  

exports.logout = async (req, res) => {
    try {
        const { refreshToken } = req.body || {};

        if (!refreshToken) {
            throw new AppError("Refresh token is required", 400);
        }

        await authService.logoutService(refreshToken);

        return res.status(200).json({
            message: "Logged out successfully"
        });
    } catch (error) {
        if (error instanceof AppError) {
            return res.status(error.statuscode).json({
                message: error.message
            });
        }
        console.log(error);
        return res.status(500).json({
            message: "Server error"
        });
    }
};