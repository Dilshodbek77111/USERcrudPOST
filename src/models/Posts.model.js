const { Schema, model, default: mongoose } = require('mongoose');

const postSchema = new Schema({
    title: {
        type: String,
        required: true,
        tirm: true
    },
    description: {
        type: String,
        required: true,
        trim: true
    },
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "users"
    }
},{
    versionKey: false,
    timestamps: true
});

module.exports = model('posts', postSchema);