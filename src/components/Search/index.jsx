import { useState } from "react"
import { temples } from "../Data/templeData"
import TempleCard from "../TempleCard"
import NavBar from "../NavBar"

const SearchPage = () => {
  const [search, setSearch] = useState("")

  const filteredTemples = temples.filter((temple) => {
    const query = search.toLowerCase()

    return (
      temple.name.toLowerCase().includes(query) ||
      temple.location.toLowerCase().includes(query) ||
      temple.tags.some(tag => tag.toLowerCase().includes(query))
    )
  })

  return (
    <div className="min-h-screen bg-gray-100">
      <NavBar />

      <h1 className="text-3xl text-center mt-40 mb-6 font-bold bg-white p-4 rounded-lg shadow">
        Search Temples
      </h1>

      
      <div className="flex justify-center mb-6 sticky top-40">
        <input
          type="text"
          placeholder="Search temples..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full max-w-md px-4 py-2 border rounded-lg focus:ring-2 focus:ring-orange-400"
        />
      </div>

    
      <div className="px-6 grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredTemples.length > 0 ? (
          filteredTemples.map((temple) => (
            <TempleCard key={temple.id} temple={temple} />
          ))
        ) : (
          <p className="text-center col-span-full text-gray-500">
            No temples found
          </p>
        )}
      </div>

    </div>
  )
}

export default SearchPage