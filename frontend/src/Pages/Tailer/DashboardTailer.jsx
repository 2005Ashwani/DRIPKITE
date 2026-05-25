import NavbarPegionBoy from "./tailerNavBar";
import deliveryBoy from "../../assets/tailor.png";
import Auto from "../../assets/auto-rickshaw.svg";
import {
  Truck,
  Bird,
  ArrowBigRight,
  Package,
  Circle,
  ScissorsLineDashed,
  Scissors,
} from "lucide-react";
import { useSelector } from "react-redux";
import { useEffect, useState } from "react";
import axiosClient from "../../utils/axiosClient";
const baseURL = axiosClient.defaults.baseURL; // reuse what axios already has

export default function TailerDashboard() {
  const { user } = useSelector((state) => state.simpleAuth);
  const [startRide, setStartRide] = useState(false);
  const [orders, setOrders] = useState([]);
  const [totalOrders, setTotalOrders] = useState([]);
  const [connectionStatus, setConnectionStatus] = useState("idle"); // idle | connecting | connected | error
  const [productDetails, setProductDetails] = useState({});

  useEffect(() => {
    if (!startRide) return; // Only start SSE when ride is active

    setConnectionStatus("connecting");
    console.log("🔌 Connecting to order stream...");

    // Use EventSource for SSE — NOT axios
    const eventSource = new EventSource(`${baseURL}/simpleAuth/orderWatch`, {
      withCredentials: true,
    });

    eventSource.onopen = () => {
      setConnectionStatus("connected");
      console.log(" SSE connection established.");
    };

    eventSource.onmessage = (event) => {
      try {
        const newOrder = JSON.parse(event.data);
        console.log(" New Order received as :", newOrder);
        setOrders((prev) => [newOrder, ...prev]); // newest first
      } catch (err) {
        console.error("Failed to parse order data:", err);
      }
    };

    eventSource.onerror = (err) => {
      console.error(" SSE Error:", err);
      setConnectionStatus("error");
      eventSource.close();
    };

    // Cleanup on unmount or when startRide turns false
    return () => {
      console.log(" Closing SSE connection.");
      eventSource.close();
      setConnectionStatus("idle");
    };
  }, [startRide]);

  const handleAccept = (orderId) => {
    setTotalOrders((items) => [
      ...items,
      {
        orders: orders,
        acceptedAt: new Date(),
        totalOrder: items.length + 1, //  increment
        deleveryDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), //send the delivery
      },
    ]);

    orders.map((itm) => (itm.status = "Accepted")); // Order Accepted by Tailer

    console.log(" Accepted order:", orderId);

    setOrders((prev) => prev.filter((o) => o._id !== orderId));
  };

  const handleReject = (orderId) => {
    console.log(" Rejected order:", orderId);

    setOrders((prev) => prev.filter((o) => o._id !== orderId));
    // TODO: call your reject API here
  };

  useEffect(() => {
    console.log("The Total Accepted order is : ", totalOrders);

    console.log("The delivery order location is : ", orders);
  }, [totalOrders, orders]);

  const fetchProductDetails = async (productId) => {
    try {
      const res = await axiosClient.get(`/simpleAuth/cloth/${productId}`);
      console.log("The Cloth details :", res.data.data);
      return res.data.data;
    } catch (err) {
      console.error("Error fetching product:", err);
      return null;
    }
  };

  const handleAcceptedOrder = async () => {
    try {
      const res = await axiosClient.post(
        "/tailerAuth/tailerAcceptedOrder",
        orders,
      );
      console.log(res.data);
    } catch (error) {
      console.log("The order not Saved : ", error);
    }
  };

  useEffect(() => {
    const loadProducts = async () => {
      let productMap = { ...productDetails };

      for (const order of orders) {
        for (const item of order.itemDetails) {
          if (!productMap[item.productId]) {
            const data = await fetchProductDetails(item.productId);
            if (data) {
              productMap[item.productId] = data;
            }
          }
        }
      }

      setProductDetails(productMap);
    };

    if (orders.length > 0) {
      loadProducts();
    }

    handleAcceptedOrder();
  }, [orders]);

  return (
    <div
      className="min-h-screen bg-cover bg-center relative"
      style={{ backgroundImage: `url(${deliveryBoy})` }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/10 backdrop-blur-xs"></div>

      {/* Navbar */}
      <div className="relative z-10">
        <NavbarPegionBoy />
      </div>

      {startRide ? (
        <div className="relative text-white p-5 mt-5 flex gap-6 h-[80vh]">
          {/* Left — Orders Panel */}
          <div className="bg-[rgba(54,59,65,0.4)] backdrop-blur-md p-6 w-1/2 rounded-xl shadow-lg flex flex-col gap-4">
            {/* Header */}
            <div className="flex items-center justify-between mb-2">
              <h1 className="text-xl font-semibold text-white">
                Incoming Orders
              </h1>
              {/* Connection status badge */}
              <span
                className={`text-xs px-3 py-1 rounded-full font-medium ${
                  connectionStatus === "connected"
                    ? "bg-green-500/20 text-green-800"
                    : connectionStatus === "connecting"
                      ? "bg-yellow-500/20 text-yellow-400"
                      : connectionStatus === "error"
                        ? "bg-red-500/20 text-red-400"
                        : "bg-gray-500/20 text-gray-400"
                }`}
              >
                {connectionStatus === "connected" ? (
                  <div className="flex text-white">
                    <Circle className="flex  " />
                    <h1 className="pt-1 pl-2">Live</h1>
                  </div>
                ) : connectionStatus === "connecting" ? (
                  <>
                    <Circle className="flex gap-5 " />
                    <h1 className="pt-1">DConnecting</h1>
                  </>
                ) : connectionStatus === "error" ? (
                  <div className="flex gap-5 ">
                    <Circle className="flex gap-5 " />
                    <h1 className="pt-1">Disconnected</h1>
                  </div>
                ) : (
                  <>
                    <Circle className="flex gap-5 " />

                    <h1 className="pt-1">D Idle</h1>
                  </>
                )}
              </span>
            </div>

            {/* Order List */}

            <div className="flex flex-col gap-3 overflow-y-auto max-h-[50vh] pr-1">
              {orders.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-40 text-gray-400 gap-2">
                  <Package size={36} className="opacity-40" />
                  <p className="text-sm">Waiting for new orders...</p>
                </div>
              ) : (
                orders.map((order) => (
                  <div className="flex flex-col">
                    {" "}
                    <div className="flex flex-col gap-2 bg-gray-400/20 p-4 rounded-lg border border-white/10">
                      {/* Top Row */}
                      <div className="flex items-center justify-between">
                        {/* Route */}
                        <div className="flex items-center gap-3 text-base font-semibold">
                          <span className="text-yellow-300">{"Origin"}</span>
                          <ArrowBigRight size={20} className="text-white" />
                          <span className="text-green-400">
                            {order.to || "Destination"}
                          </span>
                        </div>

                        {/* Buttons */}
                        <div className="flex gap-2">
                          <button
                            onClick={() => handleAccept(order._id)}
                            className="px-3 py-1.5 bg-green-500 rounded-lg hover:bg-green-600 transition text-sm font-medium"
                          >
                            Accept
                          </button>

                          <button
                            onClick={() => handleReject(order._id)}
                            className="px-3 py-1.5 bg-red-500 rounded-lg hover:bg-red-600 transition text-sm font-medium"
                          >
                            Reject
                          </button>
                        </div>
                      </div>

                      {/* Bottom Row */}
                      <div className="flex flex-col gap-3 mt-2">
                        {order.itemDetails?.map((item, index) => {
                          const product = productDetails[item.productId];

                          return (
                            <div
                              key={index}
                              className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-xl p-4 shadow-lg hover:shadow-xl transition-all duration-300 animate-fade-in"
                            >
                              {/* Header */}
                              <div className="flex justify-between items-center mb-2">
                                <h2 className="text-sm font-semibold text-yellow-300 flex items-center gap-2">
                                  <Package size={16} /> New Stitch Order
                                </h2>
                                <span className="text-xs bg-green-500/20 text-green-300 px-2 py-1 rounded-full">
                                  {item.update}
                                </span>
                              </div>

                              {/* Product Info */}
                              {product ? (
                                <div className="flex gap-4">
                                  {/* Image */}
                                  <div className="w-20 h-20 rounded-lg overflow-hidden border border-white/20">
                                    <img
                                      src={product?.productImages?.[0]}
                                      alt="product"
                                      className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                                    />
                                  </div>

                                  {/* Details */}
                                  <div className="flex flex-col flex-1">
                                    <h3 className="text-lg font-semibold text-white">
                                      {product?.productName}
                                    </h3>

                                    <p className="text-xs text-gray-300">
                                      {product?.productAllDetail}
                                    </p>

                                    <div className="flex flex-wrap gap-2 mt-2 text-xs">
                                      <span className="bg-blue-500/20 px-2 py-1 rounded">
                                        {product?.category}
                                      </span>

                                      <span className="bg-purple-500/20 px-2 py-1 rounded">
                                        Size: {item.size}
                                      </span>

                                      {item.fittingDetails && (
                                        <span className="bg-pink-500/20 px-2 py-1 rounded">
                                          <span className="text-green-500">
                                            Item Modifiction :{" "}
                                          </span>
                                          {item.fittingDetails}
                                        </span>
                                      )}
                                    </div>

                                    <div className="flex justify-between items-center mt-3">
                                      <p className="text-green-400 font-bold text-sm">
                                        ₹{product?.productPrice}
                                      </p>

                                      <div className="flex items-center gap-1 text-yellow-400 text-xs">
                                        <Scissors size={14} />
                                        <span>Tailor Job</span>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              ) : (
                                <div className="flex items-center gap-2 text-gray-400 animate-pulse">
                                  <Circle size={14} />
                                  <p>Loading product...</p>
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Stop Ride Button */}
            <button
              onClick={() => {
                setStartRide(false);
                setOrders([]);
              }}
              className="mt-auto px-4 py-2 bg-white/10 hover:bg-white/20 border border-white/20 rounded-lg text-sm transition"
            >
              🛑 Stop Ride
            </button>
          </div>

          {/* Right — Vehicle Display */}
          <div className="w-1/2 bg-[rgba(54,59,65,0.3)] backdrop-blur-md p-6 rounded-xl flex ">
            {/* Earnings */}
            <p className="text-sm text-gray-300">
              Today's Earnings:
              <span className="text-green-400 font-bold text-base">₹1200</span>
            </p>
          </div>
        </div>
      ) : (
        /* Welcome Screen */
        <div className="relative z-10 flex items-center justify-center h-[80vh]">
          <div className="bg-white/10 backdrop-blur-xl p-10 rounded-3xl shadow-2xl text-white text-center border border-white/20">
            <div className="flex justify-center mb-4">
              <ScissorsLineDashed
                size={40}
                className="text-orange-400 animate-bounce"
              />
            </div>
            <h1 className="text-4xl font-bold mb-4">
              Welcome, {user?.firstName || "ABC"}
            </h1>
            <p className="text-lg opacity-80">
              Track your Daily striching, earnings & notifications in one place.
            </p>
            <button
              className="flex items-center justify-center gap-2 mx-auto px-6 py-3 bg-gradient-to-r from-amber-600 to-orange-700 text-white rounded-full hover:scale-105 hover:shadow-xl transition-all duration-300 mt-6 cursor-pointer"
              onClick={() => setStartRide(true)}
            >
              <Scissors size={20} />
              Start Ride
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
