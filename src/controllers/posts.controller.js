const { globalError, ClientError } = require("shokhijakhon-error-handler")
const { DELETE } = require("./user.controller")
const postValidator = require("../utils/postValidator")
const PostsModel = require("../models/Posts.model")
const { isValidObjectId } = require("mongoose")



module.exports = {
    async GET(req, res) {
        try {
            let posts = await PostsModel.find().populate('userId', 'username first_name last_name');
            return res.json({ message: "Get all posts", posts, status: 200 });
        } catch (error) {
            return globalError(error, res)
        }
    },

    async POST(req, res) {
        try {
            let value = await postValidator.validateAsync(req.body);
            let newPost = (await PostsModel.create(value))
            return res.status(201).json({ message: 'Post create successfull', newPost: newPost._id, status: 201 })
        } catch (error) {
            if (error.isJoi) {
                return globalError(new ClientError(error.details[0].message, 400), res);
            }
            return globalError(error, res)
        }
    },

    async PUT(req, res) {
        try {
            let newPost = req.body;
            let { id } = req.params;
            if (id) {
                if (!isValidObjectId(id)) throw new ClientError('invalid object id', 400);
                let updadePost = await PostsModel.findByIdAndUpdate(id, newPost);
                if (!updadePost) throw new ClientError('Post not found', 404)
                return res.json({ message: 'Post update successfull', updatePost: updadePost._id, status: 200 });
            }
        } catch (error) {
            return globalError(error, res)
        }
    },

    async DELETE(req, res) {
        try {
            let { id } = req.params;
            if (!isValidObjectId(id)) throw new ClientError('Invalid object id ', 400);
            let deletePost = await PostsModel.findByIdAndDelete(id);
            if (!deletePost) throw new ClientError('Post not found', 404);
            return res.json({ message: "Post delete successfulle", deletePost: deletePost._id, status: 200 })
        } catch (error) {
            return globalError(error, res)
        }
    }
}