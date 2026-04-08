import NavBar from "../NavBar"
import Hero from "../Hero"
import AboutUs from "../AboutUs"
import Footer from "../Footer"
import {temples} from '../Data/templeData'
import TempleCard from "../TempleCard"
import LeftSidebar from "../LeftSidebar"

const Home = () => {
  

  return (
    <div className="min-h-screen flex flex-col  bg-gray-100">
      <NavBar />
      <Hero />
      
      <h1 className="text-3xl text-center mb-6 mt-6 bg-white p-4 rounded-lg shadow">Explore Temples</h1>
      <div className='px-6 grid grid-cols-1 md:grid-cols-4 gap-6 mt-8'>
        
        <div className="hidden md:block h-screen sticky top-60 ">
          <LeftSidebar />
        </div>
        <div className="md:col-span-3 grid grid-cols-1">
        {temples.slice(0, 9).map((temple) => (
          <TempleCard key={temple.id} temple={temple} />
        ))}
        </div>
      </div>
      <AboutUs />
      <Footer />  
      
    </div>
  )
}
export default Home