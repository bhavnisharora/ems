import React from "react";
import Header from "./components/Header";
import TaskListNumbers from "./components/TaskListNumbers";
import TaskList from "../taskList/TaskList";
const EmployeeDashboard = () => {
  return (
    <div className="p-10 bg-[#1c1c1c] h-screen">
      <Header />
      <TaskListNumbers />
      <TaskList />
    </div>
  );
};

export default EmployeeDashboard;
