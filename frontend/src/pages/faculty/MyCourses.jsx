import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getAllCourses } from "../../api/courseApi";
import { useAuth } from "../../context/AuthContext";
import Table from "../../components/Table";
import Button from "../../components/Button";

export default function MyCourses(){
 const {user}=useAuth(),[rows,setRows]=useState([]),[loading,setLoading]=useState(true),[error,setError]=useState("");
 useEffect(()=>{getAllCourses().then(r=>{const all=r.data?.data||[];setRows(all.filter(c=>(c.instructor?._id||c.instructor)?.toString()===user._id))}).catch(e=>setError(e.response?.data?.message||"Unable to load courses")).finally(()=>setLoading(false))},[user._id]);
 return <div className="space-y-5"><div className="flex items-center justify-between"><h1 className="text-2xl font-bold">My courses</h1><Link to="/faculty/courses/new"><Button>Create course</Button></Link></div>{error&&<p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}{loading?<p>Loading...</p>:<Table rows={rows} emptyMessage="No assigned courses found" columns={[{key:"courseCode",label:"Code"},{key:"courseName",label:"Course"},{key:"semester",label:"Semester"},{key:"actions",label:"Actions",render:(r)=><Link className="text-blue-600" to={`/faculty/courses/${r._id}`}>View details</Link>} ]}/>}</div>
}