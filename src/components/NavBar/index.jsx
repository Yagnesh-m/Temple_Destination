import {Link } from "react-router-dom"
import { useState } from "react"
import logo from "./logo.webp"
const NavBar = () => {
  const [open, setOpen] = useState(false)
 
  return (
    <nav className="fixed top-0 left-0 w-full bg-white shadow-md z-50">
      <div className="flex items-center p-4 justify-between  ">
        <img src={logo} alt="Temple Destination" className="h-20 w-20 mr-2 rounded" />
        <h1 className="text-3xl font-bold text-orange-600">
          
          <Link to="/">Temple Destination</Link>

        </h1>

        <div className="flex space-x-6 ml-10">
          <Link to="/" className="hover:text-orange-500 text-bold text-lg">Home</Link>
          <Link to="/search" className="hover:text-orange-500 text-bold text-lg">Search</Link>
          <Link to="/nearby" className="hover:text-orange-500 text-bold text-lg">Nearby</Link>
          <Link to="/about" className="hover:text-orange-500 text-bold text-lg">About</Link>
        </div>

        <div className="ml-auto relative">
          <button
            onClick={() => setOpen(!open)}
            className="bg-orange-500 text-white px-4 py-2 rounded w-40"
          >
            Login <span>&#x2304;</span>
          </button>

          {open && (
            <div className="absolute right-0 mt-2 w-40 bg-white shadow-lg rounded-lg overflow-hidden">
              
              <Link
                to="/login"
                className="block px-4 py-2 hover:bg-gray-100"
                onClick={() => setOpen(false)}
              >
                Login
              </Link>

              <Link
                to="/signup"
                className="block px-4 py-2 hover:bg-gray-100"
                onClick={() => setOpen(false)}
              >
                Sign Up
              </Link>

              <Link
                to="/signin"
                className="block px-4 py-2 hover:bg-gray-100"
                onClick={() => setOpen(false)}
              >
                Sign In
              </Link>

            </div>
          )}
        </div>

      </div>
    </nav>
  )
}
export default NavBar