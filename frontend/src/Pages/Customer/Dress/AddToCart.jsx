import { useEffect, useState } from "react";
import NavbarCustomer from "../customerNavBar";
import DressNavBar from "../DressNavBar";
import { useLocation, useNavigate } from "react-router-dom";
import axiosClient from "../../../utils/axiosClient";
import { FileInput } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { SetQuantity } from "../../../slice/CartSlice";

// ─── Icons ───────────────────────────────────────────────────────────────────

const StarIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="#f59e0b">
    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
  </svg>
);

const LocationIcon = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);

const ShieldIcon = () => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="none"
    stroke="#16a34a"
    strokeWidth="2"
  >
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
  </svg>
);

const TruckIcon = () => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="none"
    stroke="#2563eb"
    strokeWidth="2"
  >
    <rect x="1" y="3" width="15" height="13" />
    <path d="M16 8h4l3 3v5h-7V8z" />
    <circle cx="5.5" cy="18.5" r="2.5" />
    <circle cx="18.5" cy="18.5" r="2.5" />
  </svg>
);

// ─── Component ────────────────────────────────────────────────────────────────

export default function Cart() {
  const [saved, setSaved] = useState(false);
  const [savedLocations, setSavedLocations] = useState([]);
  const [fittingDetails, setFittingDetails] = useState("");

  const dispatch = useDispatch();

  const { items } = useSelector((state) => state.cart);

  console.log("Cart Items from Redux: ", items);

  const navigate = useNavigate();

  const defaultLocation =
    savedLocations.find((item) => item.isDefault === true) ||
    savedLocations[0] ||
    null;

  // console.log("Default loc : ", defaultLocation);

  const totalPrice = items.reduce((total, item) => {
    return total + item.totalAmount;
  }, 0);

  let discount = 0;

  if (totalPrice > 1500) {
    discount = Math.round(totalPrice * 0.1); // 10% discount
  }

  const payableAmount = totalPrice - discount;

  // ── Fetch saved delivery locations ────────────────────────────────────────
  useEffect(() => {
    const fetchLocation = async () => {
      try {
        const response = await axiosClient.get("/simpleAuth/getSavedLocation");

        const locations = response?.data?.savedLocations;
        if (Array.isArray(locations)) setSavedLocations(locations);
      } catch (error) {
        console.error("Error fetching location:", error);
      }
    };
    fetchLocation();
  }, []);

  // ── Guard: nothing to render without cart data ────────────────────────────
  if (!items) {
    return (
      <div className="min-h-screen bg-gray-100">
        <NavbarCustomer />
        <DressNavBar />
        <div className="flex items-center justify-center h-64">
          <p className="text-gray-500 text-sm">No item found in cart.</p>
        </div>
      </div>
    );
  }

  // ─────────────────────────────────────────────────────────────────────────

  return (
    <div className="min-h-screen bg-gray-100">
      <NavbarCustomer />
      <DressNavBar />

      <div className="max-w-5xl mx-auto px-4 py-6 flex flex-col lg:flex-row gap-6">
        {/* ── LEFT COLUMN ── */}
        <div className="flex-1 flex flex-col gap-4">
          {/* Delivery Location Card */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-start gap-2">
                <span className="text-blue-600 mt-0.5">
                  <LocationIcon />
                </span>

                <div>
                  <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-0.5">
                    Deliver to
                  </p>

                  {savedLocations.length === 0 ? (
                    <p className="text-sm text-gray-500">
                      No saved location found
                    </p>
                  ) : defaultLocation ? (
                    <>
                      <p className="text-sm font-bold text-gray-800">
                        {defaultLocation.fullName}&nbsp;
                        <span className="bg-gray-100 text-gray-500 text-xs font-medium px-2 py-0.5 rounded">
                          {defaultLocation.addressType || "Home"}
                        </span>
                      </p>
                      <p className="text-xs text-gray-500 mt-0.5">
                        {defaultLocation.addressLine1},
                        {defaultLocation.addressLine2}, {defaultLocation.state}
                      </p>
                    </>
                  ) : (
                    <p className="text-sm text-gray-500">
                      No default location found
                    </p>
                  )}
                </div>
              </div>

              <button
                onClick={() =>
                  navigate("/SavedLocation", {
                    state: { cartItem: savedLocations, item: items },
                  })
                }
                className="text-blue-600 text-sm font-semibold hover:underline whitespace-nowrap cursor-pointer"
              >
                Change
              </button>
            </div>
          </div>

          {/* Product Card */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-5">
            {/* Delivery Badge */}
            <div className="flex items-center gap-1.5 text-xs text-blue-700 font-medium mb-4">
              <TruckIcon />
              <span>
                Free delivery by <strong>Tomorrow, 10 AM</strong>
              </span>
            </div>

            {items.map((item, index) => {
              const product = item;
              return (
                <div key={product.id || index}>
                  <div className="flex gap-4 bg-gray-100 p-4 rounded-lg">
                    {/* Product Image */}
                    <div className="flex-shrink-0">
                      <img
                        src={
                          product?.productImages?.[0] ||
                          "https://via.placeholder.com/120"
                        }
                        alt="product"
                        className="w-28 h-28 object-cover rounded-lg border border-gray-100"
                      />
                    </div>

                    {/* Product Info */}
                    <div className="flex-1 min-w-0">
                      <h2 className="text-base font-semibold text-gray-800 leading-snug truncate">
                        {product?.name || "Product Name"}
                      </h2>
                      <p className="text-sm text-gray-500 mt-0.5">
                        {product?.category || "Category"}
                      </p>

                      {/* Rating */}
                      <div className="flex items-center gap-1.5 mt-1.5">
                        <div className="flex items-center gap-0.5 bg-green-600 text-white text-xs font-bold px-1.5 py-0.5 rounded">
                          <span>{product?.rating || "4.5"}</span>
                          <StarIcon />
                        </div>
                        <span className="text-xs text-gray-400">
                          ({product?.rating || "120"} ratings)
                        </span>
                      </div>

                      {/* Price */}
                      <div className="flex items-baseline gap-2 mt-2">
                        <span className="text-xl font-bold text-gray-900">
                          ₹{product?.price || 999}
                        </span>
                        <span className="text-sm text-gray-400 line-through">
                          ₹{Math.round(product?.price * 1.3)}
                        </span>
                        <span className="text-sm font-semibold text-green-600">
                          23% off
                        </span>
                      </div>

                      {/* Size */}
                      {product?.size && (
                        <div className="mt-2">
                          <span className="text-xs bg-blue-50 text-blue-700 border border-blue-200 px-2.5 py-1 rounded-full font-medium ">
                            Size: {product?.size}
                          </span>
                        </div>
                      )}

                      {/* Fitting Details Input */}
                      <div className="bg-white rounded-xl shadow-sm border border-gray-200 px-5 py-5 mt-4 transition-all hover:shadow-md">
                        <div className="flex gap-2 text-blue-500 mb-2">
                          <FileInput size={16} className="flex-shrink-0" />

                          <label className="text-xs font-semibold uppercase tracking-wide">
                            Fitting Details
                          </label>
                        </div>

                        <div className="flex border border-gray-300 rounded-lg px-3 py-2 focus-within:ring-2 focus-within:ring-blue-400 transition-all">
                          <textarea
                            value={product?.fittingDetails}
                            onChange={(e) => {
                              setFittingDetails(e.target.value);

                              e.target.style.height = "auto";
                              e.target.style.height =
                                e.target.scrollHeight + "px";
                            }}
                            rows={2}
                            placeholder="Enter your fitting details…"
                            className="outline-none flex-1 min-w-0 text-sm text-gray-700 placeholder-gray-400 resize-none"
                          />
                        </div>
                      </div>
                      {/* Quantity + Actions */}
                      {items.map((item, index) => {
                        // Use 'return' so the JSX is actually rendered
                        return (
                          <div
                            key={item.id || index}
                            className="flex flex-wrap items-center gap-3 mt-5"
                          >
                            <div className="flex items-center gap-2">
                              <label className="text-sm text-gray-600 font-medium">
                                {/* Access property directly from 'item' */}
                                Qty: {item.Quantity}
                              </label>
                              <select
                                value={item.Quantity} // Changed 'product' to 'item' to match the loop
                                onChange={(e) =>
                                  dispatch(
                                    SetQuantity({
                                      id: item.id, // Changed 'product' to 'item'
                                      size: item.size,
                                      quantity: Number(e.target.value),
                                    }),
                                  )
                                }
                                className="text-sm border border-gray-300 rounded-md px-3 py-1.5 bg-gray-200 cursor-pointer text-black"
                              >
                                {[1, 2, 3, 4, 5].map((num) => (
                                  <option key={num} value={num}>
                                    {num}
                                  </option>
                                ))}
                              </select>
                            </div>

                            <button
                              onClick={() => setSaved((prev) => !prev)}
                              className={`text-sm font-semibold px-4 py-1.5 rounded-md border transition-all ${
                                saved
                                  ? "bg-green-50 text-green-700 border-green-300"
                                  : "text-gray-600 border-gray-300 hover:bg-gray-50"
                              }`}
                            >
                              {saved ? "✓ Saved" : "Save for later"}
                            </button>

                            <button
                              onClick={() => navigate(-1)}
                              className="text-sm font-semibold text-red-500 border border-red-200 px-4 py-1.5 rounded-md hover:bg-red-50 transition-all"
                            >
                              Remove
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  <hr className="my-4 border-gray-100" />
                </div>
              );
            })}
          </div>

          {/* Seller Info */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 px-5 py-4 text-sm text-gray-600">
            <div className="flex items-center gap-2 mb-1">
              <ShieldIcon />
              <span className="font-semibold text-gray-700">Sold by:</span>
              <span className="text-blue-600 font-medium">
                {items.shopName || "Certified Tailor"}
              </span>
            </div>
            <p className="text-xs text-gray-400">
              GST included · 2-day easy return policy
              <a href="" className="p-2 text-blue-600 hover:underline">
                Terms & Conditions
              </a>{" "}
            </p>
          </div>
        </div>

        {/* ── RIGHT COLUMN: Price Summary ── */}
        <div className="w-full lg:w-80 flex-shrink-0">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-5 sticky top-4">
            <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-4 pb-3 border-b border-gray-100">
              Price Details
            </h3>

            <div className="space-y-3 text-sm text-gray-700">
              <div className="flex justify-between">
                <span>
                  Price ({items.length} item{items.length !== 1 ? "s" : ""})
                </span>
                <span>₹{totalPrice}</span>
              </div>
              <div className="flex justify-between text-green-600">
                <span>Discount</span>
                <span>₹{discount}</span>
              </div>
              <div className="flex justify-between">
                <span>Delivery Charges</span>
                <span className="text-green-600 font-medium">FREE</span>
              </div>
            </div>

            <div className="flex justify-between font-bold text-base text-gray-900 mt-4 pt-4 border-t border-dashed border-gray-200">
              <span>Total Amount</span>
              <span>₹{payableAmount}</span>
            </div>

            <p className="text-xs text-green-600 font-semibold mt-2">
              You will save ₹{discount} on this order
            </p>

            <button
              onClick={() =>
                navigate("/customerRazorpay", {
                  state: {
                    item: { ...items, fittingDetails },
                    deliveryLocation: defaultLocation,
                    quantity: items.length,
                    totalPrice: totalPrice,
                  },
                })
              }
              className="cursor-pointer mt-5 w-full bg-orange-500 hover:bg-orange-600 active:scale-95 text-white font-bold py-3 rounded-lg text-base transition-all shadow-md shadow-orange-200"
            >
              Place Order
            </button>

            <div className="flex items-center justify-center gap-1.5 mt-3">
              <ShieldIcon />
              <span className="text-xs text-gray-400">
                Safe and Secure Payments
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
