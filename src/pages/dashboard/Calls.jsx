import React from 'react'
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import DataTable from '../../components/Table';
import MessageIcon from '@mui/icons-material/Message';
import CallIcon from '@mui/icons-material/Call';

const IconsLayout = () => {
    return (
        <div className="flex justify-center flex-row gap-[10px]">
            <AccountCircleIcon fontSize="small" className="text-gray-600" /> 
            <AccessTimeIcon fontSize="small" className="text-gray-600" /> 
            <CalendarMonthIcon fontSize="small" className="text-gray-600" />
        </div>
    )
}

const ActionLayout = () => {
    return (
        <div className="flex justify-center flex-row gap-[10px]">
            <MessageIcon fontSize="small" className="text-blue-800 cursor-pointer" /> 
            <CallIcon fontSize="small" className="text-blue-800 cursor-pointer" />
        </div>
    )
}
const Calls = ({page}) => {

    const columns = [
        { Header: '', accessor: 'icons' },
        { Header: 'Phone Number', accessor: 'phone' },
        { Header: 'Caller Id', accessor: 'callerId' },
        { Header: 'Date', accessor: 'date' },
        { Header: 'Time', accessor: 'time' },
        { Header: 'Duration', accessor: 'duration' },    
        { Header: 'Action', accessor: 'action' },
    ];
    //All calls
    const AllCalls = [
        { icons: <IconsLayout />, phone: '+254712345678', callerId: 'John Doe', date: '2025-03-01', time: '10:15 AM', duration: '5m 30s', action: <ActionLayout /> },
        { icons: <IconsLayout />, phone: '+254798765432', callerId: 'Jane Smith', date: '2025-03-01', time: '11:00 AM', duration: '3m 45s', action: <ActionLayout /> },
        { icons: <IconsLayout />, phone: '+254701234567', callerId: 'Alice Brown', date: '2025-03-02', time: '9:45 AM', duration: '7m 10s', action: <ActionLayout /> },
        { icons: <IconsLayout />, phone: '+254711223344', callerId: 'Bob Marley', date: '2025-03-02', time: '2:30 PM', duration: '2m 20s', action: <ActionLayout /> },
        { icons: <IconsLayout />, phone: '+254722334455', callerId: 'Charlie Chaplin', date: '2025-03-02', time: '4:05 PM', duration: '8m 15s', action: <ActionLayout /> },
        { icons: <IconsLayout />, phone: '+254733445566', callerId: 'David Beckham', date: '2025-03-03', time: '6:20 PM', duration: '6m 55s', action: <ActionLayout /> },
        { icons: <IconsLayout />, phone: '+254744556677', callerId: 'Eleanor Rigby', date: '2025-03-03', time: '8:40 AM', duration: '4m 30s', action: <ActionLayout /> },
        { icons: <IconsLayout />, phone: '+254755667788', callerId: 'Frank Ocean', date: '2025-03-03', time: '1:15 PM', duration: '3m 10s', action: <ActionLayout /> },
        { icons: <IconsLayout />, phone: '+254766778899', callerId: 'Grace Hopper', date: '2025-03-04', time: '5:30 PM', duration: '10m 20s', action: <ActionLayout /> },
        { icons: <IconsLayout />, phone: '+254777889900', callerId: 'Henry Ford', date: '2025-03-04', time: '7:25 PM', duration: '5m 40s', action: <ActionLayout /> },
        { icons: <IconsLayout />, phone: '+254788990011', callerId: 'Isaac Newton', date: '2025-03-05', time: '9:50 AM', duration: '7m 15s', action: <ActionLayout /> },
        { icons: <IconsLayout />, phone: '+254799001122', callerId: 'Jack Sparrow', date: '2025-03-05', time: '11:35 AM', duration: '4m 45s', action: <ActionLayout /> },
        { icons: <IconsLayout />, phone: '+254710112233', callerId: 'Kobe Bryant', date: '2025-03-05', time: '1:00 PM', duration: '9m 25s', action: <ActionLayout /> },
        { icons: <IconsLayout />, phone: '+254721223344', callerId: 'Leonardo da Vinci', date: '2025-03-06', time: '3:15 PM', duration: '6m 50s', action: <ActionLayout /> },
        { icons: <IconsLayout />, phone: '+254732334455', callerId: 'Michael Jordan', date: '2025-03-06', time: '5:40 PM', duration: '7m 35s', action: <ActionLayout /> },
        { icons: <IconsLayout />, phone: '+254743445566', callerId: 'Nelson Mandela', date: '2025-03-06', time: '7:55 PM', duration: '8m 05s', action: <ActionLayout /> },
        { icons: <IconsLayout />, phone: '+254754556677', callerId: 'Oprah Winfrey', date: '2025-03-07', time: '9:20 AM', duration: '6m 15s', action: <ActionLayout /> },
        { icons: <IconsLayout />, phone: '+254765667788', callerId: 'Pablo Picasso', date: '2025-03-07', time: '11:05 AM', duration: '5m 50s', action: <ActionLayout /> },
        { icons: <IconsLayout />, phone: '+254776778899', callerId: 'Quincy Jones', date: '2025-03-07', time: '1:45 PM', duration: '7m 20s', action: <ActionLayout /> },
        { icons: <IconsLayout />, phone: '+254787889900', callerId: 'Rosa Parks', date: '2025-03-07', time: '3:55 PM', duration: '4m 10s', action: <ActionLayout /> }
    ];

    //todays calls
    const TodayCalls = [
        { icons: <IconsLayout />, phone: '+254712345678', callerId: 'John Doe', date: '2025-03-05', time: '10:15 AM', duration: '5m 30s', action: <ActionLayout /> },
        { icons: <IconsLayout />, phone: '+254798765432', callerId: 'Jane Smith', date: '2025-03-05', time: '11:00 AM', duration: '3m 45s', action: <ActionLayout /> },
        { icons: <IconsLayout />, phone: '+254701234567', callerId: 'Alice Brown', date: '2025-03-05', time: '9:45 AM', duration: '7m 10s', action: <ActionLayout /> },
        { icons: <IconsLayout />, phone: '+254711223344', callerId: 'Bob Marley', date: '2025-03-05', time: '2:30 PM', duration: '2m 20s', action: <ActionLayout /> },
        { icons: <IconsLayout />, phone: '+254722334455', callerId: 'Charlie Chaplin', date: '2025-03-05', time: '4:05 PM', duration: '8m 15s', action: <ActionLayout /> },
        { icons: <IconsLayout />, phone: '+254733445566', callerId: 'David Beckham', date: '2025-03-05', time: '6:20 PM', duration: '6m 55s', action: <ActionLayout /> },
        { icons: <IconsLayout />, phone: '+254744556677', callerId: 'Eleanor Rigby', date: '2025-03-05', time: '8:40 AM', duration: '4m 30s', action: <ActionLayout /> },
        { icons: <IconsLayout />, phone: '+254755667788', callerId: 'Frank Ocean', date: '2025-03-05', time: '1:15 PM', duration: '3m 10s', action: <ActionLayout /> },
        { icons: <IconsLayout />, phone: '+254766778899', callerId: 'Grace Hopper', date: '2025-03-05', time: '5:30 PM', duration: '10m 20s', action: <ActionLayout /> },
        { icons: <IconsLayout />, phone: '+254777889900', callerId: 'Henry Ford', date: '2025-03-05', time: '7:25 PM', duration: '5m 40s', action: <ActionLayout /> },
        { icons: <IconsLayout />, phone: '+254788990011', callerId: 'Isaac Newton', date: '2025-03-05', time: '9:50 AM', duration: '7m 15s', action: <ActionLayout /> },
        { icons: <IconsLayout />, phone: '+254799001122', callerId: 'Jack Sparrow', date: '2025-03-05', time: '11:35 AM', duration: '4m 45s', action: <ActionLayout /> },
        { icons: <IconsLayout />, phone: '+254710112233', callerId: 'Kobe Bryant', date: '2025-03-05', time: '1:00 PM', duration: '9m 25s', action: <ActionLayout /> },
        { icons: <IconsLayout />, phone: '+254721223344', callerId: 'Leonardo da Vinci', date: '2025-03-05', time: '3:15 PM', duration: '6m 50s', action: <ActionLayout /> },
        { icons: <IconsLayout />, phone: '+254732334455', callerId: 'Michael Jordan', date: '2025-03-05', time: '5:40 PM', duration: '7m 35s', action: <ActionLayout /> },
        { icons: <IconsLayout />, phone: '+254743445566', callerId: 'Nelson Mandela', date: '2025-03-05', time: '7:55 PM', duration: '8m 05s', action: <ActionLayout /> },
        { icons: <IconsLayout />, phone: '+254754556677', callerId: 'Oprah Winfrey', date: '2025-03-05', time: '9:20 AM', duration: '6m 15s', action: <ActionLayout /> },
        { icons: <IconsLayout />, phone: '+254765667788', callerId: 'Pablo Picasso', date: '2025-03-05', time: '11:05 AM', duration: '5m 50s', action: <ActionLayout /> },
        { icons: <IconsLayout />, phone: '+254776778899', callerId: 'Quincy Jones', date: '2025-03-05', time: '1:45 PM', duration: '7m 20s', action: <ActionLayout /> },
        { icons: <IconsLayout />, phone: '+254787889900', callerId: 'Rosa Parks', date: '2025-03-05', time: '3:55 PM', duration: '4m 10s', action: <ActionLayout /> }
    ];
    return (

        <div className={`${page === 'calls' ? 'h-[90vh]':'h-[65vh]' } h-[65vh] mt-5 overflow-y-auto relative px-[30px] py-[10px]`}>
            <DataTable columns={columns} data={ page === 'calls'? AllCalls:TodayCalls} pageName={'calls'} hideHeaders={true}/> 
        </div>
    )
}

export default Calls
