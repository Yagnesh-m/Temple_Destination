import { Link } from "react-router-dom"
const TempleCard = ({ temple }) => {
  return (
    <Link to={`/temple/${temple.id}`} className="bg-white rounded-lg shadow-md overflow-hidden flex justify-start items-center mb-6 flex-col p-4">  
    <div className="bg-white rounded-lg shadow-md overflow-hidden flex justify-start items-center mb-6 flex-col p-4">
      <div className="p-4">
            <h2 className="text-xl font-bold mb-2">{temple.name}</h2>
            <p className="text-yellow-600 text-xl font-bold text-center">{temple.location}</p>
        </div>
        <img src={temple.image} alt={temple.name} className="w-full h-54 object-contain" />
        
    </div>
    </Link>
  )
}
export default TempleCard