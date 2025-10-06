import express from "express";
import multer from "multer";
import { addBlog, findSingleBlog, showAllBlog } from "../controllers/blogController.js";
import { aiCall } from "../controllers/Ai.js";

const blogRouter = express.Router();

// Store file in memory
const storage = multer.memoryStorage();
const upload = multer({ storage });

// Route with single file upload
blogRouter.post("/create", upload.single("image"), addBlog);
blogRouter.get("/show", showAllBlog);
blogRouter.post("/ai", aiCall);
blogRouter.get("/single/:id", findSingleBlog);

export default blogRouter;
