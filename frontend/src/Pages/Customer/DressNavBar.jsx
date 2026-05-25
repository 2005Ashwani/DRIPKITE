import {
  Shirt,
  GraduationCap,
  Crown,
  ShoppingBag,
  PersonStanding,
  Expand,
} from "lucide-react";

import { useNavigate, useLocation } from "react-router-dom";

export default function DressNavBar() {
  const location = useLocation();

  const navigate = useNavigate();

  const categories = [
    { name: "Explore", icon: <Expand size={26} />, action: "/DressDashBoard" },
    { name: "T-Shirt", icon: <Shirt size={26} />, action: "/Tshirt" },
    {
      name: "Formal Wear",
      icon: <PersonStanding size={26} />,
      action: "/Formal",
    },
    {
      name: "Coat & Pant",
      icon: <ShoppingBag size={26} />,
      action: "/Coat_Pant",
    },
    { name: "Saree", icon: <Crown size={26} />, action: "/Saree" },
    { name: "Blouse", icon: <Shirt size={26} />, action: "/Blouse" },
    {
      name: "School Dress",
      icon: <GraduationCap size={26} />,
      action: "/School",
    },
    { name: "Kids Wear", icon: <Shirt size={26} />, action: "/Kids" },
    { name: "Ethnic Wear", icon: <Crown size={26} />, action: "/EthnicWear" },
    {
      name: "Winter Wear",
      icon: <ShoppingBag size={26} />,
      action: "/WinterWear",
    },
    {
      name: "Sports Wear",
      icon: <PersonStanding size={26} />,
      action: "/Sports",
    },
  ];

  return (
    <div className="w-full bg-white border-b sticky top-0 z-40">
      <div className="max-w-7xl mx-auto flex gap-6 overflow-x-auto px-6 py-3">
        {categories.map((item, index) => (
          <button
            key={index}
            onClick={() => navigate(item.action)}
            className={`cursor-pointer flex flex-col items-center px-3 py-2 rounded-lg transition-all duration-200 whitespace-nowrap
              ${
                location.pathname === item.action
                  ? "text-blue-600 border-b-2 border-blue-600"
                  : "text-gray-600 hover:text-black hover:bg-gray-100"
              }`}
          >
            {item.icon}

            <span className="text-sm font-medium mt-1">{item.name}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
