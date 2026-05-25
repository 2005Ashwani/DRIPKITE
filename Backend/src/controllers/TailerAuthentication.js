const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');



const tailerAuthData = require("../model/TailerAuthSchema")
const redisClient = require("../config/Redis");
const validate = require("../utils/TailerValidator");
const simpleAuthData = require("../model/SimpleAuthSchema");



const register = async (req, res) => {
  try {
    validate(req.body);

    // to get the _id
    const authUserId = req.result._id; 
    if (!authUserId) {
      res.status(403).json({ message: "id missing" });
      
    }


      if (req.result.user !== "tailor") {
      return res.status(403).json({ message: "Not authorized as tailor" });
    }


    //  Create tailor profile
    const tailorData = {
      ...req.body,
      SimpleAuthenticationID: authUserId
    };

    
     
    

    const createdUser = await tailerAuthData.create(tailorData);

       //  Update SimpleAuth with BOTH fields
        await simpleAuthData.findByIdAndUpdate(authUserId, {
          roleModel: "TailerAuthentication",
          roleAuthenticationID: createdUser._id
        });

    res.status(201).json({
      message: "Tailor registered successfully",
      data: createdUser
    });

  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};





module.exports = { register }
