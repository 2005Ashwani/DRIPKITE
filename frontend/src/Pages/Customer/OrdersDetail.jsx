import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axiosClient from "../../utils/axiosClient";
import NavBar from "./customerNavBar";

export default function OrderDetails() {
  const location = useLocation();

  const navigate = useNavigate();

  // Data passed from the Orders page via navigate()
  const { orderId, productId, deliveryLocationId, quantity } =
    location.state || {};

    
  console.log("The loc : ",deliveryLocationId);

  const [address, setAddress] = useState(null);
  const [payment, setPayment] = useState(null);
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [addressError, setAddressError] = useState(false);
  const [paymentError, setPaymentError] = useState(false);
  const [productError, setProductError] = useState(false);

  // ── Fetch all 3 APIs in parallel on page load ────────────────────────────
  // Promise.allSettled fires all 3 at the same time instead of waiting one by one.
  // Even if one fails, the others still succeed.
  useEffect(() => {
    if (!orderId || !deliveryLocationId) return;

    const fetchAll = async () => {
      setLoading(true);

      const [addressResult, paymentResult, productResult] =
        await Promise.allSettled([
          axiosClient.get(`/simpleAuth/location/${deliveryLocationId}`),
          axiosClient.get(`/payments/order/${orderId}`),
          axiosClient.get(`/simpleAuth/cloth/${productId}`),
        ]);

      // Save address or mark error
      if (addressResult.status === "fulfilled") {
        setAddress(addressResult.value?.data?.orderLocation || null);
      } else {
        setAddressError(true);
      }

      // Save payment or mark error
      if (paymentResult.status === "fulfilled") {
        setPayment(paymentResult.value?.data || null);
      } else {
        setPaymentError(true);
      }

      // This is for product details
      if (productResult.status === "fulfilled") {
        setProduct(
          productResult.value?.data?.data || productResult.value?.data || null,
        );
      } else {
        setProductError(true);
      }

      setLoading(false);
    };

    
    fetchAll();
  }, [orderId, deliveryLocationId, productId]);
  
  useEffect(() => {
    console.log("The delevery loc :", address)
    console.log("The product details ", product);
  }, [product,address]);

  // ── Derived values ────────────────────────────────────────────────────────
  const productPrice = product?.productPrice || product?.price || 0;
  const totalPrice = productPrice * (quantity || 1);
  const isCancelled = product?.update === "Cancelled";

  // Tracking: which step index is currently active
  const stepIndexMap = { Pending: 1, Shipped: 2, Delivered: 4, Cancelled: -1 };
  const activeStep = stepIndexMap[product?.update] ?? 1;

  const trackingSteps = [
    "Order Confirmed",
    "Processing",
    "Shipped",
    "Out for Delivery",
    "Delivered",
  ];

  // Status badge colors
  const statusColors = {
    Pending: { bg: "bg-amber-50", text: "text-amber-700", dot: "bg-amber-400" },
    Shipped: { bg: "bg-blue-50", text: "text-blue-700", dot: "bg-blue-500" },
    Delivered: {
      bg: "bg-green-50",
      text: "text-green-700",
      dot: "bg-green-500",
    },
    Cancelled: { bg: "bg-red-50", text: "text-red-700", dot: "bg-red-500" },
  };
  const badge = statusColors[product?.update] || statusColors.Pending;

  // Formatted date
  const placedDate = product?.createdAt
    ? new Date(product.createdAt).toLocaleDateString("en-IN", {
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : null;

  // ── Loading screen ────────────────────────────────────────────────────────
  if (loading) {
    return (
      <div className="min-h-screen bg-[#F1F3F6]">
        <NavBar />
        <div className="max-w-5xl mx-auto px-4 py-6 space-y-4">
          {/* Animated loading skeletons */}
          {[120, 200, 100, 140].map((h, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl border border-gray-100 p-6 animate-pulse"
              style={{ height: h }}
            />
          ))}
        </div>
      </div>
    );
  }

    // useEffect(()=>{
    //   console.log("Thejufvhrijfv",loc)
    // },[])

  return (
    <div className="min-h-screen bg-[#F1F3F6] text-black font-sans pb-12">
      <NavBar />

      <div className="max-w-5xl mx-auto px-4 py-6 space-y-4">
        {/* ── Back button + page title ───────────────────────────────────── */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate(-1)}
            className="p-2 bg-white rounded-xl border border-gray-200 hover:bg-gray-50 transition text-gray-600"
          >
            {/* Left arrow icon */}
            <svg
              className="w-4 h-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </button>
          <div>
            <h1 className="text-xl font-bold text-gray-900">Order Details</h1>
            {orderId && (
              <p className="text-xs text-gray-500">
                Order #{String(orderId).slice(-10).toUpperCase()}
                {placedDate && (
                  <span className="ml-2">· Placed on {placedDate}</span>
                )}
              </p>
            )}
          </div>
        </div>

        {/* ── SECTION 1: Product Card ────────────────────────────────────── */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="flex flex-col sm:flex-row">
            {/* Product image */}
            <div className="relative sm:w-44 h-44 flex-shrink-0 bg-gray-50 overflow-hidden">
              <img
                src={
                  product?.productImages?.[0] ||
                  "https://c8.alamy.com/comp/BKC1W5/local-man-in-tailor-shop-kovalam-kerala-india-BKC1W5.jpg"
                }
                alt="Product"
                className="w-full h-full object-cover"
              />
              {/* Cancelled stamp overlay */}
              {isCancelled && (
                <div className="absolute inset-0 bg-white/70 flex items-center justify-center">
                  <span className="text-red-600 font-bold text-sm border-2 border-red-500 px-3 py-1 rounded rotate-[-15deg]">
                    CANCELLED
                  </span>
                </div>
              )}
            </div>

            {/* Product info */}
            <div className="flex-1 p-5 flex flex-col justify-between">
              <div>
                {/* Name + status badge */}
                <div className="flex items-start justify-between">
                  <div>
                    <h2 className="font-bold text-lg text-gray-900 leading-tight">
                      {product?.productName ||
                        product?.name ||
                        "Custom Design Item"}
                    </h2>
                    <p className="text-sm text-gray-500 mt-0.5">
                      {product?.category || "Apparel"}
                    </p>
                  </div>

                  {/* Status badge */}
                  <span
                    className={`inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1 rounded-full ${badge.bg} ${badge.text}`}
                  >
                    <span className={`w-1.5 h-1.5 rounded-full ${badge.dot}`} />
                    {(product?.update || "UNKNOWN").toUpperCase()}
                  </span>
                </div>

                {/* Info pills */}
                <div className="flex flex-wrap gap-2 mt-3">
                  <span className="text-xs bg-gray-100 text-gray-600 px-3 py-1 rounded-full">
                    Size:{" "}
                    <span className="font-semibold text-gray-800">
                      {product?.size || "Custom"}
                    </span>
                  </span>
                  <span className="text-xs bg-gray-100 text-gray-600 px-3 py-1 rounded-full">
                    Qty:{" "}
                    <span className="font-semibold text-gray-800">
                      {product?.quantity || 1}
                    </span>
                  </span>
                  <span className="text-xs bg-gray-100 text-gray-600 px-3 py-1 rounded-full">
                    Tailor:{" "}
                    <span className="font-semibold text-gray-800">
                      {product?.tailorId ? "Assigned ✓" : "Not Assigned"}
                    </span>
                  </span>
                </div>
              </div>

              {/* Price + payment summary */}
              <div className="flex items-end justify-between mt-4 pt-4 border-t border-gray-100">
                <div>
                  <p className="text-2xl font-black text-gray-900">
                    ₹{totalPrice.toLocaleString("en-IN")}
                  </p>
                  {product?.quantity > 1 && (
                    <p className="text-xs text-gray-400">
                      ₹{productPrice.toLocaleString("en-IN")} ×{" "}
                      {product.quantity}
                    </p>
                  )}
                </div>
                {payment && (
                  <div className="text-right">
                    <p className="text-xs text-gray-500">Payment</p>
                    <p className="text-sm font-semibold text-green-600">
                      {payment.status || "Paid"} · {payment.method || "Online"}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* ── SECTION 2: Order Tracking ──────────────────────────────────── */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          {/* Section header */}
          <div className="flex items-center gap-2 px-6 py-4 border-b border-gray-100 bg-gray-50">
            <svg
              className="w-4 h-4 text-[#2874F0]"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7"
              />
            </svg>
            <h3 className="font-semibold text-gray-800 text-sm uppercase tracking-wide">
              Order Tracking
            </h3>
          </div>

          <div className="px-6 py-5">
            {/* Cancelled state */}
            {isCancelled ? (
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center flex-shrink-0">
                  <svg
                    className="w-5 h-5 text-red-600"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </div>
                <div>
                  <p className="font-semibold text-red-600">Order Cancelled</p>
                  <p className="text-sm text-gray-400">
                    This order has been cancelled.
                  </p>
                </div>
              </div>
            ) : (
              /* Normal tracking steps */
              <div className="flex flex-col">
                {trackingSteps.map((stepLabel, i) => {
                  const isDone = i <= activeStep; // this step is reached
                  const isCurrent = i === activeStep; // this is the current step
                  const isLast = i === trackingSteps.length - 1;

                  return (
                    <div key={stepLabel} className="flex gap-4">
                      {/* Left: circle icon + vertical connector line */}
                      <div className="flex flex-col items-center">
                        <div
                          className={`w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 border-2
                            ${
                              isDone
                                ? "bg-[#2874F0] border-[#2874F0] text-white"
                                : "bg-white border-gray-200 text-gray-300"
                            }
                            ${isCurrent ? "shadow-md shadow-blue-200" : ""}`}
                        >
                          {/* Checkmark icon */}
                          <svg
                            className="w-4 h-4"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M5 13l4 4L19 7"
                            />
                          </svg>
                        </div>
                        {/* Vertical line connecting to next step */}
                        {!isLast && (
                          <div
                            className={`w-0.5 h-8 my-1 ${i < activeStep ? "bg-[#2874F0]" : "bg-gray-200"}`}
                          />
                        )}
                      </div>

                      {/* Right: step label */}
                      <div className="pb-2 pt-1.5">
                        <p
                          className={`text-sm font-semibold ${isDone ? "text-gray-900" : "text-gray-400"}`}
                        >
                          {stepLabel}
                          {/* "CURRENT" badge on the active step */}
                          {isCurrent && (
                            <span className="ml-2 text-[10px] font-bold text-[#2874F0] bg-blue-50 px-2 py-0.5 rounded-full">
                              CURRENT
                            </span>
                          )}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* ── SECTION 3 & 4: Delivery Address + Price (side by side on desktop) ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Delivery Address */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="flex items-center gap-2 px-6 py-4 border-b border-gray-100 bg-gray-50">
              <svg
                className="w-4 h-4 text-[#2874F0]"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
              <h3 className="font-semibold text-gray-800 text-sm uppercase tracking-wide">
                Delivery Address
              </h3>
            </div>
            <div className="px-6 py-5">
              {addressError ? (
                <p className="text-sm text-red-400 italic">
                  Could not load address.
                </p>
              ) : address ? (
                <div className="text-sm text-gray-700 space-y-1">
                  <p className="font-bold text-gray-900 text-base">
                    {address.name || "Customer"}
                  </p>
                  <p>{address.street || address.addressLine1 || "—"}</p>
                  <p>
                    {[address.city, address.state].filter(Boolean).join(", ")}
                    {address.pincode ? ` – ${address.pincode}` : ""}
                  </p>
                  {address.phone && (
                    <p className="mt-2 pt-2 border-t border-gray-100">
                      <span className="text-gray-500">Phone: </span>
                      <span className="font-medium">{address.phone}</span>
                    </p>
                  )}
                </div>
              ) : (
                <p className="text-sm text-gray-400 italic">
                  Address unavailable.
                </p>
              )}
            </div>
          </div>

          {/* Price Details */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="flex items-center gap-2 px-6 py-4 border-b border-gray-100 bg-gray-50">
              <svg
                className="w-4 h-4 text-[#2874F0]"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 14l6-6m-5.5.5h.01m4.99 5h.01M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16l3.5-2 3.5 2 3.5-2 3.5 2z"
                />
              </svg>
              <h3 className="font-semibold text-gray-800 text-sm uppercase tracking-wide">
                Price Details
              </h3>
            </div>
            <div className="px-6 py-5 space-y-3 text-sm">
              {/* Price row: item price */}
              <div className="flex justify-between items-center">
                <span className="text-gray-600">
                  Price ({product?.quantity || 1} item
                  {product?.quantity > 1 ? "s" : ""})
                </span>
                <span>
                  ₹
                  {(productPrice * (product?.quantity || 1)).toLocaleString(
                    "en-IN",
                  )}
                </span>
              </div>

              {/* Price row: delivery */}
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Delivery Charges</span>
                <span className="text-green-600 font-semibold">FREE</span>
              </div>

              {/* Price row: discount (only if exists) */}
              {payment?.discount && (
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Discount</span>
                  <span className="text-green-600">
                    -₹{payment.discount.toLocaleString("en-IN")}
                  </span>
                </div>
              )}

              {/* Total */}
              <div className="flex justify-between items-center border-t border-dashed border-gray-200 pt-3">
                <span className="font-bold text-gray-900 text-base">
                  Total Amount
                </span>
                <span className="font-bold text-gray-900 text-base">
                  ₹{totalPrice.toLocaleString("en-IN")}
                </span>
              </div>

              {/* Payment method + status */}
              {paymentError ? (
                <p className="text-xs text-red-400 pt-1">
                  Payment details unavailable.
                </p>
              ) : (
                <div className="flex items-center justify-between pt-2 border-t border-gray-100">
                  <span className="text-gray-500">
                    {payment?.method || "Online Payment"}
                  </span>
                  <span
                    className={`font-semibold ${payment?.status === "Failed" ? "text-red-600" : "text-green-600"}`}
                  >
                    {payment?.status || "Paid"}
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* ── SECTION 5: Action Buttons ──────────────────────────────────── */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 px-6 py-4 flex flex-wrap gap-3">
          {/* Download Invoice */}
          <button className="flex items-center gap-2 px-6 py-2.5 bg-[#2874F0] text-white text-sm font-semibold rounded-xl hover:bg-[#1a65e0] active:scale-95 transition-all">
            <svg
              className="w-4 h-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
              />
            </svg>
            Download Invoice
          </button>

          {/* Cancel Order — hidden if already cancelled */}
          {!isCancelled && (
            <button className="flex items-center gap-2 px-6 py-2.5 border border-red-200 text-red-500 text-sm font-semibold rounded-xl hover:bg-red-50 active:scale-95 transition-all">
              <svg
                className="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
              Cancel Order
            </button>
          )}

          {/* Need Help */}
          <button className="flex items-center gap-2 px-6 py-2.5 border border-gray-200 text-gray-600 text-sm font-medium rounded-xl hover:bg-gray-50 active:scale-95 transition-all ml-auto">
            <svg
              className="w-4 h-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
              />
            </svg>
            Need Help?
          </button>
        </div>
      </div>
    </div>
  );
}
