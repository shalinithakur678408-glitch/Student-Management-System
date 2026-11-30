const express = require('express');
const router = express.Router();
const studentController = require('../controller/studentController');
const {authMiddleware,roleMiddleware} = require('../midllerware/authMidleware');

router.get("/students", authMiddleware, roleMiddleware("Admin", "Faculty"), studentController.getAllStudents);
router.get("/students/:id", authMiddleware, studentController.getStudentById);
router.post("/students", authMiddleware, roleMiddleware("Admin", "Faculty"), studentController.createStudent);
router.put("/students/:id", authMiddleware, studentController.updateStudent);
router.delete("/students/:id", authMiddleware, roleMiddleware("Admin", "Faculty"), studentController.deleteStudent);

module.exports = router;