import React from "react";
import { assets } from "../assets/assets";
import { useAuth0 } from "@auth0/auth0-react";

const AdminNavbar = () => {
  const { logout, user, isLoading } = useAuth0();
  return (
    <div className="flex px-20 py-3 justify-between border-b-2">
      <img src={assets.logo} alt="" />
      <div className="flex items-center gap-4">
        <div className="font-bold text-xl ">ADMIN PANEL</div>
        <img src={user.picture} alt="" className="h-10 w-10 rounded-full" />
        <button
          onClick={() =>
            logout({ logoutParams: { returnTo: window.location.origin } })
          }
        >
          Logout
        </button>
      </div>
    </div>
  );
};

export default AdminNavbar;
