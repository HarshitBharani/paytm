import { Router } from "express";
import { User } from "../models/userModel.js";
import zod from "zod";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { JWT_SECRET } from "../config.js";
export const userRoutes = Router();
const signupBody = zod.object({
  username: zod.string().email(),
  password: zod.string(),
});

userRoutes.post("/signup", async (req, res) => {
  const { username, password } = req.body;
  const { success } = signupBody.safeParse(req.body);

  if (!success) {
    res.status(404).json({ message: "username or password is incorrect" });
  }
  try {
    const userExsist = await User.findOne({ username });

    if (userExsist) {
      res.status(404).json({ message: "user already exsist" });
      return;
    }

    const newUser = User({
      username,
    });

    const hashedPassword = await bcrypt.hash(password, 10);
    newUser.password = hashedPassword;
    const { _id } = await newUser.save();
    const token = jwt.sign({ _id }, JWT_SECRET);
    res.json({
      message: "user Created successfully",
      token,
    });
  } catch (e) {
    if (e) res.status(404).json({ message: "something went wrong", error: e });
  }
});
userRoutes.post("/login", async (req, res) => {
  try {
    const { username, password } = req.body;
    const { success } = signupBody.safeParse(req.body);
    if (!success) {
      res.status(404).json({ message: "email or password is incorrect" });
    }

    const user = await User.findOne({ username });

    if (!user) {
      res.status(404).json({ message: "email or password is incorrect" });
    }
    const isValid = await bcrypt.compare(password, user.password);
    if (isValid) {
      const token = jwt.sign({ _id: user._id }, JWT_SECRET);
      res.json({ message: "logged in successfully", token });
    } else {
      res.status(404).json({ message: "email or password is incorrect" });
    }
  } catch (e) {
    res.status(404).json({ message: e });
  }
});
