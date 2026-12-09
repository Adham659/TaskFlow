const express=require('express');
const authCtrl=require('../controllers/auth.controller');
const {validate}=require('../middleware/validate.middleware');
const {registerChema,loginChema}=require('../validators/auth.validator');


const authRouter=express.Router();

authRouter.post('/register',validate(registerChema),authCtrl.register);
authRouter.post('/login',validate(loginChema),authCtrl.login);

module.exports=authRouter;