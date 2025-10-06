import Blog from "../model/BlogModel.js";

export const test = async (req, res) => {
  return res.json({ success: true, message: "Post created successfully" });
};
