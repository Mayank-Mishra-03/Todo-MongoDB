import { Router } from "express";
import { addTask, deletetask, editTask, listTodos } from "../controllers/todo.controller.js";

const router = Router();

router.route('/add').post(addTask);
router.route('/getTodos').get(listTodos);
router.route('/delete/:id').delete(deletetask);
router.route('/edit/:id').patch(editTask);

export default router;