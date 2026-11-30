export default function Input({ label, error, className = "", ...props }) {
    return (
        <label className={`block ${className}`}>
            {label && <span className="mb-1.5 block text-sm font-medium text-slate-700">{label}</span>}
            <input {...props} className={`w-full rounded-lg border px-3 py-2.5 text-sm outline-none transition ${error ? "border-red-400" : "border-slate-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"}`} />
            {error && <span className="mt-1 block text-xs text-red-600">{error}</span>}
        </label>
    );
}