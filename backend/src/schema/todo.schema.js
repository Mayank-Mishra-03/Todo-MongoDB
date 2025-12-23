import mongoose from "mongoose";

const todoModel = new mongoose.Schema({
    task: {
        type: String,
        required: true
    },
    isCompleted: {
        type: Boolean,
        default: false
    }
}, { timestamps: true })

export const Todo = mongoose.model('Todo', todoModel);