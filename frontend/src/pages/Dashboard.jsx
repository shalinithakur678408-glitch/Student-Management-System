import { useEffect, useState } from "react";
import { getAllStudents } from "../api/studentApi";
import { getAllFaculty } from "../api/facultyApi";
import { getAllCourses } from "../api/courseApi";
import { useAuth } from "../context/AuthContext";
import Table from "../components/Table";

export default function Dashboard() {
    const { user } = useAuth();
    const [counts,setCounts] = useState({students:0,faculty:0,courses:0});
    const [courses,setCourses] = useState([]);
    const [loading,setLoading] = useState(true);
    const [error,setError] = useState("");

    useEffect(() => {
        let active=true;
        const load=async()=>{
            setLoading(true); setError("");
            try {
                const courseRes=await getAllCourses();
                const allCourses=courseRes.data?.data || [];
                let visibleCourses=allCourses;
                if(user.role==="Faculty") visibleCourses=allCourses.filter((course)=>course.instructor?.toString()===user._id || course.instructor?._id===user._id);
                if(user.role==="Student") visibleCourses=allCourses.filter((course)=>course.enrolledStudents?.some((student)=> (student._id || student).toString()===user._id));
                if(active) setCourses(visibleCourses);
                if(user.role==="Admin"){
                    const [studentsRes,facultyRes]=await Promise.all([getAllStudents(),getAllFaculty()]);
                    if(active) setCounts({students:(studentsRes.data?.data||[]).length,faculty:(facultyRes.data?.data||[]).length,courses:allCourses.length});
                }
            } catch(err) {
                if(active) setError(err.response?.data?.message || "Unable to load dashboard");
            } finally {
                if(active) setLoading(false);
            }
        };
        if(user) load();
        return()=>{active=false};
    },[user]);

    return (
        <div className="space-y-6">
            <div><h1 className="text-2xl font-bold text-slate-900">Dashboard</h1><p className="text-sm text-slate-500">Welcome back, {user?.name}</p></div>
            {error && <p className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}
            {loading ? <p className="text-sm text-slate-500">Loading dashboard...</p> : <>
                {user?.role==="Admin" && <div className="grid gap-4 sm:grid-cols-3">{Object.entries(counts).map(([label,value])=> <div key={label} className="rounded-xl border border-slate-200 bg-white p-5"><p className="text-sm capitalize text-slate-500">{label}</p><p className="mt-1 text-3xl font-bold text-slate-900">{value}</p></div>)}</div>}
                <div className="rounded-xl border border-slate-200 bg-white p-5">
                    <h2 className="mb-4 font-semibold text-slate-900">{user?.role==="Student"?"Enrolled courses":user?.role==="Faculty"?"My courses":"Recent courses"}</h2>
                    <Table rows={courses} emptyMessage="No courses found" columns={[
                        {key:"courseCode",label:"Code"},
                        {key:"courseName",label:"Course"},
                        {key:"semester",label:"Semester"},
                        {key:"department",label:"Department",render:(row)=>row.department && typeof row.department==="object"?(row.department.department||row.department.name||"-"):row.department||"-"},
                    ]}/>
                </div>
            </>}
        </div>
    );
}
