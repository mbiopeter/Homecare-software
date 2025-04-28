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
        <div className="flex justify-center py-2 flex-row gap-[10px]">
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

const Invoice = () => {
    const columns = [
        { Header: '', accessor: 'icons' },
        { Header: 'Date', accessor: 'date' },
        { Header: 'Invoice ID', accessor: 'invoiceId' },
        { Header: 'Billed Hours', accessor: 'billedHours' },
        { Header: 'Hourly Rate', accessor: 'hourlyRate' },
        { Header: 'Total Pay', accessor: 'totalPay' },
        { Header: 'Payment Status', accessor: 'paymentStatus' }
    ];

    const data = [
        { icons:<IconsLayout/>, date: '2025-03-01', invoiceId: 'INV-1001', billedHours: 5, hourlyRate: 20, totalPay: 100, paymentStatus: 'Paid' },
        { icons:<IconsLayout/>, date: '2025-03-02', invoiceId: 'INV-1002', billedHours: 7, hourlyRate: 18, totalPay: 126, paymentStatus: 'Pending' },
        { icons:<IconsLayout/>, date: '2025-03-03', invoiceId: 'INV-1003', billedHours: 6, hourlyRate: 22, totalPay: 132, paymentStatus: 'Overdue' },
        { icons:<IconsLayout/>, date: '2025-03-04', invoiceId: 'INV-1004', billedHours: 4, hourlyRate: 25, totalPay: 100, paymentStatus: 'Paid' },
        { icons:<IconsLayout/>, date: '2025-03-05', invoiceId: 'INV-1005', billedHours: 8, hourlyRate: 20, totalPay: 160, paymentStatus: 'Pending' },
        { icons:<IconsLayout/>, date: '2025-03-06', invoiceId: 'INV-1006', billedHours: 3, hourlyRate: 30, totalPay: 90, paymentStatus: 'Paid' }
    ];

    return (
        <div className={`overflow-auto h-[70vh] mt-5 overflow-y-auto relative mx-[30px] py-[10px] shadow-2xl border-[1px] border-[#ddd] rounded-[10px]`}>
            <DataTable columns={columns} data={data} pageName={'Invoices'}/>            
        </div>
    );
};

export default Invoice;
