import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { updateCurrentUser } from "../api/authApi";
import Input from "../components/Input";
import Button from "../components/Button";

export default function Profile() {
    const { user, refreshUser } = useAuth();
    const [form,setForm]=useState(() => ({ phoneNo:user?.phoneNo || "", address:user?.address || "", name:user?.name || "", email:user?.email || "" }));
    const [message,setMessage]=useState("");
    const [error,setError]=useState("");
    const [saving,setSaving]=useState(false);

    useEffect(()=>{
        if (!user) return;
        const next = { phoneNo:user.phoneNo || "", address:user.address || "", name:user.name || "", email:user.email || "" };
        queueMicrotask(() => setForm(next));
    },[user]);

    const submit=async(event)=>{
        event.preventDefault(); setSaving(true); setError(""); setMessage("");
        try {
            const payload=user?.role==="Student"?{phoneNo:form.phoneNo,address:form.address}:{name:form.name,email:form.email,phoneNo:form.phoneNo};
            await updateCurrentUser(payload);
            await refreshUser();
            setMessage("Profile updated successfully");
        } catch(err) {
            setError(err.response?.data?.message || "Unable to update profile");
        } finally { setSaving(false); }
    };

    return (
        <div className="mx-auto max-w-2xl rounded-xl border border-slate-200 bg-white p-6">
            <h1 className="mb-6 text-2xl font-bold text-slate-900">My Profile</h1>
            {message && <p className="mb-4 rounded-lg bg-green-50 px-3 py-2 text-sm text-green-700">{message}</p>}
            {error && <p className="mb-4 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}
            <form onSubmit={submit} className="space-y-4">
                {user?.role!== "Student" && <div className="grid gap-4 sm:grid-cols-2"><Input label="Name" value={form.name||""} onChange={(e)=>setForm({...form,name:e.target.value})}/><Input label="Email" type="email" value={form.email||""} onChange={(e)=>setForm({...form,email:e.target.value})}/></div>}
                <Input label="Phone" value={form.phoneNo||""} onChange={(e)=>setForm({...form,phoneNo:e.target.value})}/>
                {user?.role==="Student" && <label className="block"><span className="mb-1.5 block text-sm font-medium text-slate-700">Address</span><textarea value={form.address||""} onChange={(e)=>setForm({...form,address:e.target.value})} className="min-h-24 w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm"/></label>}
                <Button type="submit" disabled={saving}>{saving?"Saving...":"Save changes"}</Button>
            </form>
        </div>
    );
}
