// createSampleData.js – create a Faculty (Admin) and a few Students & Courses for testing
const mongoose = require('mongoose');
const Faculty = require('./model/faculty');
const Student = require('./model/student');
const Course = require('./model/course');
require('dotenv').config();
const { bcryptPassword } = require('./utils/authUtils');

async function main() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    // 1️⃣ Faculty (Admin)
    const adminEmail = 'admin.faculty@lms.com';
    let admin = await Faculty.findOne({ email: adminEmail });
    if (!admin) {
      const adminFaculty = new Faculty({
        name: 'Admin Faculty',
        email: adminEmail,
        password: await bcryptPassword('AdminPass123'),
        phoneNo: 9998887777,
        employeeId: 'ADMIN001',
        specialization: 'Management',
        department: 'Administration',
        experience: 10,
        role: 'Admin',
      });
      admin = await adminFaculty.save();
      console.log('✅ Admin faculty created');
    } else {
      console.log('ℹ️ Admin faculty already exists');
    }

    // 2️⃣ Sample Students (3)
    const studentSamples = [
      {
        name: 'Student One',
        email: 'student1@lms.com',
        password: await bcryptPassword('Stud1234'),
        phoneNo: '1112223333',
        dob: new Date('2001-01-15'),
        gender: 'Male',
        address: 'City A',
        enrollmentNo: 'ENR001',
        department: 'Computer Science',
        semester: 3,
        admissionDate: new Date('2022-08-01'),
        status: 'Active',
        role: 'Student',
      },
      {
        name: 'Student Two',
        email: 'student2@lms.com',
        password: await bcryptPassword('Stud1234'),
        phoneNo: '2223334444',
        dob: new Date('2000-05-20'),
        gender: 'Female',
        address: 'City B',
        enrollmentNo: 'ENR002',
        department: 'Electrical',
        semester: 5,
        admissionDate: new Date('2021-08-01'),
        status: 'Active',
        role: 'Student',
      },
      {
        name: 'Student Three',
        email: 'student3@lms.com',
        password: await bcryptPassword('Stud1234'),
        phoneNo: '3334445555',
        dob: new Date('1999-11-30'),
        gender: 'Other',
        address: 'City C',
        enrollmentNo: 'ENR003',
        department: 'Mechanical',
        semester: 2,
        admissionDate: new Date('2023-01-15'),
        status: 'Active',
        role: 'Student',
      },
    ];
    for (const s of studentSamples) {
      const exists = await Student.findOne({ email: s.email });
      if (!exists) {
        const stud = new Student(s);
        await stud.save();
        console.log(`✅ Student created: ${s.email}`);
      }
    }

    // 3️⃣ Sample Courses (3)
    const facultyId = admin._id; // use admin as instructor
    const courseSamples = [
      {
        courseName: 'Data Structures',
        courseCode: 'CS101',
        description: 'Fundamentals of data structures',
        department: facultyId,
        semester: 3,
        instructor: facultyId,
        maxStudents: 60,
        startDate: new Date('2024-01-10'),
        endDate: new Date('2024-05-10'),
      },
      {
        courseName: 'Thermodynamics',
        courseCode: 'ME201',
        description: 'Heat transfer and energy',
        department: facultyId,
        semester: 2,
        instructor: facultyId,
        maxStudents: 40,
        startDate: new Date('2024-01-12'),
        endDate: new Date('2024-05-12'),
      },
      {
        courseName: 'Circuits',
        courseCode: 'EE301',
        description: 'Electronic circuits analysis',
        department: facultyId,
        semester: 4,
        instructor: facultyId,
        maxStudents: 50,
        startDate: new Date('2024-01-15'),
        endDate: new Date('2024-05-15'),
      },
    ];
    for (const c of courseSamples) {
      const exists = await Course.findOne({ courseCode: c.courseCode });
      if (!exists) {
        const course = new Course(c);
        await course.save();
        console.log(`✅ Course created: ${c.courseCode}`);
      }
    }
  } catch (err) {
    console.error('❌ Error during sample data creation:', err);
  } finally {
    await mongoose.disconnect();
    console.log('🛑 Disconnected from MongoDB');
  }
}

main();
