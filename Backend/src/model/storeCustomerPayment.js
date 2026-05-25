const mongoose = require("mongoose");

const storeCustomerPaymentScheme = new mongoose.Schema({
    customerID: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "CustomerAuthentication",
    },

    order_ID: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Order",
    },

    payment_ID: {
        type: String,
    },

    items: [
        {
            productId: {
                type: mongoose.Schema.Types.ObjectId,
                ref: "AddCloth",
            },
            price: Number,
        },
    ],

    totalAmount: Number,

    currency: {
        type: String,
        default: "INR",
    },

    status: {
        type: String,
        enum: ["created", "success", "failed"],
        default: "created",
    },
}, { timestamps: true });

module.exports = mongoose.model(
    "storeCustomerPayment",
    storeCustomerPaymentScheme
);