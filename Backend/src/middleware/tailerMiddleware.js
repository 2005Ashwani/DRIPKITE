const jwt = require('jsonwebtoken');
const redisClient = require('../config/Redis');
const User=require("../model/SimpleAuthSchema")

const tailerMiddleware = async (req, res, next) => {
    try {
        const { token } = req.cookies

        if (!token) {
            throw new Error("Token Not Present");

        }
        const payload = jwt.verify(token, process.env.JWT_Token)

        const { _id } = payload

        console.log(_id)
        
        if (!_id) {
            throw new Error("Invalid Token");

        }

        const result = await User.findById(_id)
        console.log(result)
        
        if (!result) {
            res.status(401).send("Not fetch the data " + error.message)
        }
        
        
        
        
        // To check its Customer or not
        
        if (payload.user != "tailor") {
            throw new Error("Invalid token || missMatched");

        }


        if (!result) {
            throw new Error("User Not Exist");

        }



        // // to check weather its present in block token or not

        // const IsBlocked = await redisClient.exists(`token:${token}`)

        // if (IsBlocked) {
        //     throw new Error("Invalid token");

        // }


        // Here is the tailer Details
        req.result = result

        next();

    } catch (error) {
        res.status(401).send("Error " + error.message)

    }
}



module.exports = tailerMiddleware