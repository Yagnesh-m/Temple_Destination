import { useState } from "react"
import { useAuth } from "../AuthContext"
import { useNavigate } from "react-router-dom"
const Login = () => {
  const [email,setEmail]=useState("")
  const [password,setPassword]=useState("")
  const { login } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = (e)=>{
    e.preventDefault()

    if(!email || !password){
      alert("Enter credentials")
      return
    }

    const success = login(email,password)

    if(success){
      navigate("/")
    }else{
      alert("Invalid login")
    }
  }

  return (
    <div className="min-h-screen bg-gray-100">
      

      <div className="flex justify-center items-center h-screen">
        <form
          onSubmit={handleSubmit}
          className="bg-white p-8 rounded-lg shadow-md w-96"
        >
          <h2 className="text-2xl font-bold mb-6 text-center">Login</h2>

          <input
            type="email"
            placeholder="Email"
            className="w-full p-2 mb-4 border rounded"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            className="w-full p-2 mb-4 border rounded"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button className="w-full bg-orange-500 text-white py-2 rounded">
            Login
          </button>
        </form>
      </div>
    </div>
  )
}
export default Login