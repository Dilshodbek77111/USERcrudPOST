const { Schema, model } = require('mongoose');

const userSchema = new Schema({
    username: {
        type: String,
        required: [true, 'Username is required'],
        trim: true,
        toLowerCase: true
    },

    first_name: {
        type: String,
        required: [true, "First name required"],
        minLength: [3, 'Firs name minimum length 3'],
        trim: true
    },

    last_name: {
        type: String,
        required: [true, "Last name required"],
        minLength: [3, 'Last name minimum length 3'],
        trim: true
    },

    age: {
        type: Number,
        required: [true, 'Age is required'],
    },

    gender: {
        type: String,
        required: [true, 'gender is required'],
        enum: {
            values: ['male', 'female'],
            message: 'Gender is invalid'
        },
        trim: true,
        toLowerCase: true
    },

    email: {
        type: String,
        trim: true,
        required: [true, 'email is required'],
        unique: [true, 'Email already exists'],
        toLowerCase: true
    },

    password: {
        type: String,
        required: [true, 'password is required'],
        trim: true,
        minLength: [3, 'password min length 3'],
        maxLength: [15, 'password min length 15'],
    }
}, {
    versionKey: false,
    timestamps: true
});

module.exports = model('users', userSchema)