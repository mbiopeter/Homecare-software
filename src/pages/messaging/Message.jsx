import React from 'react';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import DataTable from '../../components/Table';
import MessageIcon from '@mui/icons-material/Message';
import CallIcon from '@mui/icons-material/Call';
import SearchOutlinedIcon from '@mui/icons-material/SearchOutlined';
import TableTwo from '../../components/CustomeTable/TableTwo';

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

const Message = () => {
    const columns = [
        { Header: '', accessor: 'icons' },
        { Header: 'Sender Name', accessor: 'sender' },
        { Header: 'Sender Id', accessor: 'senderId' },
        { Header: 'Date', accessor: 'date' },
        { Header: 'Time', accessor: 'time' },
        { Header: 'Message', accessor: 'message' },    
        { Header: 'Action', accessor: 'action' },
    ];

    const data = [
        { icons: <IconsLayout />, sender: 'John Doe', senderId: 'JD123', date: '2025-03-01', time: '10:15 AM', message: 'Hello, how are you?', action: <ActionLayout /> },
        { icons: <IconsLayout />, sender: 'Jane Smith', senderId: 'JS456', date: '2025-03-02', time: '11:30 AM', message: 'Meeting at 3 PM.', action: <ActionLayout /> },
        { icons: <IconsLayout />, sender: 'Alex Brown', senderId: 'AB789', date: '2025-03-03', time: '01:45 PM', message: 'Check your email.', action: <ActionLayout /> },
        { icons: <IconsLayout />, sender: 'Emily White', senderId: 'EW101', date: '2025-03-04', time: '09:20 AM', message: 'Lunch at noon?', action: <ActionLayout /> },
        { icons: <IconsLayout />, sender: 'Michael Green', senderId: 'MG202', date: '2025-03-05', time: '02:00 PM', message: 'Call me later.', action: <ActionLayout /> },
        { icons: <IconsLayout />, sender: 'Sophia Black', senderId: 'SB303', date: '2025-03-06', time: '04:30 PM', message: 'Urgent: Project update!', action: <ActionLayout /> },
        { icons: <IconsLayout />, sender: 'Liam Johnson', senderId: 'LJ404', date: '2025-03-07', time: '05:15 PM', message: 'See you at the gym.', action: <ActionLayout /> },
        { icons: <IconsLayout />, sender: 'Olivia Wilson', senderId: 'OW505', date: '2025-03-08', time: '07:00 PM', message: 'Party at my place!', action: <ActionLayout /> },
        { icons: <IconsLayout />, sender: 'Ethan Martinez', senderId: 'EM606', date: '2025-03-09', time: '08:10 PM', message: 'Can you review this doc?', action: <ActionLayout /> },
        { icons: <IconsLayout />, sender: 'Ava Lopez', senderId: 'AL707', date: '2025-03-10', time: '09:45 AM', message: 'Coffee break?', action: <ActionLayout /> },
        { icons: <IconsLayout />, sender: 'Noah Davis', senderId: 'ND808', date: '2025-03-11', time: '10:50 AM', message: 'Team meeting rescheduled.', action: <ActionLayout /> },
        { icons: <IconsLayout />, sender: 'Emma Wright', senderId: 'EW909', date: '2025-03-12', time: '11:25 AM', message: 'Please check the report.', action: <ActionLayout /> },
        { icons: <IconsLayout />, sender: 'Lucas Hall', senderId: 'LH1010', date: '2025-03-13', time: '12:40 PM', message: 'Dinner plans?', action: <ActionLayout /> },
        { icons: <IconsLayout />, sender: 'Isabella Scott', senderId: 'IS1111', date: '2025-03-14', time: '02:55 PM', message: 'Project deadline update.', action: <ActionLayout /> },
        { icons: <IconsLayout />, sender: 'Mason Clark', senderId: 'MC1212', date: '2025-03-15', time: '03:35 PM', message: 'Client meeting follow-up.', action: <ActionLayout /> },
        { icons: <IconsLayout />, sender: 'Charlotte Lewis', senderId: 'CL1313', date: '2025-03-16', time: '04:20 PM', message: 'Weekend plans?', action: <ActionLayout /> },
        { icons: <IconsLayout />, sender: 'James Walker', senderId: 'JW1414', date: '2025-03-17', time: '06:15 PM', message: 'Movie night!', action: <ActionLayout /> },
        { icons: <IconsLayout />, sender: 'Amelia Young', senderId: 'AY1515', date: '2025-03-18', time: '07:50 PM', message: 'Check the meeting minutes.', action: <ActionLayout /> },
        { icons: <IconsLayout />, sender: 'Benjamin Adams', senderId: 'BA1616', date: '2025-03-19', time: '08:35 PM', message: 'Urgent call required.', action: <ActionLayout /> },
        { icons: <IconsLayout />, sender: 'Harper Nelson', senderId: 'HN1717', date: '2025-03-20', time: '09:10 PM', message: 'Happy Birthday!', action: <ActionLayout /> }
    ];

    return (
        <div className={`h-[100vh] mt-5 overflow-y-auto relative px-[30px] py-[10px]`}>
            <DataTable columns={columns} data={data} title={'Messages'}/>         
        </div>
    );
};

export default Message;
