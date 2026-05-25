const orderSchema = require("../../model/OrderSchema")
const Cart = require("../../model/CartSchema")
const io = require('socket.io')
global.io = io;




const SaveOrders = async (req, res) => {
  try {
    const data = req.body;

    if (!data || !data.itemDetails) {
      return res.status(400).json({
        message: "No order data provided",
      });
    }

    console.log("Incoming Data:", data);

    // Ensure array
    const rawItems = Array.isArray(data.itemDetails)
      ? data.itemDetails
      : Object.values(data.itemDetails).filter(
          (item) => typeof item === "object" && item.productId
        );

    // Clean mapping
    const items = rawItems.map((item) => ({
      productId: item.productId,
      tailorId: item.tailorId || item.tailorID || null,
      deliveryBoyId: null,

      size: item.size || null,
      quantity: Number(item.quantity || item.Quantity) || 1,
      fittingDetails: item.fittingDetails || "",

      update: "Accepted",

      price: Number(item.price) || 0,
    }));

    console.log("Processed Items:", items);

    const savedOrder = await orderSchema.create({
      customerID: req.result?._id,

      deliveryLocationId: data.deliveryLocation || null,

      status: "Accepted",

      itemDetails: items,
    });

    return res.status(200).json({
      message: "Order saved successfully!!",
      savedOrder,
    });

  } catch (error) {
    console.error("Order Save Error:", error);

    return res.status(500).json({
      message: "Error occurred while saving order",
      error: error.message,
    });
  }
};

const watchOrders = async (req, res) => {
    // SSE Headers
    res.setHeader("Content-Type", "text/event-stream");
    res.setHeader("Cache-Control", "no-cache");
    res.setHeader("Connection", "keep-alive");
    res.flushHeaders();

    const changeStream = orderSchema.watch([], { fullDocument: "updateLookup" });

    changeStream.on("change", (change) => {
        // console.log("Change detected:", change.operationType);

        if (change.operationType === "insert") {
            const newOrder = change.fullDocument;
            // console.log(" New Order:", newOrder);

            // Stream to client via SSE
            res.write(`data: ${JSON.stringify(newOrder)}\n\n`);

            // Also emit via Socket.io if needed
            if (global.io) {
                global.io.emit("newOrder", newOrder);
                // console.log(" Data Emitted to Socket!");
            } else {
                // console.log(" global.io is undefined. Check index.js.");
            }
        }

        if (change.operationType === "update") {
            const updatedOrder = change.fullDocument;
            // console.log(" Order updated:", change.documentKey._id);
            res.write(`data: ${JSON.stringify({ type: "update", order: updatedOrder })}\n\n`);
        }
    });

    changeStream.on("error", (err) => {
        console.error("Change Stream Error:", err);
        res.end();
    });

    // Cleanup when client disconnects
    req.on("close", () => {
        // console.log("🔌 Client disconnected. Closing change stream.");
        changeStream.close();
        res.end();
    });
};

const Demo = async (req, res) => {
    try {


        return res.status(200).json({ message: "Hello" });

    } catch (error) {
        console.error("Error :", error);

    }
}

const getOrders = async (req, res) => {
    try {
        const customerID = req.result?._id;
        const savedCart = await orderSchema.find({ customerID });

        return res.status(200).json(savedCart);

    } catch (error) {
        console.error("Error fetching cart:", error);
        return res.status(500).json({
            success: false,
            message: "Unable to fetch cart items",
            error: error.message,
        });
    }
}



module.exports = { SaveOrders, watchOrders, Demo, getOrders }
