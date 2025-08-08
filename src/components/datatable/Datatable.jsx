import { Link } from "react-router-dom";

export const ReusableDataTable = ({ columns, rows, enableSelection = false, selected, setSelected , route, routeColumn}) => {

    const isRowSelected = (row) => selected.some(sel => sel.clientId === row.clientId);

    const handleSelectAllClick = (e) => {
        setSelected(e.target.checked ? [...rows] : []);
    };

    const handleRowClick = (row) => {
        setSelected((prev) => {
            const exists = prev.find((r) => r.clientId === row.clientId);
            return exists ? prev.filter((r) => r.clientId !== row.clientId) : [...prev, row];
        });
    };

    return (
        <div className="w-full">
            <div className="overflow-auto h-[82vh] rounded-sm shadow border border-gray-200">
                <table className="min-w-full text-[14px] text-left">
                    <thead className="font-semibold sticky top-0 left-0 z-2 text-gray-600">
                        <tr className="bg-gray-200 capitalize">
                            {enableSelection && (
                                <th className="p-2 border-r border-gray-100">
                                    <input
                                        type="checkbox"
                                        checked={selected.length === rows.length}
                                        onChange={handleSelectAllClick}
                                        className="accent-blue-600"/>
                                </th>
                            )}
                            {columns.map((col) => (
                                <th key={col.key} className="p-2 text-[13px] whitespace-nowrap border-r border-gray-100">
                                    {col.label}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {rows.length > 0 ? rows.map((row, index) => {
                            const selectedRow = isRowSelected(row);
                            const isLastRow = index === rows.length - 1;
                            return (
                                <tr
                                    key={index}
                                    className={`border-t  ${isLastRow ? 'border-b border-gray-300' : ''} border-gray-200 hover:bg-blue-50 ${selectedRow ? 'bg-purple-100' : ''}`}
                                    onClick={() => enableSelection && handleRowClick(row)}>
                                    {enableSelection && (
                                        <td className="p-2 border-r border-gray-200">
                                            <input
                                                type="checkbox"
                                                checked={selectedRow}
                                                onChange={() => handleRowClick(row)}
                                                className="accent-blue-600"/>
                                        </td>
                                    )}
                                    {columns.map((col) => (
                                        <td key={col.key} className={`p-2 border-r border-gray-200 text-[12px]`}>
                                            {routeColumn === col.key ? <Link to={`${route}/${row[col.key]}`} className="text-blue-700 font-semibold">{row[col.key]}</Link>
                                            : row[col.key]}
                                        </td>
                                    ))}
                                </tr>
                            );
                        }):<div className="p-4 w-full justify-center text-center text-gray-500">No data available</div>}
                    </tbody>
                </table>
            </div>
        </div>
    );
};
