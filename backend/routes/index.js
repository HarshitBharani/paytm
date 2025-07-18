import Router from "express";
import { userRoutes } from "./userRouter.js";
import { authMiddleware } from "../middleware/authMiddleware.js";
export const routes = Router();
routes.use("/user", userRoutes);
routes.use("/auth", authMiddleware);
