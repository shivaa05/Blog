import express from "express";
import dotenv from "dotenv";
import { connectDB } from "./config/db.js";
import blogRouter from "./routes/blogRoutes.js";
import cors from 'cors'

dotenv.config();
connectDB();
const app = express();
const PORT = process.env.PORT || 4000;
app.use(express.json())
app.use(express.urlencoded({ extended: true }));
app.use(cors({origin:"*"}))

app.get("/", (req, res) => {
  res.send("SERVER IS RUNNING");
});

app.use("/blog",blogRouter)

app.listen(PORT, () => {
  console.log(`Server is running on, http://localhost:${PORT}`);
});
