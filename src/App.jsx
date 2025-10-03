import "./App.css";
import EmployeeDashboard from "./components/dashboard/EmployeeDashboard";
import Login from "./components/auth/Login";
import AdminDashboard from "./components/dashboard/AdminDashboard";
import { getLocalStorage, setLocalStorage } from "./utils/localStorage";
import { useContext, useEffect, useState } from "react";
import { AuthContext } from "./context/AuthProvider";
function App() {
  const [user, setUser] = useState(null);
  const authData = useContext(AuthContext);

  useEffect(()=>{
    if(authData){
      const loggedInUser = localStorage.getItem("loggedInUser");
      if(loggedInUser){
        setUser(loggedInUser.role);
      }
    }
  },[authData])

  const handleLogin = (email, password) => {
    if (email == "admin@me.com" && password == "123") {
      setUser("admin");
      localStorage.setItem("loggedInUser", JSON.stringify({role: "admin"}));
    } else if (authData &&
      authData.employees.find((e) => email == e.email && e.password == password)
    ) {
      setUser("employee");
      localStorage.setItem("loggedInUser", JSON.stringify({role: "employee"}));
    } else {
      alert("Invalid Credentials");
    }
  };

  return (
    <>
      {!user ? <Login handleLogin={handleLogin} /> : ""}
      {user == "admin" ? <AdminDashboard /> : <EmployeeDashboard />}
    </>
  );
}

export default App;
