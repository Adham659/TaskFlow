const { z } = require('zod');

const taskChema = z.object({
    title: z.string().trim().min(1).max(200),
    description: z.string().trim().optional().nullable(),
    dueDate: z.coerce.date().optional().nullable(),
});

const updateTaskSchema = z.object({
    title: z.string().trim().min(1, "Title cannot be empty").max(200).optional(),
    description: z.string().trim().optional().nullable(),
    is_completed: z.boolean().optional(),
    dueDate: z.coerce.date().optional().nullable(),
}).refine((data) => Object.keys(data).length > 0, {
    message: "At least one field must be provided for update",
});

const getTasksQuerySchema = z.object({
    page: z.coerce.number().int().positive().default(1),
    limit: z.coerce.number().int().min(1).max(50).default(10),
    is_completed: z.enum(["true", "false"]).optional(),
    dueDate: z.string().date().optional(),
    search: z.string().trim().min(1).optional(),
    sortBy: z.enum(["created_at", "due_date", "title"]).default("created_at"),
    order: z.enum(["asc", "desc"]).default("desc"),
});

module.exports = { taskChema, updateTaskSchema, getTasksQuerySchema };