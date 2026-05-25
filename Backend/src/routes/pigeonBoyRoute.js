const express = require('express')
const PigeonBoyauthRouter = express.Router();

const { register,editlocation } = require("../controllers/pigeonBoyAuthentication")
const pigeonBoyMiddleware = require("../middleware/pigeonBoyMiddleware")

PigeonBoyauthRouter.post("/register", pigeonBoyMiddleware, register);
PigeonBoyauthRouter.post("/editlocation", pigeonBoyMiddleware, editlocation);






module.exports = PigeonBoyauthRouter