import React from 'react'
import { Link } from 'react-router-dom'

const NotFound = () => {
  return (
    <div
    className='min-h-screen flex flex-col items-center justify-center bg-gray-900 text-white '
    >
    <p className=' text-2x'l>404 - Page Not Found</p>
    <div>
    <Link to="/" className='text-sm hover:underline hover:text-gray-600' >Go to the Home Page</Link>
    </div>
    </div>
  )
}

export default NotFound