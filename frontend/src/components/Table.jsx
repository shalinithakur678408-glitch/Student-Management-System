export default function Table({ columns, rows, rowKey = "_id", emptyMessage = "No records found" }) {
    if (!rows?.length) {
        return <div className="rounded-lg border border-dashed p-10 text-center text-sm text-slate-500">{emptyMessage}</div>;
    }
    return (
        <div className="overflow-x-auto rounded-xl border border-slate-200">
            <table className="min-w-full text-left text-sm">
                <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                    <tr>{columns.map((column) => <th key={column.key} className="px-4 py-3 font-semibold">{column.label}</th>)}</tr>
                </thead>
                <tbody className="divide-y divide-slate-100 bg-white">
                    {rows.map((row) => (
                        <tr key={row[rowKey]} className="hover:bg-slate-50">
                            {columns.map((column) => <td key={column.key} className="px-4 py-3 text-slate-700">{column.render ? column.render(row) : row[column.key] ?? "-"}</td>)}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}