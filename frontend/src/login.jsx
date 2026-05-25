import { useForm } from "react-hook-form";
import { login } from "./slice/authSimpleSlice";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

export default function SimpleLogin() {



  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.simpleAuth);
  console.log("User from Redux in Login:", user);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

const onSubmit = async (data) => {
  try {
    const user = await dispatch(login(data)).unwrap();

    switch (user.user) {
      case "customer":
        navigate("/customerDashboard");
        break;

      case "tailor":
        navigate("/tailerDashboard");
        break;

      case "pigeonBoy":
        navigate("/pegionBoyDashboard");
        break;

      default:
        navigate("/");
    }

  } catch (error) {
    console.error("Login failed:", error);
  }
};
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8 bg-white p-10 rounded-xl shadow-lg border border-gray-100">
        <div>
          <h2 className="text-center text-3xl font-extrabold text-gray-900">
            Welcome Back
          </h2>
          <p className="mt-2 text-center text-sm text-gray-600">
            Please enter your details to continue
          </p>
        </div>

        <form className="mt-8 space-y-6" onSubmit={handleSubmit(onSubmit)}>
          <div className="rounded-md shadow-sm space-y-4">
            {/* email */}
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Enter Email:
              </label>
              <input
                {...register("email", {
                  required: "email is required",
                })}
                className={`appearance-none rounded-lg relative block w-full px-3 py-2 border ${errors.email ? "border-red-500" : "border-gray-300"} placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm`}
                placeholder="2005ashwani01@gmail.com"
              />
              {errors.email && (
                <span className="text-xs text-red-500 mt-1">
                  {errors.email.message}
                </span>
              )}
            </div>

            {/* Passwaord */}
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Password
              </label>
              <input
                {...register("password", {
                  pattern: {
                    message: "Set strong password",
                  },
                })}
                className="appearance-none rounded-lg relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                placeholder="**********"
                type="password"
              />
              {errors.password && (
                <span className="text-xs text-red-500 mt-1">
                  {errors.password.message}
                </span>
              )}
            </div>

            {/* Number */}
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Age
              </label>
              <input
                type="number"
                {...register("number", { maxLength: 10 })}
                className="appearance-none rounded-lg relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                placeholder="9336193591"
              />
              {errors.number && (
                <span className="text-xs text-red-500 mt-1">
                  {errors.number.message}
                </span>
              )}
            </div>
          </div>

          <div>
            <button
              type="submit"
              className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors duration-200 cursor-pointer"
            >
              login In
            </button>
            <button
              
              className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 transition-colors duration-200 mt-3 cursor-pointer"
              onClick={() => navigate("/")}
            >
              Sign Up
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
