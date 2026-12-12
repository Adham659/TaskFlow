const { z, email } = require('zod');
const taskChema= z.object({
    title:z.string().trim().min(1).max(200),
    description:z.string().trim().optional().nullable(),
    dueDate:z.coerce.date().optional().nullable()

});

module.exports={taskChema};