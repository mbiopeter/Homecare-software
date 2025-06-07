import React, { useState } from 'react';
import {
    AccountCircle as AccountCircleIcon,
    Message as MessageIcon,
    Call as CallIcon,
    CalendarMonth as CalendarMonthIcon,
    History as HistoryIcon,
    Receipt as ReceiptIcon,
    Replay as ReplayIcon,
    LocalHospital as LocalHospitalIcon,
    Payment as PaymentIcon,
} from '@mui/icons-material';
import { Tooltip } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';

const USERS = [
    {
        name: 'Emily Johnson',
        email: 'emily@example.com',
        role: 'Admin',
        status: 'Active',
        iconColor: 'bg-red-500',
        date: '2025-03-01',
        transactionHistory: 150,
        invoicesPaid: 200,
        refundsAdjustments: 50,
        insuranceClaims: 75,
        electronicPayments: 300,
    },
    {
        name: 'Michael Smith',
        email: 'michael@example.com',
        role: 'Customer',
        status: 'Inactive',
        iconColor: 'bg-blue-500',
        date: '2025-03-02',
        transactionHistory: 180,
        invoicesPaid: 250,
        refundsAdjustments: 60,
        insuranceClaims: 90,
        electronicPayments: 320,
    },
    {
        name: 'Samantha Lee',
        email: 'samantha@example.com',
        role: 'Admin',
        status: 'Active',
        iconColor: 'bg-green-500',
        date: '2025-03-03',
        transactionHistory: 210,
        invoicesPaid: 270,
        refundsAdjustments: 40,
        insuranceClaims: 85,
        electronicPayments: 350,
    },
    {
        name: 'Daniel Brown',
        email: 'daniel@example.com',
        role: 'Customer',
        status: 'Active',
        iconColor: 'bg-yellow-500',
        date: '2025-03-04',
        transactionHistory: 160,
        invoicesPaid: 220,
        refundsAdjustments: 45,
        insuranceClaims: 70,
        electronicPayments: 290,
    },
    {
        name: 'Olivia Davis',
        email: 'olivia@example.com',
        role: 'Admin',
        status: 'Inactive',
        iconColor: 'bg-purple-500',
        date: '2025-03-05',
        transactionHistory: 230,
        invoicesPaid: 280,
        refundsAdjustments: 55,
        insuranceClaims: 95,
        electronicPayments: 360,
    },
    {
        name: 'James Wilson',
        email: 'james@example.com',
        role: 'Customer',
        status: 'Active',
        iconColor: 'bg-orange-500',
        date: '2025-03-06',
        transactionHistory: 140,
        invoicesPaid: 190,
        refundsAdjustments: 35,
        insuranceClaims: 60,
        electronicPayments: 270,
    },
    {
        name: 'Ava Martinez',
        email: 'ava@example.com',
        role: 'Admin',
        status: 'Active',
        iconColor: 'bg-pink-500',
        date: '2025-03-07',
        transactionHistory: 195,
        invoicesPaid: 240,
        refundsAdjustments: 65,
        insuranceClaims: 80,
        electronicPayments: 310,
    },
    {
        name: 'William Anderson',
        email: 'william@example.com',
        role: 'Customer',
        status: 'Inactive',
        iconColor: 'bg-teal-500',
        date: '2025-03-08',
        transactionHistory: 170,
        invoicesPaid: 230,
        refundsAdjustments: 50,
        insuranceClaims: 75,
        electronicPayments: 295,
    },
    {
        name: 'Isabella Thomas',
        email: 'isabella@example.com',
        role: 'Admin',
        status: 'Active',
        iconColor: 'bg-indigo-500',
        date: '2025-03-09',
        transactionHistory: 200,
        invoicesPaid: 260,
        refundsAdjustments: 55,
        insuranceClaims: 85,
        electronicPayments: 340,
    },
    {
        name: 'Liam Taylor',
        email: 'liam@example.com',
        role: 'Customer',
        status: 'Active',
        iconColor: 'bg-gray-500',
        date: '2025-03-10',
        transactionHistory: 185,
        invoicesPaid: 245,
        refundsAdjustments: 60,
        insuranceClaims: 90,
        electronicPayments: 325,
    },
    {
        name: 'Sophia White',
        email: 'sophia@example.com',
        role: 'Admin',
        status: 'Inactive',
        iconColor: 'bg-lime-500',
        date: '2025-03-11',
        transactionHistory: 220,
        invoicesPaid: 290,
        refundsAdjustments: 70,
        insuranceClaims: 100,
        electronicPayments: 370,
    },
    {
        name: 'Benjamin Harris',
        email: 'benjamin@example.com',
        role: 'Customer',
        status: 'Active',
        iconColor: 'bg-rose-500',
        date: '2025-03-12',
        transactionHistory: 160,
        invoicesPaid: 210,
        refundsAdjustments: 40,
        insuranceClaims: 65,
        electronicPayments: 285,
    },
    {
        name: 'Mia Clark',
        email: 'mia@example.com',
        role: 'Admin',
        status: 'Active',
        iconColor: 'bg-cyan-500',
        date: '2025-03-13',
        transactionHistory: 240,
        invoicesPaid: 300,
        refundsAdjustments: 80,
        insuranceClaims: 110,
        electronicPayments: 380,
    },
    {
        name: 'Noah Lewis',
        email: 'noah@example.com',
        role: 'Customer',
        status: 'Inactive',
        iconColor: 'bg-amber-500',
        date: '2025-03-14',
        transactionHistory: 175,
        invoicesPaid: 225,
        refundsAdjustments: 55,
        insuranceClaims: 85,
        electronicPayments: 310,
    },
    {
        name: 'Charlotte Walker',
        email: 'charlotte@example.com',
        role: 'Admin',
        status: 'Active',
        iconColor: 'bg-fuchsia-500',
        date: '2025-03-15',
        transactionHistory: 205,
        invoicesPaid: 255,
        refundsAdjustments: 60,
        insuranceClaims: 95,
        electronicPayments: 345,
    },
];
const StatusBadge = ({ status }) => {
    if (!status) return null;
    const styles = {
        Active: 'bg-green-100 text-green-700',
        Inactive: 'bg-gray-200 text-gray-600',
    };
    return (
        <div className='mb-2'>
            <span className={`px-2 py-1 rounded-full mb-2 text-xs font-semibold ${styles[status]}`}>
            {status}
            </span>
        </div>
    );
};

const Transactions = () => {
    const [searchTerm, setSearchTerm] = useState('');

    const filteredUsers = USERS.filter((user) =>
        Object.values(user)
        .filter((value) => typeof value === 'string')
        .some((field) =>
            field.toLowerCase().includes(searchTerm.toLowerCase())
        )
    );

    return (
        <div className="px-8 py-4">
            <div className="flex justify-between mb-6">
                <span>All Transactions</span>
                <div className='border rounded-full px-2 overflow-hidden shadow-md flex flex-row items-center  border-gray-200'>
                    <SearchIcon className='text-gray-700' fontSize='medium' />
                    <input
                    type="text"
                    placeholder="Search by any field"
                    className="px-3 py-2 border-none outline-none rounded-full text-sm w-full max-w-xs"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}/>
                </div>
            </div>

            <div className="grid shadow-lg p-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 overflow-auto max-h-[62vh]">
                {filteredUsers.map((user, index) => (
                    <div key={index} className="bg-white rounded-xl shadow-md hover:shadow-lg border border-gray-200 transition-all p-5 space-y-2">
                        {/* Header */}
                        <div className="flex items-center gap-3">
                            <div className={`w-11 h-11 ${user.iconColor} text-white rounded-full flex items-center justify-center`}>
                                <AccountCircleIcon fontSize="small" />
                            </div>
                            <div>
                                <p className="font-semibold text-base">{user.name}</p>
                                <p className="text-sm text-gray-500">{user.role}</p>
                            </div>
                        </div>

                        {/* Email & Status */}
                        <p className="text-sm text-gray-600">{user.email}</p>
                        <StatusBadge status={user.status}  />

                        {/* Transaction Info */}
                        <div className="grid grid-cols-1 gap-2 text-sm text-gray-700">
                            <div className="flex items-center gap-3">
                                <CalendarMonthIcon className="text-blue-600" />
                                <span className="font-medium">Date:</span>
                                <span>{user.date}</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <HistoryIcon className="text-indigo-600" />
                                <span className="font-medium">Transaction History:</span>
                                <span>{user.transactionHistory}</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <ReceiptIcon className="text-green-600" />
                                <span className="font-medium">Invoices Paid:</span>
                                <span>{user.invoicesPaid}</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <ReplayIcon className="text-amber-600" />
                                <span className="font-medium">Refunds:</span>
                                <span>{user.refundsAdjustments}</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <LocalHospitalIcon className="text-purple-600" />
                                <span className="font-medium">Insurance Claims:</span>
                                <span>{user.insuranceClaims}</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <PaymentIcon className="text-pink-600" />
                                <span className="font-medium">E-Payments:</span>
                                <span>{user.electronicPayments}</span>
                            </div>
                        </div>

                        {/* Action Icons */}
                        <div className="flex gap-4 mt-3">
                            <Tooltip title="Send Message">
                                <div className="p-2 rounded-full hover:bg-blue-100 transition cursor-pointer text-blue-600">
                                <MessageIcon fontSize="small" />
                                </div>
                            </Tooltip>
                            <Tooltip title="Make Call">
                                <div className="p-2 rounded-full hover:bg-green-100 transition cursor-pointer text-green-600">
                                <CallIcon fontSize="small" />
                                </div>
                            </Tooltip>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Transactions;
