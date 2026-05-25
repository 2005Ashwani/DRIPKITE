const mongoose = require("mongoose");

const AddTailerClothSchema = new mongoose.Schema({

    // changes needed 
    tailorId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "TailerAuthentication",
        required: true
    },

    productImages: [String],

    productName: {
        type: String,
        required: true,
        trim: true
    },

    category: {
        type: String,
        enum: ["Shirt","FormalWear", "Suit", "Blouse", "Lehenga", "Kurta", "Tshirt","Saree", "CoatPant", "Jacket","School","KidsWear","WinterWear","PartyWear","Sport","EthnicWear"],
        required: true
    },

    shopName: {
        type: String,
        required: true
    },

    shopLocation: {
        type: String,
        required: true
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

    offer: {
        type: String
    },

    productPrice: {
        type: Number,
        required: true
    },

    isAvailable: {
        type: Boolean,
        default: true
    },

    // Reviews System (Better Design)
    reviews: [
        {
            userId: {
                type: mongoose.Schema.Types.ObjectId,
                ref: "TailerAuthentication",
            },

            rating: {
                type: Number,
                min: 1,
                max: 5
            },

            message: {
                type: String,
                minlength: 5,
                maxlength: 200
            },

            fitting: {
                type: String,
                enum: ["Perfect", "Good", "Loose", "Tight"]
            }
        }
    ],

    // aggregate Rating (for fast UI)
    averageRating: {
        type: Number,
        default: 0
    },

    totalRatings: {
        type: Number,
        default: 0
    },

    ratingCategory: {
        type: String,
        enum: ["Good", "Average", "Best"]
    },

    returnPolicy: {
        type: String,
        required: true
    },

    productHighlight: {
        type: String,
        required: true
    },

    productAllDetail: {
        type: String
    }

}, { timestamps: true });

// Create geospatial index for location-based queries
AddTailerClothSchema.index({ location: "2dsphere" });

module.exports = mongoose.model("AddCloth", AddTailerClothSchema);