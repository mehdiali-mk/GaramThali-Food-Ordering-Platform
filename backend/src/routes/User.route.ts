import express from "express";
import { createCurrentUser } from "../controllers/User.controller.js";
import { jwtCheck } from "../middlewares/auth.middleware.js";

const userRouter = express.Router();

userRouter.post("/", jwtCheck, createCurrentUser);
// userRouter.post("/", createCurrentUser);

export default userRouter;
