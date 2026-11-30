const Course = require("../model/course");

const handleCourseError = (res, error) => {
    if (error.code === 11000) {
        return res.status(400).json({ message: "Course code already exists" });
    }
    if (error.name === "ValidationError" || error.name === "CastError") {
        return res.status(400).json({ message: error.message });
    }
    return res.status(500).json({ message: "Server error" });
};

exports.getAllCourses = async (req, res) => {
    try {
        const courses = await Course.find()
            .populate("department", "name department")
            .populate("instructor", "name department");
        res.status(200).json({ success: true, message: "All Courses", data: courses });
    } catch (error) {
        handleCourseError(res, error);
    }
}


exports.getCourseById = async (req, res) => {
    try {
        const { id } = req.params;
        const course = await Course.findById(id).populate("department", "name department").populate("instructor", "name department").populate("enrolledStudents", "name email enrollmentNo department");
        if (!course) {
            return res.status(404).json({ message: "Course not found" });
        }
        res.status(200).json({ success: true, message: "Course by id", data: course });
    } catch (error) {
        handleCourseError(res, error);
    }

}
exports.createCourse = async (req, res) => {
    try {
        const { courseName, courseCode, description, department, semester, instructor, maxStudents, startDate, endDate, enrolledStudents } = req.body;
        if (!courseName || !courseCode || !department || !semester) {
            return res.status(400).json({ message: "Please fill all the fields" });
        }
        const course = await Course.create({
            courseName, courseCode, description, department, semester, instructor, maxStudents, startDate, endDate, enrolledStudents
        });

        res.status(201).json({ success: true, message: "Created Course", data: course });
    } catch (error) {
        handleCourseError(res, error);
    }


}
exports.updateCourse = async (req, res) => {
    try {
        const { id } = req.params;
        const allowed = ["courseName", "courseCode", "description", "department", "semester", "instructor", "maxStudents", "startDate", "endDate", "enrolledStudents"];
        const update = {};
        allowed.forEach((key) => {
            if (req.body[key] !== undefined) update[key] = req.body[key];
        });
        const course = await Course.findByIdAndUpdate(id, update, { new: true, runValidators: true });
        if (!course) {
            return res.status(404).json({ message: "Course not found" })
        }

        res.status(200).json({ success: true, message: "Update Course successfully", data: course });
    } catch (error) {
        handleCourseError(res, error);
    }

}
exports.deleteCourse = async (req, res) => {
    try {
        const { id } = req.params;
        const course = await Course.findByIdAndDelete(id)
        if (!course) {
            return res.status(404).json({ message: "Course not found" })
        }
        res.status(200).json({ success: true, message: "Deleted Course", data: course })

    } catch (error) {
        handleCourseError(res, error);
    }

}
exports.getMyCourses = async (req, res) => {
    try {
        const studentId = req.user.id;

        const courses = await Course.find({
            enrolledStudents: studentId
        }).populate("instructor", "name email");

        res.status(200).json({
            success: true,
            totalCourses: courses.length,
            data: courses
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};
exports.enrollStudent = async (req, res) => {
    try {
        const { courseId } = req.params;
        const studentId = req.user.id;

        const course = await Course.findByIdAndUpdate(
            courseId,
            {
                $addToSet: { enrolledStudents: studentId }
            },
            { new: true }
        );

        if (!course) {
            return res.status(404).json({
                success: false,
                message: "Course not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Student enrolled successfully",
            data: course
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

