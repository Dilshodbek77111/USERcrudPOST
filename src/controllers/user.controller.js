const { globalError, ClientError } = require("shokhijakhon-error-handler")
const UserModel = require("../models/User.model");
const userValidator = require("../utils/userValidator");
const { default: mongoose, isValidObjectId } = require("mongoose");


module.exports = {
    async GET(req, res) {
        try {
            const users = await UserModel.find();
            return res.json({ message: 'success', users: users, status: 200 });
        } catch (error) {
            return globalError(error, res)
        }
    },

    async POST(req, res) {
        try {
            let { error, value } = userValidator.validate(req.body);
            if (error) throw new ClientError(`${error.details[0].message}`, 400);
            const newUser = await UserModel.create(value);
            return res.status(201).json({ message: "User created", user: newUser });
        } catch (error) {
            if (error instanceof mongoose.Error && error.cause && error.cause.code === 11000) {
                const field = Object.keys(error.cause.keyValue)[0];
                return res.status(400).json({
                    message: `${field.charAt(0).toUpperCase() + field.slice(1)} already exists`,
                    status: 400
                });
            }
            return globalError(error, res)
        }
    },

    async PUT(req, res) {
        try {
            let newUser = req.body;
            let { id } = req.params;

            if (id) {
                if (!isValidObjectId(id)) throw new ClientError('Invalid object id', 400);
                let updadeUser = await UserModel.findByIdAndUpdate(id, newUser);
                return res.json({ message: 'User update successfull', updadeUser: updadeUser._id, status: 200 });
            }
        } catch (error) {
            return globalError(error, res)
        }
    },

    async DELETE(req, res) {
        try {
            let { id } = req.params;
            if (id) {
                if (!isValidObjectId(id)) throw new ClientError('Invalid object id', 400)
                let deletUser = await UserModel.findByIdAndDelete(id);
                return res.json({ message: 'User delete succesfull', deletUser: deletUser._id, status: 200 });
            }
        } catch (error) {
            return globalError(error, res)
        }
    }
}