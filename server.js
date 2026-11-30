
require('dotenv').config();

const mongoose = require("mongoose");
const express = require('express');
const dns = require('dns');
const cors = require('cors');

const app = express();

// Middleware
app.use(express.json());

app.use(cors({
    origin: [
        /^http:\/\/localhost:\d+$/,
        /^http:\/\/127\.0\.0\.1:\d+$/
    ],
    credentials: true
}));

// Routes
const authRoutes = require('./routes/authRoute');
const studentRoutes = require('./routes/studentRoute');
const facultyRoutes = require('./routes/facultyRoute');
const courseRoutes = require('./routes/courseRoute');

// DNS Configuration
dns.setServers(['8.8.8.8', '1.1.1.1']);

// API Routes
app.use('/api', authRoutes);
app.use('/api', studentRoutes);
app.use('/api', facultyRoutes);
app.use('/api', courseRoutes);

// MongoDB Connection String
const mongoURI = process.env.MONGODB_URI;

// Debugging (password reveal nahi hoga)
console.log("URI exists:", !!mongoURI);
console.log(
    "URI starts correctly:",
    mongoURI?.startsWith("mongodb+srv://")
);
console.log("URI length:", mongoURI?.length);

// MongoDB Connection
if (!mongoURI) {
    console.log("MongoDB URI is missing in .env file");
    process.exit(1);
}

mongoose.connect(mongoURI)
    .then(() => {
        console.log("Database Connected Successfully");

        app.listen(3000, () => {
            console.log("Server is running on port 3000");
        });
    })
    .catch((error) => {
        console.log(
            "Mongoose Connection Failed:",
            error.message
        );
    });
