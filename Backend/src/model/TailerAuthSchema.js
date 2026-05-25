const mongoose = require("mongoose");

const TailerSchema = new mongoose.Schema({
    SimpleAuthenticationID: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "SimpleAuthentication",
        required: true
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
        }
    },

    aadhaar: {
        type: String,
        required: true,
        minlength: 12,
        maxlength: 12,
        unique: true,

    },

    clothExample: {
        type: String,
        required: true
    },

    shopRegisterNumber: {
        type: String,
        minlength: 8,
        maxlength: 20
    },

    shopName: {
        type: String,
        required: true
    }


});

module.exports = mongoose.model("TailerAuthentication", TailerSchema);
