const express = require('express')
const authRouter = express.Router();

const { register } = require("../controllers/TailerAuthentication")
const tailerMiddleware = require("../middleware/tailerMiddleware")
const { tailerAcceptedOrder } = require("../controllers/Tailer/Order")

authRouter.post("/register", tailerMiddleware, register);


// Save the tailer Accepted Order
authRouter.post("/tailerAcceptedOrder", tailerMiddleware, tailerAcceptedOrder);





module.exports = authRouter