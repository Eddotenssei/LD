
import express from "express";

import {
  login,
  getUsers,
  createUser,
} from "../controllers/authController.js";

import { hashPassword } from "../middlewares/hashPassword.js";
import { verifyToken } from "../middlewares/verifyToken.js";

const router = express.Router();

router.post("/login", login);

router.post("/register", hashPassword, createUser);

router.get("/users", verifyToken, getUsers);

export default router;
