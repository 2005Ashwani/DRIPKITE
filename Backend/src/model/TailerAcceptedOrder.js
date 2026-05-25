const mongoose = require("mongoose");

const TailerAcceptedOrderSchema = new mongoose.Schema({
    customerID: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "SimpleAuthentication",
        required: true,
    },
    orderDetails: [
        {
            acceptedAt: {
                type: Date,
                default: Date.now
            },
            deliveryDate: {
                type: Date
            },
            productId: {
                type: mongoose.Schema.Types.ObjectId,
                ref: "AddCloth",
                required: true,
            },
            deliveryBoyId: {
                type: mongoose.Schema.Types.ObjectId,
                ref: "PigeonBoyAuthentication",
                default:null,
            },
            size: {
                type: String,
            },
            fittingDetails: {
                type: String
            },
            deleveryID: {
                type: String
            },
            price: {
                type: Number
            },
            update: {
                type: String
            },
        }
    ]
}, { timestamps: true });

module.exports = mongoose.model("TailerAcceptedOrder", TailerAcceptedOrderSchema);