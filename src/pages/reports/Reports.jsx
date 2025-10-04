import React, { useState, useEffect, useMemo, useCallback } from 'react';
import jsPDF from 'jspdf';
import 'jspdf-autotable';
import {
    MagnifyingGlassIcon,
    ArrowPathIcon,
    ArrowDownTrayIcon,
    PrinterIcon,
    ArrowUpIcon,
    StarIcon as StarIconOutline, // Renamed for clarity with solid icon
    LinkIcon,
    ChevronLeftIcon,
    ChevronRightIcon,
    EyeIcon
} from '@heroicons/react/24/outline';
import { StarIcon as StarIconSolid } from '@heroicons/react/24/solid';
import { ToastModal } from '../../components/ToastModal';


// NOTE: MOCK NAVIGATION for single-file example. 
const useNavigate = () => {
    const [state, setState] = useState({ view: 'list', reportKey: null });
    const navigate = (newKey) => {
        if (newKey === '/') {
            setState({ view: 'list', reportKey: null });
        } else {
            setState({ view: 'page', reportKey: newKey.replace('/reports/', '') });
        }
    };
    return { navigate, view: state.view, reportKey: state.reportKey };
};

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
        Available: 'bg-lime-400 text-green-700',
        Booked: 'bg-gray-400 text-black',
        Compliant: 'bg-lime-400 text-green-700',
        'Over Limit': 'bg-yellow-400 text-yellow-700',
        'Not Taken': 'bg-red-400 text-red-700',
        'Out of Stock': 'bg-red-400 text-red-700',
        'High': 'bg-red-400 text-red-700',
        'Normal': 'bg-lime-400 text-green-700',
    };
    const defaultStyle = 'bg-gray-200 text-black';

    return (
        <span className={`px-2 py-1 text-[12px] font-medium rounded-[2px] ${styles[status] || defaultStyle}`}>
            {status}
        </span>
    );
};

// --- Report Data Definitions (Filtered, Enriched, and Categorized) ---
const REPORT_DEFINITIONS = {
    // CATEGORY: all-times
    'caregiver-availability': {
        title: `Caregiver Availability Report`,
        description: 'Detailed view of caregiver scheduled hours and open availability by location.',
        category: 'all-times',
        columns: [
            { field: 'date', headerName: 'Date' },
            { field: 'caregiver', headerName: 'Caregiver' },
            { field: 'employeeId', headerName: 'Employee ID' },
            { field: 'role', headerName: 'Role' },
            { field: 'startTime', headerName: 'Start Time' },
            { field: 'endTime', headerName: 'End Time' },
            { field: 'totalHours', headerName: 'Total Hours' },
            { field: 'location', headerName: 'Location Preference' },
            { field: 'status', headerName: 'Status' },
            { field: 'shiftType', headerName: 'Shift Type' },
        ],
        data: [
            { id: 1, date: '2025-10-01', caregiver: 'Jane Doe', employeeId: 1001, role: 'Care Aide', startTime: '8:00 AM', endTime: '12:00 PM', totalHours: 4, location: 'North District', status: 'Available', shiftType: 'Open' },
            { id: 2, date: '2025-10-01', caregiver: 'Lana Patel', employeeId: 1002, role: 'RN', startTime: '1:00 PM', endTime: '5:00 PM', totalHours: 4, location: 'South District', status: 'Booked', shiftType: 'Scheduled' },
            { id: 3, date: '2025-10-02', caregiver: 'Jane Doe', employeeId: 1001, role: 'Care Aide', startTime: '10:00 AM', endTime: '4:00 PM', totalHours: 6, location: 'Any', status: 'Available', shiftType: 'Open' },
            { id: 4, date: '2025-10-02', caregiver: 'Samuel Torres', employeeId: 1003, role: 'LPN', startTime: '7:00 AM', endTime: '3:00 PM', totalHours: 8, location: 'West District', status: 'Booked', shiftType: 'Scheduled' },
        ]
    },
    'preferred-weekly-hours': {
        title: `Preferred Weekly Hours Compliance`,
        description: 'View a report of caregiver preferred weekly hours, actuals, and compliance status.',
        category: 'all-times',
        columns: [
            { field: 'caregiver', headerName: 'Caregiver' },
            { field: 'employeeId', headerName: 'Employee ID' },
            { field: 'scheduledHours', headerName: 'Scheduled Hours' },
            { field: 'preferredLimit', headerName: 'Preferred Limit' },
            { field: 'overtimeHours', headerName: 'OT Hours' },
            { field: 'weeklyTarget', headerName: 'Weekly Target' },
            { field: 'status', headerName: 'Compliance Status' },
            { field: 'lastAuditDate', headerName: 'Last Audit Date' },
        ],
        data: [
            { id: 1, caregiver: 'Jane Doe', employeeId: 1001, scheduledHours: 35, preferredLimit: 40, overtimeHours: 0, weeklyTarget: 30, status: 'Compliant', lastAuditDate: '2025-09-30' },
            { id: 2, caregiver: 'Lana Patel', employeeId: 1002, scheduledHours: 42, preferredLimit: 40, overtimeHours: 2, weeklyTarget: 35, status: 'Over Limit', lastAuditDate: '2025-09-30' },
            { id: 3, caregiver: 'Samuel Torres', employeeId: 1003, scheduledHours: 20, preferredLimit: 30, overtimeHours: 0, weeklyTarget: 25, status: 'Compliant', lastAuditDate: '2025-09-30' },
        ]
    },

    // CATEGORY: health
    'adl-results': {
        title: `ADL Results Report`,
        description: 'View Client Activities of Daily Living (ADL) history, scoring, and trend analysis.',
        category: 'health',
        columns: [
            { field: 'date', headerName: 'Date' },
            { field: 'client', headerName: 'Client Name' },
            { field: 'clientId', headerName: 'Client ID' },
            { field: 'adl', headerName: 'ADL Item' },
            { field: 'score', headerName: 'Score (1-5)' },
            { field: 'caregiver', headerName: 'Caregiver' },
            { field: 'trend', headerName: 'Trend' },
            { field: 'notes', headerName: 'Caregiver Notes' },
            { field: 'timeOfDay', headerName: 'Time of Day' },
        ],
        data: [
            { id: 1, date: '2025-10-01', client: 'John Smith', clientId: 501, adl: 'Mobility', score: 3, caregiver: 'Jane Doe', trend: 'Stable', notes: 'Needed minor verbal cues for transfers.', timeOfDay: 'Morning' },
            { id: 2, date: '2025-10-02', client: 'Jane Roe', clientId: 502, adl: 'Feeding', score: 5, caregiver: 'Lana Patel', trend: 'Improving', notes: 'Independent feeding, cheerful mood.', timeOfDay: 'Noon' },
            { id: 3, date: '2025-10-02', client: 'John Smith', clientId: 501, adl: 'Dressing', score: 2, caregiver: 'Jane Doe', trend: 'Declining', notes: 'Required full assistance.', timeOfDay: 'Morning' },
        ]
    },
    'vitals-monitoring': {
        title: `Vitals Monitoring Report`,
        description: 'Historical trend of client vitals including blood pressure, temperature, and pulse.',
        category: 'health',
        columns: [
            { field: 'date', headerName: 'Date' },
            { field: 'client', headerName: 'Client Name' },
            { field: 'time', headerName: 'Time' },
            { field: 'bp', headerName: 'BP (Systolic/Diastolic)' },
            { field: 'temp', headerName: 'Temperature (°F)' },
            { field: 'pulse', headerName: 'Pulse (BPM)' },
            { field: 'caregiver', headerName: 'Recorded By' },
            { field: 'alertLevel', headerName: 'Alert Level' },
        ],
        data: [
            { id: 1, date: '2025-10-01', client: 'John Smith', time: '8:30 AM', bp: '120/80', temp: 98.6, pulse: 72, caregiver: 'Lana Patel', alertLevel: 'Normal' },
            { id: 2, date: '2025-10-02', client: 'Jane Roe', time: '9:00 AM', bp: '135/85', temp: 98.9, pulse: 78, caregiver: 'Samuel Torres', alertLevel: 'Normal' },
            { id: 3, date: '2025-10-02', client: 'John Smith', time: '5:00 PM', bp: '145/95', temp: 99.1, pulse: 88, caregiver: 'Jane Doe', alertLevel: 'High' },
        ]
    },

    // CATEGORY: medical
    'medication-compliance': {
        title: `Medication Compliance Report`,
        description: 'Track client medication adherence, dosage, and exceptions by scheduled time.',
        category: 'medical',
        columns: [
            { field: 'date', headerName: 'Date' },
            { field: 'client', headerName: 'Client' },
            { field: 'medication', headerName: 'Medication' },
            { field: 'dosage', headerName: 'Dosage' },
            { field: 'route', headerName: 'Route' },
            { field: 'time', headerName: 'Scheduled Time' },
            { field: 'caregiver', headerName: 'Caregiver' },
            { field: 'status', headerName: 'Admin Status' },
            { field: 'reason', headerName: 'Reason if not given' },
            { field: 'stock', headerName: 'Stock Status' },
        ],
        data: [
            { id: 1, date: '2025-10-01', client: 'John Smith', medication: 'Aspirin', dosage: '81mg', route: 'Oral', time: '8:00 AM', caregiver: 'Jane Doe', status: 'Completed', reason: '', stock: 'Available' },
            { id: 2, date: '2025-10-01', client: 'Jane Roe', medication: 'Insulin', dosage: '10 units', route: 'SubQ', time: '12:00 PM', caregiver: 'Lana Patel', status: 'Verified', reason: '', stock: 'Available' },
            { id: 3, date: '2025-10-01', client: 'John Smith', medication: 'Lisinopril', dosage: '10mg', route: 'Oral', time: '5:00 PM', caregiver: 'Jane Doe', status: 'Not Taken', reason: 'Client refused', stock: 'Available' },
            { id: 4, date: '2025-10-02', client: 'Jane Roe', medication: 'Tylenol', dosage: '500mg', route: 'Oral', time: '8:00 AM', caregiver: 'Samuel Torres', status: 'Completed', reason: '', stock: 'Out of Stock' },
        ]
    },
    'incident-tracking': {
        title: `Medical Incident Tracking Report`,
        description: 'Detail of all reported medical incidents, actions taken, and follow-up status.',
        category: 'medical',
        columns: [
            { field: 'date', headerName: 'Date' },
            { field: 'client', headerName: 'Client' },
            { field: 'type', headerName: 'Incident Type' },
            { field: 'caregiver', headerName: 'Caregiver' },
            { field: 'severity', headerName: 'Severity' },
            { field: 'details', headerName: 'Details' },
            { field: 'outcome', headerName: 'Outcome' },
            { field: 'followUpDate', headerName: 'Follow-Up Date' },
        ],
        data: [
            { id: 1, date: '2025-09-28', client: 'Jane Roe', type: 'Fall', caregiver: 'Lana Patel', severity: 'Low', details: 'Slipped on rug in living room.', outcome: 'No injury, Physician notified', followUpDate: '2025-10-05' },
            { id: 2, date: '2025-10-01', client: 'John Smith', type: 'Medication Error', caregiver: 'Jane Doe', severity: 'Medium', details: 'Gave 5mg instead of 10mg Lisinopril.', outcome: 'Corrected immediately, Physician notified', followUpDate: '2025-10-08' },
        ]
    },

    // CATEGORY: billing
    'invoice-detail': {
        title: `Invoice Detail Report`,
        description: 'Detailed report of all client invoices including services, hours, and payment status.',
        category: 'billing',
        columns: [
            { field: 'invoiceId', headerName: 'Invoice ID' },
            { field: 'client', headerName: 'Client' },
            { field: 'dateRange', headerName: 'Service Date Range' },
            { field: 'serviceHours', headerName: 'Service Hours' },
            { field: 'rate', headerName: 'Hourly Rate ($)' },
            { field: 'totalAmount', headerName: 'Total Amount ($)' },
            { field: 'dueDate', headerName: 'Due Date' },
            { field: 'paymentStatus', headerName: 'Payment Status' },
            { field: 'billingContact', headerName: 'Billing Contact' },
        ],
        data: [
            { id: 1, invoiceId: 'INV-001', client: 'John Smith', dateRange: 'Sep 1–30', serviceHours: 50, rate: 25, totalAmount: 1250, dueDate: '2025-10-15', paymentStatus: 'Paid', billingContact: 'Jane Smith' },
            { id: 2, invoiceId: 'INV-002', client: 'Jane Roe', dateRange: 'Sep 1–30', serviceHours: 80, rate: 30, totalAmount: 2400, dueDate: '2025-10-15', paymentStatus: 'Pending', billingContact: 'Self' },
            { id: 3, invoiceId: 'INV-003', client: 'Bill Jones', dateRange: 'Sep 1–30', serviceHours: 35, rate: 25.43, totalAmount: 890, dueDate: '2025-10-15', paymentStatus: 'Rejected', billingContact: 'Insurance' },
        ]
    },
    'aging-summary': {
        title: `Aging Summary Report`,
        description: 'Summary of aged receivables broken down by time bucket and percentage of total.',
        category: 'billing',
        columns: [
            { field: 'agingBucket', headerName: 'Aging Bucket' },
            { field: 'totalAmount', headerName: 'Total Amount Due ($)' },
            { field: 'numInvoices', headerName: 'No. of Invoices' },
            { field: 'percentTotal', headerName: 'Percent of Total' },
            { field: 'averageDaysLate', headerName: 'Avg. Days Late' },
        ],
        data: [
            { id: 1, agingBucket: 'Current', totalAmount: 5000, numInvoices: 10, percentTotal: '60%', averageDaysLate: 0 },
            { id: 2, agingBucket: '1-30 Days', totalAmount: 1500, numInvoices: 3, percentTotal: '18%', averageDaysLate: 15 },
            { id: 3, agingBucket: '31-60 Days', totalAmount: 1000, numInvoices: 2, percentTotal: '12%', averageDaysLate: 45 },
            { id: 4, agingBucket: '60+ Days', totalAmount: 800, numInvoices: 1, percentTotal: '10%', averageDaysLate: 90 },
        ]
    },
};

const REPORTS_KEYS = Object.keys(REPORT_DEFINITIONS);
const FAVORITES_STORAGE_KEY = 'reportFavorites';

// --- Helper for Local Storage ---
const getFavorites = () => {
    try {
        const stored = localStorage.getItem(FAVORITES_STORAGE_KEY);
        return stored ? JSON.parse(stored) : [];
    } catch (error) {
        console.error("Error reading favorites from localStorage:", error);
        return [];
    }
};

const saveFavorites = (favorites) => {
    try {
        localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(favorites));
    } catch (error) {
        console.error("Error saving favorites to localStorage:", error);
    }
};


const ReportsList = ({ navigate }) => {
    const [searchTerm, setSearchTerm] = useState('');
    const [favorites, setFavorites] = useState(getFavorites);

    const toggleFavorite = (key, event) => {
        // Stop navigation when clicking the star
        event.stopPropagation();
        
        setFavorites(prevFavorites => {
            const isFav = prevFavorites.includes(key);
            let newFavorites;
            if (isFav) {
                newFavorites = prevFavorites.filter(f => f !== key);
            } else {
                newFavorites = [...prevFavorites, key];
            }
            saveFavorites(newFavorites);
            return newFavorites;
        });
    };

    const categories = useMemo(() => {
        const cats = { Favorites: [] };
        const lowerSearchTerm = searchTerm.toLowerCase();

        REPORTS_KEYS.forEach(key => {
            const report = REPORT_DEFINITIONS[key];
            const catKey = report.category.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
            const reportEntry = { key, ...report };
            
            // Check if report matches search term
            const matchesSearch = report.title.toLowerCase().includes(lowerSearchTerm) || report.description.toLowerCase().includes(lowerSearchTerm);

            // Group reports into their category
            if (!cats[catKey]) {
                cats[catKey] = [];
            }
            
            // Populate favorites
            if (favorites.includes(key)) {
                if (matchesSearch) {
                    cats['Favorites'].push(reportEntry);
                }
            } else if (matchesSearch) {
                // Populate regular categories if not a favorite or if it's a favorite and matches search
                cats[catKey].push(reportEntry);
            }
        });

        // Final filtering: remove empty non-favorite categories
        return Object.keys(cats).reduce((acc, cat) => {
            if (cat === 'Favorites' || cats[cat].length > 0) {
                acc[cat] = cats[cat];
            }
            return acc;
        }, {});
    }, [searchTerm, favorites]);


    return (
        <div className="p-2 font-sans max-h-[70vh] overflow-y-auto">
            <div className="mx-auto border">
                
                {/* Header and Search Bar (Top Bar) */}
                <div className="flex items-center justify-between p-2 border-b background-color">
                    <div className="flex items-center w-full">
                        <h1 className="text-[16px] font-medium text-black mr-4">Reports ({REPORTS_KEYS.length})</h1>
                    </div>
                    <div className="relative w-full max-w-xs">
                        <input
                            type="text"
                            placeholder="Search"
                            className="retro-input pl-8 w-full text-[14px]"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                        <MagnifyingGlassIcon className="absolute left-2 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500" />
                    </div>
                </div>

                {/* Report List Headers (NAME | CREATED) */}
                <div className="flex text-xs text-black table-background-color uppercase font-medium px-4 py-2 border-b border-gray-200">
                    <div className="w-1/2 flex items-center">
                        <ArrowUpIcon className="h-3 w-3 mr-1" />
                        NAME
                    </div>
                    <div className="w-1/2 flex justify-end">CREATED</div>
                </div>

                {/* Report Categories and List Items */}
                {Object.keys(categories).map(category => (
                    <div key={category}>
                        <h3 className={`text-sm font-bold text-gray-600 px-4 py-2 ${category === 'Favorites' ? '' : 'mt-4'}`}>
                            {category}
                        </h3>
                        
                        {categories[category].map(report => (
                            <div
                                key={report.key}
                                className={`flex items-center justify-between px-4 py-2 border-b border-gray-100 list-item-hover cursor-pointer`} 
                                onClick={() => navigate(`/reports/${report.key}`)}>

                                <div className="w-full flex items-start">
                                    <button 
                                        className="p-1 -ml-1 mr-1 mt-0.5" 
                                        onClick={(e) => toggleFavorite(report.key, e)}>
                                        {favorites.includes(report.key) ? 
                                            <StarIconSolid className="h-4 w-4 text-yellow-500 fill-current" /> :
                                            <StarIconOutline className="h-4 w-4 text-gray-400 hover:text-yellow-500" />
                                        }
                                    </button>
                                    <div>
                                        <div className="text-sm font-medium text-gray-800">{report.title}</div>
                                        <div className="text-xs text-gray-500">{report.description}</div>
                                    </div>
                                </div>

                                <div className="flex items-center flex-shrink-0">
                                    <div className="text-sm text-gray-600 whitespace-nowrap">2025-09-30</div>
                                    <LinkIcon className="h-5 w-5 ml-4 text-gray-500 hover:text-[#2d21ce]" />
                                </div>
                            </div>
                        ))}
                    </div>
                ))}
            </div>
        </div>
    );
};

const ReportPage = ({ reportKey, navigate }) => {
    const report = REPORT_DEFINITIONS[reportKey] || REPORT_DEFINITIONS[REPORTS_KEYS[0]];
    const [viewMode, setViewMode] = useState('columnSelection');

    const [allColumns, setAllColumns] = useState(report.columns);
    const [selectedColumns, setSelectedColumns] = useState([]);
    const [initialRows, setInitialRows] = useState(report.data);
    const [title, setTitle] = useState(report.title);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedFilter, setSelectedFilter] = useState('All');

    const [message, setMessage] = useState('');


    useEffect(() => {
        // Reset state when reportKey changes
        setTitle(report.title);
        setAllColumns(report.columns);
        setInitialRows(report.data);
        // Default to selecting all columns
        setSelectedColumns(report.columns.map(col => col.field));
        setViewMode('columnSelection');
        setSearchTerm('');
        setSelectedFilter('All');
    }, [reportKey, report]);

    const toggleColumn = (field) => {
        setSelectedColumns(prev => 
            prev.includes(field) 
                ? prev.filter(f => f !== field)
                : [...prev, field]
        );
    };

    const handleSelectAll = (select) => {
        if (select) {
            setSelectedColumns(allColumns.map(col => col.field));
        } else {
            setSelectedColumns([]);
        }
    };
    
    const generateReport = () => {
        if (selectedColumns.length === 0) {
            setMessage("Please select at least one column to generate the report.");
            return;
        }
        setTitle(report.title); // Reset title in case of previous error
        setViewMode('tableView');
    };

    const visibleColumns = useMemo(() => {
        return allColumns.filter(col => selectedColumns.includes(col.field));
    }, [allColumns, selectedColumns]);

    const filterField = useMemo(() => {
        // Check for columns that represent a filterable status/category
        const fields = ['status', 'paymentStatus', 'complianceStatus', 'adminStatus', 'alertLevel', 'agingBucket', 'stock'];
        const foundColumn = visibleColumns.find(col => fields.includes(col.field));
        return foundColumn ? foundColumn.field : null;
    }, [visibleColumns]);

    const filterOptions = useMemo(() => {
        if (!filterField) return [];
        const uniqueValues = new Set(initialRows.map(row => row[filterField]).filter(Boolean));
        return ['All', ...Array.from(uniqueValues).sort()];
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


    const isDateTimeColumn = (headerName) => {
        return /date|time|period|balance|amount|\(\$\)/i.test(headerName);
    };

    // --- Export Functions ---
    const exportData = useCallback((type) => {
        const dataColumns = visibleColumns;
        if (type === 'csv') {
            const csvContent = [
                dataColumns.map(col => `"${col.headerName}"`).join(','),
                ...filteredRows.map(row => dataColumns.map(col => `"${row[col.field] || ''}"`).join(','))
            ].join('\n');

            const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
            const url = URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;
            link.download = `${title.replace(/\s+/g, '_')}_${new Date().toLocaleDateString()}.csv`;
            link.click();
        } else if (type === 'pdf') {
            const doc = new jsPDF();
            doc.setFontSize(14);
            doc.text(title, 14, 16);
            doc.setFontSize(10);
            doc.text(`Generated: ${new Date().toLocaleDateString()}`, 14, 22);

            const tableColumn = dataColumns.map(col => col.headerName);
            const tableRows = filteredRows.map(row => dataColumns.map(col => row[col.field]));

            doc.autoTable({
                head: [tableColumn],
                body: tableRows,
                startY: 25,
                styles: { fontSize: 8, cellPadding: 2 },
                headStyles: { fillColor: [45, 33, 206], textColor: 255, fontStyle: 'bold' },
                margin: { top: 25 },
            });

            doc.save(`${title.replace(/\s+/g, '_')}_${new Date().toLocaleDateString()}.pdf`);
        }
    }, [visibleColumns, filteredRows, title]);

    // -------------------------------------------------------------------
    // RENDER: Column Selection Screen
    // -------------------------------------------------------------------
    if (viewMode === 'columnSelection') {
        return (
            <>
                {message && <ToastModal message={message} onClose={() => setMessage('')} />}
                <div className="p-2 font-sans">
                    
                    <div className='background-color border flex items-center p-2 '>
                        <button
                            onClick={() => navigate('/')}
                            className="flex items-center text-sm font-medium text-black hover:text-[#2d21ce]">
                            <ChevronLeftIcon className="h-4 w-4 mr-1" />
                            Back to Reports List
                        </button>        
                    </div>


                    <div className="mx-auto border mt-2">
                        <div className='p-2 background-color border-b'>
                            <h1 className="text-[16px] font-semibold text-black mb-2">{title}</h1>
                            <p className="text-gray-500 text-[12px]">Select the fields you wish to include in your report.</p>            
                        </div>


                        <div className="flex justify-between items-center p-2 ">
                            <h2 className="text-[16px] hidden md:block font-medium">Available Columns:</h2>
                            <div className="flex flex-wrap gap-2 space-x-2">
                                <button 
                                    onClick={() => handleSelectAll(true)}
                                    className="retro-btn text-[12px] bg-gray-100">
                                    Select All
                                </button>
                                <button 
                                    onClick={() => handleSelectAll(false)}
                                    className="retro-btn text-[12px] bg-gray-100">
                                    Deselect All
                                </button>
                                <button
                                    onClick={generateReport}
                                    className="flex items-center retro-btn bg-[#2d21ce] text-white text-[14px] font-bold px-6">
                                    Generate Report ({selectedColumns.length} Fields)
                                    <ChevronRightIcon className="h-4 w-4 ml-2" />
                                </button>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 p-4 border-t background-color">
                            {allColumns.map(col => (
                                <label key={col.field} className="flex items-center space-x-3 cursor-pointer">
                                    <input
                                        type="checkbox"
                                        checked={selectedColumns.includes(col.field)}
                                        onChange={() => toggleColumn(col.field)}
                                        className="h-4 w-4 text-[#2d21ce] border-gray-300 rounded focus:ring-[#2d21ce]"
                                    />
                                    <span className="text-sm font-medium text-black">
                                        {col.headerName}
                                    </span>
                                </label>
                            ))}
                        </div>
                    </div>
                </div>
            </>
        );
    }

    // -------------------------------------------------------------------
    // RENDER: Data Table Screen
    // -------------------------------------------------------------------
    return (
        <div className="p-2 font-sans">
            {/* Navigation and Title Bar */}
            <div className="flex items-center border p-2 background-color justify-between mb-4">
                <button
                    onClick={() => setViewMode('columnSelection')}
                    className="flex items-center text-sm font-medium text-black hover:text-[#2d21ce]">
                    <ChevronLeftIcon className="h-4 w-4 mr-1" />
                    Modify Fields
                </button>
                <button
                    onClick={() => navigate('/')}
                    className="flex items-center text-sm font-medium text-black hover:text-[#2d21ce]">
                    <ChevronLeftIcon className="h-4 w-4 mr-1" />
                    Back to Reports List
                </button>
            </div>

            <div className="">
                <div className="w-full p-2 flex flex-col md:flex-row items-stretch md:items-center justify-between  mb-4 border background-color">
                    <h1 className="text-[16px] font-semibold mb-4 md:mb-0 text-black">{title}</h1>

                    {/* Filters and Actions */}
                    <div className="flex flex-wrap gap-3 items-center">
                        {/* Search Input */}
                        <div className="relative">
                            <input
                                type="text"
                                placeholder="Search table data..."
                                className="retro-input pl-8 w-35 text-[12px] h-9"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)} />
                            <MagnifyingGlassIcon className="absolute left-2 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500" />
                        </div>

                        {/* Dynamic Filter Dropdown (Only if a filterable column is selected) */}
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
                            Reset Filters
                        </button>

                        {/* Export Buttons */}
                        <button
                            onClick={() => exportData('pdf')}
                            className="flex items-center retro-btn bg-red-600 text-white text-[12px] h-9">
                            <PrinterIcon className="h-4 w-4 mr-1" />
                            Export PDF
                        </button>
                        <button
                            onClick={() => exportData('csv')}
                            className="flex items-center retro-btn bg-[#2d21ce] text-white text-[12px] h-9">
                            <ArrowDownTrayIcon className="h-4 w-4 mr-1" />
                            Export CSV
                        </button>
                    </div>
                </div>

                <div className="overflow-x-auto shadow-md border background-color">
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead className="table-background-color border-b border-gray-200">
                            <tr>
                                {visibleColumns.map(col => (
                                    <th
                                        key={col.field}
                                        className="px-4 py-3 text-left text-[12px] uppercase tracking-wider whitespace-nowrap text-black">
                                        {col.headerName}
                                    </th>
                                ))}
                            </tr>
                        </thead>
                        {/* Table Body */}
                        <tbody className="divide-y background-color divide-gray-200">
                            {filteredRows.length > 0 ? (
                                filteredRows.map((row) => (
                                    <tr key={row.id}>
                                        {/* Only render data for visibleColumns */}
                                        {visibleColumns.map(col => (
                                            <td
                                                key={`${row.id}-${col.field}`}
                                                className={`px-4 py-3 text-sm whitespace-nowrap ${isDateTimeColumn(col.headerName) ? 'dark-blue-text font-medium' : 'text-gray-800'}`}>
                                                {/* Check if a status badge is needed */}
                                                {(col.field.includes('status') || col.field === 'complianceStatus' || col.field === 'paymentStatus' || col.field === 'alertLevel' || col.field === 'stock')
                                                    ? <StatusBadge status={row[col.field]} />
                                                    : row[col.field]
                                                }
                                            </td>
                                        ))}
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan={visibleColumns.length} className="text-center py-10 text-gray-500 italic">
                                        No records found matching the current filters.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

// -------------------------------------------------------------------
// Main Export Component
// -------------------------------------------------------------------

const Reports = () => {
    const { navigate, view, reportKey } = useNavigate();

    if (view === 'list') {
        return <ReportsList navigate={navigate} />;
    } else {
        return <ReportPage reportKey={reportKey} navigate={navigate} />;
    }
};

export default Reports;