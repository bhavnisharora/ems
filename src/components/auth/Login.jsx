import React, { useState } from "react";

const Login = () => {

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  
  
  const submitHandler = (e) => {
    e.preventDefault();
    console.log("email is", email);
    console.log("password is", password);

    setEmail("");
    setPassword("");
  };
  return (
    <div className="flex h-screen w-screen justify-center items-center">
      <div className="border-2 border-emerald-600 p-20 rounded-xl">
        <form
          className="flex flex-col items-center justify-center"
          onSubmit={(e)=>{
            submitHandler(e)
          }}
        >
          <input
            required
            value={email}
            onChange={(e)=>setEmail(e.target.value)}
            type="email"
            className="border-2 border-emerald-600 rounded-full py-3 px-5 text-xl text-black bg-transparent outline-none placeholder:text-gray-400"
            placeholder="Enter your email"
          />
          <input
            required
            value={password}
            onChange={(e)=> setPassword(e.target.value) }
            type="password"
            className="mt-3 border-2 border-emerald-600 rounded-full py-3 px-5 text-xl text-black bg-transparent outline-none placeholder:text-gray-400"
            placeholder="enter an password"
          />
          <button className="border-none mt-5 bg-emerald-600 rounded-full py-3 px-5 text-xl text-white outline-none placeholder:text-white">
            Log in
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
