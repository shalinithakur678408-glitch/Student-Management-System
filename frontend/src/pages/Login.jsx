import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Input from "../components/Input";
import Button from "../components/Button";

export default function Login() {
    const { login } = useAuth();
    const navigate = useNavigate();
    const [form, setForm] = useState({ email:"", password:"", role:"" });
    const [error, setError] = useState("");
    const [submitting, setSubmitting] = useState(false);

    const submit = async (event) => {
        event.preventDefault();
        setError("");
        setSubmitting(true);
        try {
            await login(form);
            navigate("/dashboard", { replace:true });
        } catch (err) {
            const msg = err.response?.data?.message
                || (err.code === "ERR_NETWORK" ? "Backend server se connect nahi ho pa raha (http://localhost:3000 check karein)" : err.message)
                || "Unable to sign in";
            setError(msg);
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="grid min-h-screen place-items-center bg-slate-100 px-4">
            <form onSubmit={submit} className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-7 shadow-xl">
                <h1 className="text-2xl font-bold text-slate-900">Welcome to LMS</h1>
                <p className="mt-1 mb-6 text-sm text-slate-500">Sign in to continue</p>
                {error && <p className="mb-4 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}
                <div className="space-y-4">
                    <Input label="Email" type="email" required value={form.email} onChange={(e)=>setForm({...form,email:e.target.value})} />
                    <Input label="Password" type="password" required minLength={6} value={form.password} onChange={(e)=>setForm({...form,password:e.target.value})} />
                    <label className="block">
                        <span className="mb-1.5 block text-sm font-medium text-slate-700">Role (optional)</span>
                        <select value={form.role} onChange={(e)=>setForm({...form,role:e.target.value})} className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm">
                            <option value="">Auto detect</option>
                            <option value="Admin">Admin</option>
                            <option value="Faculty">Faculty</option>
                            <option value="Student">Student</option>
                        </select>
                    </label>
                </div>
                <Button type="submit" disabled={submitting} className="mt-6 w-full">{submitting ? "Signing in..." : "Sign in"}</Button>
            </form>
        </div>
    );
}