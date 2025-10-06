import React, {useState}  from "react";
import { assets, blog_data } from "../assets/assets";
import { useParams } from "react-router";
import {
  FaFacebookF,
  FaXTwitter,
  FaLinkedinIn,
  FaGoogle,
  FaTwitter,
} from "react-icons/fa6";
import { useEffect } from "react";
import axios from "axios";

const SinglePost = () => {
  const { id } = useParams();
  const [post, setPost] = useState("");
  const fetchPost = async () => {
    const p = await axios.get(`http://localhost:3000/blog/single/${id}`);
    setPost(p.data.data);
    console.log(p.data.data)
  }
  useEffect(() => {
    fetchPost();
  }, [])
  if (post === "") return (
   <h1>Loading</h1>
 )
  return (
    <div className="h-full">
      <div className="bg-gray-200 pt-22 h-2/3 flex items-center flex-col relative -z-20">
        <h1 className="w-1/2 mt-10 mx-auto text-center text-4xl font-bold">
          {post.title}
        </h1>
        <img
          src={post.author_img?post.author_img:assets.profile_icon}
          alt=""
          className="h-17 w-17 border-3 border-neutral-500 rounded-full mt-5 mb-1"
        />
        <div className="text-zinc-600 text-lg italic font-serif">
          {post.author}
        </div>
        <div className="w-1/2 border-5 border-white absolute top-3/4">
          <img src={post.image} alt="" className="object-contain" />
          <div className="mt-5"
            dangerouslySetInnerHTML={{ __html: post.description }}
          >
          </div>

          <div className="font-semibold mt-8 mb-3 text-lg">
            Share this article on social media.
          </div>
          <div className="flex mt-2 gap-3 mb-32">
            <button className="w-10 h-10 rounded-full flex justify-center items-center cursor-pointer shadow-[-1px_1px_5px_gray]">
              <FaFacebookF />
            </button>
            <button className="w-10 h-10 rounded-full flex justify-center items-center cursor-pointer shadow-[-1px_1px_5px_gray]">
              <FaTwitter />
            </button>
            <button className="w-10 h-10 rounded-full flex justify-center items-center cursor-pointer shadow-[-1px_1px_5px_gray]">
              <FaLinkedinIn />
            </button>
            <button className="w-10 h-10 rounded-full flex justify-center items-center cursor-pointer shadow-[-1px_1px_5px_gray]">
              <FaGoogle />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SinglePost;
