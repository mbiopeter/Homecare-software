import React, { useState, useEffect } from "react";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import TextField from "@mui/material/TextField";
import Paper from "@mui/material/Paper";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { Link } from "react-router-dom";

import PersonIcon from '@mui/icons-material/Person';
import ListIcon from '@mui/icons-material/List';
import InsertInvitationIcon from '@mui/icons-material/InsertInvitation';
import EmailIcon from '@mui/icons-material/Email';

const Action = () => {
    return (
        <div className="flex flex-row gap-[10px] items-center justify-center">
            <PersonIcon className="text-[#296FB4FF] cursor-pointer" fontSize='small' />
            <ListIcon className="text-[#296FB4FF] cursor-pointer" fontSize='small' />
            <InsertInvitationIcon className="text-[#296FB4FF] cursor-pointer" fontSize='small' />
            <EmailIcon className="text-[#296FB4FF] cursor-pointer" fontSize='small' />
        </div>
    );
};

const TableTwo = ({ rows, columns, title, handleOpenNewClientCard }) => {
    const [searchQuery, setSearchQuery] = useState("");
    const [filteredRows, setFilteredRows] = useState(rows);
    const [page, setPage] = useState(0);
    const [rowsPerPage, setRowsPerPage] = useState(10);

    useEffect(() => {
        const lowercasedQuery = searchQuery.toLowerCase();
        const filtered = rows.filter(row =>
            columns.some(column =>
                row[column.accessor]?.toString().toLowerCase().includes(lowercasedQuery)
            )
        );
        setFilteredRows(filtered);
    }, [searchQuery, rows, columns]);

    const totalPages = Math.ceil(filteredRows.length / rowsPerPage);
    const visiblePages = 5;
    const startPage = Math.max(0, Math.min(page - Math.floor(visiblePages / 2), totalPages - visiblePages));
    const endPage = Math.min(totalPages, startPage + visiblePages);

    return (
        <Box sx={{ boxShadow: 3, borderRadius: 2, p: 2, backgroundColor: "#fff" }}>
            <h2 className="text-[20px] font-[700]">{title}</h2>
            <div className="flex flex-row items-center gap-4 justify-between">
                <TextField
                    fullWidth
                    variant="outlined"
                    placeholder="Search by any column..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    size="small"
                />
                <button 
                    onClick={handleOpenNewClientCard}
                    className="bg-blue-600 text-white text-[14px] rounded-md font-semibold w-[140px] h-10 px-4 
                            shadow-md hover:bg-blue-700 transition duration-300 ease-in-out cursor-pointer">
                    + New Client
                </button>
            </div>
            <TableContainer component={Paper} sx={{ maxHeight: "80vh" }}>
                <Table stickyHeader>
                    <TableHead>
                        <TableRow>
                            {columns.map((column, index) => (
                                <TableCell  
                                    key={index}
                                    sx={{
                                    whiteSpace: "nowrap",
                                    overflow: "hidden", 
                                    textOverflow: "ellipsis", 
                                    }}
                                    >{column.Header}</TableCell>
                            ))}
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {filteredRows.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage).map((row, rowIndex) => (
                            <TableRow key={rowIndex} sx={{ backgroundColor: rowIndex % 2 === 0 ? "#fff" : "#f5f5f5" }}>
                                {columns.map((column, colIndex) => (
                                    column.accessor === 'name' ? <TableCell key={colIndex}> <Link to={`/clients/profile/${row[column.accessor]}`} className="text-blue-500 cursor-pointer">{row[column.accessor]}</Link></TableCell>:
                                    column.accessor === 'action' ? <TableCell key={colIndex}><Action /></TableCell>:
                                    <TableCell key={colIndex}>{row[column.accessor]}</TableCell>
                                ))}
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>
            <Stack direction="row" spacing={1} justifyContent="space-between" sx={{ mt: 2, alignItems: "center" }}>
                <Typography variant="body2">
                    Showing {page * rowsPerPage + 1} to {Math.min((page + 1) * rowsPerPage, filteredRows.length)} of {filteredRows.length} entries
                </Typography>
                <Stack direction="row" spacing={1}>
                    <Button 
                        disabled={page === 0} 
                        onClick={() => setPage(page - 1)}>
                        Previous
                    </Button>
                    {[...Array(endPage - startPage).keys()].map((i) => (
                        <Button 
                            key={startPage + i} 
                            variant={page === startPage + i ? "contained" : "outlined"} 
                            onClick={() => setPage(startPage + i)}>
                            {startPage + i + 1}
                        </Button>
                    ))}
                    <Button 
                        disabled={page >= totalPages - 1} 
                        onClick={() => setPage(page + 1)}>
                        Next
                    </Button>
                </Stack>
            </Stack>
        </Box>
    );
};

export default TableTwo;