import React, { useState } from "react";
import AdminSidebar from "../components/AdminSidebar";
import AdminNavbar from "../components/AdminNavbar";
import axios from "axios";
import { FaCloudUploadAlt } from "react-icons/fa";
import { IoMdCheckmarkCircleOutline } from "react-icons/io";
import { useNavigate } from "react-router";
import { useAuth0 } from "@auth0/auth0-react";
import toast, { Toaster } from "react-hot-toast";

const Admin = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("Lifestyle");
  const [image, setImage] = useState("");
  const navigate = useNavigate();
  const { isAuthenticated, user } = useAuth0();
  const [aiSearch, setAiSearch] = useState(false);
  const [loading, setLoading] = useState(false);

  const aiClickHandler = async () => {
    if(description==="") return
    setAiSearch(false);
    setLoading(true)
    const params = new URLSearchParams();
    params.append("idea", description);
    console.log("Request pending")
    const res = await axios.post("http://localhost:3000/blog/ai", params, {
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
    });
    setLoading(false)
    console.log(res.data);
    setDescription(res.data.content)
  };

  const submitHandler = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("title", title);
    formData.append("description", description);
    formData.append("category", category);
    formData.append("author", user.name);
    formData.append("image", image);
    const res = await axios.post(
      "http://localhost:3000/blog/create",
      formData,
      {
        headers: { "Content-Type": "multipart/form-data" },
      }
    );
    setCategory("");
    setImage("");
    setDescription("");
    setTitle("");
    toast("🟢 Blog Added Succesfully");
  };
  return (
    <>
      {isAuthenticated ? (
        <div className="h-full">
          <Toaster />
          <AdminNavbar />
          <div className="h-full flex">
            <AdminSidebar />
            <form
              action=""
              onSubmit={submitHandler}
              className=" h-full flex  gap-3 py-10 px-16"
            >
              <div>
                <div className="text-xl font-semibold tracking-wide mb-5">
                  Upload Thumbnail
                </div>
                <label htmlFor="upload" className="flex mb-2">
                  <div
                    alt=""
                    className={`h-22 w-44 mb-3 border-2 border-dashed ${
                      !image
                        ? "bg-zinc-20 text-zinc-700 border-zinc-400"
                        : "bg-green-300 border-green-700"
                    } flex justify-center items-center flex-col`}
                  >
                    {!image ? (
                      <>
                        <FaCloudUploadAlt className="text-4xl" />
                        <div className="font-bold tracking-wider">UPLOAD</div>
                      </>
                    ) : (
                      <>
                        <IoMdCheckmarkCircleOutline className="text-4xl" />
                        <div className="font-bold tracking-wider">UPLOADED</div>
                      </>
                    )}
                  </div>
                </label>
                <input
                  type="file"
                  hidden
                  id="upload"
                  required
                  onChange={(e) => setImage(e.target.files[0])}
                />

                <div className="text-xl font-semibold tracking-wide mb-5">
                  Blog Title
                </div>
                <input
                  type="text"
                  placeholder="Enter title.."
                  required
                  className="w-96 rounded-lg p-2 border-[1px] outline-none border-gray-600 mb-3"
                  name="title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                />
                <div className=" flex gap-14 mt-3 items-baseline overflow-auto h-56 ">
                  <select
                    name="category"
                    id="category"
                    className=" border-[1px] p-2 w-52 text-lg rounded-lg outline-none"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                  >
                    <option value="Lifestyle">Lifestyle</option>
                    <option value="Startup">Startup</option>
                    <option value="Technology">Technology</option>
                  </select>
                  <button
                    type="submit"
                    className="bg-black mt-3 text-white w-30 h-12 rounded-xl cursor-pointer"
                  >
                    Add
                  </button>
                </div>
              </div>

              <div className=" w-[550px] ml-12">
                <div className="text-xl font-semibold tracking-wide mb-5 flex justify-between items-center">
                  Blog Description
                  <button onClick={()=>setAiSearch(!aiSearch)} className="cursor-pointer ml-10 border-[2px] font-normal px-2 py-1 rounded-md text-base bg-neutral-900 text-white border-neutral-900">
                    Write with Ai
                  </button>
                </div>
                <div className="border-[1px] rounded-lg ">
                  {aiSearch && <div className="flex justify-between bg-zinc-600 text-white rounded-t-lg items-center ps-3">
                    <h1>Ai Mode Enabled</h1>
                    <div className="h-full bg-black py-2 px-8 rounded-tr-lg cursor-pointer" onClick={() => aiClickHandler()}>Write</div>
                  </div>}
                  {loading ? <h1 className="min-h-[420px] p-2">Loading...</h1> : <textarea
                    required
                    name="description"
                    rows={18}
                    className="outline-none inline resize-none w-full p-2 shrink-0 "
                    placeholder="write description..."
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                  ></textarea>}

                </div>

              </div>
            </form>
          </div>
        </div>
      ) : (
        navigate("/")
      )}
    </>
  );
};

export default Admin;
