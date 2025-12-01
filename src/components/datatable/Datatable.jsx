import {useState} from 'react';
import { Link, useNavigate  } from "react-router-dom";
import PersonIcon from '@mui/icons-material/Person';
import ListIcon from '@mui/icons-material/List';
import InsertInvitationIcon from '@mui/icons-material/InsertInvitation';
import EmailIcon from '@mui/icons-material/Email';
import DeleteOutlineOutlinedIcon from '@mui/icons-material/DeleteOutlineOutlined';
import { sortData, toggleSort } from "../../utils/sorting";
import { ArrowDownUp } from 'lucide-react';
import MedicalServicesOutlinedIcon from '@mui/icons-material/MedicalServicesOutlined';


const ActionLayout = ({ route,name, id }) => {
    return (
        <div className="flex flex-row gap-[10px]  items-center justify-center">
            {/* Profile */}
            <Link
                to={`${route}/profile/${name}/${id}`}
                onClick={(e) => e.stopPropagation()}>
                <PersonIcon
                    className="text-[#0909af] cursor-pointer"
                    fontSize="small"/>
            </Link>
            <Link
                to={`${route}/notesLog/${name}/${id}`}
                onClick={(e) => e.stopPropagation()}>
                <ListIcon
                    className="text-[#0909af] cursor-pointer"
                    fontSize="small"/>                    
                </Link>

            <Link
                to={`${route}/calendar/${name}/${id}`}
                onClick={(e) => e.stopPropagation()}>
                <InsertInvitationIcon
                    className="text-[#0909af] cursor-pointer"
                    fontSize="small"/>
            </Link>
{/*             <Link
                to={`${route}/care-notes/${name}/${id}`}
                onClick={(e) => e.stopPropagation()}>
                <MedicalServicesOutlinedIcon
                    className="text-[#0909af] cursor-pointer"
                    fontSize="small"/>
            </Link> */}
        </div>
    );
};

export const ReusableDataTable = ({ columns, rows, enableSelection = false, selected, setSelected , route, routeColumn, datatype}) => {
    const [sortConfig, setSortConfig] = useState({ key: null, direction: null });

    const sortedItems = sortData(rows, sortConfig);

    const requestSort = (key) => {
        setSortConfig(toggleSort(sortConfig, key));
    };


    const idKey = datatype === 'Client' ? 'clientId' : 'caregiverId';

    const isRowSelected = (row) => selected.some(sel => sel[idKey] === row[idKey]);
    

    return (
        <div className="w-full">
            <div className="overflow-auto h-[82vh] border">
                <table className="min-w-full text-[14px] text-left">
                    <thead className="back-color font-semibold sticky top-0 left-0 z-2 text-gray-600">
                        <tr className="capitalize">
                            {columns.map((col) => (
                                <th key={col.key} className="p-2 text-white er gap-2 text-[13px] whitespace-nowrap border-r border border-black">
                                    <div className='flex gap-2 items-center'>
                                        {col.label}
                                        <ArrowDownUp size={12} onClick={() => requestSort(col.key)} />
                                    </div>
                                </th>
                            ))}
                            <th className="border-r text-white pl-2  border-t-1">
                                Action
                            </th>
                        </tr>
                    </thead>
                    <tbody className="table-background-color">
                        {sortedItems && sortedItems.length > 0 ? (
                            sortedItems.map((row, index) => {
                                const rowKey = row[idKey] || index;
                                const isLastRow = index === sortedItems.length - 1;
                                return (
                                    <tr
                                        key={rowKey}
                                        className={`border-t ${isLastRow ? 'border-b border' : ''} odd:bg-slate-100 even:bg-slate-200 hover:table-background-color ${isRowSelected(row) ? 'bg-purple-100' : ''}`}>
                                        {columns.map((col) => (
                                            <td key={col.key} className="p-2 border-r border text-[12px]">
                                                {routeColumn === col.key ? (
                                                    <Link to={`${route}/profile/${row[col.key]}/${row[idKey]}`} className="dark-blue-text font-semibold">
                                                        {row[col.key]}
                                                    </Link>
                                                ) : (
                                                    row[col.key]
                                                )}
                                            </td>
                                        ))}

                                        <td className="p-2">
                                            {datatype && <ActionLayout route={route} name={row.name} id={row[idKey]} />}
                                        </td>
                                    </tr>
                                );
                            })
                        ) :(
                            <tr>
                                <td colSpan={columns.length + 1} className="p-4 text-center text-gray-500">
                                    No data available
                                </td>
                            </tr>
                        )}
                    </tbody>

                </table>
            </div>
        </div>
    );
};
