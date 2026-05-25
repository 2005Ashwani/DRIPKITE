const mongoose = require("mongoose");

const SavedLocationSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "SimpleAuthentication",
        required: true,
    },

    fullName: String,

    phoneNumber: {
        type: String,
        required: true
    },

    alternateNumber: String,

    addressType: {
        type: String,
        enum: ["Home", "Work", "Other"],
        default: "Home"
    },

    addressLine1: {
        type: String,
        required: true
    },

    addressLine2: String,

    landmark: String,

    locality: String,
    district: String,
    state: String,

    pincode: {
        type: String,
        required: true,
        minlength: 6,
        maxlength: 6
    },

    location: {
        type: {
            type: String,
            enum: ["Point"],
            default: "Point"
        },
        coordinates: {
            type: [Number], // [lng, lat]
            required: true
        }
    },

    isDefault: {
        type: Boolean,
        default: false
    }

}, { timestamps: true });

SavedLocationSchema.index({ location: "2dsphere" });

module.exports = mongoose.model("SavedLocation", SavedLocationSchema);