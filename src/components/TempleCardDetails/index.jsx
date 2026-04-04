import { temples } from "../Data/templeData"
import { useParams } from "react-router-dom"

const TempleCardDetails = () => {
  const { id } = useParams()
  const temple = temples.find(t => t.id === parseInt(id))

  if (!temple) {
    return <h1 className="text-center text-red-500">Temple not found</h1>
  }

  return (
    <div className="min-h-screen bg-gray-100 py-8">

      
      <div className="max-w-7xl mx-auto grid grid-cols-4 gap-6 px-4">

        
        <div className="col-span-1 sticky top-20 h-fit bg-white rounded-xl shadow-md p-6 space-y-4">
          <h2 className="text-xl font-bold text-orange-600 border-b pb-2">
            Temple Info
          </h2>

          <p><span className="font-bold">Timings:</span> {temple.sidePanel.timings}</p>
          <p><span className="font-bold">Pooja:</span> {temple.sidePanel.pooja}</p>
          <p><span className="font-bold">Contact:</span> {temple.sidePanel.contact}</p>

          <div>
            <p className="font-bold mb-1">Amenities:</p>
            <ul className="list-disc space-y-1 text-gray-700 px-4">
              {temple.sidePanel.amenities.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </div>
        </div>

        
        <div className="col-span-3 bg-white rounded-xl shadow-md p-6">

          <h1 className="text-3xl font-bold text-center text-orange-600 mb-2">
            {temple.name}
          </h1>

          <p className="text-center text-yellow-600 font-bold mb-4">
            {temple.location}
          </p>

          <img
            src={temple.image}
            alt={temple.name}
            className="w-full h-[600px] object-cover rounded-lg"
          />

          <p className="mt-4 text-gray-700 leading-relaxed">
            {temple.description}
          </p>

          
          <div className="mt-6 space-y-4">

            <div>
              <h2 className="text-xl font-bold text-orange-600">Special Features</h2>
              <p className="text-gray-700">{temple.specialFeatures}</p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-orange-600">Alankar</h2>
              <p className="text-gray-700">{temple.alankar}</p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-orange-600">Architecture</h2>
              <p className="text-gray-700">{temple.architecture}</p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-orange-600">Festivals</h2>
              <p className="text-gray-700">{temple.festivals}</p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-orange-600">Prasadas</h2>
              <p className="text-gray-700">{temple.prasadhas}</p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-orange-600">Benefits</h2>
              <p className="text-gray-700">{temple.prayersBenefits}</p>
            </div>

          </div>

        </div>
      </div>
    </div>
  )
}

export default TempleCardDetails