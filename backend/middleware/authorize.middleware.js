const pool = require('../config/db');

exports.authorize= (...roles)=>{
    return async (req,res,next)=>{
       try {
        const result=await pool.query(`select is_active ,role from users where id=$1`,[req.user.id]);
        
        const user=result.rows[0];

        if (!user) {
            return res.status(401).json({
                message: "User not found"
            });
        }

        if(!result.rows[0].is_active){
            return res.status(403).json({
                message:"Account is disabled"
            })
        }
       if (!roles.includes(user.role)) {
         return res.status(403).json({
           message: "Access denied"
        });
        }
       } catch (error) {
        console.log(error);
        
        return res.status(500).json({
            message:"Server error"
        })
       } 
        next();
    }
}