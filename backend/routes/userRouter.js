import { Router } from "express";
import { User } from "../models/userModel.js";
import zod from "zod";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { JWT_SECRET } from "../config.js";
import { authMiddleware } from "../middleware/authMiddleware.js";
import { Account } from "../models/balanceModel.js";
export const userRoutes = Router();
const signupBody = zod.object({
  username: zod.string().email(),
  password: zod.string(),
  name: zod.string(),
});
const signinBody = zod.object({
  username: zod.string().email(),
  password: zod.string(),
});

userRoutes.put("/updateName", authMiddleware, async (req, res) => {
  const { name } = req.body;
  try {
    const user = await User.findOneAndUpdate(
      { _id: req._id },
      {
        $set: {
          name,
        },
      },
      {
        new: true,
      }
    );
    res.send({ message: "name changed successfully" });
  } catch (e) {
    console.error({ e });
    res.status(400).send("something went wrong");
  }
});
userRoutes.post("/signup", async (req, res) => {
  console.log("sdff");
  const { username, password, name } = req.body;

  const { success } = signupBody.safeParse(req.body);

  if (!success) {
    return res
      .status(404)
      .json({ message: "username or password is incorrect" });
  }
  try {
    const userExsist = await User.findOne({ username });

    if (userExsist) {
      res.status(404).json({ message: "user already exsist" });
      return;
    }

    const newUser = User({
      username,
      name,
    });

    const hashedPassword = await bcrypt.hash(password, 10);
    newUser.password = hashedPassword;
    const { _id } = await newUser.save();
    const data = await Account.create({
      userId: _id,
      balance: 1 + Math.random() * 10000,
    });

    const token = jwt.sign({ _id }, JWT_SECRET);
    return res.json({
      message: "user Created successfully",
      token,
    });
  } catch (e) {
    if (e)
      return res
        .status(404)
        .json({ message: "something went wrong", error: e });
  }
});
userRoutes.post("/signin", async (req, res) => {
  try {
    const { username, password } = req.body;
    const { success } = signinBody.safeParse(req.body);
    if (!success) {
      console.log({ username, password, success, req: req.body });
      res.status(404).json({ message: "email or password is incorrect" });
      return;
    }

    const user = await User.findOne({ username });

    if (!user) {
      console.log("user");
      res.status(404).json({ message: "email or password is incorrect" });
      return;
    }
    const isValid = await bcrypt.compare(password, user.password);
    if (isValid) {
      const token = jwt.sign({ _id: user._id }, JWT_SECRET);
      res.json({ message: "logged in successfully", token });
      return;
    } else {
      res.status(404).json({ message: "email or password is incorrect" });
      return;
    }
  } catch (e) {
    return res.status(404).json({ message: e });
  }
});
userRoutes.get("/bulk", async (req, res) => {
  const filter = req?.query?.filter || "";

  try {
    const users = await User.find({ name: { $regex: filter } }, { name: 1 });

    res.json(users);
  } catch (e) {
    console.error(e);
    res.status(500).json({ message: "something went wrong" });
  }
});
