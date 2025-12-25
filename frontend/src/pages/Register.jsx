import axios from 'axios'
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { FaEye, FaEyeSlash } from 'react-icons/fa'

const Register = ({setUser}) => {
    const [formData, setFormData] =useState({
        username: "",
        email:  "",
        password: "",
    })
    const [error, setError] = useState("") 
     const [showPassword, setShowPassword] = useState(false);
    const navigate = useNavigate()

    const handleChange = (e) => {

        setFormData({...formData, [e.target.name]: e.target.value})
    }

    const handleSubmit = async(e) => {
        e.preventDefault();

        try{
            const res = await axios.post("/api/users/register", formData);
            localStorage.setItem("token", res.data.token);
            setUser(res.data)
            navigate("/")
        }catch (err) {
            setError(error.response?.data?.message || "Login Failed")
        }

    }
  return (
    <div className='min-h-screen flex items-center justify-center ng-gray-100'>
        <div className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md broder border-gray-200]">
            <h2 className='text-2xl font-bold mb-6 text-center text-gray-800'>
                Register
            </h2>
            {error && <p className='text-red-500 mb-4 text-sm'>{error}</p>}

            <form onSubmit={handleSubmit}>
                 <div className='mb-4'>
               <label className='block text-gray-600 text-sm font-medium mb-1'>Username:</label>
                <input
                 type="username" 
                 name='username'
                 value={formData.username}
                 onChange={handleChange}
                 required
                 placeholder='Enter your username'
                 autoComplete='off'
                className='w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-200 outline-none focus:border-blue-200'
                />
              </div>


             <div className='mb-4'>
               <label className='block text-gray-600 text-sm font-medium mb-1'>Email:</label>
                <input
                 type="email" 
                 name='email'
                 value={formData.email}
                 onChange={handleChange}
                 required
                 placeholder='Enter your email'
                 autoComplete='off'
                className='w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-200 outline-none focus:border-blue-200'
                />
              </div>

               <div className='mb-6'>
               <label className='block text-gray-600 text-sm font-medium mb-1'>Password:</label>
               <div className='relative'>
             <input
                name='password'
                type={showPassword ? "text" : "password"} 
                 value={formData.password}
                 onChange={handleChange}
                 placeholder='Enter password'
                 required
                className='w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-200 outline-none focus:border-blue-200'
                />

                <button
                 type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
                >
                    {showPassword ? <FaEyeSlash /> : <FaEye />}
                </button>
               </div>
              
              </div>
               
               <button className='w-full bg-blue-500 text-white p-3 rounded-md hover:bg-blue-600 font-medium cursor-pointer'>Register</button>
            </form>
        </div>
       
    </div>
  )
}

export default Register