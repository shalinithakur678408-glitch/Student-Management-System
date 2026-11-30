import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getCourseById } from "../../api/courseApi";
import Table from "../../components/Table";

export default function CourseDetails() {

    const { id } = useParams(),

        [course, setCourse] = useState(null),
        [error, setError] = useState("");

    useEffect(() => {
        getCourseById(id).then(r => setCourse(r.data?.data))
            .catch(e => setError(e.response?.data?.message || "Unable to load course"))
    }, [id]);

    if (error)
        return <p className="rounded-lg bg-red-50 px-3 py-2 text-red-700">{error}</p>;

    if (!course)

        return <p>Loading course...</p>;

    return <div className="space-y-5">

        <div className="rounded-xl border border-slate-200 bg-white p-6">
            <h1 className="text-2xl font-bold">{course.courseName}</h1>
            <p className="mt-2 text-sm text-slate-600">{course.description}</p>

            <div className="mt-4 grid gap-3 text-sm sm:grid-cols-3"><p>
                <strong>Code:</strong> {course.courseCode}</p><p>
                    <strong>Semester:</strong> {course.semester}</p><p>
                    <strong>Department:</strong>
                    {course.department?.name || course.department || "-"}</p>
            </div></div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
            <h2 className="mb-4 font-semibold">Enrolled students</h2>

            <Table rows={course.enrolledStudents || []}
                emptyMessage="No students enrolled" columns={[{ key: "name", label: "Name" },
                { key: "email", label: "Email" }, { key: "enrollmentNo", label: "Enrollment" }]} />

        </div></div>
}