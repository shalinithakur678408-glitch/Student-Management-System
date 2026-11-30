
import { useAuth } from "../context/AuthContext";

export default function Navbar({ onMenu }) {
    const { user, logout } = useAuth();
    return (
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-slate-200 bg-white px-4 md:px-6">
            <button onClick={onMenu} className="rounded-lg p-2 text-slate-600 md:hidden" aria-label="Open navigation">
                <span className="block h-0.5 w-5 bg-current shadow-[0_6px_0_currentColor,0_-6px_0_currentColor]" />
            </button>
            <div className="ml-auto flex items-center gap-3">
                <div className="hidden text-right sm:block">
                    <p className="text-sm font-semibold text-slate-800">{user?.name || "User"}</p>
                    <p className="text-xs text-slate-500">{user?.role}</p>
                </div>
                <button onClick={logout} className="rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50">Logout</button>
            </div>
        </header>
    );
}
