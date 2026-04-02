import { createContext, useContext, useState, useEffect } from "react"

const AuthContext = createContext()

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)

  useEffect(() => {
    const stored = localStorage.getItem("user")
    if (stored) setUser(JSON.parse(stored))
  }, [])

  const signup = (data) => {
  localStorage.setItem("user", JSON.stringify(data))
  setUser(data)
}
  const login = (email, password) => {
    const stored = JSON.parse(localStorage.getItem("user"))

    if (stored?.email === email && stored?.password === password) {
      setUser(stored)
      return true
    }
    return false
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem("user")
  }

  return (
    <AuthContext.Provider value={{ user, signup, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)