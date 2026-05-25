import { useEffect, useState } from "react";
import NavBar from "./customerNavBar";
import DressNavBar from "./DressNavBar";
import axiosClient from "../../utils/axiosClient";
import { useNavigate } from "react-router-dom";

export default function Orders() {
  const navigate = useNavigate();

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("All");

  // ── Fetch orders on page load ─────────────────────────────────────────────
  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await axiosClient.get("/simpleAuth/getOrders");
        const data = Array.isArray(res.data) ? res.data : [res.data];
        setOrders(data);
      } catch (err) {
        console.error("Error fetching orders:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

 
  const allItems = orders.flatMap((order) =>
    (order.itemDetails || []).map((item) => ({ item, order })),
  );

  // ── Apply filter tab (All / Pending / Shipped / Delivered / Cancelled) ───
  const filteredItems =
    filter === "All"
      ? allItems
      : allItems.filter(({ item }) => item.update === filter);

  // ── Progress bar steps ────────────────────────────────────────────────────
  const progressSteps = ["Order Placed", "Processing", "Shipped", "Delivered"];
  const stepIndexMap = { Pending: 1, Shipped: 2, Delivered: 3, Cancelled: 0 };

  return (
    <div className="w-full min-h-screen bg-[#F1F3F6] text-black font-sans">
      <NavBar />
      <DressNavBar />

      <div className="max-w-5xl mx-auto px-4 py-6">
        {/* ── Page Header ───────────────────────────────────────────────── */}
        <div className="mb-5">
          <h1 className="text-2xl font-bold text-gray-900">My Orders</h1>
          {!loading && (
            <p className="text-sm text-gray-500 mt-0.5">
              {allItems.length} item{allItems.length !== 1 ? "s" : ""} total
            </p>
          )}
        </div>

        {/* ── Filter Tabs ───────────────────────────────────────────────── */}
        <div className="flex gap-2 mb-5 overflow-x-auto pb-1">
          {["All", "Pending", "Shipped", "Delivered", "Cancelled"].map(
            (tab) => (
              <button
                key={tab}
                onClick={() => setFilter(tab)}
                className={`px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap border transition-all
                ${
                  filter === tab
                    ? "bg-[#2874F0] text-white border-[#2874F0]"
                    : "bg-white text-gray-600 border-gray-200 hover:border-[#2874F0] hover:text-[#2874F0]"
                }`}
              >
                {tab}
              </button>
            ),
          )}
        </div>

        {/* ── Order List ────────────────────────────────────────────────── */}
        <div className="flex flex-col gap-4">
          {/* Loading skeletons */}
          {loading && (
            <>
              {[1, 2, 3].map((n) => (
                <div
                  key={n}
                  className="w-full bg-white rounded-2xl border border-gray-100 p-5 animate-pulse"
                >
                  <div className="flex gap-5">
                    <div className="w-28 h-28 bg-gray-200 rounded-xl flex-shrink-0" />
                    <div className="flex-1 space-y-3 pt-1">
                      <div className="h-3 bg-gray-200 rounded w-1/4" />
                      <div className="h-4 bg-gray-200 rounded w-2/3" />
                      <div className="h-3 bg-gray-200 rounded w-1/3" />
                    </div>
                  </div>
                </div>
              ))}
            </>
          )}

          {/* Empty state */}
          {!loading && filteredItems.length === 0 && (
            <div className="flex flex-col items-center justify-center py-20 bg-white rounded-2xl border border-gray-100">
              <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                <svg
                  className="w-10 h-10 text-gray-400"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M20 7l-8-4-8 4m16 0v10a2 2 0 01-2 2H6a2 2 0 01-2-2V7m16 0l-8 4-8-4"
                  />
                </svg>
              </div>
              <p className="text-gray-500 font-medium">No orders found</p>
              <p className="text-gray-400 text-sm mt-1">
                Your orders will appear here once placed
              </p>
            </div>
          )}

          {/* Order cards */}
          {!loading &&
            filteredItems.map(({ item, order }) => {
              // Format the placed date
              const placedDate = item.createdAt
                ? new Date(item.createdAt).toLocaleDateString("en-IN", {
                    day: "numeric",
                    month: "short",
                    year: "numeric",
                  })
                : "—";

              // Which step is active on the mini progress bar
              const activeStep = stepIndexMap[item.update] ?? 1;

              // Status badge colors — pick based on item.update value
              const statusColors = {
                Pending: {
                  bg: "bg-amber-50",
                  text: "text-amber-700",
                  dot: "bg-amber-400",
                },
                Shipped: {
                  bg: "bg-blue-50",
                  text: "text-blue-700",
                  dot: "bg-blue-500",
                },
                Delivered: {
                  bg: "bg-green-50",
                  text: "text-green-700",
                  dot: "bg-green-500",
                },
                Cancelled: {
                  bg: "bg-red-50",
                  text: "text-red-700",
                  dot: "bg-red-500",
                },
              };
              const badge = statusColors[item.update] || statusColors.Pending;

              return (
                <div
                  key={item._id}
                  className="w-full bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow"
                >
                  {/* Top grey meta bar: Order ID + date */}
                  <div className="flex items-center justify-between px-5 py-2.5 bg-gray-50 border-b border-gray-100">
                    <p className="text-xs text-gray-500">
                      Order ID:{" "}
                      <span className="font-semibold text-gray-700">
                        #{order._id?.slice(-8).toUpperCase()}
                      </span>
                    </p>
                    <p className="text-xs text-gray-500">
                      Placed on{" "}
                      <span className="font-medium text-gray-700">
                        {placedDate}
                      </span>
                    </p>
                  </div>

                  <div className="flex flex-col md:flex-row">
                    {/* Middle section: name, info pills, progress bar */}
                    <div className="flex flex-col flex-1 p-5 gap-3">
                      {/* Item name + status badge */}
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="font-semibold text-gray-900 text-base leading-tight">
                            {item.name || "Custom Design Item"}
                          </p>
                          <p className="text-xs text-gray-400 mt-0.5">
                            {item.category || "Apparel"}
                          </p>
                        </div>

                        {/* Status badge */}
                        <span
                          className={`inline-flex items-center gap-1.5 text-[11px] font-bold px-2.5 py-1 rounded-full ${badge.bg} ${badge.text}`}
                        >
                          <span
                            className={`w-1.5 h-1.5 rounded-full ${badge.dot}`}
                          />
                          {(item.update || "UNKNOWN").toUpperCase()}
                        </span>
                      </div>

                      {/* Info pills: size, qty, tailor */}
                      <div className="flex flex-wrap gap-2">
                        <span className="text-xs bg-gray-100 text-gray-600 px-3 py-1 rounded-full">
                          Size:{" "}
                          <span className="font-medium text-gray-800">
                            {item.size || "Custom"}
                          </span>
                        </span>
                        <span className="text-xs bg-gray-100 text-gray-600 px-3 py-1 rounded-full">
                          Qty:{" "}
                          <span className="font-medium text-gray-800">
                            {item.quantity}
                          </span>
                        </span>
                        <span className="text-xs bg-gray-100 text-gray-600 px-3 py-1 rounded-full">
                          Tailor:{" "}
                          <span className="font-medium text-gray-800">
                            {item.tailorId ? "Assigned ✓" : "Not Assigned"}
                          </span>
                        </span>
                      </div>

                      {/* Mini progress bar — only shown when NOT cancelled */}
                      {item.update !== "Cancelled" && (
                        <>
                          <div className="flex items-center">
                            {progressSteps.map((step, i) => (
                              <div
                                key={step}
                                className="flex items-center flex-1 last:flex-none"
                              >
                                {/* Dot: blue if reached, grey if not */}
                                <div
                                  className={`w-2.5 h-2.5 rounded-full flex-shrink-0 border-2
                                  ${i <= activeStep ? "bg-[#2874F0] border-[#2874F0]" : "bg-white border-gray-300"}`}
                                />
                                {/* Connector line between dots */}
                                {i < progressSteps.length - 1 && (
                                  <div
                                    className={`flex-1 h-0.5 ${i < activeStep ? "bg-[#2874F0]" : "bg-gray-200"}`}
                                  />
                                )}
                              </div>
                            ))}
                          </div>
                          {/* Current step label */}
                          <p className="text-[11px] text-gray-500 -mt-1">
                            <span className="font-medium text-[#2874F0]">
                              {progressSteps[activeStep]}
                            </span>
                          </p>
                        </>
                      )}
                    </div>

                    {/* Right section: total price + View Details button */}
                    <div className="flex flex-row md:flex-col items-center justify-between md:justify-end gap-3 px-5 pb-4 pt-2 md:py-5 md:border-l border-t md:border-t-0 border-gray-100">
                      <div className="text-right">
                        {item.quantity > 1 && (
                          <p className="text-xs text-gray-400">
                            ₹{item.price} × {item.quantity}
                          </p>
                        )}
                      </div>

                      <button
                        onClick={() =>
                          navigate("/OrderDetails", {
                            state: {
                              orderId: order._id,
                              productId: item.productId,
                              deliveryLocationId: order.deliveryLocationId,
                              quantity: item.quantity,
                            },
                          })
                        }
                        className="px-5 py-2 bg-[#2874F0] text-white text-sm font-semibold rounded-lg hover:bg-[#1a65e0] active:scale-95 transition-all whitespace-nowrap"
                      >
                        View Details
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
        </div>
      </div>
    </div>
  );
}
