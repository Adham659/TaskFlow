const pool = require('../config/db');
const bcrypt = require('bcryptjs');
const AppError = require('../utils/AppError');  
const jwt=require('jsonwebtoken');
require('dotenv').config();

exports.register = async (name, email, password) => {

    const existingEmail = await pool.query(
        'SELECT id FROM users WHERE email = $1',
        [email]
    );

    if (existingEmail.rows.length > 0) {
        throw new AppError("Email already exists",409);
    }

    const hashPassword = await bcrypt.hash(password, 10);

    const result = await pool.query(
        `INSERT INTO users (name, email, password_hash)
         VALUES ($1, $2, $3)
         RETURNING id, name, email, role`,
        [name, email, hashPassword]
    );

    return result.rows[0];
};

exports.loginService=async (email,password)=>{
    //validate email,validate password,login give token 

    const result=await pool.query('select id, name, email, password_hash, role, is_active from users where email=$1'
        ,[email]);

    const user = result.rows[0];

    if (!user) {
        throw new AppError("Invalid credentials", 401);
    }

     const isValidPassword=await bcrypt.compare(password,user.password_hash);

    if(!isValidPassword){
        throw new AppError("Invalid credentials",401);
    }
    
    if(!user.is_active){
        throw new AppError("Account is disabled",403);
    }

    const accessToken=jwt.sign(
        {
            id:user.id,
            role:user.role

        },
             process.env.JWT_SECRET,
        {
            expiresIn: "15m",
            algorithm: "HS256"
        }
    )    
            return {
            accessToken:accessToken,
            user: {
                id: user.id,
                name: user.name,
                email: user.email,
                role: user.role
            }
            }; 
        }
    
   

    

