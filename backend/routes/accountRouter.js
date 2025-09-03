import { Router } from "express";
import { authMiddleware } from "../middleware/authMiddleware.js";
import { Account } from "../models/balanceModel.js";
import { User } from "../models/userModel.js";
import { startSession } from "mongoose";

export const accountRouter = Router();

accountRouter.get("/balance", authMiddleware, async (req, res) => {
  try {
    const { balance } = await Account.findOne({ userId: req._id });
    res.status(200).json({ balance });
  } catch (e) {
    console.error(e);
    res.status(200).json({ message: "something went wrong", e });
  }
});
accountRouter.post("/transfer", authMiddleware, async (req, res) => {
  const session = await startSession();
  await session.startTransaction();
  const { to, amount } = req.body;

  try {
    const { balance } = await Account.findOne({ userId: req._id }).session(
      session
    );

    if (amount > balance) {
      await session.abortTransaction();
      res.status(400).json({
        message: "transfer amount is less than the amount in the bank",
      });
    }
    const userExsist = await User.findOne({ _id: to }).session(session);
    if (!userExsist) {
      await session.abortTransaction();
      res.send(400).json({ message: "user does not exsist" });
    }

    await Account.findByIdAndUpdate(to, {
      $inc: {
        balance: amount,
      },
    }).session(session);
    const data = await Account.findByIdAndUpdate(req._id, {
      $inc: {
        balance: -amount,
      },
    }).session(session);
    await session.commitTransaction();
    res.status(200).json({ message: "money sent successfully" });
  } catch (e) {
    console.log(e);
    res.status(500).json({
      message: "something went wrong",
    });
  }
});
