const validator = require("validator");

const validateTailor = (data) => {

  // ===== Required fields =====
  const mandatoryFields = [
    "gender",
    "age",
    "location",
    "aadhaar",
    "clothExample",
    "shopName"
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
  if (!Number.isInteger(data.age) || data.age < 16 || data.age > 60) {
    throw new Error("Age must be between 16 and 60");
  }

  // ===== Location =====
  const { state, district, locality, pincode } = data.location || {};

  if (!state || !district || !locality || !pincode) {
    throw new Error("Complete location is required");
  }

  if (!validator.isLength(String(pincode), { min: 6, max: 6 }) ||
      !validator.isNumeric(String(pincode))) {
    throw new Error("Invalid pincode");
  }

  // ===== Aadhaar =====
  if (!validator.isLength(String(data.aadhaar), { min: 12, max: 12 }) ||
      !validator.isNumeric(String(data.aadhaar))) {
    throw new Error("Invalid Aadhaar number");
  }

  // ===== Shop Register Number (optional) =====
  if (data.shopRegisterNumber) {
    if (!validator.isLength(String(data.shopRegisterNumber), { min: 8, max: 20 })) {
      throw new Error("Shop Register Number must be 8–20 characters");
    }
  }

  // ===== Shop Name =====
  if (!validator.isLength(String(data.shopName), { min: 2, max: 50 })) {
    throw new Error("Invalid shop name");
  }

  return true;
};

module.exports = validateTailor;
