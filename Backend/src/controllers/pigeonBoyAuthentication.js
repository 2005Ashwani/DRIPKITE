const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');



const PigeonAuthData = require("../model/PigeonBoyAuthSchema")
const validate = require("../utils/PigeonBoyValidator");
const User = require("../model/SimpleAuthSchema");


// const redisClient = require("../config/Redis");


const register = async (req, res) => {
  try {
    validate(req.body);

    const authUserId = req.result._id;

    console.log(req.body)

    if (req.result.user !== "pigeonBoy") {
      return res.status(403).json({ message: "Not authorized as PigeonBoy" });
    }

    //  Create PigeonBoy profile
    const createdUser = await PigeonAuthData.create({
      ...req.body,
      SimpleAuthenticationID: authUserId
    });

    //  Update SimpleAuth with BOTH fields
    await User.findByIdAndUpdate(authUserId, {
      roleModel: "PigeonBoyAuthentication",
      roleAuthenticationID: createdUser._id
    });

    res.status(201).json({
      message: "Pigeon Boy registered successfully",
      data: createdUser
    });

  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};


const editlocation = async (req, res) => {
  try {
    const { Latitude, Longitude } = req.body;
    const authUserId = req.result._id; // This is the SimpleAuthenticationID

    // findOneAndUpdate(query, update, options)
    const updatedUser = await PigeonAuthData.findOneAndUpdate(
      { SimpleAuthenticationID: authUserId }, // Find by the owner's ID
      { 
        $set: { 
          "location.Latitude": Latitude, 
          "location.Longitude": Longitude 
        } 
      },
      { new: true } // This option returns the updated document instead of the old one
    );

    if (!updatedUser) {
      return res.status(404).json({ message: "PigeonBoy profile not found" });
    }

    res.status(200).json({
      message: "Location updated successfully",
      data: updatedUser
    });

  } catch (error) {
    // Note: Use status codes and return the error message properly
    res.status(500).json({ message: error.message });
  }
};

module.exports = { register, editlocation }
