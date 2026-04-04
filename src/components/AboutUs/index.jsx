import NavBar from "../NavBar"
const AboutUs = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <NavBar />
      <div className="bg-white p-8 rounded-lg shadow-md max-w-2xl">
        <h1 className="text-3xl font-bold mb-4 text-blue-600">About Us</h1>
            <p className="text-gray-700 mb-4">
                Welcome to our Temple Destination website! We are passionate about connecting people with the rich cultural and spiritual heritage of temples around the world. Our mission is to provide a comprehensive platform where users can discover, explore, and learn about various temples, their history, architecture, and significance.
            </p>
            <p className="text-gray-700 mb-4">
                Our team is dedicated to curating accurate and up-to-date information about temples, including their locations, visiting hours, and special events. We believe that temples are not just places of worship but also centers of art, culture, and community. Through our website, we aim to foster a deeper appreciation for these sacred spaces and encourage people to embark on spiritual journeys.
            </p>
            <p className="text-gray-700">
                Thank you for visiting our website, and we hope you find it a valuable resource for your temple explorations!
            </p>
        </div>
    </div>
  )
}   
export default AboutUs