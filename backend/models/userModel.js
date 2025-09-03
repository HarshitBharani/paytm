import { Schema, model } from "mongoose";
const userSchema = new Schema({
  username: {
    type: String,
    unique: true,
  },
  password: {
    type: String,
    required: true,
    minLength: 6,
  },
  name: String,
});

export const User = model("User", userSchema);
