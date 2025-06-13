// src/pages/Reports.jsx or Reports.tsx (if using TypeScript)
import React, { useState, useEffect } from 'react';
import { DataGrid } from '@mui/x-data-grid';
import jsPDF from 'jspdf';
import 'jspdf-autotable';
import { useLocation } from 'react-router-dom';

const Reports = () => {

    const location = useLocation();
    const pathSegments = location.pathname.split('/');
    const reportType = pathSegments.length > 3 ? pathSegments[3] :null;

    console.log(reportType);


    const [title, setTitle] = useState('');
    const [columns, setColumns] = useState([]);
    const [rows, setRows] = useState([]);

    const reportMap = {
        monthly: {
          title: `Monthly Visit Report`,
          columns: [
            { field: 'date', headerName: 'Date', width: 130 },
            { field: 'caregiver', headerName: 'Caregiver', width: 180 },
            { field: 'visitTime', headerName: 'Visit Time', width: 140 },
            { field: 'duration', headerName: 'Duration (hrs)', width: 140 },
            { field: 'location', headerName: 'Location', width: 180 },
            { field: 'serviceType', headerName: 'Service Type', width: 160 },
            { field: 'status', headerName: 'Status', width: 120 },
            { field: 'clientFeedback', headerName: 'Client Feedback', width: 200 },
            { field: 'notes', headerName: 'Notes', width: 220 }
          ],
          data: [
            {
              id: 1, date: '2025-05-01', caregiver: 'Jane Doe', visitTime: '8:00 AM',
              duration: 2, location: '123 Oak St', serviceType: 'Personal Care',
              status: 'Completed', clientFeedback: 'Very satisfied', notes: 'Routine hygiene and light cleaning'
            },
            {
              id: 2, date: '2025-05-02', caregiver: 'Lana Patel', visitTime: '10:00 AM',
              duration: 1.5, location: '456 Maple Ave', serviceType: 'Vital Checks',
              status: 'Completed', clientFeedback: 'Helpful and on time', notes: 'Checked blood pressure and temperature'
            },
            {
              id: 3, date: '2025-05-03', caregiver: 'Samuel Torres', visitTime: '9:00 AM',
              duration: 0, location: '789 Pine Rd', serviceType: 'Medication Reminder',
              status: 'Cancelled', clientFeedback: '', notes: 'Client not home on arrival'
            }
          ]
        },
      
        payroll: {
          title: `Payroll Report`,
          columns: [
            { field: 'caregiver', headerName: 'Caregiver', width: 180 },
            { field: 'role', headerName: 'Role', width: 150 },
            { field: 'payPeriod', headerName: 'Pay Period', width: 160 },
            { field: 'hoursWorked', headerName: 'Hours Worked', width: 140 },
            { field: 'hourlyRate', headerName: 'Hourly Rate ($)', width: 140 },
            { field: 'overtimeHours', headerName: 'OT Hours', width: 130 },
            { field: 'bonuses', headerName: 'Bonuses ($)', width: 130 },
            { field: 'deductions', headerName: 'Deductions ($)', width: 130 },
            { field: 'totalPay', headerName: 'Total Pay ($)', width: 150 },
            { field: 'paymentStatus', headerName: 'Payment Status', width: 150 }
          ],
          data: [
            {
              id: 1, caregiver: 'Jane Doe', role: 'Care Aide', payPeriod: 'May 1–15',
              hoursWorked: 80, hourlyRate: 20, overtimeHours: 5, bonuses: 100, deductions: 50,
              totalPay: 1650, paymentStatus: 'Paid'
            },
            {
              id: 2, caregiver: 'Lana Patel', role: 'Senior Assistant', payPeriod: 'May 1–15',
              hoursWorked: 85, hourlyRate: 22, overtimeHours: 3, bonuses: 150, deductions: 0,
              totalPay: 2020, paymentStatus: 'Paid'
            },
            {
              id: 3, caregiver: 'Samuel Torres', role: 'Caregiver', payPeriod: 'May 1–15',
              hoursWorked: 76, hourlyRate: 18, overtimeHours: 8, bonuses: 0, deductions: 20,
              totalPay: 1468, paymentStatus: 'Pending'
            }
          ]
        },
      
        missed: {
          title: `Missed Visits Report`,
          columns: [
            { field: 'date', headerName: 'Date', width: 130 },
            { field: 'caregiver', headerName: 'Caregiver', width: 180 },
            { field: 'scheduledTime', headerName: 'Scheduled Time', width: 140 },
            { field: 'location', headerName: 'Location', width: 180 },
            { field: 'reason', headerName: 'Reason Missed', width: 220 },
            { field: 'contactAttempted', headerName: 'Contact Attempted?', width: 180 },
            { field: 'rescheduled', headerName: 'Rescheduled?', width: 160 },
            { field: 'clientStatus', headerName: 'Client Status', width: 180 }
          ],
          data: [
            {
              id: 1, date: '2025-05-04', caregiver: 'Jane Doe', scheduledTime: '9:00 AM',
              location: '123 Oak St', reason: 'Client hospitalized', contactAttempted: 'Yes',
              rescheduled: 'No', clientStatus: 'In Hospital'
            },
            {
              id: 2, date: '2025-05-07', caregiver: 'Lana Patel', scheduledTime: '11:00 AM',
              location: '456 Maple Ave', reason: 'Staff sick leave', contactAttempted: 'Yes',
              rescheduled: 'Yes', clientStatus: 'Stable at home'
            }
          ]
        },
      
        patient: {
          title: `Patient Activity Report`,
          columns: [
            { field: 'date', headerName: 'Date', width: 130 },
            { field: 'caregiver', headerName: 'Caregiver', width: 180 },
            { field: 'activity', headerName: 'Activity', width: 200 },
            { field: 'serviceType', headerName: 'Service Type', width: 180 },
            { field: 'duration', headerName: 'Duration (mins)', width: 160 },
            { field: 'outcome', headerName: 'Outcome', width: 200 },
            { field: 'vitalsChecked', headerName: 'Vitals Checked?', width: 160 },
            { field: 'notes', headerName: 'Notes', width: 250 }
          ],
          data: [
            {
              id: 1, date: '2025-05-01', caregiver: 'Jane Doe', activity: 'Bathing Assistance',
              serviceType: 'Personal Care', duration: 45, outcome: 'Completed',
              vitalsChecked: 'No', notes: 'Patient needed assistance entering shower'
            },
            {
              id: 2, date: '2025-05-02', caregiver: 'Samuel Torres', activity: 'Medication Reminder',
              serviceType: 'Health Monitoring', duration: 20, outcome: 'Meds Taken',
              vitalsChecked: 'Yes', notes: 'Vitals normal, no issues reported'
            }
          ]
        }
    };


    useEffect(() => {
        const report = reportType === 'missed' ? reportMap.missed:
        reportType === 'payroll' ? reportMap.payroll:
        reportType === 'patient' ? reportMap.patient:
        reportMap.monthly
        setTitle(report.title);
        setColumns(report.columns);
        setRows(report.data);
    }, [reportType]);

    const exportCSV = () => {
        const csvContent = [
        columns.map(col => `"${col.headerName}"`).join(','),
        ...rows.map(row => columns.map(col => `"${row[col.field] || ''}"`).join(','))
        ].join('\n');

        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `${title.replace(/\s+/g, '_')}.csv`;
        link.click();
    };

    const exportPDF = () => {
        const doc = new jsPDF();
        doc.text(title, 14, 16);
        const tableColumn = columns.map(col => col.headerName);
        const tableRows = rows.map(row => columns.map(col => row[col.field]));

        doc.autoTable({
        head: [tableColumn],
        body: tableRows,
        startY: 20,
        styles: { fontSize: 9 },
        headStyles: { fillColor: [22, 160, 133] }
        });

        doc.save(`${title.replace(/\s+/g, '_')}.pdf`);
    };

    return (
        <div className="p-6">
        <div className="flex items-center justify-between mb-4">
            <h1 className="text-xl font-semibold text-gray-800">{title}</h1>
            <div className="space-x-2">
            <button onClick={exportCSV} className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition">
                Export CSV
            </button>
            <button onClick={exportPDF} className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 transition">
                Export PDF
            </button>
            </div>
        </div>

        <div className="bg-white shadow border border-gray-200 rounded-xl overflow-hidden h-[70vh]">
            <DataGrid
            rows={rows}
            columns={columns}
            pageSize={10}
            rowsPerPageOptions={[5, 10, 25]}
            disableSelectionOnClick
            sx={{
                fontSize: '0.85rem',
                '& .MuiDataGrid-columnHeaders': {
                backgroundColor: '#f3f4f6',
                fontWeight: 'bold',
                },
                '& .MuiDataGrid-row:hover': {
                backgroundColor: '#f9fafb',
                },
                '& .MuiDataGrid-cell': {
                padding: '8px',
                }
            }}
            />
        </div>
        </div>
    );
};

export default Reports;
