import React from 'react';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import DataTable from '../../components/Table';
import VisibilityOffIcon from '@mui/icons-material/VisibilityOff';

const IconsLayout = () => {
    return (
        <div className="flex justify-center flex-row gap-[10px] py-2">
            <AccountCircleIcon fontSize="small" className="text-gray-600" /> 
            <AccessTimeIcon fontSize="small" className="text-gray-600" /> 
            <CalendarMonthIcon fontSize="small" className="text-gray-600" />
        </div>
    );
};

const ActionLayout = () => {
    return (
        <div className="flex justify-center flex-row py-2">
            <VisibilityOffIcon fontSize="small" className="text-[#296FB4FF] cursor-pointer"/>
        </div>
    );
};

const PayRoll = () => {

    const columns = [
        { Header: '', accessor: 'icons' },
        { Header: 'Hourly Rate/Salary', accessor: 'hourlyRate' },
        { Header: 'Payment Method', accessor: 'paymentMethod' },
        { Header: 'Bank Details', accessor: 'bankDetails' },
        { Header: 'Tax ID/SSN', accessor: 'taxId' },
        { Header: 'Overtime Pay Rate', accessor: 'overtimeRate' },
        { Header: 'Payment Frequency', accessor: 'paymentFrequency' },
        { Header: 'Action', accessor: 'action' },
    ];
    
    const data = [
        { 
            icons:<IconsLayout />,hourlyRate: '$35/hour', paymentMethod: 'Direct deposit', bankDetails: 'Bank: Wells Fargo, Account: 123456789, Routing: 987654321',
            taxId: '123-45-6789', overtimeRate: '$52.50/hour', paymentFrequency: 'Bi-weekly', action: <ActionLayout />
        },
        { 
            icons:<IconsLayout />,hourlyRate: '$25/hour', paymentMethod: 'Check', bankDetails: 'Bank: Bank of America, Account: 234567890, Routing: 876543210',
            taxId: '234-56-7890', overtimeRate: '$37.50/hour', paymentFrequency: 'Weekly', action: <ActionLayout />
        },
        { 
            icons:<IconsLayout />,hourlyRate: '$28/hour', paymentMethod: 'Cash', bankDetails: 'Bank: Chase, Account: 345678901, Routing: 765432109',
            taxId: '345-67-8901', overtimeRate: '$42/hour', paymentFrequency: 'Monthly', action: <ActionLayout />
        },
        { 
            icons:<IconsLayout />,hourlyRate: '$30/hour', paymentMethod: 'Direct deposit', bankDetails: 'Bank: Citibank, Account: 456789012, Routing: 654321098',
            taxId: '456-78-9012', overtimeRate: '$45/hour', paymentFrequency: 'Bi-weekly', action: <ActionLayout />
        },
        { 
            icons:<IconsLayout />,hourlyRate: '$22/hour', paymentMethod: 'Check', bankDetails: 'Bank: PNC, Account: 567890123, Routing: 543210987',
            taxId: '567-89-0123', overtimeRate: '$33/hour', paymentFrequency: 'Weekly', action: <ActionLayout />
        },
        { 
            icons:<IconsLayout />,hourlyRate: '$40/hour', paymentMethod: 'Cash', bankDetails: 'Bank: TD Bank, Account: 678901234, Routing: 432109876',
            taxId: '678-90-1234', overtimeRate: '$60/hour', paymentFrequency: 'Monthly', action: <ActionLayout />
        },
        { 
            icons:<IconsLayout />,hourlyRate: '$45/hour', paymentMethod: 'Direct deposit', bankDetails: 'Bank: US Bank, Account: 789012345, Routing: 321098765',
            taxId: '789-01-2345', overtimeRate: '$67.50/hour', paymentFrequency: 'Bi-weekly', action: <ActionLayout />
        },
        { 
            icons:<IconsLayout />,hourlyRate: '$50/hour', paymentMethod: 'Check', bankDetails: 'Bank: Regions, Account: 890123456, Routing: 210987654',
            taxId: '890-12-3456', overtimeRate: '$75/hour', paymentFrequency: 'Weekly', action: <ActionLayout />
        },
        { 
            icons:<IconsLayout />,hourlyRate: '$38/hour', paymentMethod: 'Cash', bankDetails: 'Bank: BB&T, Account: 901234567, Routing: 109876543',
            taxId: '901-23-4567', overtimeRate: '$57/hour', paymentFrequency: 'Monthly', action: <ActionLayout />
        },
        { 
            icons:<IconsLayout />,hourlyRate: '$55/hour', paymentMethod: 'Direct deposit', bankDetails: 'Bank: HSBC, Account: 123789456, Routing: 987321654',
            taxId: '012-34-5678', overtimeRate: '$82.50/hour', paymentFrequency: 'Bi-weekly', action: <ActionLayout />
        }
    ];

    return (
        <div className={`h-[90vh] mt-5 overflow-y-auto relative px-[30px] py-[10px]`}>
            <DataTable columns={columns} data={data} pageName='payRoll'/>          
        </div>
    );
};

export default PayRoll;
