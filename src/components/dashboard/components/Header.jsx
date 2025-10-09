import React, { useState } from "react";

const Header = ({changeUser, data}) => {

  const username = data?.firstName ? data?.firstName: "Admin"

  const logout = () => {
    localStorage.removeItem("loggedInUser");
    changeUser();
  };

  return (
    <div className="flex items-end justify-between">
      <h1 className="text-2xl font-semibold">
        Hello <br />
        <span className="text-3xl font-semibold"> {username}👋 </span>
      </h1>
      <button
        onClick={logout}
        className="px-5 py-2 bg-red-600 text-white rounded-small text-lg font-medium cursor-pointer "
      >
        Log Out
      </button>
    </div>
  );
};

export default Header;
