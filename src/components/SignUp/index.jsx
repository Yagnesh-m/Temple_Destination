import { useState } from "react"
import { useAuth } from "../AuthContext"
import { useNavigate } from "react-router-dom"
const Signup = () => {
  const [form, setForm] = useState({ username:"", email:"", password:"" })
  const { signup } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()

    if (!form.email || !form.password) {
      alert("All fields required")
      return
    }

    signup(form)
    navigate("/login")
  }

  return (
    <div className="text-center bg-gray-200 min-h-screen flex items-center justify-center flex-col gap-6">
      <h1 className="font-bold text-3xl text-orange-600">Sign Up Form</h1>
    <form onSubmit={handleSubmit}  className="flex flex-col shadow-lg p-6 rounded bg-white gap-4">
      <input name="username" placeholder="Username"
      className="w-64 p-4 border rounded"
        onChange={(e)=>setForm({...form, username:e.target.value})}/>
      <input name="email" placeholder="Email"
        className="w-64 p-4 border rounded"
        onChange={(e)=>setForm({...form, email:e.target.value})}/>
      <input type="password" placeholder="Password"
        className="w-64 p-4 border rounded"
        onChange={(e)=>setForm({...form, password:e.target.value})}/>
      <button type="submit" className="w-64 p-4 bg-orange-500 text-white rounded hover:bg-orange-600">
        Signup
      </button>
    </form>
    </div>
  )
}
export default Signup