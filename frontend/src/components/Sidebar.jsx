
import { NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Sidebar({ open, onClose }) {
    const { user } = useAuth();
    const role = user?.role;
    const links = [
        { to:"/dashboard", label:"Dashboard", roles:["Admin","Faculty","Student"] },
        { to:"/profile", label:"Profile", roles:["Admin","Faculty","Student"] },
        { to:"/admin/faculty", label:"Faculty", roles:["Admin"] },
        { to:"/admin/students", label:"Students", roles:["Admin","Faculty"] },
        { to:"/admin/courses", label:"Courses", roles:["Admin","Faculty","Student"] },
        { to:"/faculty/courses", label:"My Courses", roles:["Faculty"] },
        { to:"/student/courses", label:"My Courses", roles:["Student"] },
    ].filter((link) => link.roles.includes(role));

    return (
        <>
            {open && <button className="fixed inset-0 z-40 bg-slate-950/30 md:hidden" onClick={onClose} aria-label="Close navigation" />}
            <aside className={`fixed inset-y-0 left-0 z-50 w-64 transform border-r border-slate-200 bg-slate-900 text-white transition md:static md:translate-x-0 ${open ? "translate-x-0" : "-translate-x-full"}`}>
                <div className="flex h-16 items-center border-b border-slate-700 px-6 text-lg font-bold">LMS Portal</div>
                <nav className="space-y-1 p-3">
                    {links.map((link) => (
                        <NavLink key={link.to} to={link.to} onClick={onClose} className={({isActive}) => `block rounded-lg px-4 py-3 text-sm ${isActive ? "bg-blue-600" : "text-slate-300 hover:bg-slate-800 hover:text-white"}`}>
                            {link.label}
                        </NavLink>
                    ))}
                </nav>
            </aside>
        </>
    );
}
