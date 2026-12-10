const express=require('express');
const authCtrl=require('../controllers/auth.controller');
const {validate}=require('../middleware/validate.middleware');
const {registerChema,loginChema}=require('../validators/auth.validator');
const authMiddleware=require('../middleware/auth.middleware');
const authorizeMiddleware=require('../middleware/authorize.middleware');

const authRouter=express.Router();

authRouter.post('/register',validate(registerChema),authCtrl.register);
authRouter.post('/login',validate(loginChema),authCtrl.login);
authRouter.get('/profile',authMiddleware.authenticate,authorizeMiddleware.authorize("user","admin"),authCtrl.profile);
authRouter.get('/admin',authMiddleware.authenticate,authorizeMiddleware.authorize("admin"),authCtrl.admin);

module.exports=authRouter;