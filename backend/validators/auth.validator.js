const { z } = require('zod');

const registerChema=z.object({
    name:z.string().trim().min(3).max(100),
    email:z.email().trim().max(100),
    password:z.string().min(8)
})

module.exports=registerChema;