const storeSchema = require("../../model/AddTailorClothDetail");

const storeCloth = async (req, res) => {
  try {
    const data = req.body;

    console.log(data)

    const storedData = await storeSchema.create(data);

    res.status(201).json({
      message: "Cloth stored successfully",
      data: storedData
    });

  } catch (error) {
    res.status(400).json({
      message: "Error storing cloth",
      error: error.message
    });
  }
};








module.exports = { storeCloth};