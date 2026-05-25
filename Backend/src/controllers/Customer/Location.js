const storeSchema = require("../../model/AddTailorClothDetail");

const SavedLocationSchema = require("../../model/SaveAddress")


const orderSchema = require("../../model/OrderSchema")


const SaveLocation = async (req, res) => {
    try {


        const data = req.body

        if (!data) {
            return res.status(400).json({
                message: "No data provided for saved location"
            })
        }

        await SavedLocationSchema.create(data);
        res.send("Location saved successfully!!")

    } catch (error) {

        res.status(201).send({
            message: "Error occurred while saving location",
            error: error.message
        });
    }

}

const getSavedLocation = async (req, res) => {
    try {

        const userId = req.result._id;
        console.log("Fetching ID:", userId);

        const data = await SavedLocationSchema.find({
            userId: userId
        });
        console.log("Saved locations found:", data);

        res.send({
            message: "Saved location fetched successfully!!",
            savedLocations: data,
        })
    } catch (error) {
        res.status(500).json({
            message: "Error occurred while fetching saved location",
            error: error.message
        });
    }
}

const editSavedLocation = async (req, res) => {
    try {
        const response = req?.body?.formData
        console.log("Received data for editing location:", response);
        const _id = response?._id;
        console.log(_id)

        if (!_id) {
            return res.status(400).json({
                message: "Location ID is required"
            });
        }
        if (!response) {
            return res.status(400).json({
                message: "No data provided for updating location"
            });
        }


        const updatedLocation = await SavedLocationSchema.findByIdAndUpdate(

            _id, {
            fullName: response.fullName,
            phoneNumber: response.phoneNumber,
            alternateNumber: response.alternateNumber,
            addressType: response.addressType,
            addressLine1: response.addressLine1,
            addressLine2: response.addressLine2,
            locality: response.locality,
            district: response.district,
            state: response.state,
            pincode: response.pincode,


        }
            , { new: true }
        )

        res.send(updatedLocation)
    } catch (error) {
        res.send(Error)
    }
}
const removeSavedLocation = async (req, res) => {
    try {
        const { id } = req.params;

        console.log("Deleting ID:", id);

        if (!id) {
            return res.status(400).json({
                message: "Location ID is required",
            });
        }

        await SavedLocationSchema.findByIdAndDelete(id);

        res.send({
            message: "Location deleted successfully!!",
        });

    } catch (error) {
        res.status(500).json({
            message: "Error deleting location",
            error: error.message,
        });
    }
};


const getLocationByID = async (req, res) => {

    try {
        const _id = req.params._id
        console.log(_id)
        const orderlocation = await SavedLocationSchema.findById(_id)
        res.send({
            message: "Id Matched Successfully!!!",
            orderLocation: orderlocation
        })

    } catch (error) {
        res.send("The error is : ", error)
    }
}


module.exports = { getSavedLocation, SaveLocation, editSavedLocation, removeSavedLocation, getLocationByID }
