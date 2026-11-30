const express = require('express');
const router = express.Router();
const authController = require('../controller/authController');
const {authMiddleware} = require('../midllerware/authMidleware');
router.post("/auth/register",authController.registerUser)
router.post("/auth/login",authController.loginUser)
router.get("/auth/me",authMiddleware,authController.getCurrentUser)
router.put("/auth/me",authMiddleware,authController.updateCurrentUser)

module.exports = router;