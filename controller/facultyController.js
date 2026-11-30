const Faculty = require("../model/faculty");
const { bcryptPassword } = require("../utils/authUtils");

const handleFacultyError = (res, error) => {
    if (error.code === 11000) {
        const field = Object.keys(error.keyPattern || {})[0] || "Record";
        return res.status(400).json({ message: `${field} already exists` });
    }
    if (error.name === "ValidationError" || error.name === "CastError") {
        return res.status(400).json({ message: error.message });
    }
    return res.status(500).json({ message: "Server error" });
};

exports.getAllFaculty = async (req, res) => {
    try {
        const faculties = await Faculty.find().select("-password");
        res.status(200).json({ success: true, message: "All Faculty", data: faculties })

    } catch (error) {
        handleFacultyError(res, error);
    }

}

exports.getFacultyById = async (req, res) => {
    try {
        const { id } = req.params;
        const faculty = await Faculty.findById(id).select("-password");
        if (!faculty) {
            return res.status(404).json({ message: "Faculty not found" })
        }
        res.status(200).json({ success: true, message: "Faculty By Id", data: faculty })

    } catch (error) {
        handleFacultyError(res, error);
    }
}

exports.createFaculty = async (req, res) => {
    try {
        const { name, email, password, specialization, department, experience, phoneNo, employeeId } = req.body;
        if (!password || typeof password !== "string" || password.length < 6) {
            return res.status(400).json({ message: "Password must be at least 6 characters long" });
        }
        const normalizedEmail = typeof email === "string" ? email.trim().toLowerCase() : email;
        const existingFaculty = await Faculty.findOne({ email: normalizedEmail });
        if (existingFaculty) {
            return res.status(400).json({ message: "Faculty already exists" })
        }
        const hashedPassword = await bcryptPassword(password);
        const newFaculty = new Faculty({
            name, email: normalizedEmail, password: hashedPassword, phoneNo, employeeId, specialization, department, experience
        })
        await newFaculty.save();
        const safeFaculty = newFaculty.toObject();
        delete safeFaculty.password;
        res.status(201).json({ success: true, message: "Faculty Created", data: safeFaculty })
    } catch (error) {
        handleFacultyError(res, error);
    }
}

exports.updateFaculty = async (req, res) => {
    try {
        const { id } = req.params;
        if (req.user.role !== "Admin" && req.user.id !== id) {
            return res.status(403).json({ success: false, message: "You can edit only your own faculty record" });
        }
        const allowed = ["name", "email", "phoneNo", "employeeId", "department", "specialization", "experience"];
        const update = {};
        allowed.forEach((key) => { if (req.body[key] !== undefined) update[key] = req.body[key]; });
        if (req.body.password) {
            if (typeof req.body.password !== "string" || req.body.password.length < 6) {
                return res.status(400).json({ message: "Password must be at least 6 characters long" });
            }
            update.password = await bcryptPassword(req.body.password);
        }
        const updatedFaculty = await Faculty.findByIdAndUpdate(id, update, { new: true, runValidators: true }).select("-password");
        if (!updatedFaculty) {
            return res.status(404).json({ message: "Faculty not found" })
        }
        res.status(200).json({ success: true, message: "Faculty Updated", data: updatedFaculty })

    } catch (error) {
        handleFacultyError(res, error);
    }

}

exports.deleteFaculty = async (req, res) => {
    try {
        const { id } = req.params;
        const deleteFaculty = await Faculty.findByIdAndDelete(id).select("-password");
        if (!deleteFaculty) {
            return res.status(404).json({ message: "Faculty not found" })
        }
        res.status(200).json({ success: true, message: "Faculty Deleted", data: deleteFaculty })
    } catch (error) {
        handleFacultyError(res, error);
    }
}

exports.createInitialAdmin = async (req, res) => {
    try {
        const { name, email, password, phoneNo,
            employeeId, department, specialization, experience } = req.body;

        const adminExists = await Faculty.findOne({ role: "Admin" });

        if (adminExists) {
            return res.status(403).json({
                success: false,
                message: "Admin already exists"
            });
        }

        if (!password || password.length < 6) {
            return res.status(400).json({
                message: "Password must be at least 6 characters"
            });
        }

        const hashedPassword = await bcryptPassword(password);

        const admin = await Faculty.create({
            name,
            email: email.trim().toLowerCase(),
            password: hashedPassword,
            phoneNo,
            employeeId,
            department,
            specialization,
            experience,
            role: "Admin"
        });

        const safeAdmin = admin.toObject();
        delete safeAdmin.password;

        return res.status(201).json({
            success: true,
            message: "Initial Admin Created",
            data: safeAdmin
        });

    } catch (error) {
        handleFacultyError(res, error);
    }
};