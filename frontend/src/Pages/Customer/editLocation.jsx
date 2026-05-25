import { useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";
import DressNavBar from "./DressNavBar";
import CustomerNavBar from "./customerNavBar";
import axiosClient from "../../utils/axiosClient";

export default function EditLocation() {
  const location = useLocation();
  const navigate = useNavigate();
  const data = location?.state?.location;

  const [formData, setFormData] = useState({
    _id: data?._id || "",
    fullName: data?.fullName || "",
    phoneNumber: data?.phoneNumber || "",
    alternateNumber: data?.alternateNumber || "",
    addressType: data?.addressType || "Home",
    addressLine1: data?.addressLine1 || "",
    addressLine2: data?.addressLine2 || "",
    landmark: data?.landmark || "",
    locality: data?.locality || "",
    district: data?.district || "",
    state: data?.state || "",
    pincode: data?.pincode || "",
    isDefault: data?.isDefault || false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log("Updated Data:", formData);
    try {
      await axiosClient.post("/simpleAuth/editSavedLocation", {
        formData: formData,
      });

      navigate("/savedLocation");
      

    } catch (error) {
      console.error("Error updating location:", error);
    }
  };

  return (
    <div className="bg-gray-100 min-h-screen text-black">
      <CustomerNavBar />
      <DressNavBar />

      <div className="max-w-3xl mx-auto mt-6 bg-white p-6 rounded-xl shadow-lg">
        <h1 className="text-2xl font-bold mb-6 text-center">
          Edit Delivery Address
        </h1>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Full Name */}
          <input
            type="text"
            name="fullName"
            value={formData.fullName}
            onChange={handleChange}
            placeholder="Full Name"
            className="w-full border p-3 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
          />

          {/* Phone Numbers */}
          <div className="grid grid-cols-2 gap-4">
            <input
              type="text"
              name="phoneNumber"
              value={formData.phoneNumber}
              onChange={handleChange}
              placeholder="Phone Number"
              className="border p-3 rounded-lg focus:ring-2 focus:ring-blue-500"
            />
            <input
              type="text"
              name="alternateNumber"
              value={formData.alternateNumber}
              onChange={handleChange}
              placeholder="Alternate Number"
              className="border p-3 rounded-lg focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Address Type */}
          <div className="flex gap-4">
            {["Home", "Work", "Other"].map((type) => (
              <button
                type="button"
                key={type}
                onClick={() => setFormData({ ...formData, addressType: type })}
                className={`px-4 py-2 rounded-full border ${
                  formData.addressType === type
                    ? "bg-blue-600 text-white"
                    : "bg-white"
                }`}
              >
                {type}
              </button>
            ))}
          </div>

          {/* Address Lines */}
          <input
            type="text"
            name="addressLine1"
            value={formData.addressLine1}
            onChange={handleChange}
            placeholder="Address Line 1"
            className="w-full border p-3 rounded-lg focus:ring-2 focus:ring-blue-500"
          />

          <input
            type="text"
            name="addressLine2"
            value={formData.addressLine2}
            onChange={handleChange}
            placeholder="Address Line 2"
            className="w-full border p-3 rounded-lg focus:ring-2 focus:ring-blue-500"
          />

          {/* Landmark */}
          <input
            type="text"
            name="landmark"
            value={formData.landmark}
            onChange={handleChange}
            placeholder="Landmark"
            className="w-full border p-3 rounded-lg focus:ring-2 focus:ring-blue-500"
          />

          {/* Locality + District */}
          <div className="grid grid-cols-2 gap-4">
            <input
              type="text"
              name="locality"
              value={formData.locality}
              onChange={handleChange}
              placeholder="Locality"
              className="border p-3 rounded-lg focus:ring-2 focus:ring-blue-500"
            />
            <input
              type="text"
              name="district"
              value={formData.district}
              onChange={handleChange}
              placeholder="District"
              className="border p-3 rounded-lg focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* State + Pincode */}
          <div className="grid grid-cols-2 gap-4">
            <input
              type="text"
              name="state"
              value={formData.state}
              onChange={handleChange}
              placeholder="State"
              className="border p-3 rounded-lg focus:ring-2 focus:ring-blue-500"
            />
            <input
              type="text"
              name="pincode"
              value={formData.pincode}
              onChange={handleChange}
              placeholder="Pincode"
              className="border p-3 rounded-lg focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Default Checkbox */}
          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              name="isDefault"
              checked={formData.isDefault}
              onChange={handleChange}
            />
            <label>Set as Default Address</label>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition"
          >
            Save Address
          </button>
        </form>
      </div>
    </div>
  );
}
