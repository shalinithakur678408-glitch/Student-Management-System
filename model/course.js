const mongoose = require("mongoose");
const { Schema, model } = mongoose;
const courseSchema = new Schema({
    courseName: { type: String, required: true, trim: true },
    courseCode: { type: String, required: true, trim: true, uppercase: true, unique: true },
    description: { type: String, default: "", trim: true },
    department: { type: mongoose.Schema.Types.ObjectId, ref: "Faculty", required: true },
    semester: { type: Number, required: true, min: 1, max: 16 },
    instructor: { type: mongoose.Schema.Types.ObjectId, ref: "Faculty", default: null },
    maxStudents: { type: Number, default: 100, min: 1 },
    startDate: { type: Date, default: null },
    endDate: { type: Date, default: null },
    enrolledStudents: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Student"
        }
    ]
});
const Course = model("Course", courseSchema);
module.exports = Course;