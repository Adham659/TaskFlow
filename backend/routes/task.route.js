const express=require('express');
const {validate}=require('../middleware/validate.middleware');
const {taskChema}=require('../validators/task.validator');
const taskCtrl=require('../controllers/task.controller');
const { authenticate } = require('../middleware/auth.middleware');

const taskRoute=express.Router();

taskRoute.post('/',authenticate,validate(taskChema),taskCtrl.CreateTask);
taskRoute.get('/',authenticate,taskCtrl.getAllTasks);
taskRoute.get('/:id',authenticate,taskCtrl.getTaskById);

module.exports=taskRoute;