
import express from "express";

import {
  login,
  getUsers,
  createUser,
} from "../controllers/authController.js";

import { hashPassword } from "../middlewares/hashPassword.js";
import { VerifyToken } from "../middlewares/verifyToken.js";

const router = express.Router();

router.post("/login", login);

router.post("/register", hashPassword, createUser);

router.get("/users", VerifyToken, getUsers);

export default router;
