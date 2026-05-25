import NavbarCustomer from "./customerNavBar";
import Page_1 from "../../assets/page-1-Back.png";
import Page_1_Hero from "../../assets/page1hero.png";
import Formal from "../../assets/Formal.png";
import Tshirt from "../../assets/CustomT-shirt.png";
import School from "../../assets/School.png";
import Women from "../../assets/Women.png";

import { useNavigate } from "react-router-dom";
import { MapPin, Search, ArrowRight } from "lucide-react";

export default function CustomerDashboard() {
  const navigate = useNavigate();

  return (
    <>
      <div className="w-full min-h-screen bg-[#F5F5F5]">
        <NavbarCustomer />
        <div className="min-h-screen bg-gradient-to-r from-amber-600 to-orange-700 p-4 md:p-8 flex flex-col items-center relative overflow-hidden">
          {/* Background Decorative Elements (Visual representation) */}
          <div className="absolute top-0 left-0 w-32 md:w-48 opacity-80">
            {/* Placeholder for veggies image on the left */}
          </div>
          <div className="absolute top-0 right-0 w-32 md:w-64 opacity-90">
            {/* Placeholder for sushi image on the right */}
          </div>

          {/* --- Section 1: Search & Location Bar --- */}
          <div className="w-full max-w-5xl flex flex-col md:flex-row gap-4 mt-12 z-10">
            {/* Location Selector */}
            <div className="flex-1 bg-white rounded-lg flex items-center px-4 py-3 shadow-md">
              <MapPin className="text-[#fc8019] mr-2" size={20} />
              <input
                type="text"
                placeholder="Enter your delivery location"
                className="flex-1 outline-none text-gray-700 font-medium"
              />
              <button className="text-gray-500">▼</button>
            </div>

            {/* Search Bar */}
            <div className="flex-[1.5] bg-white rounded-lg flex items-center px-4 py-3 shadow-md">
              <input
                type="text"
                placeholder="Search for Tailor Shops, item or more"
                className="flex-1 outline-none text-gray-700 font-medium"
              />
              <Search className="text-gray-400" size={20} />
            </div>
          </div>

          {/* --- Section 2: Service Cards --- */}
          <div className="w-full max-w-5xl grid grid-cols-1 md:grid-cols-2 gap-8 mt-16 z-10">
            {/* Card 1: Food Delivery */}
            <div className="bg-white rounded-3xl p-8 flex flex-col justify-between relative overflow-hidden h-80 shadow-2xl transition-transform hover:scale-[1.02]">
              <div>
                <h2 className="text-3xl font-black text-gray-800 uppercase leading-none">
                  Pegion Boy
                </h2>
                <p className="text-gray-500 font-semibold mt-1">
                  Pick And Drop
                </p>
                <div className="mt-4 inline-block bg-orange-50 text-[#fc8019] font-bold px-0 py-1 rounded">
                  UPTO 50% OFF On Your First Order
                </div>
              </div>

              <button className="bg-[#fc8019] text-white w-max px-6 py-3 rounded-xl font-bold flex items-center gap-2 hover:bg-orange-600 transition-colors">
                Explore <ArrowRight size={18} />
              </button>

              {/* Card Image (Right Bottom) */}
              <div className="absolute right-0 bottom-0 w-1/2">
                <img
                  src="/path-to-food-plate-image.png"
                  alt="Food Plate"
                  className="object-contain"
                />
              </div>
            </div>

            {/* Card 2: Instamart */}
            <div className="bg-white rounded-3xl p-8 flex flex-col justify-between relative overflow-hidden h-80 shadow-2xl transition-transform hover:scale-[1.02]">
              <div>
                <h2 className="text-3xl font-black text-gray-800 uppercase leading-none">
                  Tailer
                </h2>
                <p className="text-gray-500 font-semibold mt-1">
                  Stich cloth from Tailer
                </p>
                <div className="mt-4 inline-block bg-orange-50 text-[#fc8019] font-bold px-0 py-1 rounded">
                  UPTO 60% OFF
                </div>
              </div>

              <button className="bg-[#fc8019] text-white w-max px-6 py-3 rounded-xl font-bold flex items-center gap-2 hover:bg-orange-600 transition-colors">
                Explore <ArrowRight size={18} />
              </button>

              {/* Card Image (Right Bottom) */}
              <div className="absolute right-0 bottom-0 w-1/2">
                <img
                  src="/path-to-grocery-basket-image.png"
                  alt="Grocery Basket"
                  className="object-contain p-4"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Hero Section */}
        <div className="relative w-full h-[80vh] flex items-center justify-center overflow-hidden pt-15">
          {/* Pattern Background */}
          <img
            src={Page_1}
            alt="Background"
            className="absolute top- inset-0 w-full h-full object-cover p-2 "
          />

          {/* Center Card */}
          <div className="relative bg-[#EFE7DF] w-[90%] max-w-[1200px] h-[70vh] flex items-center justify-center shadow-lg  ">
            {/* Left Text */}
            <h1 className="absolute left-60 bottom-60 text-[80px] md:text-[120px] font-bold text-[#3b1d0f] tracking-widest z-10">
              DRIP
            </h1>

            {/* Right Text */}
            <h1 className="absolute right-60 bottom-60 text-[80px] md:text-[120px] font-bold text-[#3b1d0f] tracking-widest z-10">
              KITE
            </h1>

            {/* Model Image */}
            <img
              src={Page_1_Hero}
              alt="Model"
              className="absolute z-8 h-[90%] object-contain"
            />
          </div>
        </div>
      </div>

      {/* page 2 */}
      <div className="w-full bg-gray-100 py-2 px-8 md:px-28">
        {/* Top Tagline */}
        <p className="text-center text-sm md:text-base text-gray-700 font-bold mb-8">
          Every brand sells clothes — we tailor them for you. Direct from
          skilled tailors, made in your style.
        </p>

        {/* Section 1 */}
        <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
          {/* Image */}
          <div className="flex justify-center">
            <img
              src={Tshirt}
              alt="Custom Oversized T-Shirt"
              className="w-[350px] md:w-[420px] object-cover rounded-md"
            />
          </div>

          {/* Text */}
          <div>
            <h2 className="text-3xl md:text-4xl font-semibold mb-6 text-[#000000]">
              Custom Oversized T-Shirt
            </h2>

            <p className="text-gray-600 leading-relaxed text-sm md:text-base">
              Lorem Ipsum is simply dummy text of the printing and typesetting
              industry. Lorem Ipsum has been the industry's standard dummy text
              ever since the 1500s, when an unknown printer took a galley of
              type and scrambled it to make a type specimen book. It has
              survived not only five centuries, but also the leap into
              electronic typesetting, remaining essentially unchanged.
            </p>

            <button className="block mx-auto px-6 py-2 mt-2 border border-gray-800 text-gray-800 rounded-full hover:bg-gray-800 hover:text-white transition-all duration-300"
            onClick={()=>navigate("/DressDashBoard")}
            >
              Explore
            </button>
          </div>
        </div>

        {/* Section 2 */}
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Text */}
          <div>
            <h2 className="text-3xl md:text-4xl font-semibold mb-6">
              Personalized Formal Wear
            </h2>

            <p className="text-gray-600 leading-relaxed text-sm md:text-base">
              Lorem Ipsum is simply dummy text of the printing and typesetting
              industry. Lorem Ipsum has been the industry's standard dummy text
              ever since the 1500s, when an unknown printer took a galley of
              type and scrambled it to make a type specimen book. It has
              survived not only five centuries, but also the leap into
              electronic typesetting, remaining essentially unchanged.
            </p>
             <button className="block mx-auto px-6 py-2 mt-2 border border-gray-800 text-gray-800 rounded-full hover:bg-gray-800 hover:text-white transition-all duration-300">
              Explore
            </button>
          </div>

          {/* Image */}
          <div className="flex justify-center">
            <img
              src={Formal}
              alt="Personalized Formal Wear"
              className="w-[350px] md:w-[420px] object-cover rounded-md"
            />
          </div>
        </div>

        {/* Section 3 - Specialized Female Fashion */}
        <div
          className="w-full mt-2 py-20 px-6 md:px-16 flex justify-center items-center"
          style={{
            backgroundImage: `url(${Page_1})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <div className="max-w-6xl w-full grid md:grid-cols-2 items-center gap-10">
            {/* Images */}
            <div className="flex justify-center items-end">
              {/* School Girl */}
              <img
                src={School}
                alt="School Girl"
                className="w-[220px] md:w-[260px] object-cover shadow-xl z-10"
              />

              {/* Woman */}
              <img
                src={Women}
                alt="Woman"
                className="w-[220px] md:w-[260px] object-cover shadow-xl -ml-16 md:-ml-1"
              />
            </div>

            {/* Text Card */}
            <div className="bg-white p-10 md:p-12 shadow-xl">
              <h2 className="text-3xl md:text-4xl font-semibold mb-6 text-[#000000]">
                Specialized Female Fashion
              </h2>

              <p className="text-gray-600 leading-relaxed text-sm md:text-base">
                Lorem Ipsum is simply dummy text of the printing and typesetting
                industry. Lorem Ipsum has been the industry's standard dummy
                text ever since the 1500s, when an unknown printer took a galley
                of type and scrambled it to make a type specimen book. It has
                survived not only five centuries, but also the leap into
                electronic typesetting, remaining essentially unchanged.
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
