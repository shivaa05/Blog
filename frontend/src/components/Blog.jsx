import React from 'react'
import { assets} from '../assets/assets'
import { useNavigate } from 'react-router';
const Blog = ({ image, description, title, author, category, id }) => {
  const navigate = useNavigate();
  return (
    <div className="p-1 mb-8 min-h-96 rounded-lg border-[1px] w-[300px] shadow-[-7px_7px_10px_gray] hover:scale-105 duration-500" onClick={()=>navigate(`single/${id}`)}>
      <img
        src={image}
        alt=""
        className="h-48 w-full object-fit rounded-lg"
      />
      <div className="flex justify-between items-end">
        <div className="bg-neutral-950 text-teal-100 px-4 py-[2px] rounded-xl mt-2 inline-block">
          {category}
        </div>
        <div className="text-teal-900 mr-2 inline-block">
          {author}
        </div>
      </div>

      <div className="px-2 pt-4">
        <h2 className="tracking-tight font-semibold">{title}</h2>
        <p className="tracking-tighter line-clamp-3">
          {description}
        </p>
        <button className="mt-4 ml-2 mb-2 flex items-center gap-3 font-semibold cursor-pointer active:text-blue-800">
          Read more <img src={assets.arrow} className="h-3" alt="" />
        </button>
      </div>
    </div>
  );
}

export default Blog
