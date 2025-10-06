import mongoose from "mongoose";

const blogSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true,
  },
  description: {
    type: String,
    required: true,
    trim: true,
  },
  category: {
    type: String,
    required:true
  },
  author: {
    type: String,
  },
  image: {
    type: String,
    // required:true
  },
  author_img: {
    type:String
  },
  date: {
    type: Date,
    default:Date.now()
  },
});

const Blog = mongoose.model('Blog', blogSchema);
export default Blog;