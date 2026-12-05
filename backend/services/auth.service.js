const pool = require('../config/db');
const bcrypt = require('bcryptjs');
const AppError = require('../utils/AppError');  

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