const Razorpay = require('razorpay');
const crypto = require('crypto');

const storeCustomerPayment = require("../../model/storeCustomerPayment")
const cartSchema = require("../../model/CartSchema")

const razorpay = new Razorpay({
    key_id: process.env.RAZORPAY_API_KEY,
    key_secret: process.env.RAZORPAY_API_SECRET,
});

const createPayment = async (req, res) => {
    try {
        const { reply, deliveryLocationId } = req.body;

        if (!Array.isArray(reply) || !reply.length || !deliveryLocationId) {
            return res.status(400).json({
                message: "No payment data or delivery location provided",
            });
        }

        const validItems = reply.filter(
            (item) => item.productId && item.price
        );

        if (!validItems.length) {
            return res.status(400).json({
                message: "No valid items found",
            });
        }

        //  Calculate total amount
        const totalAmount = validItems.reduce(
            (sum, item) => sum + Number(item.price),
            0
        );

        // Razorpay works in paise
        const options = {
            amount: totalAmount * 100,
            currency: "INR",
            receipt: `receipt_${Date.now()}`,
        };

        const razorpayOrder = await razorpay.orders.create(options);

        // Save a single payment record with all items
        const paymentDoc = {
            customerID: req.result?._id,
            order_ID: null,
            payment_ID: razorpayOrder.id,
            items: validItems.map((item) => ({
                productId: item.productId,
                price: item.price,
            })),
            totalAmount,
            currency: "INR",
            status: "created",
        };

        const saved = await storeCustomerPayment.create(paymentDoc);

        return res.status(200).json({
            message: "Payment created successfully",
            paymentDetail: saved,
            order: {
                order_id: razorpayOrder.id,
                totalAmount,
            },
        });
    } catch (error) {
        console.error("Payment Error:", error);

        return res.status(500).json({
            message: "Something went wrong",
            error: error.message,
        });
    }
};


const paymentAPIKey = async (req, res) => {
    try {

        res.send({
            message: "The API send Sucessfull !!",
            key: process.env.RAZORPAY_API_KEY,
            CustomerDetails: req.result,
        })

    } catch (error) {
        res.send("The error in fetching key !! ", error)

    }
}
const verifyPayment = async (req, res) => {
    try {
        const {
            razorpay_payment_id,
            razorpay_order_id,
            razorpay_signature,
        } = req.body;

        console.log("Verify Payment Request:", {
            razorpay_payment_id,
            razorpay_order_id,
            razorpay_signature,
            customerID: req.result?._id,
        });

        if (!razorpay_payment_id || !razorpay_order_id || !razorpay_signature) {
            console.error("Missing payment details:", {
                razorpay_payment_id: !!razorpay_payment_id,
                razorpay_order_id: !!razorpay_order_id,
                razorpay_signature: !!razorpay_signature,
            });
            return res.status(400).json({
                success: false,
                message: "Missing Razorpay payment details",
            });
        }

        const generatedSignature = crypto
            .createHmac("sha256", process.env.RAZORPAY_API_SECRET)
            .update(`${razorpay_order_id}|${razorpay_payment_id}`)
            .digest("hex");

        console.log("Signature Verification:", {
            generated: generatedSignature,
            received: razorpay_signature,
            match: generatedSignature === razorpay_signature,
        });

        if (generatedSignature !== razorpay_signature) {
            console.error("Signature mismatch");
            return res.status(400).json({
                success: false,
                message: "Invalid payment signature",
            });
        }

        const paymentRecord = await storeCustomerPayment.findOne({
            payment_ID: razorpay_order_id,
            customerID: req.result._id,
        });

        console.log("Payment Record Search:", {
            found: !!paymentRecord,
            query: { payment_ID: razorpay_order_id, customerID: req.result._id },
        });

        if (!paymentRecord) {
            console.error("Payment record not found for:", {
                payment_ID: razorpay_order_id,
                customerID: req.result._id,
            });
            return res.status(404).json({
                success: false,
                message: "Payment record not found",
            });
        }

        paymentRecord.status = "success";
        await paymentRecord.save();

        await cartSchema.findOneAndDelete({ customerID: req.result._id });

        return res.status(200).json({
            success: true,
            message: "Payment verified and saved successfully",
            payment: paymentRecord,
        });
    } catch (error) {
        console.error("Payment Verification error:", error);
        return res.status(500).json({
            success: false,
            message: "Payment verification failed",
            error: error.message,
        });
    }
}










module.exports = { createPayment, paymentAPIKey, verifyPayment };