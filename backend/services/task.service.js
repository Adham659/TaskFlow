const pool = require('../config/db');
const bcrypt = require('bcryptjs');
const AppError = require('../utils/AppError');  
const jwt=require('jsonwebtoken');
const { date } = require('zod');
require('dotenv').config();

exports.createTask=async (userId, title, description, dueDate) => {
    const result = await pool.query(
        `INSERT INTO tasks (user_id, title, description, due_date)
         VALUES ($1, $2, $3, $4)
         RETURNING *`,
        [userId, title, description || null, dueDate || null]
    );

    return result.rows[0];
};

exports.getAllTasks = async (userId, query) => {
    const {
        page = 1,
        limit = 10,
        is_completed,
        dueDate,
        search,
        sortBy = 'created_at',
        order = 'desc',
    } = query;

    const allowedSortColumns = ['created_at', 'due_date', 'title'];
    const safeSortBy = allowedSortColumns.includes(sortBy) ? sortBy : 'created_at';
    const safeOrder = order.toLowerCase() === 'asc' ? 'ASC' : 'DESC';

    const conditions = ['user_id = $1'];
    const values = [userId];
    let paramIndex = 2;

    if (is_completed !== undefined) {
        conditions.push(`is_completed = $${paramIndex}`);
        values.push(is_completed === 'true');
        paramIndex++;
    }

    if (dueDate) {
        conditions.push(`DATE(due_date) = $${paramIndex}`);
        values.push(dueDate);
        paramIndex++;
    }

    if (search) {
        conditions.push(`title ILIKE $${paramIndex}`);
        values.push(`%${search}%`);
        paramIndex++;
    }

    const whereClause = conditions.join(' AND ');

    const countResult = await pool.query(
        `SELECT COUNT(*) FROM tasks WHERE ${whereClause}`,
        values
    );
    const total = Number(countResult.rows[0].count);
    const totalPages = Math.ceil(total / limit);

    const offset = (page - 1) * limit;
    const dataValues = [...values, limit, offset];

    const result = await pool.query(
        `SELECT id, title, description, is_completed, due_date, created_at, updated_at
         FROM tasks
         WHERE ${whereClause}
         ORDER BY ${safeSortBy} ${safeOrder}
         LIMIT $${paramIndex} OFFSET $${paramIndex + 1}`,
        dataValues
    );

    return {
        tasks: result.rows,
        pagination: {
            total,
            page,
            limit,
            totalPages,
        },
    };
};


exports.getTaskById=async (taskId,userId)=>{
    const result=await pool.query(`
        select id, title, description, is_completed, due_date, created_at
         from tasks where id=$1 and user_id=$2 `,
        [taskId,userId] );
        
        if(result.rows.length===0){
            throw new AppError("task not found",404);
        }

        return result.rows[0];
}

exports.updateTask = async (taskId, userId, updates) => {
    const { title, description, is_completed, dueDate } = updates;

    const result = await pool.query(
        `UPDATE tasks
         SET
             title = COALESCE($1, title),
             description = COALESCE($2, description),
             is_completed = COALESCE($3, is_completed),
             due_date = COALESCE($4, due_date),
             updated_at = NOW()
         WHERE id = $5 AND user_id = $6
         RETURNING id, title, description, is_completed, due_date, created_at, updated_at`,
        [title, description, is_completed, dueDate, taskId, userId]
    );

    if (result.rows.length === 0) {
        throw new AppError("Task not found", 404);
    }

    return result.rows[0];
};

exports.deleteTask=async (taskId,userId)=>{
    const result=await pool.query(`delete from tasks where id=$1 and user_id=$2 RETURNING id `,[taskId,userId]);

    if(result.rows.length===0){
        throw new AppError("task not found",404);
    }
    return result.rows[0];
}