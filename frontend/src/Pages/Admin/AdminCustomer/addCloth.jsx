import AxiosClient from "../../../utils/axiosClient";
import { useForm } from "react-hook-form";

export default function AddCloth() {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    defaultValues: {
      isAvailable: true,
    },
  });

  const onSubmit = async (data) => {
    try {
      // Process comma-separated image URLs into an array of strings
      const imagesArray = data.productImages
        ? data.productImages.split(",").map((url) => url.trim())
        : [];

      // Construct the payload to perfectly match the Mongoose schema
      const finalData = {
        tailorId: data.tailorId,
        productImages: imagesArray,
        productName: data.productName.trim(), // Trimming as per schema
        category: data.category,
        shopName: data.shopName,
        shopLocation: data.shopLocation,
        location: {
          type: "Point",
          coordinates: [parseFloat(data.longitude), parseFloat(data.latitude)],
        },
        offer: data.offer,
        productPrice: parseFloat(data.productPrice),
        isAvailable: data.isAvailable,
        returnPolicy: data.returnPolicy,
        productHighlight: data.productHighlight,
        productAllDetail: data.productAllDetail,
      };

      console.log("Submitting:", finalData);

      await AxiosClient.post("/add-cloth", finalData);
      alert("Cloth Added Successfully ✅");
      reset();
    } catch (err) {
      console.error(err);
      alert("Error adding cloth. Please try again.");
    }
  };

  // Common Tailwind classes for standardizing the UI
  const inputClass =
    "w-full px-4 py-2.5 mt-1 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-gray-900 focus:border-gray-900 outline-none transition-all duration-200 text-gray-800 bg-gray-50 focus:bg-white";
  const labelClass = "block text-sm font-semibold text-gray-700";
  const errorClass = "text-red-500 text-xs mt-1 font-medium";

  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-100 p-4 sm:p-8">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-4xl space-y-6 border border-gray-200"
      >
        <div className="border-b pb-4 mb-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight">
              Add New Cloth
            </h2>
            <p className="text-sm text-gray-500 mt-1">
              Create a new product listing for the tailor's shop.
            </p>
          </div>

          {/* isAvailable Toggle */}
          <div className="flex items-center space-x-2 bg-gray-50 px-4 py-2 rounded-lg border border-gray-200">
            <input
              type="checkbox"
              id="isAvailable"
              {...register("isAvailable")}
              className="w-5 h-5 text-gray-900 rounded focus:ring-gray-900 cursor-pointer"
            />
            <label
              htmlFor="isAvailable"
              className="text-sm font-bold text-gray-800 cursor-pointer"
            >
              In Stock
            </label>
          </div>
        </div>

        {/* Section 1: Shop & Tailor Info */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className={labelClass}>Tailor ID *</label>
            <input
              placeholder="e.g. 698cc4722db892c65962cc71"
              {...register("tailorId", { required: true })}
              className={inputClass}
            />
            {errors.tailorId && <p className={errorClass}>Tailor ID is required</p>}
          </div>

          <div>
            <label className={labelClass}>Shop Name *</label>
            <input
              placeholder="e.g. Ashwani Tailors"
              {...register("shopName", { required: true })}
              className={inputClass}
            />
            {errors.shopName && <p className={errorClass}>Shop Name is required</p>}
          </div>
        </div>

        {/* Section 2: Location Details */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-1">
            <label className={labelClass}>Shop Location *</label>
            <input
              placeholder="e.g. Meerut, Uttar Pradesh"
              {...register("shopLocation", { required: true })}
              className={inputClass}
            />
            {errors.shopLocation && <p className={errorClass}>Location is required</p>}
          </div>

          <div>
            <label className={labelClass}>Latitude *</label>
            <input
              placeholder="e.g. 28.9845"
              type="number"
              step="any"
              {...register("latitude", { required: true })}
              className={inputClass}
            />
            {errors.latitude && <p className={errorClass}>Latitude is required</p>}
          </div>

          <div>
            <label className={labelClass}>Longitude *</label>
            <input
              placeholder="e.g. 77.7064"
              type="number"
              step="any"
              {...register("longitude", { required: true })}
              className={inputClass}
            />
            {errors.longitude && <p className={errorClass}>Longitude is required</p>}
          </div>
        </div>

        <hr className="border-gray-200" />

        {/* Section 3: Product Core Details */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className={labelClass}>Product Name *</label>
            <input
              placeholder="e.g. Designer Kurta"
              {...register("productName", { required: true })}
              className={inputClass}
            />
            {errors.productName && <p className={errorClass}>Product Name is required</p>}
          </div>

          <div>
            <label className={labelClass}>Category *</label>
            <select
              {...register("category", { required: true })}
              className={inputClass}
            >
              <option value="">Select Category</option>
              <option value="Shirt">Shirt</option>
              <option value="Pant">Pant</option>
              <option value="Suit">Suit</option>
              <option value="Blouse">Blouse</option>
              <option value="Lehenga">Lehenga</option>
              <option value="Kurta">Kurta</option>
            </select>
            {errors.category && <p className={errorClass}>Category is required</p>}
          </div>

          <div>
            <label className={labelClass}>Price (₹) *</label>
            <input
              placeholder="1200"
              type="number"
              {...register("productPrice", { required: true, min: 0 })}
              className={inputClass}
            />
            {errors.productPrice && <p className={errorClass}>Valid Price is required</p>}
          </div>

          <div>
            <label className={labelClass}>Offer</label>
            <input
              placeholder="e.g. 20% OFF"
              {...register("offer")}
              className={inputClass}
            />
          </div>
        </div>

        {/* Section 4: Media */}
        <div>
          <label className={labelClass}>Product Images (URLs)</label>
          <input
            placeholder="https://example.com/img1.jpg, https://example.com/img2.jpg"
            {...register("productImages")}
            className={inputClass}
          />
          <p className="text-xs text-gray-500 mt-1">
            Separate multiple image URLs with a comma.
          </p>
        </div>

        {/* Section 5: Policies & Descriptions */}
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className={labelClass}>Return Policy *</label>
              <input
                placeholder="e.g. No return after stitching"
                {...register("returnPolicy", { required: true })}
                className={inputClass}
              />
              {errors.returnPolicy && (
                <p className={errorClass}>Return Policy is required</p>
              )}
            </div>

            <div>
              <label className={labelClass}>Product Highlight *</label>
              <input
                placeholder="e.g. Premium cotton fabric"
                {...register("productHighlight", { required: true })}
                className={inputClass}
              />
              {errors.productHighlight && (
                <p className={errorClass}>Highlight is required</p>
              )}
            </div>
          </div>

          <div>
            <label className={labelClass}>Full Product Details</label>
            <textarea
              placeholder="Detailed description of the fabric, fitting, and wear occasions..."
              rows="3"
              {...register("productAllDetail")}
              className={`${inputClass} resize-none`}
            />
          </div>
        </div>

        {/* Form Actions */}
        <div className="pt-4">
          <button
            type="submit"
            className="w-full bg-gray-900 hover:bg-black text-white font-bold py-3.5 px-4 rounded-xl transition duration-300 shadow-md hover:shadow-lg focus:ring-4 focus:ring-gray-300"
          >
            Submit Product
          </button>
        </div>
      </form>
    </div>
  );
}