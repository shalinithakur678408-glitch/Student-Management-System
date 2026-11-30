import { useState } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";
import PrivateRoute from "./components/PrivateRoute";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import FacultyList from "./pages/admin/FacultyList";
import FacultyForm from "./pages/admin/FacultyForm";
import StudentList from "./pages/admin/StudentList";
import StudentForm from "./pages/admin/StudentForm";
import CourseList from "./pages/admin/CourseList";
import CourseForm from "./pages/admin/CourseForm";
import FacultyMyCourses from "./pages/faculty/MyCourses";
import FacultyCourseDetails from "./pages/faculty/CourseDetails";
import StudentMyCourses from "./pages/student/MyCourses";
import StudentCourseDetails from "./pages/student/CourseDetails";

function Layout({ children }) {
    const [sidebarOpen,setSidebarOpen]=useState(false);
    return (
        <div className="flex min-h-screen bg-slate-100">
            <Sidebar open={sidebarOpen} onClose={()=>setSidebarOpen(false)} />
            <div className="min-w-0 flex-1">
                <Navbar onMenu={()=>setSidebarOpen(true)} />
                <main className="p-4 md:p-6">{children}</main>
            </div>
        </div>
    );
}

function Protected({ roles, children }) {
    return <PrivateRoute roles={roles}><Layout>{children}</Layout></PrivateRoute>;
}

export default function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/login" element={<Login />} />
                <Route path="/dashboard" element={<Protected><Dashboard /></Protected>} />
                <Route path="/profile" element={<Protected><Profile /></Protected>} />
                <Route path="/admin/faculty" element={<Protected roles={["Admin"]}><FacultyList /></Protected>} />
                <Route path="/admin/faculty/new" element={<Protected roles={["Admin"]}><FacultyForm /></Protected>} />
                <Route path="/admin/faculty/:id/edit" element={<Protected roles={["Admin"]}><FacultyForm /></Protected>} />
                <Route path="/admin/students" element={<Protected roles={["Admin","Faculty"]}><StudentList /></Protected>} />
                <Route path="/admin/students/new" element={<Protected roles={["Admin","Faculty"]}><StudentForm /></Protected>} />
                <Route path="/admin/students/:id/edit" element={<Protected roles={["Admin","Faculty"]}><StudentForm /></Protected>} />
                <Route path="/admin/courses" element={<Protected roles={["Admin","Faculty","Student"]}><CourseList /></Protected>} />
                <Route path="/admin/courses/new" element={<Protected roles={["Admin","Faculty"]}><CourseForm /></Protected>} />
                <Route path="/admin/courses/:id/edit" element={<Protected roles={["Admin","Faculty"]}><CourseForm /></Protected>} />
                <Route path="/faculty/courses" element={<Protected roles={["Faculty"]}><FacultyMyCourses /></Protected>} />
                <Route path="/faculty/courses/new" element={<Protected roles={["Faculty"]}><CourseForm /></Protected>} />
                <Route path="/faculty/courses/:id" element={<Protected roles={["Faculty"]}><FacultyCourseDetails /></Protected>} />
                <Route path="/student/courses" element={<Protected roles={["Student"]}><StudentMyCourses /></Protected>} />
                <Route path="/student/courses/:id" element={<Protected roles={["Student"]}><StudentCourseDetails /></Protected>} />
                <Route path="/" element={<Navigate to="/dashboard" replace />} />
                <Route path="*" element={<Navigate to="/dashboard" replace />} />
            </Routes>
        </BrowserRouter>
    );
}
