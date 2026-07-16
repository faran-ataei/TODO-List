import express from 'express';
import { createTodo, deleteTodo, getAllTodos, getSomeDirectoryTodos, updateTodo } from '../controllers/tasks.controller.js';

const router = express.Router();


router.get("/tasks",getAllTodos)

// read by directory
router.get("/directories/:dirId/tasks",getSomeDirectoryTodos)

router.post("/tasks",createTodo)
router.put("/tasks/:id",updateTodo)
router.delete("/tasks/:id",deleteTodo)


export default router;