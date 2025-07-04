import React, { useEffect, useState } from 'react';
import SearchIcon from '@mui/icons-material/Search';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import MessageIcon from '@mui/icons-material/Message';
import CallIcon from '@mui/icons-material/Call';
import { ReusableDataTable } from '../../components/datatable/Datatable';

const ActionLayout = () => (
    <div className="flex justify-center flex-row gap-[10px]">
        <MessageIcon fontSize="small" className="text-blue-800 cursor-pointer" />
        <CallIcon fontSize="small" className="text-blue-800 cursor-pointer" />
    </div>
    );

    const Calls = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [selected, setSelected] = useState([]);
    const [calls, setCalls] = useState([
        { id:1, phone: '+254712345678', callerId: 'John Doe', date: '2025-03-01', time: '10:15 AM', duration: '5m 30s' },
        { id:2, phone: '+254798765432', callerId: 'Jane Smith', date: '2025-03-01', time: '11:00 AM', duration: '3m 45s' },
        { id:3, phone: '+254701234567', callerId: 'Alice Brown', date: '2025-03-02', time: '9:45 AM', duration: '7m 10s' },
        { id:4, phone: '+254711223344', callerId: 'Bob Marley', date: '2025-03-02', time: '2:30 PM', duration: '2m 20s' },
        { id:5, phone: '+254722334455', callerId: 'Charlie Chaplin', date: '2025-03-02', time: '4:05 PM', duration: '8m 15s' },
        { id:6, phone: '+254733445566', callerId: 'David Beckham', date: '2025-03-03', time: '6:20 PM', duration: '6m 55s' },
    ]);

    // Enrich each call with action and icon components
    const enrichedCalls = calls.map(call => ({
        ...call,
        action: <ActionLayout />
    }));

    const [filteredData, setFilteredData] = useState(enrichedCalls);

    useEffect(() => {
        const lower = searchTerm.toLowerCase();
        const filtered = enrichedCalls.filter(call =>
        Object.values(call).some(val =>
            typeof val === 'string' && val.toLowerCase().includes(lower)
        )
        );
        setFilteredData(filtered);
    }, [searchTerm, calls]);

    const columns = [
        { key: 'icons', label: '' },
        { key: 'phone', label: 'Phone Number' },
        { key: 'callerId', label: 'Caller ID' },
        { key: 'date', label: 'Date' },
        { key: 'time', label: 'Time' },
        { key: 'duration', label: 'Duration' },
        { key: 'action', label: 'Action' }
    ];

    return (
        <div className="w-full flex items-center justify-center p-4">
            <div className="flex w-full flex-col shadow-lg rounded-[3px] border-[1px] border-gray-300">
                {/* Header */}
                <div className="flex bg-blue-600 items-center justify-between px-6 py-1 rounded-t-md">
                <span className="text-white text-[16px] font-semibold">All Calls</span>
                <div className="relative">
                    <input
                    type="text"
                    placeholder="Search calls..."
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
                rows={filteredData}
                enableSelection={true}
                selected={selected}
                setSelected={setSelected}/>
            </div>
        </div>
    );
};

export default Calls;
