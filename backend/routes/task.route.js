const express=require('express');
const {validate}=require('../middleware/validate.middleware');
const {taskChema,updateTaskSchema,getTasksQuerySchema}=require('../validators/task.validator');
const taskCtrl=require('../controllers/task.controller');
const { authenticate } = require('../middleware/auth.middleware');

const taskRoute=express.Router();

taskRoute.post('/',authenticate,validate(taskChema),taskCtrl.CreateTask);
taskRoute.get('/',authenticate,taskCtrl.getAllTasks);
taskRoute.get('/:id',authenticate,taskCtrl.getTaskById);
taskRoute.patch('/:id',authenticate,validate(updateTaskSchema),taskCtrl.updateTask);
taskRoute.delete('/:id',authenticate,taskCtrl.deleteTask);
taskRoute.get('/', authenticate, validate(getTasksQuerySchema, 'query'), taskCtrl.getAllTasks);

module.exports=taskRoute;