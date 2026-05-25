const express = require('express')
const AdminRoutes = express.Router();

const { storeCloth } = require("../controllers/Admin/storeCloth")
const adminMiddleware = require("../middleware/adminMiddleware")

AdminRoutes.post("/storeCloth", adminMiddleware, storeCloth);






module.exports = AdminRoutes