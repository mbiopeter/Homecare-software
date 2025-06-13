import React, { useState } from 'react';
import { Switch, Checkbox, TextField, MenuItem, Button } from '@mui/material';
import { DataGrid } from '@mui/x-data-grid';
import dayjs from 'dayjs';

const sampleData = [
    {
        caregiver: 'Killen, Hunter B.',
        visits: [
        {
            date: 'Fri 03/14/25',
            time: '3:00PM - 4:00PM',
            client: 'Alao, Gabriel',
            service: 'Home Based Care - Private Pay',
            overtime: 43.5,
            hours: 24.75,
            days: 1,
            interVisitMileage: '1527.42 @ $0.50',
            mileage: 1656.29,
            expenses: '',
            qbStatus: 'Not Submitted',
        },
        ],
    },
    {
        caregiver: 'Martin, Wilson',
        visits: [
        {
            date: 'Mon 03/10/25',
            time: '9:00AM - 10:00AM',
            client: 'Cash, Johnny',
            service: 'Personal Care - Provider One',
            overtime: 43.5,
            hours: 19.75,
            days: 1,
            interVisitMileage: '128.87',
            mileage: '',
            expenses: '',
            qbStatus: 'Not Submitted',
        },
        {
            date: 'Tue 03/11/25',
            time: '9:00AM - 10:00AM',
            client: 'Cash, Johnny',
            service: 'Personal Care - Provider One',
            overtime: 0,
            hours: 1,
            days: '',
            interVisitMileage: '36.82 @ $0.50',
            mileage: '',
            expenses: '',
            qbStatus: 'Not Submitted',
        },
        {
            date: 'Wed 03/12/25',
            time: '8:45PM - 12:00AM',
            client: 'Cash, Johnny',
            service: 'Personal Care - Provider One',
            overtime: 12.75,
            hours: 3.25,
            days: '',
            interVisitMileage: '18.41 @ $0.50',
            mileage: '',
            expenses: '',
            qbStatus: 'Not Submitted',
        },
        {
            date: 'Thu 03/13/25',
            time: '12:00AM - 8:45PM',
            client: 'Cash, Johnny',
            service: 'Personal Care - Provider One',
            overtime: 20.75,
            hours: 8,
            days: '',
            interVisitMileage: '',
            mileage: '',
            expenses: '',
            qbStatus: 'Not Submitted',
        },
        {
            date: 'Fri 03/14/25',
            time: '9:00AM - 10:00AM',
            client: 'Cash, Johnny',
            service: 'Personal Care - Provider One',
            overtime: 10,
            hours: 4,
            days: '',
            interVisitMileage: '',
            mileage: '',
            expenses: '',
            qbStatus: 'Not Submitted',
        },
        ],
    },
];

    const PayrollPage = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [showPaid, setShowPaid] = useState(true);
    const [biWeekly, setBiWeekly] = useState(false);
    const [startDate, setStartDate] = useState(dayjs('2025-03-10'));

    const periodLength = biWeekly ? 14 : 7;
    const endDate = startDate.add(periodLength - 1, 'day');

    const handlePrev = () => setStartDate(startDate.subtract(periodLength, 'day'));
    const handleNext = () => setStartDate(startDate.add(periodLength, 'day'));
    const handleCurrent = () => setStartDate(dayjs().startOf('week'));

    const filteredData = sampleData
        .map(({ caregiver, visits }) => {
        const filteredVisits = visits.filter((v) => {
            const term = searchTerm.toLowerCase();
            return (
            caregiver.toLowerCase().includes(term) ||
            v.client.toLowerCase().includes(term) ||
            v.service.toLowerCase().includes(term)
            );
        });
        return filteredVisits.length > 0 ? { caregiver, visits: filteredVisits } : null;
        })
        .filter(Boolean);

    const rows = filteredData.flatMap(({ caregiver, visits }, i) =>
        visits.map((v, j) => ({
        id: `${i}-${j}`,
        caregiver,
        visitDate: `${v.date} ${v.time}`,
        client: v.client,
        service: v.service,
        overtime: v.overtime,
        hours: v.hours,
        days: v.days,
        interVisitMileage: v.interVisitMileage,
        mileage: v.mileage,
        expenses: v.expenses,
        qbStatus: v.qbStatus,
        }))
    );

    const columns = [
        { field: 'caregiver', headerName: 'Caregiver', width: 120 },
        { field: 'visitDate', headerName: 'Visit Date', width: 200 },
        { field: 'client', headerName: 'Client', width: 100 },
        { field: 'service', headerName: 'Service', width: 200 },
        {field: 'overtime', headerName: 'Overtime',width: 60,type: 'number', align: 'right',headerAlign: 'right',
        renderCell: (params) => (
            <span className={params.value > 0 ? 'text-red-600 font-bold' : ''}>
            {params.value > 0 ? params.value.toFixed(2) : ''}
            </span>
        ),
        },
        { field: 'hours', headerName: 'Hours', width: 60, type: 'number' },
        { field: 'days', headerName: 'Days', width: 60, type: 'number' },
        { field: 'interVisitMileage', headerName: 'Inter-Visit Mileage', width: 100 },
        { field: 'mileage', headerName: 'Mileage', width: 100 },
        { field: 'expenses', headerName: 'Expenses', width: 100 },
        { field: 'qbStatus', headerName: 'QB Status', width: 100 },
    ];

    return (
        <div className="px-6 py-3 bg-gray-50 min-h-screen space-y-6">
            <div className="bg-white p-2 rounded-md shadow border border-gray-200">
                <div className="flex justify-between items-center mb-4">
                    <h2 className="text-[15px] font-semibold text-gray-700">Payroll Batch</h2>
                    <div className="flex items-center gap-4">
                        <span className="text-sm font-medium text-gray-600">Show Paid</span>
                        <Switch checked={showPaid} onChange={() => setShowPaid(!showPaid)} />
                    </div>
                </div>

                <div className="flex justify-between mb-4 gap-10 flex-wrap">
                    <div className="flex items-center gap-3">
                        <label className="text-[14px] font-medium text-gray-600">Week</label>
                        <TextField
                            size="small"
                            value={startDate.format('MMM DD, YYYY')}
                            disabled
                            sx={{ width: 140,}}/>
                            <Button size="medium" onClick={handlePrev} variant="contained">PREV</Button>
                            <Button size="medium" onClick={handleCurrent} variant="contained">CURRENT</Button>
                            <Button size="medium" onClick={handleNext} variant="contained">NEXT</Button>
                    </div>
                        <div className="flex items-center gap-3">
                        <label className="text-[14px] font-medium text-gray-600">Payroll Period</label>
                        <TextField size="small" type="date" value={startDate.format('YYYY-MM-DD')} disabled />
                        <span className="text-sm text-gray-600">to</span>
                        <TextField size="small" type="date" value={endDate.format('YYYY-MM-DD')} disabled />
                    </div>

                    <div className="flex items-center gap-3">
                        <span className="text-sm text-gray-600">Bi-Weekly</span>
                        <Switch checked={biWeekly} onChange={() => setBiWeekly(!biWeekly)} />
                    </div>
                </div>

                <div className="flex justify-between items-center mb-5 flex-wrap gap-6">
                    <TextField select size="small" label="Caregiver Class" defaultValue="All" sx={{ minWidth: 200 }}>
                        <MenuItem value="All">All</MenuItem>
                    </TextField>
                    
                    <div className="flex items-center gap-2 text-sm">
                        <Checkbox checked />
                        <label>Group by Caregiver</label>
                    </div>
                </div>

                <div style={{ height: 430, width: '100%' }}>
                    <DataGrid
                        rows={rows}
                        columns={columns}
                        pageSize={5}
                        rowsPerPageOptions={[5, 10, 25]}
                        checkboxSelection
                        disableSelectionOnClick
                        sx={{
                            fontSize: '0.7rem',
                            '& .MuiDataGrid-columnHeaders': {
                                backgroundColor: '#f3f4f6',
                            },
                        }}/>
                </div>
            </div>
        </div>
    );
};

export default PayrollPage;
