const express = require('express');
const router = express.Router();

const facultyController = require('../controller/facultyController');
const { authMiddleware, roleMiddleware } = require('../midllerware/authMidleware');

router.get("/faculty", authMiddleware, facultyController.getAllFaculty);

router.get("/faculty/:id", authMiddleware, facultyController.getFacultyById);

router.post(
    "/faculty",
    authMiddleware,
    roleMiddleware("Admin"),
    facultyController.createFaculty
);

router.put("/faculty/:id", authMiddleware, facultyController.updateFaculty);

router.delete(
    "/faculty/:id",
    authMiddleware,
    roleMiddleware("Admin"),
    facultyController.deleteFaculty

    
);

router.post("/setup-initial-admin",
    facultyController.createInitialAdmin
);

module.exports = router;