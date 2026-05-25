const TailerAcceptedOrderModel = require("../../model/TailerAcceptedOrder");

const tailerAcceptedOrder = async (req, res) => {
    try {
        const data = req.body.itemDetails;
        const customerID = req.result._id;


        console.log("!!!!!!!!!!!!!!!!!!!!!!!!!", data)

        const orderDetails = data.map((itm) => ({
            productId: itm.productId,
            deliveryBoyId: itm.deliveryBoyId || null,
            size: itm.size,
            fittingDetails: itm.fittingDetails,
            deliveryID: itm.deliveryID,
            price: itm.price,
            update: "Accepted",
        }));


        console.log("Order Details : ", orderDetails)

        // check if already exists
        const existingOrder = await TailerAcceptedOrderModel.findOne({ customerID });

        let result;

        if (existingOrder) {
            //  update (push new items)
            result = await TailerAcceptedOrderModel.findOneAndUpdate(
                { customerID },
                {
                    $push: { orderDetails: { $each: orderDetails } },
                },
                { new: true }
            );
        } else {
            //  create new
            result = await TailerAcceptedOrderModel.create({
                customerID,
                orderDetails,
            });
        }

        res.send({
            message: "Order Accepted and saved Successfully!!",
            data: result,
        });

    } catch (error) {
        console.error(error);
        res.status(500).send({
            message: "Error while saving order",
            error: error.message,
        });
    }
};

module.exports = { tailerAcceptedOrder };