const { z, email } = require('zod');

const taskChema= z.object({
    title:z.string().trim().min(1).max(200),
    description:z.string().trim().optional().nullable(),
    dueDate:z.coerce.date().optional().nullable()

});

const updateTaskSchema = z.object({
    title: z.string().trim().min(1, "Title cannot be empty").max(200).optional(),
    description: z.string().trim().optional().nullable(),
    is_completed: z.boolean().optional(),
    dueDate: z.coerce.date().optional().nullable(),
}).refine((data) => Object.keys(data).length > 0, {
    message: "At least one field must be provided for update",
});

module.exports={taskChema,updateTaskSchema};