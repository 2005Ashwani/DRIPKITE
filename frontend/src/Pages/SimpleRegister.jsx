import { useForm } from "react-hook-form";
import { FaUser, FaEnvelope, FaPhone, FaLock } from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import { registerUser } from "../slice/authSimpleSlice";

import customerBg from "../assets/customer.jpg";
import customer from "../assets/customer.jpg";
import tailor from "../assets/tailer.png";
import deliveryBoy from "../assets/deliveryBoy.jpg";

import { useNavigate } from "react-router-dom";

export default function SimpleRegister() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { loading } = useSelector((state) => state.simpleAuth);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    try {
      const payload = { ...data, user: data.role };
      delete payload.role;
      const resultAction = await dispatch(registerUser(payload));

      if (registerUser.fulfilled.match(resultAction)) {
        const user = resultAction.payload; // expects full user object

        alert("Registration Successful");

        // Navigate based on role returned by backend (user.user or user.role)
        const role = user?.user || user?.role;
        if (role === "pigeonBoy") {
          navigate("/pigeonBoyRegister");
        } else if (role === "tailor") {
          navigate("/tailerRegister");
        } else {
          navigate("/CustomerDashboard");
        }
      } else {
        alert(resultAction.payload || "Registration Failed");
      }
    } catch (error) {
      console.error("Error:", error);
      alert("Registration Failed");
    }
  };

  const scrollImages = [customer, tailor, deliveryBoy];

  return (
    <div
      className="h-screen flex items-center justify-center p-6 bg-cover bg-center relative"
      style={{ backgroundImage: `url(${customerBg})` }}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-black/80 via-amber-900/70 to-black/80 backdrop-blur-sm"></div>

      <div className="relative z-10 w-full max-w-5xl grid md:grid-cols-2 bg-white/10 backdrop-blur-xl rounded-3xl shadow-2xl border border-amber-500/30 overflow-hidden animate-fadeSlideUp">
        <div className="hidden md:flex flex-col justify-center items-center p-10 text-white bg-gradient-to-br from-amber-800/80 to-orange-900/80">
          <h1 className="text-5xl font-extrabold tracking-widest mb-4 animate-pulse">
            DRIPKITE
          </h1>

          <div className="relative w-full h-56 overflow-hidden rounded-xl mt-6">
            <div className="flex animate-scroll">
              {scrollImages.map((img, index) => (
                <img
                  key={index}
                  src={img}
                  alt="role"
                  className="w-full h-56 object-cover flex-shrink-0"
                />
              ))}
              {scrollImages.map((img, index) => (
                <img
                  key={"dup" + index}
                  src={img}
                  alt="role"
                  className="w-full h-56 object-cover flex-shrink-0"
                />
              ))}
            </div>
          </div>

          <p className="text-lg opacity-90 text-center">
            Connecting Customers, Tailors & Delivery Partners
          </p>

          <div className="mt-8 space-y-3 text-sm opacity-80">
            <p>✂️ Custom Tailoring</p>
            <p>🚚 Fast PigeonBoy Delivery</p>
            <p>👕 Premium Fashion Experience</p>
          </div>
            
            <div>
              <button
                onClick={() => navigate("/simpleLogin")}
                className="mt-10 px-6 py-3 bg-gradient-to-r from-amber-600 to-orange-700 text-white rounded-full hover:scale-105 hover:shadow-xl transition-all duration-300"
              >
                Already have an account? Login
              </button>
            </div>
            
        </div>

        <div className="bg-white p-10">
          <h2 className="text-3xl font-bold text-gray-800 mb-6">
            Create Account
          </h2>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            {/* First Name */}
            <div>
              <label className="label">
                <span className="label-text font-semibold">First Name</span>
              </label>
              <div className="relative">
                <FaUser className="absolute top-4 left-3 text-gray-400" />
                <input
                  type="text"
                  placeholder="Ashwani"
                  className="input input-bordered w-full pl-10 focus:ring-2 focus:ring-amber-500 focus:scale-[1.02] transition-all duration-300"
                  {...register("firstName", {
                    required: "First name required",
                    minLength: 3,
                    maxLength: 20,
                  })}
                />
              </div>
              {errors.firstName && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.firstName.message}
                </p>
              )}
            </div>

            {/* Last Name */}
            <div>
              <label className="label">
                <span className="label-text font-semibold">Last Name</span>
              </label>
              <div className="relative">
                <FaUser className="absolute top-4 left-3 text-gray-400" />
                <input
                  type="text"
                  placeholder="Singh"
                  className="input input-bordered w-full pl-10 focus:ring-2 focus:ring-amber-500 transition-all duration-300"
                  {...register("lastName", { required: "Last name required" })}
                />
              </div>
            </div>

            {/* Role */}
            <div>
              <label className="label">
                <span className="label-text font-bold text-gray-700 p-2 text-xl">
                  Select Role
                </span>
              </label>

              <div className="grid grid-cols-3 gap-4 text-black">
                {[
                  { label: "Customer", value: "customer", emoji: "🛍️" },
                  { label: "Tailor", value: "tailor", emoji: "🧵" },
                  { label: "Delivery Boy", value: "pigeonBoy", emoji: "🚚" },
                ].map((role) => (
                  <label key={role.value} className="relative">
                    <input
                      type="radio"
                      value={role.value}
                      {...register("role", { required: "Role required" })}
                      className="peer hidden"
                    />
                    <div className="flex flex-col items-center justify-center gap-2 py-4 rounded-2xl border border-gray-200 bg-white/60 backdrop-blur-md shadow-sm cursor-pointer transition-all duration-300 hover:shadow-xl hover:-translate-y-1 peer-checked:bg-gradient-to-r peer-checked:from-amber-400 peer-checked:to-orange-500 peer-checked:text-white peer-checked:border-transparent">
                      <span className="text-2xl">{role.emoji}</span>
                      <span className="font-medium tracking-wide">
                        {role.label}
                      </span>
                    </div>
                  </label>
                ))}
              </div>

              {errors.role && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.role.message}
                </p>
              )}
            </div>

            {/* Email */}
            <div>
              <label className="label">
                <span className="label-text font-semibold">Email</span>
              </label>
              <div className="relative">
                <FaEnvelope className="absolute top-4 left-3 text-gray-400" />
                <input
                  type="email"
                  placeholder="example@mail.com"
                  className="input input-bordered w-full pl-10 focus:ring-2 focus:ring-amber-500 transition-all duration-300"
                  {...register("email", { required: "Email required" })}
                />
              </div>
            </div>

            {/* Phone */}
            <div>
              <label className="label">
                <span className="label-text font-semibold">Phone Number</span>
              </label>
              <div className="relative">
                <FaPhone className="absolute top-4 left-3 text-gray-400" />
                <input
                  type="text"
                  placeholder="10 digit number"
                  className="input input-bordered w-full pl-10 focus:ring-2 focus:ring-amber-500 transition-all duration-300"
                  {...register("number", {
                    required: "Phone required",
                    minLength: 10,
                    maxLength: 10,
                  })}
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="label">
                <span className="label-text font-semibold">Password</span>
              </label>
              <div className="relative">
                <FaLock className="absolute top-4 left-3 text-gray-400" />
                <input
                  type="password"
                  placeholder="********"
                  className="input input-bordered w-full pl-10 focus:ring-2 focus:ring-amber-500 transition-all duration-300"
                  {...register("password", {
                    required: "Password required",
                  })}
                />
              </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="btn w-full bg-gradient-to-r from-amber-600 to-orange-700 text-white hover:scale-105 hover:shadow-xl transition-all duration-300"
            >
              {loading ? "Registering..." : "Register Now"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
