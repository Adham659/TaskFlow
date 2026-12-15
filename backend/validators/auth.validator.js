const { z, email } = require('zod');

const registerChema=z.object({
    name:z.string().trim().min(3).max(100),
    email:z.email().trim().max(100),
    password:z.string().min(8)
});

const loginChema=z.object({
    email:z.email().trim(),
    password:z.string()
});

const refreshSchema = z.object({
  refreshToken: z.string().length(64)
});




module.exports={
    registerChema
    ,loginChema
    ,refreshSchema
};