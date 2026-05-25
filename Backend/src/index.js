const express = require("express");
require("dotenv").config();
const main = require("./config/db");
const redisClient = require("./config/Redis");
const cookieParser = require("cookie-parser");
const cors = require("cors");

const simpleRoutes = require("./routes/SimpleRoute");
const tailerRoutes = require("./routes/TailerRoute");
const pigeonBoyRoutes = require("./routes/pigeonBoyRoute");
const { default: cloudinary } = require("./config/cloudinary");
const AdminRoutes = require("./routes/adminRoute");

// --- Socket.io के लिए ज़रूरी इम्पोर्ट्स ---
const http = require('http');
const { Server } = require('socket.io');

const app = express();

// 1. HTTP सर्वर बनाएँ और Express को उसमें पास करें
const server = http.createServer(app);

// 2. Socket.io को HTTP सर्वर के साथ जोड़ें
const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173", // आपका Vite Frontend URL
    credentials: true,
  }
});

// 3. IO को 'Global' बनाएँ ताकि Cloths.js इसे इस्तेमाल कर सके
global.io = io;

/* -------------------- Middleware -------------------- */
app.use(express.json());
app.use(cookieParser());
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

/* -------------------- Routes -------------------- */
app.use("/simpleAuth", simpleRoutes);
app.use("/tailerAuth", tailerRoutes);
app.use("/pigeonBoy", pigeonBoyRoutes);
app.use("/admin", AdminRoutes);

/* -------------------- Socket Connection (Optional Test) -------------------- */
io.on("connection", (socket) => {
  console.log("✓ New Client Connected to Socket:", socket.id);
});

const initialConnection = async () => {
  try {
    console.log("Attempting to connect to Redis !!");

    const redisConnectPromise = new Promise((resolve, reject) => {
      const timeoutId = setTimeout(() => {
        reject(new Error("Redis connection timeout after 8 seconds"));
      }, 8000);

      redisClient
        .connect()
        .then(() => {
          clearTimeout(timeoutId);
          resolve();
        })
        .catch((err) => {
          clearTimeout(timeoutId);
          reject(err);
        });
    });

    await main();
    console.log("✓ Connected to Database");

    require("./config/cloudinary");
    console.log("Cloudinary Configured");

    try {
      await redisConnectPromise;
      console.log("✓ Connected to Redis");
    } catch (redisError) {
      console.warn("Redis connection failed:", redisError.message);
    }

    // 4. FIXED: app.listen की जगह server.listen का इस्तेमाल करें
    // यह एक्सप्रेस और सॉकेट दोनों को एक साथ चालू करेगा
    server.listen(process.env.PORT, () => {
      console.log("✓ Server & Socket listening at port " + process.env.PORT);
    });
  } catch (error) {
    console.error("Database connection Error:", error.message);
    process.exit(1);
  }
};

initialConnection();