export default function Modal({ open, title, children, onClose }) {
    if (!open) return null;
    return (
        <div className="fixed inset-0 z-50 grid place-items-center bg-slate-950/40 p-4" role="dialog" aria-modal="true">
            <div className="w-full max-w-md rounded-xl bg-white shadow-2xl">
                <div className="flex items-center justify-between border-b px-5 py-4">
                    <h2 className="font-semibold text-slate-900">{title}</h2>
                    <button onClick={onClose} className="text-xl text-slate-400 hover:text-slate-700" aria-label="Close">&times;</button>
                </div>
                <div className="p-5">{children}</div>
            </div>
        </div>
    );
}