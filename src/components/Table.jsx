import React, { useState, useMemo } from 'react';
import {
    Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, TablePagination, Chip, TableSortLabel
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import dayjs from 'dayjs';
import localizedFormat from 'dayjs/plugin/localizedFormat';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import { Link } from 'react-router-dom';
import SearchOutlinedIcon from '@mui/icons-material/SearchOutlined';

dayjs.extend(localizedFormat);

const DataTable = ({ 
    columns, 
    data,
    onVisitTimeClick, 
    pageName,
    handleNew,
    handleOnSave,
    hadleOnDelete,
    handleAssignCaregiver
}) => {
    const [page, setPage] = useState(0);
    const [rowsPerPage, setRowsPerPage] = useState(10);
    const [searchQuery, setSearchQuery] = useState('');
    const [order, setOrder] = useState('asc');
    const [orderBy, setOrderBy] = useState('');
    const [selectedDate, setSelectedDate] = useState('');

    const handleChangePage = (_, newPage) => setPage(newPage);
    const handleChangeRowsPerPage = (event) => {
        setRowsPerPage(parseInt(event.target.value, 10));
        setPage(0);
    };
    const handleSearchChange = (event) => setSearchQuery(event.target.value);    

    const formatDate = (dateString) => dayjs(dateString).format('D MMM YYYY');

    const filteredData = useMemo(() => {
        return data.filter(row =>
            (!selectedDate || row.date === selectedDate) &&
            columns.some(column =>
                row[column.accessor]?.toString().toLowerCase().includes(searchQuery.toLowerCase())
            )
        ).sort((a, b) => (orderBy ? (a[orderBy] < b[orderBy] ? -1 : 1) * (order === 'asc' ? 1 : -1) : 0));
    }, [data, selectedDate, searchQuery, order, orderBy, columns]);

    const groupedData = useMemo(() => {
        return filteredData.reduce((acc, row) => {
            (acc[row.date] = acc[row.date] || []).push(row);
            return acc;
        }, {});
    }, [filteredData]);

    const paginatedRows = useMemo(() => {
        let rows = [];
        Object.keys(groupedData).forEach(date => {
            rows.push({ type: 'group', date });
            rows.push(...groupedData[date]);
        });
        return rows.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage);
    }, [groupedData, page, rowsPerPage]);

    const btnText = pageName === 'Apply Online' ? 'APPLICATION FORM': 'ADD NEW';

    return (
        <Paper className='items-center p-5'>
            <div className='w-full overflow-auto mt-4'>
                <div className="flex bg-[#1976d2] border-b-[#ddd] p-[5px] mb-[1px] w-full flex-row items-center justify-between  sticky top-0 z-10">
                    <div className="flex w-full justify-between flex-row items-center gap-[10px]">
                        <div className='flex flex-row gap-5 items-center'>
                            <h2 className='text-[#fff]  uppercase font-[600] text-[15px]'>{pageName}</h2>
                            <div className="flex flex-row gap-[5px] items-center bg-white  shadow-sm rounded-full overflow-hidden">
                                <button className="p-1 px-2 bg-gray-100 border-r border-gray-300">
                                    <SearchOutlinedIcon className="w-4 h-4 text-gray-600" fontSize='small' />
                                </button>
                                <input onChange={handleSearchChange} input type="text" placeholder="Search by any column..." className="px-3 py-1 text-sm w-full focus:outline-none" />
                            </div>
                        </div>
                        {handleNew &&
                            <button onClick={handleNew} className='px-5 py-1 rounded-[2px] shadow-sm bg-white cursor-pointer text-blue-500'>{btnText}</button>
                        }   
                    </div>
                </div>
                <TableContainer className="bg-[#f6f6f6] overflow-x-auto">
                    <Table size="small">
                        <TableHead className='overflow-x-auto '>
                            <TableRow sx={{ backgroundColor: '#1976d2', color: '#fff' }}>
                                {columns.map((column, index) => (
                                    <TableCell
                                        key={column.accessor}
                                        sx={{
                                            fontWeight: 'bold',
                                            color: '#fff',
                                            fontSize: 12,
                                            padding: 0.5,
                                            borderRight: index !== columns.length - 1 ? '1px solid #ddd' : 'none',
                                            whiteSpace: 'nowrap'
                                        }}>
                                        {column.Header}
                                    </TableCell>
                                ))}
                            </TableRow>
                        </TableHead>
                        <TableBody >
                            {paginatedRows.map((row, rowIndex) => (
                                row.type === 'group' && pageName !== 'payRoll' && pageName !== 'caregivers' && pageName !== 'clients' ? (
                                    <TableRow key={rowIndex} sx={{ backgroundColor: '#f1f1f1', fontWeight: 'bold' }}>
                                        <TableCell colSpan={columns.length} sx={{ fontWeight: 'bold', fontSize: 14 }}>
                                            {formatDate(row.date)}
                                        </TableCell>
                                    </TableRow>
                                ) : (
                                    <TableRow key={rowIndex}>
                                        {columns.map((column, columnIndex) => (
                                            <TableCell
                                                key={column.accessor}
                                                sx={{
                                                    fontSize: 12,
                                                    padding: 0.5,
                                                    borderRight: columnIndex !== columns.length - 1 ? '1px solid #ddd' : 'none'
                                                }}>
                                                {column.accessor === 'status' && pageName != 'caregivers' && pageName !== 'clients' ? (
                                                    <Chip
                                                        onClick={row[column.accessor] === 'Unassigned' ?() => handleAssignCaregiver(row) :null}
                                                        label={row[column.accessor]}
                                                        sx={{
                                                            fontWeight: 'bold',
                                                            color: row[column.accessor] === 'Unassigned' ? 'rgba(245, 39, 80, 1)' : 'rgba(28, 0, 255, 1)',
                                                            backgroundColor: row[column.accessor] === 'Unassigned' ? 'rgba(245, 39, 80, 0.37)' : 'rgba(28, 0, 255, 0.5)',
                                                            fontSize: 10,
                                                            padding: '1px 2px',
                                                            height: 15,
                                                            borderRadius: 12,
                                                        }} />
                                                ) : column.accessor === 'visitTime' ? (
                                                    <span onClick={() => onVisitTimeClick(column)} className="text-blue-700 cursor-pointer">{row[column.accessor]}</span>
                                                ) : column.accessor === 'client' ? (
                                                    <span className={`${row['status'] === 'Unassigned' && 'text-red-600'} text-blue-700 cursor-pointer font-bold`}>{row[column.accessor]}</span>
                                                ) : column.accessor === 'name' && pageName === 'caregivers' ? (
                                                    <Link to={`/caregiver/profile/${row[column.accessor]}`} className={`text-blue-700 cursor-pointer font-bold`}>{row[column.accessor]}</Link>
                                                ) : column.accessor === 'name' && pageName === 'clients' ? (
                                                    <Link to={`/clients/profile/${row[column.accessor]}`} className={`text-blue-700 cursor-pointer font-bold`}>{row[column.accessor]}</Link>
                                                ) : column.accessor === 'caregiver' ? (
                                                    <div className="flex justify-between pr-3">
                                                        {row[column.accessor] !== 'Unassigned' ?
                                                            <Link to={`/caregiver/profile/${row[column.accessor]}`}>
                                                                <span className={`${row[column.accessor] === 'Unassigned' && 'text-red-600'} font-bold text-blue-600`}>{row[column.accessor]}</span>
                                                            </Link>
                                                        :<span className={`${row[column.accessor] === 'Unassigned' && 'text-red-600'} font-bold text-blue-600`}>{row[column.accessor]}</span>  }     

                                                        {row[column.accessor] !== 'Unassigned' && <div className="flex justify-center flex-row gap-[10px]">
                                                            <AccountCircleIcon fontSize="small" className="text-gray-600 cursor-pointer" />
                                                            <CalendarMonthIcon fontSize="small" className="text-gray-600 cursor-pointer" />
                                                        </div>}
                                                    </div>
                                                ) :column.accessor === 'save' ?(
                                                    <div className='flex flex-row items-center gap-2'>
                                                        <button onClick={() => handleOnSave(column['id'])} className='px-5 py-2 mx-5 rounded-sm bg-green-500 cursor-pointer text-[#FAFAFA]'>Save</button>
                                                        <button onClick={() => hadleOnDelete(row.id)} className='px-5 py-2 rounded-sm bg-red-500 cursor-pointer text-[#FAFAFA]'>Delete</button>
                                                    </div>
                                                    
                                                ) :(
                                                    row[column.accessor]
                                                )}
                                            </TableCell>
                                        ))}
                                    </TableRow>
                                )
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>

                <TablePagination
                    rowsPerPageOptions={[5,10, 25, 50]}
                    component="div"
                    count={Object.values(groupedData).reduce((acc, rows) => acc + rows.length + 1, 0)}
                    rowsPerPage={rowsPerPage}
                    page={page}
                    onPageChange={handleChangePage}
                    onRowsPerPageChange={handleChangeRowsPerPage}
                />
            </div>
        </Paper>
    );
};

export default DataTable;