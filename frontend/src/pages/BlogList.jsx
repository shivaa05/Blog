import React, { useState } from 'react'
// import { assets, blog_data } from '../assets/assets'
import Blog from '../components//Blog'
import { useEffect } from 'react';
import axios from 'axios';
const BlogList = () => {

  const [blogData, setBlogData] = useState([]);
  const [category, setCategory] = useState("All");
  let blog = [];
  const fetch = async () => {
    blog = await axios.get("http://localhost:3000/blog/show");
    setBlogData(blog.data.blogs)
    console.log(blogData)
  }
  useEffect(() => {
    fetch()
  },[])
  return (
    <div className="pt-16 mb-32">
      <h1 className="w-full text-center text-5xl font-bold mt-5">
        Latest Blogs
      </h1>
      <p className="w-1/2 mx-auto text-center mt-8 text-lg text-zinc-700">
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Fugiat,
        molestias. Harum dolores facere et? Esse iste, repellendus incidunt
        asperiores sunt ab ut.{" "}
      </p>

      <form className="flex border-[1px] border-black h-12 w-1/3 mx-auto rounded-full mt-8 shadow-[-4px_4px_8px_gray]">
        <input
          type="text"
          placeholder="Enter your email"
          className="w-full outline-none text-lg px-4"
        />
        <button className="w-32 px-5 text-lg bg-neutral-900 rounded-r-full text-white">
          Subscribe
        </button>
      </form>
      <center className="w-full mx-auto mt-8">
        <button
          className={`rounded-lg px-3 cursor-pointer ${
            category == "All" && "bg-black text-white"
          }`}
          onClick={() => setCategory("All")}
        >
          All
        </button>
        <button
          className={`px-3 rounded-lg cursor-pointer ${
            category == "Technology" && "bg-black text-white"
          }`}
          onClick={() => setCategory("Technology")}
        >
          Technology
        </button>
        <button
          className={`px-3 rounded-lg cursor-pointer ${
            category == "Startup" && "bg-black text-white"
          }`}
          onClick={() => setCategory("Startup")}
        >
          Startup
        </button>
        <button
          className={`px-3 rounded-lg cursor-pointer ${
            category == "Lifestyle" && "bg-black text-white"
          }`}
          onClick={() => setCategory("Lifestyle")}
        >
          Lifestyle
        </button>
      </center>
      <div className="flex flex-wrap  px-24 mt-8 gap-10 ">
        {blogData
          .filter((item) =>
            category == "All" ? true : category == item.category
          )
          .map((item, index) => {
            return (
              <Blog
                key={index}
                image={item.image}
                description={item.description}
                title={item.title}
                author={item.author}
                category={item.category}
                id={item._id}
              />
            );
          })}
      </div>
    </div>
  );
}

export default BlogList
