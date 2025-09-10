import {useState} from 'react';
import { Link } from "react-router-dom";
import PersonIcon from '@mui/icons-material/Person';
import ListIcon from '@mui/icons-material/List';
import InsertInvitationIcon from '@mui/icons-material/InsertInvitation';
import EmailIcon from '@mui/icons-material/Email';
import DeleteOutlineOutlinedIcon from '@mui/icons-material/DeleteOutlineOutlined';
import { sortData, toggleSort } from "../../utils/sorting";
import { ArrowDownUp } from 'lucide-react';


const ActionLayout = ({row, datatype}) => (
    <div className="flex flex-row gap-[10px] py-2 items-center justify-center" onClick={() => handleDeleteUser(row, datatype)}>
        <PersonIcon className="text-[#0909af] cursor-pointer" fontSize="small" />
        <ListIcon className="text-[#0909af] cursor-pointer" fontSize="small" />
        <InsertInvitationIcon className="text-[#0909af] cursor-pointer" fontSize="small" />
        <EmailIcon className="text-[#0909af] cursor-pointer" fontSize="small" />
        <DeleteOutlineOutlinedIcon className="text-[#0909af] cursor-pointer" fontSize="small" />
    </div>
);


export const ReusableDataTable = ({ columns, rows, enableSelection = false, selected, setSelected , route, routeColumn, datatype}) => {
    const [sortConfig, setSortConfig] = useState({ key: null, direction: null });

    const sortedItems = sortData(rows, sortConfig);

    const requestSort = (key) => {
        setSortConfig(toggleSort(sortConfig, key));
    };


    const idKey = datatype === 'Client' ? 'clientId' : 'caregiverId';

    const isRowSelected = (row) => selected.some(sel => sel[idKey] === row[idKey]);

    const handleSelectAllClick = (e) => {
        setSelected(e.target.checked ? [...rows] : []);
    };

    const handleRowClick = (row) => {
        setSelected((prev) => {
            const exists = prev.find((r) => r[idKey] === row[idKey]);
            return exists
                ? prev.filter((r) => r[idKey] !== row[idKey])
                : [...prev, row];
        });
    };

    

    return (
        <div className="w-full">
            <div className="overflow-auto h-[82vh] border">
                <table className="min-w-full text-[14px] text-left">
                    <thead className="table-background-color font-semibold sticky top-0 left-0 z-2 text-gray-600">
                        <tr className="capitalize">
                            {enableSelection && (
                                <th className="p-2 border-r border">
                                    <input
                                        type="checkbox"
                                        checked={selected.length === rows?.length}
                                        onChange={handleSelectAllClick}
                                        className="accent-blue-600"/>
                                </th>
                            )}
                            {columns.map((col) => (
                                <th key={col.key} className="p-2 flexitems-cent er gap-2 text-[13px] whitespace-nowrap border-r border">
                                    <div className='flex gap-2 items-center'>
                                        {col.label}
                                        <ArrowDownUp size={12} onClick={() => requestSort(col.key)} />
                                    </div>
                                </th>
                            ))}
                            <th className="border-r border-t">
                                Action
                            </th>
                        </tr>
                    </thead>
                    <tbody className="background-color">
                        {sortedItems?.length > 0 ? sortedItems.map((row, index) => {
                            const selectedRow = isRowSelected(row);
                            const isLastRow = index === sortedItems.length - 1;
                            return (
                                <tr
                                    key={index}
                                    className={`border-t  ${isLastRow ? 'border-b border' : ''} border hover:table-background-color ${selectedRow ? 'bg-purple-100' : ''}`}
                                    onClick={() => enableSelection && handleRowClick(row)}>
                                    {enableSelection && (
                                        <td className="p-2 border-r border">
                                            <input
                                                type="checkbox"
                                                checked={selectedRow}
                                                onChange={() => handleRowClick(row)}
                                                className="accent-blue-[#0909af]"/>
                                        </td>
                                    )}
                                    {columns.map((col) => (
                                        <td key={col.key} className={`p-2 border-r border text-[12px]`}>
                                            {routeColumn === col.key ? <Link to={`${route}/${row[col.key]}/${row[idKey]}`} className="dark-blue-text font-semibold">{row[col.key]}</Link>
                                            : row[col.key]}
                                        </td>
                                    ))}
                                    <td>
                                        <ActionLayout userId={row} datatype={datatype}/>
                                    </td>
                                </tr>
                            );
                        }):<div className="p-4 w-full justify-center text-center text-gray-500">No data available</div>}
                    </tbody>
                </table>
            </div>
        </div>
    );
};
