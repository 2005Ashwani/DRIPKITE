const mongoose = require("mongoose");


const orderSchema = new mongoose.Schema({
    customerID: { type: mongoose.Schema.Types.ObjectId, ref: 'CustomerAuthentication' },

    deliveryLocationId: { type: mongoose.Schema.Types.ObjectId, ref: 'SavedLocation' },
    orderPaymentID: { type: mongoose.Schema.Types.ObjectId, ref: "storeCustomerPayment" },

    "status": {
        type: String,
    },
    "itemDetails": [
        {
            "productId": { type: mongoose.Schema.Types.ObjectId, ref: 'AddCloth' },
            tailorId: { type: mongoose.Schema.Types.ObjectId, ref: 'TailerAuthentication' },
            deliveryBoyId: { type: mongoose.Schema.Types.ObjectId, ref: 'PigeonBoyAuthentication', default: null },
            "size": String,
            "quantity": Number,
            "fittingDetails": String,
            "price": Number,
            "update": {
                type: String,
                enum: ['Pending', 'Accepted', 'In Progress', 'Ready for Delivery', 'Out for Delivery', 'Delivered', 'Cancelled'],
                default: 'Pending'
            },
            createdAt: { type: Date, default: Date.now }
        }]

})

module.exports = mongoose.model("Order", orderSchema)

