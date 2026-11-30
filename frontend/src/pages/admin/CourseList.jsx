import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getAllCourses, deleteCourse } from "../../api/courseApi";
import { useAuth } from "../../context/AuthContext";
import Table from "../../components/Table";
import Button from "../../components/Button";
import Modal from "../../components/Modal";

export default function CourseList(){
 const {user}=useAuth();
 const canManage=user?.role==="Admin"||user?.role==="Faculty";
 const canDelete=user?.role==="Admin";
 const [rows,setRows]=useState([]),[query,setQuery]=useState(""),[loading,setLoading]=useState(true),[error,setError]=useState(""),[remove,setRemove]=useState(null);
 const load=useCallback(async()=>{setLoading(true);setError("");try{const r=await getAllCourses();setRows(r.data?.data||[])}catch(e){setError(e.response?.data?.message||"Unable to load courses")}finally{setLoading(false)}},[]);
 useEffect(()=>{void load()},[load]);
 const removeRow=async()=>{try{await deleteCourse(remove._id);setRemove(null);load()}catch(e){setError(e.response?.data?.message||"Unable to delete course")}};
 const filtered=rows.filter((r)=>`${r.courseCode} ${r.courseName} ${r.description}`.toLowerCase().includes(query.toLowerCase()));
 const columns=[{key:"courseCode",label:"Code"},{key:"courseName",label:"Name"},{key:"semester",label:"Semester"}];
 if(canManage){columns.push({key:"actions",label:"Actions",render:(r)=><div className="flex gap-2"><Link className="text-blue-600" to={`/admin/courses/${r._id}/edit`}>Edit</Link>{canDelete&&<button className="text-red-600" onClick={()=>setRemove(r)}>Delete</button>}</div>})}
 return <div className="space-y-5"><div className="flex flex-wrap items-center justify-between gap-3"><h1 className="text-2xl font-bold text-slate-900">Courses</h1>{canManage&&<Link to="/admin/courses/new"><Button>Create course</Button></Link>}</div>{error&&<p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}<input value={query} onChange={(e)=>setQuery(e.target.value)} placeholder="Search courses..." className="w-full max-w-sm rounded-lg border border-slate-300 px-3 py-2.5 text-sm"/>{loading?<p>Loading...</p>:<Table rows={filtered} emptyMessage="No courses found" columns={columns}/>}<Modal open={!!remove} title="Delete course" onClose={()=>setRemove(null)}><p className="mb-5 text-sm text-slate-600">Delete <strong>{remove?.courseName}</strong>?</p><div className="flex justify-end gap-2"><Button variant="secondary" onClick={()=>setRemove(null)}>Cancel</Button><Button variant="danger" onClick={removeRow}>Delete</Button></div></Modal></div>
}