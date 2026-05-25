const validator = require("validator");

const validatePigeon = (data) => {

    //  Required fields
    const mandatoryFields = [
        "gender",
        "age",
        "location",
        "aadhaar",
        "vehicleImage",
        "vehicleNumber",
        "vehicleName",
        "licenceNumber",
        "insuranceNumber",
        "insuranceExpiry",
    ];

    for (const field of mandatoryFields) {
        if (data[field] === undefined || data[field] === null) {
            throw new Error(`${field} is required`);
        }
    }

    // ===== Gender =====
    if (!["male", "female", "other"].includes(data.gender)) {
        throw new Error("Invalid gender");
    }

    // ===== Age =====
    const age = Number(data.age);
    if (!Number.isInteger(age) || age < 16 || age > 60) {
        throw new Error("Age must be between 16 and 60");
    }

    // ===== Location =====
    const { state, district, locality, pincode } = data.location || {};

    if (!state || !district || !locality || !pincode) {
        throw new Error("Complete location is required");
    }

    if (
        !validator.isLength(String(pincode), { min: 6, max: 6 }) ||
        !validator.isNumeric(String(pincode))
    ) {
        throw new Error("Invalid pincode");
    }

    // ===== Aadhaar =====
    if (
        !validator.isLength(String(data.aadhaar), { min: 12, max: 12 }) ||
        !validator.isNumeric(String(data.aadhaar))
    ) {
        throw new Error("Invalid Aadhaar number");
    }

    // ===== Vehicle Image =====
    if (!validator.isURL(String(data.vehicleImage)) && !validator.isLength(String(data.vehicleImage), { min: 5 })) {
        throw new Error("Invalid vehicle image path");
    }

    // ===== Vehicle Number =====
    if (!validator.isLength(String(data.vehicleNumber), { min: 8, max: 20 })) {
        throw new Error("Invalid vehicle number");
    }

    // ===== Licence Number =====
    if (!validator.isLength(String(data.licenceNumber), { min: 5, max: 20 })) {
        throw new Error("Invalid licence number");
    }

    // ===== Insurance Number =====
    if (!validator.isLength(String(data.insuranceNumber), { min: 8, max: 20 })) {
        throw new Error("Invalid insurance number");
    }

    // ===== Insurance Expiry =====
    const expiryDate = new Date(data.insuranceExpiry);
    if (isNaN(expiryDate.getTime())) {
        throw new Error("Invalid insurance expiry date");
    }

    if (expiryDate < new Date()) {
        throw new Error("Insurance has already expired");
    }

    // ===== Rating (optional) =====
    if (data.rating !== undefined) {
        if (data.rating < 0 || data.rating > 5) {
            throw new Error("Rating must be between 0 and 5");
        }
    }

    // ===== Boolean checks =====
    if (data.isAvailable !== undefined && typeof data.isAvailable !== "boolean") {
        throw new Error("isAvailable must be boolean");
    }

    if (data.isVerified !== undefined && typeof data.isVerified !== "boolean") {
        throw new Error("isVerified must be boolean");
    }

    return true;
};

module.exports = validatePigeon;
