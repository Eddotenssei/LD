
import express from "express";
import {
  login,
  getUsers,
  createUser,
} from "../controllers/authController.js";

const router = express.Router();

router.post("/login", login);
router.get("/users", getUsers);
router.post("/register", createUser);

export default router;
