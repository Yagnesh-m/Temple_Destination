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
    <form onSubmit={handleSubmit}>
      <input name="username" placeholder="Username"
        onChange={(e)=>setForm({...form, username:e.target.value})}/>
      <input name="email" placeholder="Email"
        onChange={(e)=>setForm({...form, email:e.target.value})}/>
      <input type="password" placeholder="Password"
        onChange={(e)=>setForm({...form, password:e.target.value})}/>
      <button>Signup</button>
    </form>
  )
}
export default Signup