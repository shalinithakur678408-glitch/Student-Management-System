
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
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "https://student-management-system-kappa-navy.vercel.app"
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

// MongoDB Connection
const mongoURI = process.env.MONGODB_URI;

if (!mongoURI) {
    console.log("MongoDB URI is missing in .env file");
    process.exit(1);
}

// MongoDB Connection
mongoose.connect(mongoURI)
    .then(() => {
        console.log("Database Connected Successfully");

        const PORT = process.env.PORT || 3000;

        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        });
    })
    .catch((error) => {
        console.log("Mongoose Connection Failed:", error.message);
    });
