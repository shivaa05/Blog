import React from "react";
import Navbar from "./components/Navbar";
import { Route, Routes } from "react-router";
import SinglePost from "./pages/SinglePost";
import Admin from "./pages/Admin";
import BlogList from "./pages/BlogList";

const App = () => {
  return (
    <div className="w-full h-screen">
      <Routes>
        <Route path="/" element={<Navbar />}>
          <Route path="/" element={<BlogList />} />
          <Route path="/single/:id" element={<SinglePost />} />
        </Route>
        <Route path="/admin" element={<Admin />} />
      </Routes>
    </div>
  );
};

export default App;
