const { Router } = require('express');
const userRouter = require('./user.routes');
const postRouter = require('./posts.routes');
const mainRouter = Router();

mainRouter.use('/users', userRouter);
mainRouter.use('/posts', postRouter);

module.exports = mainRouter