const express = require('express')
const authRouter = express.Router();


const { register, login, logout } = require("../controllers/SimpleAuthentication")

const { category, getstoreCloth, getClothByID } = require("../controllers/Customer/Cloths")

const { getSavedLocation, SaveLocation, editSavedLocation, removeSavedLocation, getLocationByID } = require("../controllers/Customer/Location")

const { SaveOrders, watchOrders, Demo, getOrders } = require("../controllers/Customer/order")
const { AddToCart, getCartItems } = require("../controllers/Customer/Cart")


const { createPayment, paymentAPIKey, verifyPayment } = require("../controllers/Customer/CustomerPayment")



const customerMiddleware = require("../middleware/customerMiddleware")


authRouter.post("/register", register);
authRouter.post("/login", login);
authRouter.post("/logout", logout);



/* -------------------- check  -------------------- */

authRouter.get("/check", customerMiddleware, (req, res) => {
    const reply = {
        firstName: req.result.firstName,
        lastName: req.result.lastName,
        email: req.result.email,
        _id: req.result._id,
        user: req.result.user,
        number: req.result.number,
        user: req.result.user,
    }

    res.status(200).json(reply)
});




// Save the payment
authRouter.get("/getPaymentKey", customerMiddleware, paymentAPIKey)
authRouter.post("/buypayment", customerMiddleware, createPayment)
authRouter.post("/verifyPayment", customerMiddleware, verifyPayment)




// Save Location
authRouter.post("/saveLocation", customerMiddleware, SaveLocation)
// Get All Save Location of the user
authRouter.get("/getSavedLocation", customerMiddleware, getSavedLocation)
// Edit Saved Location
authRouter.post("/editSavedLocation", customerMiddleware, editSavedLocation)
// Remove Saved Location
authRouter.delete("/removeSavedLocation/:id", customerMiddleware, removeSavedLocation)
// Remove get Location By ID
authRouter.get("/location/:_id", customerMiddleware, getLocationByID)




// Fetch saved cart items
authRouter.get("/cart", customerMiddleware, getCartItems)
// Add to cart so to access it
authRouter.post("/cart", customerMiddleware, AddToCart)



// Data watcch
authRouter.get("/orderWatch", customerMiddleware, watchOrders)
// Order save karna ko  
authRouter.post("/saveOrders", customerMiddleware, SaveOrders)
// Get All orders of the customer
authRouter.get("/getOrders", customerMiddleware, getOrders)



// Demo route
authRouter.get("/demo", customerMiddleware, Demo)








//get all the cloth
authRouter.post("/getstoreCloth", getstoreCloth);
//get  the cloth by ID
authRouter.get("/cloth/:_id", getClothByID);
// Cloth 
authRouter.post("/:category", category);








module.exports = authRouter