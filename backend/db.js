import mongoose from "mongoose";
export const connectToDb = async () => {
  try {
    await mongoose.connect(
      "mongodb+srv://harshit:9CiUuS7IcXJZRG0P@cluster0.avaua6m.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0"
    );
    console.log("connection successful");
  } catch (e) {
    console.error(e);
  }
};
