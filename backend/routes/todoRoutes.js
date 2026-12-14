import express from "express";


import {
  getTodos,
  getTodoById,
  createTodo,
  updateTodo,
} from "../controllers/todoController.js";

const router = express.Router();



router.get("/", getTodos);
router.put("/:id", updateTodo);
router.get("/:id", getTodoById);
router.post("/", createTodo);

export default router;