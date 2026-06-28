import React, { useState } from 'react'
import axios from 'axios'
import { Link } from "react-router-dom";


const Login = () => {

    const [data,setData] = useState({
                            name:'',
                            email:'',
                            password:'',
    })

    const sendRegister = async (e)=>{
                e.preventDefault()

        console.log(data)
        const result = await axios.post('http://localhost:3000/register',{data})
        setData({...data,name:'',email:'',password:''})
    }

    const nameChange = (e)=>{
        
        setData({...data,name:e.target.value})
    } 

    const emailChange = (e)=>{
        setData({...data,email:e.target.value})
    }

    const passwordChange = (e)=>{
        setData({...data,password:e.target.value})
    }


  return (
  <div className="min-h-screen flex items-center justify-center bg-gray-100">

    <form
      onSubmit={sendRegister}
      className="bg-white shadow-lg rounded-lg p-8 w-full max-w-md"
    >

      <h1 className="text-2xl font-bold text-center mb-6">
        Register
      </h1>

      <div className="mb-4">
        <label className="block font-medium text-gray-700 mb-2">
          Name
        </label>

        <input
          type="text"
          placeholder="Enter your Name"
          value={data.name}
          onChange={nameChange}
          className="w-full border border-gray-400 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <div className="mb-4">
        <label className="block font-medium text-gray-700 mb-2">
          Email
        </label>

        <input
          type="email"
          placeholder="Enter your Email"
          value={data.email}
          onChange={emailChange}
          className="w-full border border-gray-400 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <div className="mb-6">
        <label className="block font-medium text-gray-700 mb-2">
          Password
        </label>

        <input
          type="password"
          placeholder="Enter your Password"
          value={data.password}
          onChange={passwordChange}
          className="w-full border border-gray-400 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <button
        type="submit"
        className="w-full bg-blue-600 text-black py-2 rounded hover:bg-blue-700 transition"
      >
        Register
      </button>

      <Link
  to="/login"
  className="block w-full text-center  text-black py-2 rounded  transition"
>
  Login
</Link>

    </form>

  </div>
);
}

export default Login
