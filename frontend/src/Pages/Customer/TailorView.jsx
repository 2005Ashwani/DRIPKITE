import { useEffect, useState } from "react";
import DressNavBar from "../Customer/DressNavBar";
import CustomerNavBar from "../Customer/customerNavBar";
import { useLocation, useNavigate } from "react-router-dom";
import {
  addItems,
  IncreaseItems,
  DecreaseItems,
  RemoveItems,
  saveCartItems,
} from "../../slice/CartSlice";
import { useDispatch, useSelector } from "react-redux";

export default function TailorView() {
  const dispatch = useDispatch();
  const location = useLocation();
  const navigate = useNavigate();

  const { items } = useSelector((state) => state.cart);
  console.log("Cart Items from Redux:", items[0]);

  console.log("Cart Items:", items);

  const [size, setSize] = useState(null);
  const [InputClothDetail, setInputClothDetail] = useState("");

  useEffect(() => {
    console.log("The cloth Detail : ", InputClothDetail);
  }, [InputClothDetail]);

  const data = location.state;





  useEffect(() => {
    console.log("DATA:", data);
  }, [data]);

  // HANDLE ERROR (IMPORTANT)
  if (!data) {
    return (
      <div className="h-screen flex flex-col items-center justify-center ">
        <p className="text-lg mb-4">No product selected</p>
        <button
          onClick={() => navigate(-1)}
          className="bg-blue-500 text-white px-4 py-2 rounded"
        >
          Go Back
        </button>
      </div>
    );
  }

  // Set Data To Cart in a proper formate
  const SetDataToCart = async () => {
    if (!size) {
      alert("Please select a size before adding to cart.");
      return;
    }

    const cartItem = 
      {
        id: data.product._id, // Just the product ID
        name: data.product.productName,
        category: data.product?.category,
        price: data.product.productPrice,
        size: size,
        fittingDetails: InputClothDetail,
        productImages: data.product.productImages,
        shopName: data.product.shopName,
        rating: data?.product?.totalRatings,
        tailorID: data?.product?.tailorId,
      };
    

      // to check if the item with the same id and size already exists in the cart
    const existingItem = items.find(
      (item) => item.id === data.product._id && item.size === size, //  Match by id AND size
    );



    if (existingItem) {
      dispatch(IncreaseItems({ id: data.product._id, size: size }));
    } else {
      dispatch(addItems(cartItem));
    }

    await dispatch(saveCartItems()).unwrap();
    navigate("/Cart");
  };

  return (
    <div className="h-screen flex flex-col bg-gray-100">
      {/* NAV */}
      <CustomerNavBar />
      <DressNavBar />

      {/* MAIN */}
      <div className="flex flex-1 overflow-hidden w-full bg-gray-100">
        <div className="max-w-7xl mx-auto w-full flex gap-6 p-4">
          {/* LEFT - IMAGES */}
          <div className="w-1/2 overflow-y-auto">
            <div className="grid grid-cols-2 gap-4">
              {data.product.productImages?.map((img, i) => (
                <img
                  key={i}
                  src={img}
                  alt="product"
                  className="w-full h-64 object-cover rounded-lg"
                />
              ))}
            </div>
          </div>

          {/* RIGHT - DETAILS */}
          <div className="w-1/2 bg-white p-6 rounded-lg shadow overflow-y-auto text-black">
            {/* Select the size */}
            <div className="flex justify-around p-2 mb-4">
              <button
                className={`border-2 border-black px-2 py-2 rounded-xl cursor-pointer ${size === "S" ? "bg-black text-white" : "bg-white text-black"}`}
                onClick={() => setSize("S")}
              >
                S
              </button>{" "}
              <button
                className={`border-2 border-black px-2 py-2 rounded-xl cursor-pointer ${size === "M" ? "bg-black text-white" : "bg-white text-black"}`}
                onClick={() => setSize("M")}
              >
                M
              </button>
              <button
                className={`border-2 border-black px-2 py-2 rounded-xl cursor-pointer ${size === "L" ? "bg-black text-white" : "bg-white text-black"}`}
                onClick={() => setSize("L")}
              >
                L
              </button>
              <button
                className={`border-2 border-black px-2 py-2 rounded-xl cursor-pointer ${size === "XL" ? "bg-black text-white" : "bg-white text-black"}`}
                onClick={() => setSize("XL")}
              >
                XL
              </button>
              <button
                className={`border-2 border-black px-2 py-2 rounded-xl cursor-pointer ${size === "XXL" ? "bg-black text-white" : "bg-white text-black"}`}
                onClick={() => setSize("XXL")}
              >
                XXL
              </button>
              <button
                className={`border-2 border-black px-2 py-2 rounded-xl cursor-pointer ${size === "XXXL" ? "bg-black text-white" : "bg-white text-black"}`}
                onClick={() => setSize("XXXL")}
              >
                XXXL
              </button>
            </div>

            <h1 className="text-2xl font-bold mb-2">
              {data.product.productName}
            </h1>

            <p className="text-gray-700">{data.product?.category}</p>
            <p className="text-gray-700">{data.product.shopName}</p>

            <p className="text-gray-500 mb-3">{data.product.shopLocation}</p>

            {/* PRICE */}
            <div className="mb-4">
              <span className="text-green-600 text-xl font-bold">
                ₹{data.product.productPrice}
              </span>
              <span className="ml-2 text-green-500">{data.product.offer}</span>
            </div>

            {/* RATING */}
            <div className="mb-4">
              ⭐ {data.product.averageRating} ({data.product.totalRatings}{" "}
              ratings)
            </div>

            {/* HIGHLIGHT */}
            <p className="font-medium mb-2">{data.product.productHighlight}</p>

            {/* DETAILS */}
            <p className="text-gray-600 mb-6">
              {data.product.productAllDetail}
            </p>

            {/* BUTTONS */}
            <div className="flex gap-4 mb-6">
              <button
                className={`bg-gray-200 px-6 py-3 rounded font-semibold cursor-pointer border border-black hover:bg-green-400 hover:border-white ${data?.product?._id ? "bg-green-400 text-white border-green-400" : "bg-white text-black"}`}
                onClick={() => SetDataToCart()}
              >
                Add to Cart
              </button>
              <button className="bg-yellow-400 px-6 py-3 rounded font-semibold cursor-pointer">
                Buy Now
              </button>
            </div>

            {/* // Write about the type of fitting */}
            <div>
              <input
                type="text"
                placeholder="Fitting Details"
                className="input input-xs bg-gray-100 h-20 w-[90%] rounded"
                onChange={(e) => setInputClothDetail(e.target.value)}
              />
            </div>

            {/* REVIEWS */}
            <div>
              <h2 className="text-lg font-semibold mb-3">Reviews</h2>

              {data.reviews?.length > 0 ? (
                data.reviews.map((rev, i) => (
                  <div key={i} className="border-b py-2">
                    <p>⭐ {rev.rating}</p>
                    <p className="text-sm">{rev.message}</p>
                    <p className="text-xs text-gray-400">
                      Fitting: {rev.fitting}
                    </p>
                  </div>
                ))
              ) : (
                <p>No reviews yet</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
