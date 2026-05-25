import { useEffect, useState } from "react";
import DressNavBar from "./DressNavBar";
import CustomerNavBar from "./customerNavBar";
import { useNavigate } from "react-router-dom";
import axiosClient from "../../utils/axiosClient";

export default function Tshirt() {
  const [location, setLocation] = useState([0, 0]); // Default to [lng, lat]
  const [Tshirt, setTshirt] = useState([]);
  const [loading, setLoading] = useState(true);
  const [categories, setCategories] = useState([]);

  const navigate = useNavigate();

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
      fetchTailor();
      console.log("The location is :", location);
    }
  }, [location]);

  const fetchTailor = async () => {
    try {
      console.log("Fetching tailors with location: ", location);

      const res = await axiosClient.post("/simpleAuth/getstoreCloth", {
        coordinates: location,
      });
      console.log("The data is :", res?.data);
      setCategories(res?.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    console.log("Fetched tailors: ", categories);
  }, [categories]);

  return (
    <div className="bg-gray-100 min-h-screen text-black">
      <CustomerNavBar />
      <DressNavBar />
      {loading ? (
        <div className="flex justify-center items-center h-screen">
          <span className="loading loading-infinity loading-8xl"></span>
        </div>
      ) : (
        <div className="max-w-7xl mx-auto px-6 py-10">
          <div className="grid grid-cols-4 gap-4">
            {categories.map((item) => (
              <button
                onClick={() =>
                  navigate("/tailorView", { state: { product: item } })
                }
                key={item._id}
                className="border border-white p-4 rounded-lg shadow cursor-pointer bg-white hover:shadow-lg transition"
              >
                <img
                  src={item.productImages[0]}
                  alt={item.productName}
                  className="w-full h-40 object-cover rounded"
                />

                <h2 className="text-lg mt-2 text-black">{item.productName}</h2>
                <p className="text-sm text-black">{item.category}</p>

                <p className="text-green-600 font-semibold">
                  ₹{item.productPrice}
                </p>

                <p className="text-sm text-black">
                  ⭐ {item.averageRating} ({item.totalRatings})
                </p>

                <p className="text-sm text-black">{item.shopName}</p>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
