const pool = require('../config/db');
const bcrypt = require('bcryptjs');
const AppError = require('../utils/AppError');  
const jwt=require('jsonwebtoken');
const crypto=require('crypto');
const { date } = require('zod');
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
    const refreshToken = crypto.randomBytes(32).toString('hex');

    const refreshTokenHash = crypto
    .createHash('sha256')
    .update(refreshToken)
    .digest('hex');

    const expiresAt = new Date(
    Date.now() + 7 * 24 * 60 * 60 * 1000
        );

     await pool.query(`insert into refresh_tokens
             (user_id,token_hash,expires_at) 
            values ($1,$2,$3)`,[user.id, refreshTokenHash, expiresAt]);


            return {
            accessToken:accessToken,
            refreshToken:refreshToken,
            user: {
                id: user.id,
                name: user.name,
                email: user.email,
                role: user.role
            }
            }; 
        }
    
exports.refreshService = async (refreshToken) => {
   
    const hashToken = crypto
        .createHash('sha256')
        .update(refreshToken)
        .digest('hex');

    const result = await pool.query(
        `SELECT * FROM refresh_tokens WHERE token_hash = $1`,
        [hashToken]
    );
    const tokenResult = result.rows[0];

    if (!tokenResult) {
        throw new AppError("Token is invalid", 401);
    }
    if (new Date(tokenResult.expires_at) < new Date()) {
        throw new AppError("Refresh token expired", 401);
    }
    if (tokenResult.is_revoked) {
        throw new AppError("Refresh token is revoked", 401);
    }

    await pool.query(
        `UPDATE refresh_tokens SET is_revoked = true WHERE id = $1`,
        [tokenResult.id]
    );
    const userResult = await pool.query(
        `SELECT id, role, is_active FROM users WHERE id = $1`,
        [tokenResult.user_id]
    );
    const user = userResult.rows[0];

    if (!user || !user.is_active) {
        throw new AppError("User not found or inactive", 403);
    }

    const newRefreshToken = crypto.randomBytes(32).toString('hex');
    const newRefreshTokenHash = crypto
        .createHash('sha256')
        .update(newRefreshToken)
        .digest('hex');

    const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);

    await pool.query(
        `INSERT INTO refresh_tokens (token_hash, expires_at, user_id) VALUES ($1, $2, $3)`,
        [newRefreshTokenHash, expiresAt, tokenResult.user_id]
    );

    const accessToken = jwt.sign(
        { id: user.id, role: user.role },
        process.env.JWT_SECRET,
        { expiresIn: '15m' }
    );

    return {
        accessToken,
        refreshToken: newRefreshToken
    };
}; 


exports.logoutService = async (refreshToken) => {
    const hashToken = crypto
        .createHash('sha256')
        .update(refreshToken)
        .digest('hex');

    const result = await pool.query(
        `UPDATE refresh_tokens 
         SET is_revoked = true 
         WHERE token_hash = $1 AND is_revoked = false`,
        [hashToken]
    );

    if (result.rowCount === 0) {
        throw new AppError("Invalid or already revoked refresh token", 400);
    }
   
};
