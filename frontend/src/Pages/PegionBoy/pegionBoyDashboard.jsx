import NavbarPegionBoy from "./NavBar";
import deliveryBoy from "../../assets/deliveryBoy.jpg";
import Auto from "../../assets/auto-rickshaw.svg";
import { Truck, Bird, ArrowBigRight } from "lucide-react";
import { useSelector } from "react-redux";
import { useEffect, useState } from "react";

export default function PegionBoyDashboard() {
  const { user } = useSelector((state) => state.simpleAuth);

    const [location, setLocation] = useState(null);
  const [startRide, setStartRide] = useState(false);

  useEffect(() => {
    console.log("Start Ride state in Login:", startRide);
  });

  console.log("PegionBoyDashboard.jsx - User from Redux:", user);

  const handleGPS = () => {

       if (!navigator.geolocation) {
      alert("Geolocation not supported");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const lat = position.coords.latitude;
        const lng = position.coords.longitude;

        setLocation({ lat, lng });

        console.log("Latitude:", lat);
        console.log("Longitude:", lng);
      },
      (error) => {
        console.error(error.message);
      }
    );
      

    setStartRide(true);
  };

  return (
    <div
      className="min-h-screen bg-cover bg-center relative"
      style={{ backgroundImage: `url(${deliveryBoy})` }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm"></div>

      {/* Navbar */}
      <div className="relative z-10">
        <NavbarPegionBoy />
      </div>

      {startRide ? (
        <div className="relative  text-white p-5 mt-5 flex gap-20 h-[70vh]">
          {/* //left  */}
          <div className="bg-[rgba(54,59,65,0.3)] backdrop-blur-md p-6 w-1/2 rounded-xl shadow-lg">
            {/* Heading */}
            <h1 className="text-xl font-semibold mb-6 text-white text-center">
              Ashwani ki Aaj Kamai :
              <span className="text-green-400 ml-2">₹1200</span>
            </h1>

            {/* Ride Info Card */}
            <div className="flex items-center justify-between bg-gray-400/20 p-4 rounded-lg">
              {/* Route */}
              <div className="flex items-center gap-3 text-lg font-semibold">
                <span className="text-yellow-300">Meerut</span>
                <ArrowBigRight size={24} className="text-white" />
                <span className="text-green-400">Delhi</span>
              </div>

              {/* Buttons */}
              <div className="flex gap-3">
                <button className="px-4 py-2 bg-green-500 rounded-lg hover:bg-green-600 transition">
                  Accept
                </button>

                <button className="px-4 py-2 bg-red-500 rounded-lg hover:bg-red-600 transition">
                  Reject
                </button>
              </div>
            </div>
          </div>

          {/* Right */}
          <div className="w-1/2 bg-[rgba(54,59,65,0.3)] p-6">
            {/* // Vechile Image */}

            <img
              src={Auto}
              alt="Vehicle"
              className="w-100 h-100 object-cover rounded-lg"
            />
          </div>
        </div>
      ) : (
        <div className="relative z-10 flex items-center justify-center h-[80vh]">
          <div className="bg-white/10 backdrop-blur-xl p-10 rounded-3xl shadow-2xl text-white text-center border border-white/20 overflow-hidden">
            <div className="flex justify-center mb-4">
              <Truck size={40} className="text-orange-400 animate-truckMove" />
            </div>

            <h1 className="text-4xl font-bold mb-4">Welcome, PigeonBoy</h1>

            <p className="text-lg opacity-80">
              Track your rides, earnings & notifications in one place.
            </p>

            <button
              className="px-6 py-3 bg-gradient-to-r from-amber-600 to-orange-700 text-white rounded-full hover:scale-105 hover:shadow-xl transition-all duration-300 mt-5 cursor-pointer gap-2"
              onClick={() => handleGPS()}
            >
              <Bird className="pl-1" /> Drive
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
