const express=require('express');
const authCtrl=require('../controllers/auth.controller');
const {validate}=require('../middleware/validate.middleware');
const registerChema=require('../validators/auth.validator');


const authRouter=express.Router();

authRouter.post('/register',validate(registerChema),authCtrl.register);

module.exports=authRouter;