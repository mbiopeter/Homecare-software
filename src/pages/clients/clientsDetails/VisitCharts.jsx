import React from 'react';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import MessageIcon from '@mui/icons-material/Message';
import CallIcon from '@mui/icons-material/Call';
import DataTable from '../../../components/Table';
import SearchOutlinedIcon from '@mui/icons-material/SearchOutlined';

const IconsLayout = () => {
    return (
        <div className="flex justify-center flex-row gap-[10px]">
            <AccountCircleIcon fontSize="small" className="text-gray-600" /> 
            <AccessTimeIcon fontSize="small" className="text-gray-600" /> 
            <CalendarMonthIcon fontSize="small" className="text-gray-600" />
        </div>
    );
};

const ActionLayout = () => {
    return (
        <div className="flex justify-center flex-row gap-[10px]">
            <MessageIcon fontSize="small" className="text-blue-800 cursor-pointer" /> 
            <CallIcon fontSize="small" className="text-blue-800 cursor-pointer" />
        </div>
    );
};

const VisistCharts = () => {
const columns = [
    { Header: '', accessor: 'icons' },
    { Header: 'Date', accessor: 'date' },
    { Header: 'Check-In Time', accessor: 'checkInTime' },
    { Header: 'Check-Out Time', accessor: 'checkOutTime' },
    { Header: 'Total Visit Duration', accessor: 'visitDuration' },
    { Header: 'Visit Status', accessor: 'visitStatus' },
    { Header: 'Tasks Completed', accessor: 'tasksCompleted' }
];

const data = [
    { icons:<IconsLayout />, date: '2025-03-01', checkInTime: '10:15 AM', checkOutTime: '11:00 AM', visitDuration: '45 min', visitStatus: 'Completed', tasksCompleted: 'Medication, Bathing' },
    { icons:<IconsLayout />, date: '2025-03-02', checkInTime: '11:30 AM', checkOutTime: '12:15 PM', visitDuration: '45 min', visitStatus: 'Completed', tasksCompleted: 'Vitals Check, Mobility Assistance' },
    { icons:<IconsLayout />, date: '2025-03-03', checkInTime: '01:45 PM', checkOutTime: '02:30 PM', visitDuration: '45 min', visitStatus: 'In Progress', tasksCompleted: 'Grocery Shopping, House Cleaning' },
    { icons:<IconsLayout />, date: '2025-03-04', checkInTime: '09:20 AM', checkOutTime: '10:10 AM', visitDuration: '50 min', visitStatus: 'Missed', tasksCompleted: 'N/A' },
    { icons:<IconsLayout />, date: '2025-03-05', checkInTime: '02:00 PM', checkOutTime: '03:00 PM', visitDuration: '1 hr', visitStatus: 'Completed', tasksCompleted: 'Exercise Assistance, Meal Preparation' },
    { icons:<IconsLayout />, date: '2025-03-06', checkInTime: '04:30 PM', checkOutTime: '05:15 PM', visitDuration: '45 min', visitStatus: 'Completed', tasksCompleted: 'Companionship, Medication Reminder' }
];


    return (
        <div className={`h-[70vh] overflow-auto mt-5 overflow-y-auto relative mx-[30px] py-[10px] shadow-2xl border-[1px] border-[#ddd] rounded-[10px]`}>
            <DataTable columns={columns} data={data} pageName={'Visit Charts'}/>           
        </div>
    );
};

export default VisistCharts;
