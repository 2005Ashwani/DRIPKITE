import { useEffect, useState } from "react";
import axiosClient from "../../../utils/axiosClient";
import DressNavBar from "../DressNavBar";
import CustomerNavBar from "../customerNavBar";
import { useNavigate } from "react-router-dom";

export default function Tshirt() {
  const [Tshirt, setTshirt] = useState([]);
  const [loading, setLoading] = useState(false);
  const [location, setLocation] = useState([0, 0]); // Default to [lng, lat]
  

  const navigate = useNavigate();

  //Get location
  const getLocation = () => {
    navigator.geolocation.getCurrentPosition((position) => {
      const latitude = position.coords.latitude;
      const longitude = position.coords.longitude;

      //  FIXED ORDER
      setLocation([longitude, latitude]);
    });
  };

  useEffect(() => {
    getLocation();
  }, []);

  useEffect(() => {
    if (location[0] !== 0 && location[1] !== 0) {
      fetchTshirt();
    }
  }, [location]);

  const fetchTshirt = async () => {
    try {
      setLoading(true);

      const res = await axiosClient.post("/simpleAuth/Tshirt", {
        coordinates: location,
      });
      console.log(res?.data);

      //  FIX: access cloths array
      setTshirt(res?.data?.cloths || []);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  //  Auto API call on page load
  useEffect(() => {
    fetchTshirt();
    getLocation();
    console.log("Current location:", location);
  }, []);

    useEffect(() => {
    console.log("The location is :", loading);
  }, [loading]);


  return (
    <div className="bg-white min-h-screen">
      {" "}
      <CustomerNavBar />
      <DressNavBar />
      <div className="max-w-7xl mx-auto px-6 py-10 ">
        {/*  Loader */}
        {loading ? (
         <div className="flex justify-center items-center h-100">
            <div className="flex justify-center items-center h-screen">
              <span className="loading loading-infinity loading-8xl text-black"></span>
            </div>
          </div>
        ) : (
          /* Product Grid */
          <div className="text-black grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {Tshirt.map((item, index) => (
              <button
                onClick={() =>
                  navigate("/tailorView", { state: { product: item } })
                }
                key={index}
                className="bg-white rounded-xl shadow-sm hover:shadow-lg transition duration-300 overflow-hidden cursor-pointer"
              >
                {/* Image */}
                <div className="relative overflow-hidden">
                  <img
                    src={item.productImages?.[0]}
                    alt={item.productName}
                    className="w-full h-56 object-cover hover:scale-105 transition duration-300"
                  />

                  <span className="absolute top-2 left-2 bg-red-500 text-white text-xs px-2 py-1 rounded">
                    {item.offer}
                  </span>
                </div>

                {/* Content */}
                <div className="p-4">
                  <h2 className="text-md font-semibold text-gray-800">
                    {item.productName}
                  </h2>

                  <p className="text-sm text-gray-500 mt-1">{item.shopName}</p>

                  <div className="flex justify-between items-center mt-3">
                    <span className="flex items-center bg-green-600 text-white text-xs px-2 py-1 rounded">
                      ⭐ {item.averageRating}
                    </span>

                    <span className="text-xs text-gray-500">
                      {item.shopLocation}
                    </span>
                  </div>

                  <p className="text-lg font-bold text-gray-900 mt-3">
                    ₹{item.productPrice}
                  </p>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
