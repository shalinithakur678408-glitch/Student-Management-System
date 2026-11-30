import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getAllCourses } from "../../api/courseApi";
import { useAuth } from "../../context/AuthContext";
import Table from "../../components/Table";

export default function MyCourses(){
 const {user}=useAuth(),[rows,setRows]=useState([]),[loading,setLoading]=useState(true),[error,setError]=useState("");
 useEffect(()=>{getAllCourses().then(r=>{const all=r.data?.data||[];setRows(all.filter(c=>c.enrolledStudents?.some(s=>(s._id||s).toString()===user._id)))}).catch(e=>setError(e.response?.data?.message||"Unable to load courses")).finally(()=>setLoading(false))},[user._id]);
 return <div className="space-y-5"><h1 className="text-2xl font-bold">My courses</h1>{error&&<p className="rounded-lg bg-red-50 px-3 py-2 text-red-700">{error}</p>}{loading?<p>Loading...</p>:<Table rows={rows} emptyMessage="No enrolled courses" columns={[{key:"courseCode",label:"Code"},{key:"courseName",label:"Course"},{key:"semester",label:"Semester"},{key:"actions",label:"Actions",render:(r)=><Link className="text-blue-600" to={`/student/courses/${r._id}`}>View details</Link>} ]}/>}</div>
}