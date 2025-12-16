import { useState, useMemo, useContext } from 'react';
import { Link} from "react-router-dom";
import PersonIcon from '@mui/icons-material/Person';
import ListIcon from '@mui/icons-material/List';
import InsertInvitationIcon from '@mui/icons-material/InsertInvitation';
import { sortData, toggleSort } from "../../utils/sorting";
import { ArrowDownUp } from 'lucide-react';
import { VisitsContext } from '../../api/FetchContextApi';
import ChatIcon from '@mui/icons-material/Chat';

const ActionLayout = ({ route,name, id,openChart, handleOpenChat }) => {
    return (
        <div className="flex flex-row gap-[10px]  items-center justify-center">
            {/* Profile */}
            <Link
                to={`${route}/profile/${name}/${id}`}
                onClick={(e) => e.stopPropagation()}>
                <PersonIcon
                    className="text-[#0909af] cursor-pointer"
                    fontSize="small"/>
            </Link>
            <Link
                to={`${route}/availability/${name}/${id}`}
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
            {openChart.type === 'caregiver' && (
                <ChatIcon
                    onClick={() => handleOpenChat(name, id)}
                    className="text-[#0909af] cursor-pointer"
                        fontSize="small"/>
            )}
        </div>
    );
};

const ITEMS_PER_PAGE = 15;

export const ReusableDataTable = ({ columns, rows, enableSelection = false, selected, setSelected , route, routeColumn, datatype}) => {
    const [sortConfig, setSortConfig] = useState({ key: null, direction: null });
    const [currentPage, setCurrentPage] = useState(1);
    const sortedItems = sortData(rows, sortConfig);

    const totalItems = sortedItems?.length;
    const totalPages = Math.ceil(totalItems / ITEMS_PER_PAGE);

    const paginatedItems = useMemo(() => {
        const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
        const endIndex = startIndex + ITEMS_PER_PAGE;
        return sortedItems?.slice(startIndex, endIndex);
    }, [sortedItems, currentPage]);


    const requestSort = (key) => {
        setSortConfig(toggleSort(sortConfig, key));
        setCurrentPage(1); 
    };

    const paginate = (pageNumber) => {
        if (pageNumber >= 1 && pageNumber <= totalPages) {
            setCurrentPage(pageNumber);
        }
    };
    // ---------------------------------

    const idKey = datatype === 'Client' ? 'clientId' : 'caregiverId';

    const isRowSelected = (row) => selected.some(sel => sel[idKey] === row[idKey]);
    const {openChart, setOpenChart} = useContext(VisitsContext);
    const handleOpenChat = (name, id) => {
        setOpenChart({
            type:'caregiver',
            status:true,
            user:{
                name,
                userId:id
            }
        })
    } 

        return (
        <div className="w-full">
            {/* Height adjusted to accommodate footer */}
            <div className="overflow-auto max-h-[75vh] border"> 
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
                            <th className="border-r text-white pl-2  border-t-1">
                                Action
                            </th>
                        </tr>
                    </thead>
                    <tbody className="table-background-color">
                        {paginatedItems && paginatedItems.length > 0 ? (
                            paginatedItems.map((row, index) => {
                                const rowKey = row[idKey] || index;
                                const isLastRowOnPage = index === paginatedItems.length - 1;
                                return (
                                    <tr
                                        key={rowKey}
                                        className={`border-t ${isLastRowOnPage ? 'border-b border' : ''} odd:bg-slate-100 even:bg-slate-200 hover:table-background-color ${isRowSelected    (row) ? 'bg-purple-100' : ''}`}>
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
                                            {datatype && <ActionLayout route={route} name={row.name} id={row[idKey]} openChart={openChart} handleOpenChat={handleOpenChat}/>}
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
            {/* --- REPLACED PAGINATION CONTROLS (Using the requested design) --- */}
            {totalPages > 1 && (
                <div className="flex flex-row justify-end items-center mt-4 text-[11px] pb-2">
                    <button
                        onClick={() => paginate(currentPage - 1)}
                        disabled={currentPage === 1}
                        className="border border-slate-300 bg-gradient-to-b from-white to-slate-100 px-2 py-1 mx-1 rounded disabled:opacity-50">
                        Previous
                    </button>
                    {[...Array(totalPages).keys()].map(index => (
                        <button
                            key={index + 1}
                            onClick={() => paginate(index + 1)}
                            className={`px-2 py-1 mx-1 border rounded ${
                                currentPage === index + 1
                                    ? 'back-color text-white border-blue-600'
                                    : 'border-slate-300 bg-gradient-to-b from-white to-slate-200 hover:from-slate-100 hover:to-slate-300'
                            }`}>
                            {index + 1}
                        </button>
                    ))}
                    <button
                        onClick={() => paginate(currentPage + 1)}
                        disabled={currentPage === totalPages}
                        className="border border-slate-300 bg-gradient-to-b from-white to-slate-100 px-2 py-1 mx-1 rounded disabled:opacity-50">
                        Next
                    </button>
                </div>
            )}
        </div>
    );
};