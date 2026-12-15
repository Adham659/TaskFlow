const express=require('express');
const {validate}=require('../middleware/validate.middleware');
const {taskChema,updateTaskSchema}=require('../validators/task.validator');
const taskCtrl=require('../controllers/task.controller');
const { authenticate } = require('../middleware/auth.middleware');

const taskRoute=express.Router();

taskRoute.post('/',authenticate,validate(taskChema),taskCtrl.CreateTask);
taskRoute.get('/',authenticate,taskCtrl.getAllTasks);
taskRoute.get('/:id',authenticate,taskCtrl.getTaskById);
taskRoute.patch('/:id',authenticate,validate(updateTaskSchema),taskCtrl.updateTask);
taskRoute.delete('/:id',authenticate,taskCtrl.deleteTask);

module.exports=taskRoute;