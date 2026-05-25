import { useForm } from "react-hook-form";
import { FaUser, FaEnvelope, FaPhone, FaLock, FaUserTag } from "react-icons/fa";
import { useState } from "react";


import axiosClient from "../../utils/axiosClient";


import customer from "../../assets/customer.jpg";
import tailor from "../../assets/tailer.png";
import deliveryBoy from "../../assets/deliveryBoy.jpg";

import { useNavigate } from "react-router-dom";

export default function PigeonBoyRegister() {

    const [step, setStep] = useState(1);
const nextStep = () => setStep((prev) => prev + 1);
const prevStep = () => setStep((prev) => prev - 1);

  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  const onSubmit = async (data) => {
    console.log(data);

    try {
      const response = await axiosClient.post("/pigeonBoy/register", data);

      console.log("Success:", response.data);
      alert("Registration Successful ");

      navigate("/pegionBoyDashboard");
    } catch (error) {
      console.error("Error:", error.response?.data || error.message);
      alert("Registration Failed ");
    }
  };

  const scrollImages = [customer, tailor, deliveryBoy];

  return (
    <div
      className="h-screen flex items-center justify-center p-6 bg-cover bg-center relative"
      style={{ backgroundImage: `url(${deliveryBoy})` }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-black/80 via-amber-900/70 to-black/80 backdrop-blur-sm"></div>

      {/* Animated Card */}
      <div className="relative z-10 w-full max-w-5xl grid md:grid-cols-2 bg-white/10 backdrop-blur-xl rounded-3xl shadow-2xl border border-amber-500/30 overflow-hidden animate-fadeSlideUp">
        {/* Left Branding Section */}
        <div className="hidden md:flex flex-col justify-center items-center p-10 text-white bg-gradient-to-br from-amber-800/80 to-orange-900/80">
          <h1 className="text-5xl font-extrabold tracking-widest mb-4 animate-pulse">
            DRIPKITE
          </h1>

          {/* Animation  */}
          <div className="relative w-full h-56 overflow-hidden rounded-xl mt-6">
            <div className="flex animate-scroll">
              {scrollImages.map((img, index) => (
                <img
                  key={index}
                  src={img}
                  alt="role"
                  className="w-full h-56 object-cover flex-shrink-20"
                />
              ))}

              {/* Duplicate for seamless loop */}
              {scrollImages.map((img, index) => (
                <img
                  key={"dup" + index}
                  src={img}
                  alt="role"
                  className="w-full h-56 object-cover flex-shrink-10"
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
        </div>

        {/* Form Section */}

<div className="bg-white/95 p-8 md:p-10 rounded-3xl shadow-2xl w-full max-w-3xl relative overflow-hidden">

  {/* Progress Bar */}
  <div className="w-full bg-gray-200 rounded-full h-2 mb-8">
    <div
      className="bg-gradient-to-r from-amber-500 to-orange-600 h-2 rounded-full transition-all duration-500"
      style={{ width: `${(step / 4) * 100}%` }}
    ></div>
  </div>

  <h2 className="text-2xl font-bold text-center mb-6">
    🚚 Delivery Partner Registration
  </h2>

  <form onSubmit={handleSubmit(onSubmit)} className="relative">

    {/* STEP 1 - PERSONAL */}
    {step === 1 && (
      <div className="animate-slideLeft space-y-6">
        <h3 className="text-lg font-bold text-orange-600">
          👤 Personal Details
        </h3>

        <select
          className="input input-bordered w-full"
          {...register("gender", { required: true })}
        >
          <option value="">Select Gender</option>
          <option value="male">Male</option>
          <option value="female">Female</option>
          <option value="other">Other</option>
        </select>

        <input
          type="number"
          placeholder="Age"
          className="input input-bordered w-full"
          {...register("age", { required: true })}

          // {...register("age", { required: true, valueAsNumber: true })}


        />

        <input
          type="text"
          placeholder="Aadhaar Number"
          className="input input-bordered w-full"
          {...register("aadhaar", { required: true })}
        />

        <button
          type="button"
          onClick={nextStep}
          className="btn w-full bg-orange-600 text-white"
        >
          Next →
        </button>
      </div>
    )}

    {/* STEP 2 - LOCATION */}
    {step === 2 && (
      <div className="animate-slideLeft space-y-6">
        <h3 className="text-lg font-bold text-indigo-600">
          📍 Location Details
        </h3>

        {["state", "district", "locality", "pincode"].map((field) => (
          <input
            key={field}
            type="text"
            placeholder={field}
            className="input input-bordered w-full"
            {...register(`location.${field}`, { required: true })}
          />
        ))}

        <input
          type="text"
          placeholder="Current Live Location"
          className="input input-bordered w-full"
          {...register("location.currentLocation")}
        />

        <div className="flex justify-between">
          <button
            type="button"
            onClick={prevStep}
            className="btn bg-gray-400 text-white"
          >
            ← Back
          </button>

          <button
            type="button"
            onClick={nextStep}
            className="btn bg-indigo-600 text-white"
          >
            Next →
          </button>
        </div>
      </div>
    )}

    {/* STEP 3 - VEHICLE */}
    {step === 3 && (
      <div className="animate-slideLeft space-y-6">
        <h3 className="text-lg font-bold text-green-600">
          🏍 Vehicle Details
        </h3>

        <input
          type="text"
          placeholder="Vehicle Name"
          className="input input-bordered w-full"
          {...register("vehicleName", { required: true })}
        />

        <input
          type="text"
          placeholder="Vehicle Number"
          className="input input-bordered w-full uppercase"
          {...register("vehicleNumber", { required: true })}
        />

        {/* <input
          type="file"
          className="file-input file-input-bordered w-full"
          {...register("vehicleImage", { required: true })}
        /> */}



         <input
          type="text"
          placeholder="vehicleImage"
          className="input input-bordered w-full uppercase"
          {...register("vehicleImage", { required: true })}
        />

        <div className="flex justify-between">
          <button
            type="button"
            onClick={prevStep}
            className="btn bg-gray-400 text-white"
          >
            ← Back
          </button>

          <button
            type="button"
            onClick={nextStep}
            className="btn bg-green-600 text-white"
          >
            Next →
          </button>
        </div>
      </div>
    )}

    {/* STEP 4 - DOCUMENTS */}
    {step === 4 && (
      <div className="animate-slideLeft space-y-6">
        <h3 className="text-lg font-bold text-purple-600">
          📄 Documents
        </h3>

        <input
          type="text"
          placeholder="Licence Number"
          className="input input-bordered w-full uppercase"
          {...register("licenceNumber", { required: true })}
        />

        <input
          type="text"
          placeholder="Insurance Number"
          className="input input-bordered w-full uppercase"
          {...register("insuranceNumber", { required: true })}
        />

        <input
          type="date"
          className="input input-bordered w-full"
          {...register("insuranceExpiry", { required: true })}
        />

        <div className="flex justify-between">
          <button
            type="button"
            onClick={prevStep}
            className="btn bg-gray-400 text-white"
          >
            ← Back
          </button>

          <button
            type="submit"
            className="btn bg-gradient-to-r from-amber-600 to-red-600 text-white"
          >
            🚀 Submit
          </button>
        </div>
      </div>
    )}

  </form>
</div>


      </div>
    </div>
  );
}
