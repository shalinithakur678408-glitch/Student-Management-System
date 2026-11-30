import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getAllStudents, deleteStudent } from "../../api/studentApi";
import Table from "../../components/Table";
import Button from "../../components/Button";
import Modal from "../../components/Modal";

export default function StudentList(){
 const [rows,setRows]=useState([]),[query,setQuery]=useState(""),[loading,setLoading]=useState(true),[error,setError]=useState(""),[remove,setRemove]=useState(null);
 const load=useCallback(async()=>{setLoading(true);setError("");try{const r=await getAllStudents();setRows(r.data?.data||[])}catch(e){setError(e.response?.data?.message||"Unable to load students")}finally{setLoading(false)}},[]);
 useEffect(()=>{void load()},[load]);
 const removeRow=async()=>{try{await deleteStudent(remove._id);setRemove(null);load()}catch(e){setError(e.response?.data?.message||"Unable to delete student")}};
 const filtered=rows.filter((r)=>`${r.name} ${r.email} ${r.enrollmentNo}`.toLowerCase().includes(query.toLowerCase()));
 return <div className="space-y-5"><div className="flex flex-wrap items-center justify-between gap-3"><h1 className="text-2xl font-bold text-slate-900">Students</h1><Link to="/admin/students/new"><Button>Create student</Button></Link></div>{error&&<p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}<input value={query} onChange={(e)=>setQuery(e.target.value)} placeholder="Search students..." className="w-full max-w-sm rounded-lg border border-slate-300 px-3 py-2.5 text-sm"/>{loading?<p>Loading...</p>:<Table rows={filtered} emptyMessage="No students found" columns={[{key:"name",label:"Name"},{key:"enrollmentNo",label:"Enrollment"},{key:"email",label:"Email"},{key:"semester",label:"Semester"},{key:"actions",label:"Actions",render:(r)=><div className="flex gap-2"><Link className="text-blue-600" to={`/admin/students/${r._id}/edit`}>Edit</Link><button className="text-red-600" onClick={()=>setRemove(r)}>Delete</button></div>} ]}/>}<Modal open={!!remove} title="Delete student" onClose={()=>setRemove(null)}><p className="mb-5 text-sm text-slate-600">Delete <strong>{remove?.name}</strong>?</p><div className="flex justify-end gap-2"><Button variant="secondary" onClick={()=>setRemove(null)}>Cancel</Button><Button variant="danger" onClick={removeRow}>Delete</Button></div></Modal></div>
}