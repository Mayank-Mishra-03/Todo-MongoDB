import { ApiResponse } from '../utils/ApiResponse.js';
import { ApiError } from '../utils/ApiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { Todo } from '../schema/todo.schema.js';


const addTask = asyncHandler(async (req, res) => {
    const task = req.body.task;

    const todo = await Todo.create({
        task: task
    })

    if (!todo) {
        throw new ApiError(400, "Unable to add Task");
    }

    return res.status(201).json(
        new ApiResponse(201, "Task added successfully", task)
    )
})

const listTodos = asyncHandler(async (req, res) => {
    const todos = await Todo.find();

    if (!todos) {
        throw new ApiError(404, "No todos currently in the database");
    }

    return res.status(200).json(
        new ApiResponse(200, "List of all todos", todos)
    )
})

const deletetask = asyncHandler(async (req, res) => {
    const taskId = req.params.id;

    if (!taskId) {
        throw new ApiError(400, "Error in receiving ID of the task")
    }

    const deletedStatus = await Todo.deleteOne({ _id: taskId });

    return res.status(201).json(
        new ApiResponse(201, "Task successfully deleted", deletedStatus)
    )
})

const editTask = asyncHandler(async (req, res) => {
    const taskId = req.params.id;
    const { isCompleted } = req.body;

    const result = await Todo.findByIdAndUpdate(taskId,
        { $set: { isCompleted: isCompleted } },
        { new: true }
    );

    if (!result) {
        throw new ApiError(400, "Error updating the task")
    }

    return res.status(200).json(
        new ApiResponse(200, "Task successfully updated", result.data)
    )
})

export { addTask, listTodos, deletetask, editTask };