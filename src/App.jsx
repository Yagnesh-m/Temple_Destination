import { BrowserRouter,Routes,Route } from "react-router-dom"

import SignUp from "./components/SignUp"
import Search from "./components/Search"

import AboutUs from "./components/AboutUs"
import Login from "./components/Login"
import TempleCardDetails from "./components/TempleCardDetails"
import Home from "./components/Home"


function App() {
  return (
  
      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/signup" element={<SignUp />} />
        <Route path="/search" element={<Search />} />
        <Route path="/nearby" element={<Search />} />
        
        <Route path="/about" element={<AboutUs />} />
        <Route path="/login" element={<Login />} />
        <Route path="/temple/:id" element={<TempleCardDetails />} />
      </Routes>

  )
}
export default App