const Student = require('../model/student')
const Faculty = require('../model/faculty')
const { bcryptPassword, bcryptCompare, generateJWT } = require("../utils/authUtils");


exports.registerUser = async (req, res) => {
    try {
        const {
            name, email, password, phoneNo, department,
            role, dob, address, enrollmentNo, gender,
            semester, admissionDate
        } = req.body || {};

        const normalizedEmail =
            typeof email === "string" ? email.trim().toLowerCase() : "";

        if (!name || !normalizedEmail || !password || !role) {
            return res.status(400).json({
                success: false,
                message: "Name, email, password and role are required"
            });
        }

        if (role !== "Student") {
            return res.status(403).json({
                success: false,
                message: "Only Student registration is allowed"
            });
        }

        if (typeof password !== "string" || password.length < 6) {
            return res.status(400).json({
                success: false,
                message: "Password must be at least 6 characters"
            });
        }

        if (!normalizedEmail.includes("@") || !normalizedEmail.includes(".")) {
            return res.status(400).json({
                success: false,
                message: "Invalid Email"
            });
        }

        const existingStudent = await Student.findOne({
            email: normalizedEmail
        });

        const existingFaculty = await Faculty.findOne({
            email: normalizedEmail
        });

        if (existingStudent || existingFaculty) {
            return res.status(400).json({
                success: false,
                message: "Email already exists"
            });
        }

        const hashedPassword = await bcryptPassword(password);

        const newStudent = new Student({
            name,
            email: normalizedEmail,
            password: hashedPassword,
            phoneNo,
            department,
            semester,
            enrollmentNo,
            dob,
            address,
            gender,
            admissionDate
        });

        await newStudent.save();

        const safeStudent = newStudent.toObject();
        delete safeStudent.password;

        return res.status(201).json({
            success: true,
            message: "Student Registered Successfully",
            data: safeStudent
        });

    } catch (error) {
        console.error("Register Error:", error);

        if (error.code === 11000) {
            const field = Object.keys(error.keyPattern || {})[0];

            return res.status(400).json({
                success: false,
                message: `${field} already exists`
            });
        }

        if (error.name === "ValidationError") {
            return res.status(400).json({
                success: false,
                message: "Please provide all required fields",
                errors: Object.keys(error.errors)
            });
        }

        return res.status(500).json({
            success: false,
            message: "Server error"
        });
    }
};

exports.loginUser = async (req, res) => {
    try {
        const { email, password, role } = req.body || {};
        const normalizedEmail = typeof email === "string" ? email.trim().toLowerCase() : "";
        if (!normalizedEmail || typeof password !== "string" || !password) {
            return res.status(400).json({ success: false, message: "Email and password are required" })
        }
        if (!normalizedEmail.includes("@") || !normalizedEmail.includes(".")) {
            return res.status(400).json({ message: "Invalid Email" })
        }
        if (password.length < 6) {
            return res.status(400).json({ message: "Password must be a string and at least 6 characters long" })
        }

        let user;
        if (role === 'Faculty' || role === 'Admin') {
            user = await Faculty.findOne({ email: normalizedEmail })
            console.log("Login Email:", normalizedEmail);
            console.log("Faculty Collection:", Faculty.collection.name);
            console.log("Faculty Database:", Faculty.db.name);

            const checkAdmin = await Faculty.findOne({ role: "Admin" });
            console.log("Admin Found:", checkAdmin ? "YES" : "NO");
        } else if (role === 'Student') {
            user = await Student.findOne({ email: normalizedEmail })
        } else {
            user = await Faculty.findOne({ email: normalizedEmail }) || await Student.findOne({ email: normalizedEmail })
        }
        if (!user) {
            return res.status(404).json({ message: "User Not Found" })
        }
        const isMatch = await bcryptCompare(password, user.password);
        if (!isMatch) {
            return res.status(401).json({ message: 'Invalid email or password' });
        }
        const token = generateJWT({ id: user._id, role: user.role || "Student" })

        res.status(200).json({ success: true, message: "logged in successfully", data: { token } })

    } catch (error) {
        console.error("Register Error:", error);

        return res.status(500).json({ message: error.message });
    }
}


exports.getCurrentUser = async (req, res) => {
    try {
        const user = (req.user.role === "Faculty" || req.user.role === "Admin")
            ? await Faculty.findById(req.user.id).select("-password")
            : await Student.findById(req.user.id).select("-password")
        if (!user) {
            return res.status(404).json({ success: false, message: "User Not Found" });
        }
        res.status(200).json({ success: true, message: "Current user fetched", data: user })

    } catch (error) {
        console.error("Register Error:", error);
        return res.status(500).json({ message: error.message });
    }
}
exports.updateCurrentUser = async (req, res) => {
    try {
        let user;
        if (req.user.role === "Faculty" || req.user.role === "Admin") {
            user = await Faculty.findById(req.user.id);
        } else if (req.user.role === "Student") {
            user = await Student.findById(req.user.id);
        } else {
            return res.status(400).json({ message: "Invalid Role" })
        }
        if (!user) {
            return res.status(404).json({ message: "User Not Found" });
        }
        let update = {};
        if (req.user.role === 'Faculty' || req.user.role === 'Admin') {
            const allowed = ["name", "email", "phoneNo", "department", "specialization", "experience"];
            allowed.forEach((key) => { if (req.body[key] !== undefined) update[key] = req.body[key]; });
        } else {
            const allowed = ["phoneNo", "address"];
            allowed.forEach((key) => { if (req.body[key] !== undefined) update[key] = req.body[key]; });
        }
        if (req.body.password && req.user.role !== "Student") update.password = await bcryptPassword(req.body.password);
        const Model = req.user.role === "Student" ? Student : Faculty;
        const updatedUser = await Model.findByIdAndUpdate(req.user.id, update, { new: true, runValidators: true }).select("-password");
        res.status(200).json({ success: true, message: "Profile updated", data: updatedUser })
    } catch (error) {
        console.error("Register Error:", error);

        return res.status(500).json({ message: error.message });
    }
}


