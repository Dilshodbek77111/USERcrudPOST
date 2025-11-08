const { Router } = require('express');
const postsController = require('../controllers/posts.controller');
const postRouter = Router();

postRouter.get('/', postsController.GET);
postRouter.post('/create', postsController.POST);
postRouter.delete('/delete/:id', postsController.DELETE);
postRouter.put('/update/:id', postsController.PUT);


module.exports = postRouter;