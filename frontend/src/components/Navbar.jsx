import React from 'react'
import {assets} from '../assets/assets'
import { Outlet, useNavigate } from 'react-router'
import { useAuth0 } from "@auth0/auth0-react";
const Navbar = () => {
  const navigate = useNavigate()
  const { isAuthenticated, loginWithRedirect } = useAuth0();
  console.log(isAuthenticated);
  return (
    <>
      <div className="flex px-20 pt-3 justify-between absolute w-full">
        <img src={assets.logo} alt="" />
        {isAuthenticated ? (
          <button
            className="cursor-pointer py-2 border-2 px-6 text-lg font-bold shadow-[-7px_4px_10px_gray] active:bg-neutral-700 active:text-amber-100 border-black rounded-2xl"
            onClick={() => navigate("/admin")}
          >
            Get Started
          </button>
        ) : (
          <button
            className="cursor-pointer py-2 border-2 px-6 text-lg font-bold shadow-[-7px_4px_10px_gray] active:bg-neutral-700 active:text-amber-100 border-black rounded-2xl"
            onClick={() => loginWithRedirect()}
          >
            Login
          </button>
        )}
      </div>
      <Outlet />
    </>
  );
}

export default Navbar
