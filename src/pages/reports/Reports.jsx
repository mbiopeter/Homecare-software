import React, { useState, useEffect, useMemo, useCallback } from 'react';
import jsPDF from 'jspdf';
import 'jspdf-autotable';
import { useLocation } from 'react-router-dom';
import {
    MagnifyingGlassIcon,
    ArrowPathIcon,
    ArrowDownTrayIcon,
    PrinterIcon
} from '@heroicons/react/24/outline';


// --- START: StatusBadge Component ---
const StatusBadge = ({ status }) => {
    if (!status) return null;
    const styles = {
        Completed: 'bg-lime-400 text-green-700',
        Verified: 'bg-lime-400 text-green-700',
        Pending: 'bg-yellow-400 text-yellow-700',
        Rejected: 'bg-red-400 text-red-700',
        Cancelled: 'bg-red-400 text-red-700',
        Paid: 'bg-lime-400 text-green-700',
    };
    const defaultStyle = 'bg-gray-200 text-gray-700';

    return (
        <span className={`px-2 py-1 text-[12px] font-medium rounded-[2px] ${styles[status] || defaultStyle}`}>
            {status}
        </span>
    );
};
// --- END: StatusBadge Component ---


const Reports = () => {
    // --- Mocking useParams for context, as this is a single file ---
    const useLocation = () => ({ pathname: '/reports/monthly' }); 
    const location = useLocation();
    const pathSegments = location.pathname.split('/');
    const reportType = pathSegments.length > 3 ? pathSegments[3] : 'monthly';

    const reportMap = {
        monthly: {
            title: `Monthly Visit Report`,
            columns: [
                { field: 'date', headerName: 'Date' },
                { field: 'caregiver', headerName: 'Caregiver' },
                { field: 'visitTime', headerName: 'Visit Time' },
                { field: 'duration', headerName: 'Duration (hrs)' },
                { field: 'location', headerName: 'Location' },
                { field: 'serviceType', headerName: 'Service Type' },
                { field: 'status', headerName: 'Status' },
                { field: 'clientFeedback', headerName: 'Client Feedback' },
                { field: 'notes', headerName: 'Notes' }
            ],
            data: [
                { id: 1, date: '2025-05-01', caregiver: 'Jane Doe', visitTime: '8:00 AM', duration: 2, location: '123 Oak St', serviceType: 'Personal Care', status: 'Completed', clientFeedback: 'Very satisfied', notes: 'Routine hygiene and light cleaning' },
                { id: 2, date: '2025-05-02', caregiver: 'Lana Patel', visitTime: '10:00 AM', duration: 1.5, location: '456 Maple Ave', serviceType: 'Vital Checks', status: 'Completed', clientFeedback: 'Helpful and on time', notes: 'Checked blood pressure and temperature' },
                { id: 3, date: '2025-05-03', caregiver: 'Samuel Torres', visitTime: '9:00 AM', duration: 0, location: '789 Pine Rd', serviceType: 'Medication Reminder', status: 'Cancelled', clientFeedback: '', notes: 'Client not home on arrival' },
                { id: 4, date: '2025-05-05', caregiver: 'Jane Doe', visitTime: '1:00 PM', duration: 3, location: '123 Oak St', serviceType: 'Meal Prep', status: 'Completed', clientFeedback: 'Excellent service', notes: 'Prepared lunch and dinner' },
            ]
        },
        payroll: {
            title: `Payroll Report`,
            columns: [
                { field: 'caregiver', headerName: 'Caregiver' },
                { field: 'role', headerName: 'Role' },
                { field: 'payPeriod', headerName: 'Pay Period' },
                { field: 'hoursWorked', headerName: 'Hours Worked' },
                { field: 'hourlyRate', headerName: 'Hourly Rate ($)' },
                { field: 'overtimeHours', headerName: 'OT Hours' },
                { field: 'totalPay', headerName: 'Total Pay ($)' },
                { field: 'paymentStatus', headerName: 'Payment Status' }
            ],
            data: [
                { id: 1, caregiver: 'Jane Doe', role: 'Care Aide', payPeriod: 'May 1–15', hoursWorked: 80, hourlyRate: 20, overtimeHours: 5, totalPay: 1650, paymentStatus: 'Paid' },
                { id: 2, caregiver: 'Lana Patel', role: 'Senior Assistant', payPeriod: 'May 1–15', hoursWorked: 85, hourlyRate: 22, overtimeHours: 3, totalPay: 2020, paymentStatus: 'Paid' },
                { id: 3, caregiver: 'Samuel Torres', role: 'Caregiver', payPeriod: 'May 1–15', hoursWorked: 76, hourlyRate: 18, overtimeHours: 8, totalPay: 1468, paymentStatus: 'Pending' }
            ]
        },
        missed: {
            title: `Missed Visits Report`,
            columns: [
                { field: 'date', headerName: 'Date' },
                { field: 'caregiver', headerName: 'Caregiver' },
                { field: 'scheduledTime', headerName: 'Scheduled Time' },
                { field: 'location', headerName: 'Location' },
                { field: 'reason', headerName: 'Reason Missed' },
                { field: 'rescheduled', headerName: 'Rescheduled?' },
                { field: 'clientStatus', headerName: 'Client Status' }
            ],
            data: [
                { id: 1, date: '2025-05-04', caregiver: 'Jane Doe', scheduledTime: '9:00 AM', location: '123 Oak St', reason: 'Client hospitalized', rescheduled: 'No', clientStatus: 'In Hospital' },
                { id: 2, date: '2025-05-07', caregiver: 'Lana Patel', scheduledTime: '11:00 AM', location: '456 Maple Ave', reason: 'Staff sick leave', rescheduled: 'Yes', clientStatus: 'Stable at home' }
            ]
        },
        patient: {
            title: `Patient Activity Report`,
            columns: [
                { field: 'date', headerName: 'Date' },
                { field: 'caregiver', headerName: 'Caregiver' },
                { field: 'activity', headerName: 'Activity' },
                { field: 'serviceType', headerName: 'Service Type' },
                { field: 'duration', headerName: 'Duration (mins)' },
                { field: 'outcome', headerName: 'Outcome' },
                { field: 'notes', headerName: 'Notes' }
            ],
            data: [
                { id: 1, date: '2025-05-01', caregiver: 'Jane Doe', activity: 'Bathing Assistance', serviceType: 'Personal Care', duration: 45, outcome: 'Completed', notes: 'Patient needed assistance entering shower' },
                { id: 2, date: '2025-05-02', caregiver: 'Samuel Torres', activity: 'Medication Reminder', serviceType: 'Health Monitoring', duration: 20, outcome: 'Meds Taken', notes: 'Vitals normal, no issues reported' }
            ]
        }
    };

    const [title, setTitle] = useState('');
    const [columns, setColumns] = useState([]);
    const [initialRows, setInitialRows] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedFilter, setSelectedFilter] = useState('All');

    // --- Data Initialization ---
    useEffect(() => {
        const report = reportMap[reportType] || reportMap.monthly;
        setTitle(report.title);
        setColumns(report.columns);
        setInitialRows(report.data);
        setSearchTerm('');
        setSelectedFilter('All');
    }, [reportType]);

    // --- Filtering Logic for Search and Dropdown ---
    const filterField = useMemo(() => {
        return columns.find(col => col.field === 'status') 
            ? 'status' 
            : columns.find(col => col.field === 'serviceType') 
            ? 'serviceType'
            : columns.find(col => col.field === 'paymentStatus')
            ? 'paymentStatus'
            : columns.find(col => col.field === 'role')
            ? 'role'
            : null;
    }, [columns]);
    
    const filterOptions = useMemo(() => {
        if (!filterField) return [];
        const uniqueValues = new Set(initialRows.map(row => row[filterField]).filter(Boolean));
        return ['All', ...Array.from(uniqueValues)];
    }, [initialRows, filterField]);


    const filteredRows = useMemo(() => {
        return initialRows.filter(row => {
            const matchesSearch = Object.values(row).some(value =>
                String(value).toLowerCase().includes(searchTerm.toLowerCase())
            );

            let matchesFilter = true;
            if (filterField && selectedFilter !== 'All') {
                matchesFilter = String(row[filterField]) === selectedFilter;
            }

            return matchesSearch && matchesFilter;
        });
    }, [initialRows, searchTerm, selectedFilter, filterField]);

    const resetFilters = () => {
        setSearchTerm('');
        setSelectedFilter('All');
    };

    // Helper to check if a column should be highlighted as a date/time column
    const isDateTimeColumn = (headerName) => {
        return /date|time|period/i.test(headerName);
    };

    // --- Export Functions ---

    // Export CSV (uses filteredRows)
    const exportCSV = useCallback(() => {
        const csvContent = [
            columns.map(col => `"${col.headerName}"`).join(','),
            ...filteredRows.map(row => columns.map(col => `"${row[col.field] || ''}"`).join(','))
        ].join('\n');

        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `${title.replace(/\s+/g, '_')}_${new Date().toLocaleDateString()}.csv`;
        link.click();
    }, [columns, filteredRows, title]);

    // Export PDF (uses filteredRows)
    const exportPDF = useCallback(() => {
        const doc = new jsPDF();
        doc.setFontSize(14);
        doc.text(title, 14, 16);
        doc.setFontSize(10);
        doc.text(`Generated: ${new Date().toLocaleDateString()}`, 14, 22);

        const tableColumn = columns.map(col => col.headerName);
        const tableRows = filteredRows.map(row => columns.map(col => row[col.field]));

        doc.autoTable({
            head: [tableColumn],
            body: tableRows,
            startY: 25,
            styles: { 
                fontSize: 8,
                cellPadding: 2,
            },
            headStyles: { 
                fillColor: [45, 33, 206],
                textColor: 255,
                fontStyle: 'bold'
            },
            margin: { top: 25 },
        });

        doc.save(`${title.replace(/\s+/g, '_')}_${new Date().toLocaleDateString()}.pdf`);
    }, [columns, filteredRows, title]);


    // --- Render Component ---
    return (
        <div className="p-4 md:p-6 font-sans bg-slate-50">
            <div className="w-full border border-black flex flex-col md:flex-row items-stretch md:items-center justify-between p-2 mb-6 background-color">
                <h1 className="text-[14px] font-bold mb-4 md:mb-0">{title}</h1>
                
                {/* Filters and Actions */}
                <div className="flex flex-wrap gap-3 items-center">
                    {/* Search Input */}
                    <div className="relative">
                        <input
                            type="text"
                            placeholder="Search table data..."
                            className="retro-input pl-8 w-35 text-[12px] h-9"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}/>
                        <MagnifyingGlassIcon className="absolute left-2 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500" />
                    </div>

                    {/* Dynamic Filter Dropdown */}
                    {filterField && (
                        <div>
                            <select
                                className="retro-input w-35 text-[12px] h-9"
                                value={selectedFilter}
                                onChange={(e) => setSelectedFilter(e.target.value)}>
                                {filterOptions.map((option) => (
                                    <option value={option} key={option}>{option}</option>
                                ))}
                            </select>
                        </div>
                    )}

                    <button className="flex items-center retro-btn text-[12px] h-9" onClick={resetFilters}>
                        <ArrowPathIcon className="h-4 w-4 mr-1" />
                        Reset
                    </button>
                    
                    {/* Export Buttons */}
                    <button
                        onClick={exportPDF}
                        className="flex items-center retro-btn bg-red-600 text-white text-[12px] h-9">
                        <PrinterIcon className="h-4 w-4 mr-1" />
                        Export PDF
                    </button>
                    <button
                        onClick={exportCSV}
                        className="flex items-center retro-btn bg-[#2d21ce] text-white text-[12px] h-9">
                        <ArrowDownTrayIcon className="h-4 w-4 mr-1" />
                        Export CSV
                    </button>
                </div>
            </div>

            {/* --- HTML Table Display --- */}
            <div className="background-color border border-black overflow-x-auto shadow-md">
                <table className="min-w-full divide-y divide-gray-200">
                    {/* Table Header: Applied table-background-color */}
                    <thead className="table-background-color border-b border-black">
                        <tr>
                            {columns.map(col => (
                                <th
                                    key={col.field}
                                    className="px-4 py-3 text-left text-[12px] uppercase tracking-wider whitespace-nowrap">
                                    {col.headerName}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    {/* Table Body */}
                    <tbody className="divide-y background-color divide-gray-200">
                        {filteredRows.length > 0 ? (
                            filteredRows.map((row, rowIndex) => (
                                <tr key={row.id}>
                                    {columns.map(col => (
                                        <td
                                            key={`${row.id}-${col.field}`}
                                            className={`px-4 py-2 text-sm whitespace-nowrap ${isDateTimeColumn(col.headerName) ? 'dark-blue-text ' : 'text-gray-800'}`}>
                                            {col.field === 'status' || col.field === 'paymentStatus' 
                                                ? <StatusBadge status={row[col.field]} /> 
                                                : row[col.field]
                                            }
                                        </td>
                                    ))}
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan={columns.length} className="text-center py-10 text-gray-500 italic">
                                    No records found matching the current filters.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default Reports;