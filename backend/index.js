import express from "express";
import { connectToDb } from "./db.js";
import { routes as mainRoutes } from "./routes/index.js";
import cors from "cors";
connectToDb();
const app = express();
app.use(cors());
app.use(express.json());
app.use("/api/v1", mainRoutes);
app.get("/", (req, res) => {
  res.send("app working");
});
app.listen(3000, (req, res) => {
  console.log("app running on port 3000");
});
