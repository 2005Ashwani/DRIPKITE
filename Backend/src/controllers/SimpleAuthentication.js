const User = require("../model/SimpleAuthSchema")
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const redisClient = require("../config/Redis");
const validate = require("../utils/SimpleValidator");


const register = async (req, res) => {
    try {
        validate(req.body)
        const { firstName, email, password, lastName, user, number } = req.body;

        if (!firstName || !email || !password || !lastName || !user || !number) {
            return res.status(400).send("All fields are required");
        }

        req.body.password = await bcrypt.hash(password, 10)

        // Koi vi as a user hi add hoga
        // req.body.user = "customer"

        const createdUser = await User.create(req.body)

        const token = jwt.sign({ _id: createdUser._id, email: email, user: createdUser.user }, process.env.JWT_Token, { expiresIn: 60 * 60 }); // 1 hours  // Second

        // Setting the cookies
        res.cookie('token', token, { maxAge: 60 * 60 * 1000, httpOnly: true })

        // Sending data to the user
        const reply = {
            firstName: createdUser.firstName,
            lastName: createdUser.lastName,
            email: createdUser.email,
            user: createdUser.user,
            _id: createdUser._id,
            number: createdUser.number,

        }

        // Sending Info
        res.status(201).json({
            role: reply,
            message: "Tailor Register  Successfully"
        })
    } catch (error) {
        res.status(400).send("Error " + error);

    }

}



const login = async (req, res) => {
    try {
        const { email, password, number } = req.body;

        if (!email || !password || !number) {
            throw new Error("Invalid Credentials");
        }

        const user = await User.findOne({ email });

        if (!user) {
            throw new Error("Invalid Credentials");
        }

        const match = await bcrypt.compare(password, user.password);

        if (!match) {
            throw new Error("Invalid Credentials");
        }
        console.log(user.gender)


        const token = jwt.sign({ _id: user._id, email: email, user: user.user }, process.env.JWT_Token, { expiresIn: 60 * 60 }); // 1 hour

        //  FIX APPLIED HERE: Added secure: true and sameSite: 'None'
        res.cookie('token', token, {
            maxAge: 60 * 60 * 1000,
            httpOnly: true,
            secure: true,        // REQUIRED: Cookie is only sent over HTTPS (Render enforces this)
            sameSite: 'None',    // REQUIRED: Allows the cookie to be sent on cross-site requests
        });

        // Sending Info
        res.status(200).json({
            firstName: user.firstName,
            email: user.email,
            user: user.user,
            user: user.user,
            number: user.number,
        });
    } catch (error) {
        res.status(401).send("Error " + error);
    }
}


const logout = async (req, res) => {
    try {

        // Validate the token ( Validate kar chuka hai )
        const { token } = req.cookies;


        const payload = jwt.decode(token)   // payload ko  nikalana hai



        // Token add kar dung Redis ke blocklist
        await redisClient.set(`token:${token}`, "Blocked")   // ("Name_Jo_Rakhana_Ho":"Jis_name_sai_save","Value_set",expiry_Date)

        await redisClient.expireAt(`token:${token}`, payload.exp) // itna time tak hi rakhana 


        // Cookies ko clear kar dena
        res.cookie("token", null, { expires: new Date(Date.now()) });
        console.log("Logout Successfully")

        res.status(200).send("Logout In Successfully")

    } catch (error) {
        res.status(503).send("Error " + error)
    }


}



module.exports = { register, login, logout }
