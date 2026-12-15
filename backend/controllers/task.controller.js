const taskService=require('../services/task.service');

exports.CreateTask=async (req,res,next)=>{
   try {
    const userId = req.user.id;
    const { title, description, dueDate } = req.body;

    const task =await taskService.createTask(userId,title,description,dueDate);

    return res.status(201).json({
        message:"Task created sccessfuly",
        task:task
    });
   
    } catch (error) {
     next(error);
   }
}

exports.getAllTasks=async (req,res,next)=>{
    try {
      const userId=req.user.id;
      const tasks=await taskService.getAllTasks(userId);

    return res.status(200).json({
        count:tasks.length,
        tasks:tasks
    })

    } catch (error) {
        next(error);
    }

}

exports.getTaskById=async (req,res,next)=>{
    
    try {
        const userId=req.user.id;
        const taskId = Number(req.params.id);

         if (!Number.isInteger(taskId) || taskId <= 0) {
        return res.status(400).json({ message: "Invalid task ID" });
         }

        const task=await taskService.getTaskById(taskId,userId);
        
        return res.status(200).json({
            task:task
        })

    } catch (error) {
        next(error);
    }
    
}

exports.updateTask=async (req,res,next)=>{
    try {
        const userId=req.user.id;
        const taskId = Number(req.params.id);

         if (!Number.isInteger(taskId) || taskId <= 0) {
        return res.status(400).json({ message: "Invalid task ID" });
         }

         const updateTask= await taskService.updateTask(taskId,userId,req.body);
         return res.status(200).json({
            message:"task updated sccessfully",
            updateTask:updateTask
         })

    } catch (error) {
        next(error);    
    }
}

exports.deleteTask=async (req,res,next)=>{
    try {
        const userId=req.user.id;
        const taskId=Number(req.params.id);

         if (!Number.isInteger(taskId) || taskId <= 0) {
        return res.status(400).json({ message: "Invalid task ID" });
         }
         await taskService.deleteTask(taskId,userId);
         return res.status(200).json({
            message:"sccessfully deleted"
         })

    } catch (error) {
        next(error);
    }
}