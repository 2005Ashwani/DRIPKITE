const storeSchema = require("../../model/AddTailorClothDetail");

const SavedLocationSchema = require("../../model/SaveAddress")


const orderSchema = require("../../model/OrderSchema")
const io = require('socket.io')
global.io = io;

const category = async (req, res) => {
  try {
    const requestedCategory = req.params.category;
    const { coordinates } = req.body; // [lng, lat]

    if (!requestedCategory) {
      return res.status(400).send("Category is required");
    }

    if (!coordinates || coordinates.length !== 2) {
      return res.status(400).send("Coordinates are required");
    }

    const [lng, lat] = coordinates;

    //  MongoDB GEO FILTER
    const cloths = await storeSchema.find({
      category: requestedCategory,
      location: {
        $near: {
          $geometry: {
            type: "Point",
            coordinates: [lng, lat],
          },
          $maxDistance: 10000 // 10 km (in meters)
        }
      }
    });

    return res.status(200).json({
      message: "Category requested successfully!!",
      category: requestedCategory,
      cloths
    });

  } catch (error) {
    res.status(500).send("Error " + error);
  }
};



const getstoreCloth = async (req, res) => {
  try {
    const { coordinates } = req.body; // [lng, lat]
    console.log("Received coordinates:", coordinates);

    if (!coordinates || coordinates.length !== 2) {
      return res.status(400).send("Coordinates are required");
    }

    const [lng, lat] = coordinates;

    const cloths = await storeSchema.find({
      location: {
        $near: {
          $geometry: {
            type: "Point",
            coordinates: [lng, lat],
          },
          $maxDistance: 10000 // 10 km
        }
      }
    });

    console.log("Cloths found:", cloths.length);

    res.status(200).json(cloths);

  } catch (error) {
    res.status(400).json({
      message: "No cloths found !!",
      error: error.message
    });
  }
};




const getClothByID = async (req, res) => {
  try {
    const _id = req.params._id
    console.log("The id is :", _id)
    const data = await storeSchema.findById(_id)

    if (!data) {
      return res.status(404).json({
        message: "Cloth not found",
      });
    }
    res.status(200).json({
      message: "Cloth fetched successfully",
      data: data
    });
  } catch (error) {
    console.error("Error fetching cloth:", error);
    res.status(500).json({
      message: "Internal server error",
      error: error.message
    });
  }

}

module.exports = { category, getstoreCloth, getClothByID }
