import { useDispatch, useSelector } from "react-redux";
import { logoutUser } from "../../slice/authSimpleSlice";
import { useState } from "react";

import { Home, Bell, Wallet, User, Truck, ShoppingCart,ClockArrowDown  } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function NavbarCustomer() {
  const { count } = useSelector((state) => state.cart);

  const navigate = useNavigate();

  const dispatch = useDispatch();
  const { loading } = useSelector((state) => state.simpleAuth);

  const [openProfile, setOpenProfile] = useState(false);

  // logout
  const handleLogout = async () => {
    try {
      console.log("Attempting to logout...");

      const response = await dispatch(logoutUser());

      console.log("Logout successful", response);
    } catch (error) {
      console.error("Logout Error:", error);
    }
  };

  // loading state
  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <span className="loading loading-infinity loading-8xl"></span>
      </div>
    );
  }

  return (
    <>
      {/* // Hamber Menu */}
      <div className="navbar bg-base-100 shadow-sm hamburger-menu bg-gradient-to-r from-amber-600 to-orange-700 ">
        <div className="navbar-start">
          <div className="dropdown ">
            <div
              tabIndex={0}
              role="button"
              className="btn btn-ghost btn-circle bg-gradient-to-r from-amber-600 to-orange-700  hover:bg-white/20 hover:border-white/20 transition"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-20 "
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h16M4 18h7"
                />{" "}
              </svg>
            </div>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content rounded-box z-10 mt-3 w-52 p-2 shadow-lg bg-gradient-to-r from-amber-600 to-orange-700 text-blue-100"
            >
              <li>
                <button
                  onClick={() => navigate("/customerDashboard")}
                  className="hover:bg-white/20 rounded-lg"
                >
                  Home
                </button>
              </li>

              <li>
                <button

                  onClick={() => navigate("/Orders")}
                  className="hover:bg-white/20 rounded-lg cursor-pointer"
                >
                  Orders
                </button>
              </li>

              <li>
                <button className="hover:bg-white/20 rounded-lg">
                  Profile
                </button>
              </li>
            </ul>
          </div>
        </div>
        <div className="navbar-center">
          <a className="btn btn-ghost text-xl">DRIPKITE</a>
        </div>
        <div className="navbar-end pr-2">
          <button className="btn btn-ghost btn-circle hover:bg-white/20 hover:border-white/20 transition">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </button>
          <button
            className="btn btn-ghost btn-circle  hover:bg-white/20 hover:border-white/20 transition"
            onClick={() => navigate("/customerNotification")}
          >
            <div className="indicator">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
                />{" "}
              </svg>
              <span className="badge badge-xs badge-primary indicator-item"></span>
            </div>
          </button>
        </div>
      </div>

      <div className="navbar bg-gradient-to-r from-amber-600 to-orange-700 shadow-lg text-white px-6 navbar-search ">
        {/* Left Section */}
        <div className="flex-1 flex items-center gap-8">
          {/* Logo */}
          <span className="text-2xl font-bold tracking-wide flex items-center gap-2">
            {/* <Truck size={26} /> */}
            <span className="bg-gradient-to-r from-white to-orange-200 bg-clip-text text-transparent">
              DRIPKITE
            </span>
          </span>

          {/* Search */}
          <input
            type="text"
            placeholder="Search Your Cloth..."
            className="bg-white/20 backdrop-blur-md text-white placeholder:text-white/70
          rounded-xl px-4 py-2 w-64
          focus:outline-none focus:ring-2 focus:ring-white/70
          transition-all duration-300 hover:bg-white/30"
          />
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-4">
          {/* Home */}
          <button
            onClick={() => navigate("/customerDashboard")}
            className="flex items-center gap-2 px-3 py-2 hover:bg-white/20 rounded-xl transition cursor-pointer"
          >
            <Home size={18} />
            Home
          </button>

          {/* Payments */}
          <button
            className="flex items-center gap-2 px-3 py-2 hover:bg-white/20 rounded-xl transition cursor-pointer"
            onClick={() => navigate("/Orders")}
          >
            <ClockArrowDown  size={18} />
            Orders
          </button>

          {/* Notification */}
          <button
            className="p-2 hover:bg-white/20 rounded-full transition"
            onClick={() => navigate("/customerNotification")}
          >
            <Bell size={20} />
          </button>

          {/* cart */}
          <button
            onClick={() => navigate("/Cart")}
            className="relative flex items-center justify-center p-2 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md transition-all duration-200 shadow-sm hover:shadow-md"
          >
            <ShoppingCart size={22} className="text-white" />

            {/* Badge */}
            {count > 0 && (
              <span className="absolute -top-1 -right-1 bg-white text-gray-800 text-[10px] font-bold px-1.5 py-0.5 rounded-full shadow-md animate-bounce">
                {count}
              </span>
            )}
          </button>

          {/* Profile Dropdown */}
          <div className="relative">
            <button
              onClick={() => setOpenProfile(!openProfile)}
              className="flex items-center gap-2  px-3 py-2 rounded-xl hover:bg-white/30 transition cursor-pointer"
            >
              <User size={18} />
              Profile
            </button>

            {openProfile && (
              <ul className="absolute right-0 mt-2 bg-gradient-to-r from-amber-600 to-orange-700 shadow-lgtext-gray-700 rounded-lg shadow-lg overflow-hidden ">
                <li>
                  <button
                    className="w-full text-left px-4 py-2
                hover:bg-white/20  cursor-pointer"
                    onClick={() => navigate("/pegionBoyEdit")}
                  >
                    Edit Profile
                  </button>
                </li>

                <li>
                  <button className="w-full text-left px-4 py-2 hover:bg-white/20 transition cursor-pointer">
                    Add Admin
                  </button>
                </li>

                <li>
                  <button
                    onClick={() => handleLogout}
                    className="w-full text-left px-4 py-2  hover:bg-white/20  cursor-pointer"
                  >
                    Logout
                  </button>
                </li>
              </ul>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
