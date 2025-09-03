import { response } from "express";
import { JWT_SECRET } from "../config.js";
import jwt from "jsonwebtoken";
export const authMiddleware = async (req, res, next) => {
  const token = req.headers.authorization.split(" ")[1];
  try {
    const decoded = await jwt.verify(token, JWT_SECRET);
    req._id = decoded?._id;
    next();
  } catch (e) {
    console.error(e);
    response.status(403).status({ message: "token is incorrect" });
  }
};
