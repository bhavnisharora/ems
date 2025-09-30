import React from "react";
import Header from "./components/Header";
import CreateTask from "./components/CreateTask";
import AllTask from "./components/AllTask";

const AdminDashboard = () => {
  return (
    <div className="h-screen w-full p-10">
      <Header />
      <CreateTask />
      <AllTask />
    </div>
  );
};

export default AdminDashboard;
