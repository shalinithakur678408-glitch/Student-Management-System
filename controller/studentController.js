const Student = require("../model/student");
const { bcryptPassword } = require("../utils/authUtils");

const handleStudentError = (res, error) => {
    if (error.code === 11000) {
        const field = Object.keys(error.keyPattern || {})[0] || "Record";
        return res.status(400).json({ message: `${field} already exists` });
    }
    if (error.name === "ValidationError" || error.name === "CastError") {
        return res.status(400).json({ message: error.message });
    }
    return res.status(500).json({ message: "Server error" });
};

exports.getAllStudents = async (req, res)=> {
    try{
        const allStudents = await Student.find().select("-password");
        res.status(200).json({success:true,message: "All Students" , data:allStudents});
    }catch(error){
        handleStudentError(res, error);
    }
}

exports.getStudentById = async (req, res)=> {
    try{
        const{id}=req.params;
        if (req.user.role === "Student" && req.user.id !== id) {
            return res.status(403).json({success:false,message:"You can view only your own student record"});
        }
        const student = await Student.findById(id).select("-password");
        if(!student){
            return res.status(404).json({message:"Student not found"})
        }
        res.status(200).json({success:true,message:"Student By Id" , data:student});
    }catch(error){
        handleStudentError(res, error);
    }
    
}

exports.createStudent =async (req, res)=> {
    try{
        const {name,email,password,phoneNo,dob,gender,address,enrollmentNo,department,semester,admissionDate,status}=req.body;
        if (!password || typeof password !== "string" || password.length < 6) {
            return res.status(400).json({ message: "Password must be at least 6 characters long" });
        }
        const normalizedEmail = typeof email === "string" ? email.trim().toLowerCase() : email;
        const existingStudent = await Student.findOne({email: normalizedEmail});
        if(existingStudent){
            return res.status(400).json({message:"Student already exists"})
        }
        const hashedPassword = await bcryptPassword(password);
        const newStudent = new Student({name,email: normalizedEmail,password:hashedPassword,phoneNo,dob,gender,role:"Student",address,enrollmentNo,department,semester,admissionDate,status})
        await newStudent.save();
        const safeStudent = newStudent.toObject();
        delete safeStudent.password;
        res.status(201).json({success:true,message:"Student Created" , data:safeStudent});
    }catch(error){
        handleStudentError(res, error);
    }
}

exports.updateStudent =async (req, res)=> {
    try{
        const {id}=req.params;
        if (req.user.role === "Student" && req.user.id !== id) {
            return res.status(403).json({success:false,message:"You can edit only your own student record"});
        }
        const allowed = req.user.role === "Student"
            ? ["phoneNo","address"]
            : ["name","email","phoneNo","dob","gender","address","enrollmentNo","department","semester","admissionDate","status"];
        const update = {};
        allowed.forEach((key)=>{ if (req.body[key] !== undefined) update[key]=req.body[key]; });
        if (req.body.password && req.user.role !== "Student") {
            if (typeof req.body.password !== "string" || req.body.password.length < 6) {
                return res.status(400).json({ message: "Password must be at least 6 characters long" });
            }
            update.password = await bcryptPassword(req.body.password);
        }
        const updatedStudent = await Student.findByIdAndUpdate(id,update, {new:true,runValidators:true}).select("-password");
        if(!updatedStudent){
            return res.status(404).json({message:"Student not found"})
        }
        res.status(200).json({success:true,message:"Update Student", data:updatedStudent});
    }catch(error){
        handleStudentError(res, error);
    }
}
exports.deleteStudent = async (req, res)=> {
    try{
        const {id}=req.params;
        const deleteStudent = await Student.findByIdAndDelete(id).select("-password");
        if(!deleteStudent){
            return res.status(404).json({message:"Student not found"})
        }
        res.status(200).json({success:true,message:"Delete Student", data:deleteStudent});
    }catch(error){
        handleStudentError(res, error);
    }
}
    
