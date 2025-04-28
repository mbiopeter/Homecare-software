import React from 'react';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import MessageIcon from '@mui/icons-material/Message';
import CallIcon from '@mui/icons-material/Call';
import DataTable from '../../../components/Table';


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

const Transactions = () => {
const columns = [
    { Header: '', accessor: 'icons' },
    { Header: 'Payment Date', accessor: 'date' },
    { Header: 'Transaction History', accessor: 'transactionHistory' },
    { Header: 'Invoices Paid', accessor: 'invoicesPaid' },
    { Header: 'Refunds & Adjustments', accessor: 'refundsAdjustments' },
    { Header: 'Insurance Claims Processing', accessor: 'insuranceClaims' },
    { Header: 'Electronic Payments Received', accessor: 'electronicPayments' }
];

const data = [
    { icons: <IconsLayout />, date: '2025-03-01', transactionHistory: 150, invoicesPaid: 200, refundsAdjustments: 50, insuranceClaims: 75, electronicPayments: 300 },
    { icons: <IconsLayout />, date: '2025-03-02', transactionHistory: 180, invoicesPaid: 250, refundsAdjustments: 60, insuranceClaims: 90, electronicPayments: 320 },
    { icons: <IconsLayout />, date: '2025-03-03', transactionHistory: 170, invoicesPaid: 220, refundsAdjustments: 55, insuranceClaims: 80, electronicPayments: 310 },
    { icons: <IconsLayout />, date: '2025-03-04', transactionHistory: 160, invoicesPaid: 230, refundsAdjustments: 65, insuranceClaims: 85, electronicPayments: 290 },
    { icons: <IconsLayout />, date: '2025-03-05', transactionHistory: 140, invoicesPaid: 210, refundsAdjustments: 45, insuranceClaims: 70, electronicPayments: 280 }
];

    return (
        <div className={`w-full px-10 overflow-auto h-[70vh] mt-5 overflow-y-auto   shadow-2xl border-[1px] border-[#ddd] rounded-[10px]`}>
            <DataTable columns={columns} data={data} pageName={'Transactions'}/>        
        </div>
    );
};

export default Transactions;
