const validator = require('validator');

const validate = (data) => {
    const mandatoryFields = ['firstName', 'email', 'password', 'number', 'user'];

    // Check required fields
    for (const field of mandatoryFields) {
        if (data[field] === undefined || data[field] === null) {
            throw new Error(`${field} is required`);
        }
    }

    // Convert everything to string (validator requirement)
    const email = String(data.email);
    const password = String(data.password);
    const phone = String(data.number);
    const user = String(data.user);

    // Email
    if (!validator.isEmail(email)) {
        throw new Error("Invalid Email");
    }

    // Password
    if (!validator.isStrongPassword(password)) {
        throw new Error("Weak Password");
    }

    // Phone number (India)
    if (!validator.isMobilePhone(phone, 'en-IN')) {
        throw new Error("Invalid Phone Number");
    }

    // Username
    if (!validator.isLength(user, { min: 3, max: 20 })) {
        throw new Error("Username must be 3–20 characters long");
    }

    return true;
};

module.exports = validate;
