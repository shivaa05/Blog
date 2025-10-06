import Blog from "../model/BlogModel.js";
import cloudinary from "../config/cloudinary.js";

export const addBlog = async (req, res) => {
  try {
    const { title, description, category, author } = req.body;

    if (!title || !description || !category || !req.file) {
      return res.status(400).json({
        success: false,
        message: "Title, description, category and image are required",
      });
    }
    
    const result = await cloudinary.uploader.upload_stream(
      {
        folder: `blogs/${category}`,
        resource_type: "image",
      },
      async (error, result) => {
        if (error) {
          console.error("Cloudinary upload error:", error);
          return res
            .status(500)
            .json({ success: false, message: "Image upload failed" });
        }

        const createdPost = await Blog.create({
          title,
          description,
          category,
          author,
          image: result.secure_url,
        });

        return res.status(201).json({
          success: true,
          message: "Blog created successfully",
          post: createdPost,
        });
      }
    );

    result.end(req.file.buffer);
  } catch (err) {
    console.error("Error creating blog:", err);
    return res
      .status(500)
      .json({ success: false, message: "Server error", error: err.message });
  }
};

export const showAllBlog = async (req, res) => {
  try {
    const blogs = await Blog.find({});
    return res.status(201).json({message:"Blogs fetched Successfully",success:true,blogs})
  } catch (error) {
    return res.status(500).json({success:false,message:error.message})
  }
}

export const findSingleBlog = async (req, res) => {
  try {
    const { id } = req.params;
    console.log("object")
    if (!id) {
      return res.json({success: false, message: "blog not found"})
    }
    const singleBlog = await Blog.findById(id);
    console.log(singleBlog)
    return res.json({ success: true, data: singleBlog });
  } catch (error) {
     return res.json({ success: false, message: error.message });
  }
}