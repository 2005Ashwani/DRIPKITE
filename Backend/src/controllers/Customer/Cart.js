const orderSchema = require("../../model/OrderSchema")
const Cart = require("../../model/CartSchema")

const AddToCart = async (req, res) => {
    try {
        const cartPayload = req.body;


        if (!cartPayload?.items || !Array.isArray(cartPayload.items) || cartPayload.items.length === 0) {
            return res.status(400).json({
                success: false,
                message: "Cart is empty",
            });
        }

        const sanitizedCart = cartPayload.items.map((item) => {
            const quantity = Number(item.Quantity || item.quantity) || 1;
            const price = Number(item.price) || 0;

            // Final this data is stored 
            return {
                ...item,
                Quantity: quantity,
                price: price,
                totalAmount: price * quantity,
            };
        });





        const customerID = req.result?._id;

        const savedCart = await Cart.findOneAndUpdate(
            { customerID },
            { customerID, items: sanitizedCart },
            { new: true, upsert: true, setDefaultsOnInsert: true },
        );

        return res.status(200).json({
            success: true,
            cart: savedCart.items,
        });
    } catch (error) {
        console.error("Error saving cart:", error);

        return res.status(500).json({
            success: false,
            message: "Error in adding to cart",
            error: error.message,
        });
    }
};

const getCartItems = async (req, res) => {
    try {
        const customerID = req.result?._id;
        const savedCart = await Cart.findOne({ customerID });
        const cart = Array.isArray(savedCart?.items) ? savedCart.items : [];
        console.log("bhduehdjksdklskkcklsjcls!!!!!!!!!!!!!!!! ", savedCart)
        return res.status(200).json({ cart });

    } catch (error) {
        console.error("Error fetching cart:", error);
        return res.status(500).json({
            success: false,
            message: "Unable to fetch cart items",
            error: error.message,
        });
    }
};







module.exports = {  AddToCart, getCartItems }
