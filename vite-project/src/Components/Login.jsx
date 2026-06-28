import React from 'react'
import { useState } from 'react'
import axios from 'axios'
import { useNavigate } from "react-router-dom";

const Login = () => {
    const navigate = useNavigate();

    const [data,setData] = useState({
        email:'',
        password:''
    })

    const sendData = async (e) => {
    e.preventDefault();

    try {
        const result = await axios.post(
            "http://localhost:3000/login",
            { data }
        );

        console.log(result.data);

        if (result.status === 200) {
            navigate("/todo");
        }

    } catch (error) {
        console.log(error);

        alert("Invalid Email or Password");
    }
};
    
    

    const nameChange = (e)=>{
        setData({...data,email:e.target.value})
    }

    const passwordChange = (e)=>{
        setData({...data,password:e.target.value})
    }

  return (
  <div className="min-h-screen flex justify-center items-center bg-gray-100">
    <form
      onSubmit={sendData}
      className="bg-white p-6 rounded-md shadow-md w-80"
    >
      <h2 className="text-2xl font-semibold text-center mb-6">
        Login
      </h2>

      <div className="mb-4">
        <label className="block mb-1 text-sm font-medium">
          Email
        </label>

        <input
          type="email"
          placeholder="Enter your Email"
          value={data.email}
          onChange={nameChange}
          className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:border-blue-500"
        />
      </div>

      <div className="mb-6">
        <label className="block mb-1 text-sm font-medium">
          Password
        </label>

        <input
          type="password"
          placeholder="Enter your Password"
          value={data.password}
          onChange={passwordChange}
          className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:border-blue-500"
        />
      </div>

      <button
        type="submit"
        className="w-full bg-black text-black py-2 rounded-md hover:bg-gray-800 transition"
      >
        Login
      </button>
    </form>
  </div>
);
}

export default Login
