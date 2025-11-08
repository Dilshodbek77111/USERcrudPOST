const { Router } = require('express');
const userController = require('../controllers/user.controller');
const userRouter = Router();

userRouter.get('/', userController.GET);
userRouter.post('/create', userController.POST);
userRouter.delete('/delete/:id', userController.DELETE);
userRouter.put('/update/:id', userController.PUT);


module.exports = userRouter;