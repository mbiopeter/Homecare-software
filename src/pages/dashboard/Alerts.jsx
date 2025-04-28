import React, { useState, useMemo } from 'react';
import { Calendar } from 'primereact/calendar';
import { TextField, Autocomplete } from '@mui/material';
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';
import ReplayIcon from '@mui/icons-material/Replay';
import SearchIcon from '@mui/icons-material/Search';
import DataTable from '../../components/Table';

const initialAlerts = [
    { alertType: "Warning", description: "System overload detected.", dateTime: "2025-03-01T08:30:00", clientAlert: "Client A", action: true },
    { alertType: "Error", description: "Database connection failed.", dateTime: "2025-03-01T09:00:00", clientAlert: "Client B", action: true },
    { alertType: "Info", description: "User login successful.", dateTime: "2025-03-01T09:15:00", clientAlert: "Client C", action: true },
    { alertType: "Warning", description: "Low disk space on server.", dateTime: "2025-03-01T10:00:00", clientAlert: "Client D", action: true },
    { alertType: "Critical", description: "Security breach detected.", dateTime: "2025-03-02T11:00:00", clientAlert: "Client E", action: true },
    { alertType: "Notification", description: "New feature available.", dateTime: "2025-03-02T12:00:00", clientAlert: "Client F", action: true },
    { alertType: "Alert", description: "High CPU usage detected.", dateTime: "2025-03-02T13:30:00", clientAlert: "Client G", action: true },
    { alertType: "Reminder", description: "Backup scheduled for midnight.", dateTime: "2025-03-02T14:00:00", clientAlert: "Client H", action: true },
];

const Alerts = ({page}) => {
    const [date, setDate] = useState(null);
    const [searchType, setSearchType] = useState('All');
    const [searchQuery, setSearchQuery] = useState('');
    const alertTypes = ["All", ...new Set(initialAlerts.map(alert => alert.alertType))];

    const columns = [
        { Header: 'Alert Type', accessor: 'alertType' },
        { Header: 'Description', accessor: 'description' },
        { Header: 'Date', accessor: 'date' }, 
        { Header: 'Date Time', accessor: 'dateTime' },
        { Header: 'Client', accessor: 'clientAlert' },
        { Header: 'Action', accessor: 'action' }
    ];

    const alerts = useMemo(() => {
        return initialAlerts.map(alert => {
            const [date] = alert.dateTime.split('T');
            return { ...alert, date };
        });
    }, []);

    const filteredAlerts = useMemo(() => {
        return alerts.filter(alert => {
            const isDateMatch = date ? alert.date === date.toISOString().split('T')[0] : true;
            const isTypeMatch = searchType !== 'All' ? alert.alertType === searchType : true;
            const isSearchMatch = searchQuery
                ? Object.values(alert).some(value => value.toString().toLowerCase().includes(searchQuery.toLowerCase()))
                : true;
            return isDateMatch && isTypeMatch && isSearchMatch;
        });
    }, [alerts, date, searchType, searchQuery]);

    const alertCounts = useMemo(() => {
        const counts = {};
        alerts.forEach(alert => {
            counts[alert.alertType] = (counts[alert.alertType] || 0) + 1;
        });
        return Object.entries(counts).map(([name, count]) => ({ name, count }));
    }, [alerts]);

    return (
        <div className={`${page === 'alerts' ? 'h-auto':'h-[65vh]' } overflow-y-auto flex-col gap-[20px] px-[30px] py-[10px]`}>
            <div className="flex flex-row items-center justify-between">
                <div className="flex flex-col gap-[5px]">
                    <span className="text-gray-800 text-[18px] font-bold">{page === 'alerts'?'All Alerts':'Dashboard Alerts'}</span>
                    <div className="flex flex-row items-center gap-[10px]">
                        <Calendar value={date} placeholder="Select Date" onChange={(e) => setDate(e.value)} className="w-[200px]" showIcon />
                        <Autocomplete
                            options={alertTypes}
                            value={searchType}
                            onChange={(event, newValue) => setSearchType(newValue || 'All')}
                            renderInput={(params) => <TextField {...params} variant="standard" placeholder="Alert Type" />}
                            className="w-[200px]"
                        />
                        <AddCircleOutlineIcon fontSize='large' className="text-gray-400 cursor-pointer"/>
                    </div>
                </div>
                <div className="flex flex-col gap-[5px]">
                    <div className="flex justify-end">
                        <span className="text-gray-800 text-[18px] font-bold">{page === 'alerts'?'All Alerts':'Dashboard Alerts'}</span>
                    </div>
                    <div className="flex flex-row gap-[10px] items-start">
                        <ReplayIcon fontSize='large' className="text-gray-400 cursor-pointer"/>
                        <div className="flex flex-row justify-between items-center border border-gray-300 p-2 shadow-md bg-white">
                            <input
                                type="text"
                                placeholder="Search"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="text-sm px-2 text-gray-700 outline-none flex-1 bg-transparent"
                            />
                            <SearchIcon className="text-gray-500 cursor-pointer" />
                        </div>
                        <div className="grid grid-cols-4 grid-rows-2 gap-[5px]">
                            {alertCounts.map((item, index) => (
                                <div key={index} className="flex flex-row bg-[#acc4c5] border-[1px] border-gray-700 w-[120px] text-black cursor-pointer items-center px-[5px] py-[4px] justify-between">
                                    <span className="text-[10px] w-[60%] overflow-hidden text-ellipsis whitespace-nowrap">{item.name}</span>
                                    <span className="text-[10px]">{item.count}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
            <div className={`w-full`}>
                <DataTable columns={columns} data={filteredAlerts} pageName={"Alerts"} />
            </div>
        </div>
    );
};

export default Alerts;
