import { useEffect, useState } from "react";
import axiosClient from "../../utils/axiosClient";
import { useNavigate } from "react-router-dom";
import { useLocation } from "react-router-dom";
import { CreditCard, Lock, ShieldCheck } from "lucide-react";

export default function CustomerRazorpay() {
  const [loading, setLoading] = useState(false);
  const [paymentResponse, setPaymentResponse] = useState({});
  const [key, setKey] = useState("");
  const [customerDetails, setCustomerDetails] = useState();

  const navigate = useNavigate();
  const location = useLocation();
  const { item, deliveryLocation, totalPrice } = location.state || {};

  useEffect(() => {
    const fetchKey = async () => {
      try {
        const res = await axiosClient.get("/simpleAuth/getPaymentKey");
        setKey(res?.data?.key);
        console.log(
          "!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!",
          res?.data?.CustomerDetails?.firstName,
        );
        setCustomerDetails(res?.data?.CustomerDetails);
      } catch (error) {
        console.error("Error fetching payment key:", error);
      }
    };
    fetchKey();
  }, []);

  useEffect(() => {
    console.log(customerDetails);
  }, [customerDetails]);

  //  Accepts reply as a parameter — no re-construction from `item`
  const handleSaveOrder = async (reply) => {
    try {
      const res = await axiosClient.post("/simpleAuth/saveOrders", {
        status: "success",
        itemDetails: reply,
        deliveryLocation: deliveryLocation._id,
      });
      console.log("Order saved:", res);
    } catch (error) {
      console.log("Error saving order:", error);
    }
  };

  const handlePayment = async () => {
    if (loading) return;
    setLoading(true);

    try {
      //  Single source of truth — built once, reused everywhere
      const reply = Object.values(item)
        .filter((i) => i && i.id && i.price)
        .map((i) => ({
          productId: i.id.split("_")[0],
          tailorId: i.tailorID || null,
          deliveryBoyId: null,
          size: i.size,
          quantity: i.Quantity,
          fittingDetails: i.fittingDetails || "",
          update: "Pending",
          price: i.price,
        }));

      const { data: order } = await axiosClient.post("/simpleAuth/buypayment", {
        deliveryLocationId: deliveryLocation._id,
        reply,
      });

      const amount = order.order.totalAmount;
      const order_ID = order.order.order_id;

      if (!amount || !order_ID) {
        alert("Error: Invalid payment data. Please try again.");
        setLoading(false);
        return;
      }

      setPaymentResponse({ amount, order_ID });

      const options = {
        key,
        amount: amount * 100,
        currency: "INR",
        name: `${customerDetails?.firstName || ""} ${customerDetails?.lastName || ""}`
          .trim()
          .toUpperCase(),
        description: "Test Transaction",
        order_id: order_ID,
        image: "../../assets/deliveryBoy.jpg",

        prefill: {
          name: `${customerDetails?.firstName || ""} ${customerDetails?.lastName || ""}`
            .trim()
            .toUpperCase(),
          contact: customerDetails?.number || "",
          email: customerDetails?.email || "",
        },

        handler: async function (razorpayResponse) {
          try {
            const verifyRes = await axiosClient.post(
              "/simpleAuth/verifyPayment",
              {
                razorpay_payment_id: razorpayResponse.razorpay_payment_id,
                razorpay_order_id: razorpayResponse.razorpay_order_id,
                razorpay_signature: razorpayResponse.razorpay_signature,
                deliveryLocationId: deliveryLocation._id,
                reply,
              },
            );

            if (verifyRes?.data?.success) {
              await handleSaveOrder(reply);
              navigate("/Orders");
            } else {
              alert(
                "Payment verification failed: " +
                  (verifyRes?.data?.message || "Unknown error"),
              );
            }
          } catch (error) {
            const errorMessage =
              error?.response?.data?.message ||
              error?.message ||
              "Unknown error occurred";
            alert("Verification error: " + errorMessage);
          } finally {
            setLoading(false);
          }
        },
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (error) {
      console.error("Payment error:", error);
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-orange-100 via-white to-orange-200 relative overflow-hidden">
      <div className="absolute w-[400px] h-[400px] bg-orange-400 opacity-20 blur-3xl rounded-full top-[-100px] left-[-100px] animate-pulse"></div>
      <div className="absolute w-[350px] h-[350px] bg-orange-300 opacity-20 blur-3xl rounded-full bottom-[-100px] right-[-100px] animate-pulse"></div>

      <div className="backdrop-blur-xl bg-white/60 border border-white/30 shadow-2xl rounded-3xl p-8 w-[90%] max-w-md text-center space-y-6 transition-all duration-300 hover:shadow-orange-200">
        <div className="text-2xl font-bold text-gray-800">
          Complete Your Payment
        </div>

        <p className="text-gray-600 text-sm">
          Just one final step to unlock everything 🚀
        </p>

        <div className="flex items-center justify-center gap-2 text-3xl font-bold text-orange-600">
          <CreditCard size={28} />₹{totalPrice}
        </div>

        <div className="flex justify-center gap-6 text-gray-500 text-sm">
          <div className="flex items-center gap-1">
            <Lock size={16} /> Secure
          </div>
          <div className="flex items-center gap-1">
            <ShieldCheck size={16} /> Trusted
          </div>
        </div>

        <button
          onClick={handlePayment}
          disabled={loading}
          className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-orange-500 to-orange-600 text-white px-6 py-3 rounded-xl font-semibold shadow-lg hover:shadow-orange-300 hover:scale-105 active:scale-95 transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed"
        >
          <CreditCard size={20} />
          {loading ? "Processing..." : `Pay ₹${totalPrice}`}
        </button>

        <p className="text-xs text-gray-500">
          100% secure payment powered by Razorpay
        </p>
      </div>
    </div>
  );
}
