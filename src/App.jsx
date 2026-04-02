import { BrowserRouter,Routes,Route } from "react-router-dom"

import SignUp from "./components/SignUp"
import Search from "./components/Search"
// import NearbyTemples from "./components/NearbyTemples"
import AboutUs from "./components/AboutUs"
import Login from "./components/Login"
// import TempleCardDetails from "./components/TempleCardDetails"
import Home from "./components/Home"
function App() {
  return (
  
      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/signup" element={<SignUp />} />
        <Route path="/search" element={<Search />} />
        <Route path="/nearby" element={<h1 className="text-3xl text-center mt-40 mb-6 font-bold bg-white p-4 rounded-lg shadow">Nearby Temples Coming Soon!</h1>} />
        {/* <Route path="/temples" element={<NearbyTemples />} /> */}
        <Route path="/about" element={<AboutUs />} />
        <Route path="/login" element={<Login />} />
        {/* <Route path="/temple/:id" element={<TempleCardDetails />} /> */}
      </Routes>

  )
}
export default App