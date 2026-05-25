import { useLocation, useNavigate } from "react-router-dom";
import DressNavBar from "./DressNavBar";
import NavbarCustomer from "./customerNavBar";
import {
  House,
  Briefcase,
  MapPin,
  Navigation,
  Search,
  ChevronRight,
  Check,
  Pencil,
  Trash2,
} from "lucide-react";
import axiosClient from "../../utils/axiosClient";
import { useEffect, useState } from "react";

export default function SaveLocation() {
  const [savedLocations, setSavedLocations] = useState([]);
  const [selectedId, setSelectedId] = useState(null);

  const navigate = useNavigate();
  const location = useLocation();

  const data = location?.state?.cartItem;
  console.log("Data received in SaveLocation:", data);

  const itemDetails = location?.state?.item;
  console.log("Item Details received in SaveLocation:", itemDetails);

  useEffect(() => {
    if (data) {
      setSavedLocations(data);
    }
  }, [data]);

  // This is to pass the Selected Location details to the next page
  useEffect(() => {
    console.log("Selected ID :", selectedId);
  }, [selectedId]);

  const deleteLocation = async (locationId) => {
    try {
      await axiosClient.delete(`/simpleAuth/removeSavedLocation/${locationId}`);
      setSavedLocations((prev) => {
        const updated = prev.filter((loc) => loc._id !== locationId);
        // If deleted item was selected, auto-select first remaining
        if (selectedId === locationId) {
          setSelectedId(updated.length > 0 ? updated[0]._id : null);
        }
        return updated;
      });
    } catch (error) {
      console.error("Error deleting location:", error.response?.data || error);
    }
  };

  useEffect(() => {
    // console.log("Received location from navigation state:", location);
  }, []);

  const getTypeIcon = (type) => {
    switch (type?.toLowerCase()) {
      case "work":
        return <Briefcase size={20} className="text-blue-600" />;
      case "other":
        return <MapPin size={20} className="text-blue-600" />;
      default:
        return <House size={20} className="text-blue-600" />;
    }
  };

  const getTypeBadgeLabel = (type) => {
    if (!type) return "Home";
    return type.charAt(0).toUpperCase() + type.slice(1).toLowerCase();
  };

  return (
    <div className="min-h-screen bg-white text-black">
      <NavbarCustomer />
      <DressNavBar />

      <div className="min-h-screen bg-[#f1f3f6] px-4 py-4">
        {/* Search Bar */}
        <div className="flex items-center gap-3 bg-white rounded-xl border border-gray-200 px-4 py-3 mb-3">
          <Search size={18} className="text-blue-600 shrink-0" />
          <input
            placeholder="Search delivery location"
            className="flex-1 text-sm bg-transparent outline-none text-gray-800 placeholder-gray-400"
          />
        </div>

        {/* Use Current Location */}
        <button className="w-full flex items-center gap-3 bg-white rounded-xl border border-gray-200 px-4 py-3 mb-3 hover:bg-blue-50 transition-colors">
          <div className="w-9 h-9 rounded-full bg-blue-50 flex items-center justify-center shrink-0">
            <Navigation size={17} className="text-blue-600" />
          </div>
          <div className="text-left">
            <p className="text-sm font-medium text-blue-600">
              Use my current location
            </p>
            <span className="text-xs text-gray-400">
              Enable GPS for auto-detection
            </span>
          </div>
          <ChevronRight size={16} className="text-blue-600 ml-auto" />
        </button>

        {/* Section Header */}
        <div className="flex items-center justify-between px-1 mb-3">
          <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
            Saved Addresses
          </span>
          <button
            onClick={() => navigate("/ChangeLocation")}
            className="flex items-center gap-1 text-sm font-medium text-blue-600 hover:underline"
          >
            <span className="text-lg leading-none">+</span> Add New Address
          </button>
        </div>

        {/* Address Cards */}
        {savedLocations.length === 0 ? (
          <div className="bg-white rounded-xl border border-gray-200 px-6 py-10 text-center text-gray-400 text-sm">
            No saved addresses yet. Add one to get started.
          </div>
        ) : (
          savedLocations.map((location) => {
            const isSelected = selectedId === location._id;
            return (
              <div
                key={location._id}
                onClick={() => setSelectedId(location._id)}
                className={`bg-white rounded-xl mb-3 px-4 py-4 cursor-pointer transition-all relative ${
                  isSelected
                    ? "border-[1.5px] border-blue-600"
                    : "border border-gray-200 hover:border-blue-400"
                }`}
              >
                <div className="flex items-start gap-3">
                  {/* Radio */}
                  <div
                    className={`mt-1 w-[18px] h-[18px] rounded-full border-2 flex items-center justify-center shrink-0 transition-colors ${
                      isSelected ? "border-blue-600" : "border-gray-300"
                    }`}
                  >
                    {isSelected && (
                      <div className="w-2 h-2 rounded-full bg-blue-600" />
                    )}
                  </div>

                  {/* Type Icon */}
                  <div className="w-9 h-9 rounded-lg bg-blue-50 flex items-center justify-center shrink-0">
                    {getTypeIcon(location?.addressType)}
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap mb-1">
                      <span className="text-[15px] font-medium text-gray-900">
                        {location.fullName}
                      </span>
                      <span className="text-[10px] font-semibold bg-blue-50 text-blue-600 px-2 py-0.5 rounded-full uppercase tracking-wide">
                        {getTypeBadgeLabel(location?.addressType)}
                      </span>
                      {isSelected && (
                        <span className="flex items-center gap-1 text-[10px] font-semibold bg-green-50 text-green-600 px-2 py-0.5 rounded-full">
                          <Check size={9} strokeWidth={3} />
                          Delivering here
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-gray-500 leading-relaxed">
                      {location?.addressLine1}
                    </p>
                    <p className="text-xs text-gray-400 mt-0.5">
                      {location?.pincode}
                      {location?.phone && ` · ${location.phone}`}
                    </p>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-2 mt-4 pt-3 border-t border-gray-100">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      navigate("/editLocation", { state: { location } });
                    }}
                    className="flex items-center gap-1.5 text-xs font-medium text-blue-600 border border-blue-200 px-3 py-1.5 rounded hover:bg-blue-50 transition-colors"
                  >
                    <Pencil size={12} /> Edit
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      deleteLocation(location._id);
                    }}
                    className="flex items-center gap-1.5 text-xs font-medium text-gray-600 border border-gray-200 px-3 py-1.5 rounded hover:text-red-500 hover:border-red-300 hover:bg-red-50 transition-colors"
                  >
                    <Trash2 size={12} /> Remove
                  </button>
                </div>

                {/* More button */}
                <button
                  onClick={(e) => e.stopPropagation()}
                  className="absolute top-3 right-3 text-gray-400 hover:bg-gray-100 rounded px-1.5 py-0.5 text-lg leading-none"
                >
                  ···
                </button>
              </div>
            );
          })
        )}

        {/* Deliver CTA */}
        {savedLocations.length > 0 && (
          <button
            className="w-full bg-[#fb641b] hover:bg-[#e65c16] text-white font-medium text-sm py-3.5 rounded-lg mt-1 transition-colors tracking-wide"
            onClick={() =>
              navigate("/customerRazorpay", {
                state: {
                  deliveryLocation: savedLocations.find(
                    (loc) => loc._id === selectedId,
                  ),
                  item: itemDetails,
                },
              })
            }
          >
            Deliver to this Address
          </button>
        )}
      </div>
    </div>
  );
}
