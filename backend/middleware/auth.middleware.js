const jwt=require('jsonwebtoken'); 

exports.authenticate=(req,res,next)=>{
    const authHeader=req.headers.authorization;
    if(!authHeader){
        return res.status(401).json({
            message:"Access token is required"
        })
    }

    if(!authHeader.startsWith("Bearer ")){
        return res.status(401).json({
            message:"Invalid authorization format"
        })
    }

    const token=authHeader.split(" ")[1];

    if(!token){
        return res.status(401).json({

            message:"Token is required"
        })
    }

      try {
    const decoded = jwt.verify(
        token,
        process.env.JWT_SECRET,
        { algorithms: ['HS256'] }
    );

    req.user=decoded;
    

} catch (error) {
    return res.status(401).json({
        message: "Invalid or expired token"
    }
    )}

    next();
    
}