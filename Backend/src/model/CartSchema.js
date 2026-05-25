const mongoose = require("mongoose");

const CartSchema = new mongoose.Schema(
  {
    customerID: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "SimpleAuthentication",
      required: true,
      unique: true,
    },
    items: [
      {
        id: String,
        name: String,
        category: String,
        price: Number,
        size: String,
        Quantity: {
          type: Number,
          default: 1,
        },
        totalAmount: {
          type: Number,
        },
        fittingDetails: String,
        productImages: [String],
        shopName: String,
        rating: Number,
        tailorID: String,
      },
    ],
  },
  { timestamps: true },
);

module.exports = mongoose.model("Cart", CartSchema);
