const mongoose = require("mongoose");

const PigeonBoyAuthSchema = new mongoose.Schema({
    SimpleAuthenticationID: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "SimpleAuthentication",
        required: true,
        unique: true // one user = one pigeonBoy profile
    },

    gender: {
        type: String,
        enum: ["male", "female", "other"],
        required: true
    },

    age: {
        type: Number,
        required: true,
        min: 16,
        max: 60,
    },

    location: {
        state: {
            type: String,
            required: true
        },
        district: {
            type: String,
            required: true
        },
        locality: {
            type: String,
            required: true
        },
        pincode: {
            type: String,
            required: true,
            minlength: 6,
            maxlength: 6
        },
        currentLocation: {
            type: String
        },
        Latitude: {
            type: Number
        },
        Longitude: {
            type: Number
        }


    },

    aadhaar: {
        type: String,
        required: true,
        minlength: 12,
        maxlength: 12
    },

    vehicleImage: {
        type: String, // URL / path
        required: true
    },

    vehicleNumber: {
        type: String,
        required: true,
        minlength: 8,
        maxlength: 20,
        uppercase: true
    },

    vehicleName: {
        type: String,
        required: true
    },

    licenceNumber: {
        type: String,
        required: true,
        unique: true,
        uppercase: true
    },

    insuranceNumber: {
        type: String,
        required: true,
        minlength: 8,
        maxlength: 20,
        uppercase: true
    },

    insuranceExpiry: {
        type: Date,
        required: true
    },

    isAvailable: {
        type: Boolean,
        default: false
    },

    isVerified: {
        type: Boolean,
        default: false
    },

    rating: {
        type: Number,
        default: 0,
        min: 0,
        max: 5
    }

}, { timestamps: true });

module.exports = mongoose.model("PigeonBoyAuthentication", PigeonBoyAuthSchema);
