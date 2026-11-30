const express = require('express');
const router = express.Router();

const courseController = require('../controller/courseController');
const { authMiddleware, roleMiddleware } = require('../midllerware/authMidleware');

router.get("/courses", authMiddleware, courseController.getAllCourses);
router.get("/courses/:id", authMiddleware, courseController.getCourseById);
router.post("/courses", authMiddleware, roleMiddleware("Admin", "Faculty"), courseController.createCourse);
router.put("/courses/:id", authMiddleware, roleMiddleware("Admin", "Faculty"), courseController.updateCourse);
router.delete("/courses/:id", authMiddleware, roleMiddleware("Admin"), courseController.deleteCourse);
router.get(
    "/student/my-courses",
    authMiddleware,
    roleMiddleware("Student"),
    courseController.getMyCourses
);
router.post(
  "/courses/:courseId/enroll",
  authMiddleware,
  roleMiddleware("Student"),
  courseController.enrollStudent
);

module.exports = router;