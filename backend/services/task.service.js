const pool = require('../config/db');
const bcrypt = require('bcryptjs');
const AppError = require('../utils/AppError');  
const jwt=require('jsonwebtoken');
const crypto=require('crypto');
const { date } = require('zod');
const { appendFile } = require('fs');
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

exports.getAllTasks=async (userId)=>{
    const result= await pool.query(`
        select id, title, description, is_completed,
         due_date, created_at, updated_at
          from tasks where user_id=$1 order by created_at desc`,[userId]);

          return result.rows;
}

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