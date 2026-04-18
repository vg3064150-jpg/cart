import React, { useState } from 'react'

const LoginPage = () => {
    const [data , setData] = useState({
        email : "",
        password  : "",
    })
    const [error, setError] = useState("")

    const handleLogin = (e) => {
        e.preventDefault();
        if(data.email== "" || data.password == "") {
           return setError("Please fill in all fields")
        }else{
            console.log("Email:", data.email)
            console.log("Password:", data.password)
            setData({
                email:"",
                password:""
            })
            setError("")
        }
    }

    const handleChange = (e) => {
        setData({...data, [e.target.name]: e.target.value})
        if (error) setError("") // Clear error when user starts typing
    }
  return (
    <div>
        <div className=' flex flex-col items-center justify-center h-screen'>
            <h1 className=' text-4xl font-bold mb-8'>Login Page</h1>
            <form type="submit" onSubmit={handleLogin}
            className=' w-full max-w-sm bg-white p-8 rounded shadow-md'>
                {error && <p className=' text-red-500 mb-4'>{error}</p>}
            <input
                type="email"
                name="email"
                placeholder="Enter your email"
                className="border-2 border-gray-300 rounded px-4 py-2 mb-4"
                value={data.email}
                onChange={handleChange}
            />
            <input
                type="password"
                name="password"
                placeholder="Enter your password"
                className="border-2 border-gray-300 rounded px-4 py-2 mb-4"
                value={data.password}
                onChange={handleChange}
            />
            <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded">
                Login
            </button>
            </form>
        </div>

    </div>
  )
}
