import React, { useEffect, useMemo, useState } from 'react';
import SearchIcon from '@mui/icons-material/Search';
import { ReusableDataTable } from '../../components/datatable/Datatable';

const ActionLayout = () => (
  <div className="flex items-center justify-center">
    {/* Placeholder for alert actions if needed */}
  </div>
);

    const initialAlerts = [
    { id:1, alertType: "Warning", description: "System overload detected.", dateTime: "2025-03-01T08:30:00", clientAlert: "Client A" },
    { id:2, alertType: "Error", description: "Database connection failed.", dateTime: "2025-03-01T09:00:00", clientAlert: "Client B" },
    { id:3, alertType: "Info", description: "User login successful.", dateTime: "2025-03-01T09:15:00", clientAlert: "Client C" },
    { id:4, alertType: "Warning", description: "Low disk space on server.", dateTime: "2025-03-01T10:00:00", clientAlert: "Client D" },
    { id:5, alertType: "Critical", description: "Security breach detected.", dateTime: "2025-03-02T11:00:00", clientAlert: "Client E" },
    { id:6, alertType: "Notification", description: "New feature available.", dateTime: "2025-03-02T12:00:00", clientAlert: "Client F" },
    { id:7, alertType: "Alert", description: "High CPU usage detected.", dateTime: "2025-03-02T13:30:00", clientAlert: "Client G" },
    { id:8, alertType: "Reminder", description: "Backup scheduled for midnight.", dateTime: "2025-03-02T14:00:00", clientAlert: "Client H" },
];

const Alerts = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [selected, setSelected] = useState([]);

    const alerts = useMemo(() => {
        return initialAlerts.map(alert => {
            const [date] = alert.dateTime.split("T");
            return {
                ...alert,
                date,
                action: <ActionLayout />, // this matches the column key
            };
        });
    }, [initialAlerts]);

    const [filteredAlerts, setFilteredAlerts] = useState(alerts);

    useEffect(() => {
        const lower = searchTerm.toLowerCase();
        const filtered = alerts.filter(alert =>
        Object.values(alert).some(value =>
            typeof value === 'string' && value.toLowerCase().includes(lower)
        )
        );
        setFilteredAlerts(filtered);
    }, [searchTerm, alerts]);

    const columns = [
        { key: 'alertType', label: 'Alert Type' },
        { key: 'description', label: 'Description' },
        { key: 'date', label: 'Date' },
        { key: 'dateTime', label: 'Date & Time' },
        { key: 'clientAlert', label: 'Client' },
        { key: 'action', label: 'Action' }
    ];

    return (
        <div className="w-full flex items-center justify-center p-4">
        <div className="flex w-full flex-col shadow-lg rounded-[3px] border-[1px] border-gray-300">
            {/* Header - same style as Calls */}
            <div className="flex bg-blue-600 items-center justify-between px-6 py-1 rounded-t-md">
            <span className="text-white text-[16px] font-semibold">All Alerts</span>
            <div className="relative">
                <input
                type="text"
                placeholder="Search alerts..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 text-[14px] pr-4 py-1 outline-blue-700 rounded-md border bg-white border-gray-300 text-gray-700 placeholder-gray-500"
                />
                <SearchIcon className="absolute left-2 top-1/2 transform -translate-y-1/2 text-gray-500" />
            </div>
            </div>

            {/* Table */}
            <ReusableDataTable
            columns={columns}
            rows={filteredAlerts}
            enableSelection={true}
            selected={selected}
            setSelected={setSelected}
            />
        </div>
        </div>
    );
};

export default Alerts;
