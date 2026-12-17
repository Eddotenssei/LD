import express from "express";
import { VerifyToken } from "../middlewares/verifyToken.js";


import {
  getTodos,
  getTodoById,
  createTodo,
  updateTodo,
} from "../controllers/todoController.js";

const router = express.Router();



router.get("/", VerifyToken, getTodos);
router.put("/:id", VerifyToken, updateTodo);
router.get("/:id", VerifyToken, getTodoById);
router.post("/", VerifyToken, createTodo);

export default router;