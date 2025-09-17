import React, { useState, useEffect } from 'react';
import {
    MagnifyingGlassIcon,
    ArrowPathIcon,
    UserIcon
} from '@heroicons/react/24/outline';
import PropTypes from 'prop-types';

const Transactions = () => {
    // Transaction data for various users.
    const USERS = [
        {
            name: 'Emily Johnson',
            email: 'emily@example.com',
            role: 'Admin',
            status: 'Active',
            iconColor: 'bg-red-500',
            date: '2025-03-01, 12:00 pm',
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
            date: '2025-03-02, 12:00 pm',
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
            date: '2025-03-03, 12:00 pm',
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
            date: '2025-03-04, 12:00 pm',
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
            date: '2025-03-05, 12:00 pm',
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
            date: '2025-03-06, 12:00 pm',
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
            date: '2025-03-07, 12:00 pm',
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
            date: '2025-03-08, 12:00 pm',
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
            date: '2025-03-09, 12:00 pm',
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
            date: '2025-03-10, 12:00 pm',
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
            date: '2025-03-11, 12:00 pm',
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
            date: '2025-03-12, 12:00 pm',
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
            date: '2025-03-13, 12:00 pm',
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
            date: '2025-03-14, 12:00 pm',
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
            date: '2025-03-15, 12:00 pm',
            transactionHistory: 205,
            invoicesPaid: 255,
            refundsAdjustments: 60,
            insuranceClaims: 95,
            electronicPayments: 345,
        },
    ];

    // Status Badge component with pochandoff styling
    const StatusBadge = ({ status }) => {
        if (!status) return null;
        const styles = {
            Active: 'bg-lime-400 text-green-700',
            Inactive: 'bg-yellow-400 text-yellow-700',
        };
        return (
            <span className={`px-2 py-1 text-[12px] font-medium rounded-[2px] ${styles[status]}`}>
                {status}
            </span>
        );
    };

    StatusBadge.propTypes = {
        status: PropTypes.string.isRequired,
    };

    const [searchTerm, setSearchTerm] = useState('');
    const [selectedRole, setSelectedRole] = useState('All');
    const [selectedStatus, setSelectedStatus] = useState('All');
    const [filteredUsers, setFilteredUsers] = useState(USERS);

    const allRoles = ['All', ...new Set(USERS.map(user => user.role))];
    const allStatuses = ['All', ...new Set(USERS.map(user => user.status))];

    const resetFilters = () => {
        setSearchTerm('');
        setSelectedRole('All');
        setSelectedStatus('All');
    };

    useEffect(() => {
        let tempData = [...USERS];
        if (selectedRole !== 'All') {
            tempData = tempData.filter(user => user.role === selectedRole);
        }
        if (selectedStatus !== 'All') {
            tempData = tempData.filter(user => user.status === selectedStatus);
        }
        if (searchTerm) {
            const lowercasedQuery = searchTerm.toLowerCase();
            tempData = tempData.filter(user =>
                Object.values(user)
                    .filter(value => typeof value === 'string' || typeof value === 'number')
                    .some(field => String(field).toLowerCase().includes(lowercasedQuery))
            );
        }
        setFilteredUsers(tempData);
    }, [searchTerm, selectedRole, selectedStatus]);

    return (
        <div className="flex flex-col items-center p-2">
            {/* Header with Filters */}
            <div className="w-full border-2 border-black flex flex-col md:flex-row items-stretch md:items-center justify-between p-2 mb-6 background-color">
                <div className="flex flex-wrap gap-4 items-center mb-4 md:mb-0">
                    {/* Search Input */}
                    <div>
                        <label className="text-[12px] font-medium text-black block">Search</label>
                        <div className="relative">
                            <input
                                type="text"
                                placeholder="Search all..."
                                className="retro-input pl-8 w-35 text-[12px]"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                            <MagnifyingGlassIcon className="absolute left-2 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500" />
                        </div>
                    </div>
                    {/* Role Filter */}
                    <div>
                        <label className="text-[12px] font-medium text-black block">Role</label>
                        <select
                            className="retro-input w-35 text-[12px]"
                            value={selectedRole}
                            onChange={(e) => setSelectedRole(e.target.value)}>
                            {allRoles.map((role) => (<option value={role} key={role}>{role}</option>))}
                        </select>
                    </div>
                    {/* Status Filter */}
                    <div>
                        <label className="text-[12px] font-medium text-black block">Status</label>
                        <select
                            className="retro-input w-35 text-[12px]"
                            value={selectedStatus}
                            onChange={(e) => setSelectedStatus(e.target.value)}>
                            {allStatuses.map((status) => (<option value={status} key={status}>{status}</option>))}
                        </select>
                    </div>
                </div>
                <div className="flex flex-row gap-4 items-center mt-4 md:mt-0">
                    <button className="flex items-center retro-btn text-[12px]" onClick={resetFilters}>
                        <ArrowPathIcon className="h-4 w-4 mr-1" />
                        Reset
                    </button>
                </div>
            </div>
            {/* Transactions Table */}
            <div className="w-full background-color overflow-auto max-h-[62vh] border border-black">
                <table className="w-full table-auto border-collapse">
                    <thead className="table-background-color">
                        <tr className="text-left text-xs font-medium uppercase tracking-wider text-black">
                            <th className="px-2 py-1 border-b border-black">User</th>
                            <th className="px-2 py-1 border-b border-black">Role</th>
                            <th className="px-2 py-1 border-b border-black">Status</th>
                            <th className="px-2 py-1 border-b border-black">Date</th>
                            <th className="px-2 py-1 border-b border-black">History</th>
                            <th className="px-2 py-1 border-b border-black">Invoices Paid</th>
                            <th className="px-2 py-1 border-b border-black">Refunds</th>
                            <th className="px-2 py-1 border-b border-black">Insurance Claims</th>
                            <th className="px-2 py-1 border-b border-black">E-Payments</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-black">
                        {filteredUsers.length > 0 ? (
                            filteredUsers.map((user, index) => (
                                <tr key={index} className="transition-colors">
                                    <td className="px-2 py-1 whitespace-nowrap">
                                        <div className="flex items-center gap-2">
                                            <div className={`w-5 h-5 ${user.iconColor} rounded-full flex items-center justify-center text-white`}>
                                                <UserIcon className="h-3 w-3" />
                                            </div>
                                            <div className="flex flex-col">
                                                <span className="font-medium text-black text-[14px]">{user.name}</span>
                                                <span className="text-[12px] text-gray-700">{user.email}</span>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-2 py-1 text-black text-[14px]">{user.role}</td>
                                    <td className="px-2 py-1 whitespace-nowrap">
                                        <StatusBadge status={user.status} />
                                    </td>
                                    <td className="px-2 py-1 text-black text-[14px]">{user.date}</td>
                                    <td className="px-2 py-1 text-black text-[14px]">${user.transactionHistory}</td>
                                    <td className="px-2 py-1 text-black text-[14px]">${user.invoicesPaid}</td>
                                    <td className="px-2 py-1 text-black text-[14px]">${user.refundsAdjustments}</td>
                                    <td className="px-2 py-1 text-black text-[14px]">${user.insuranceClaims}</td>
                                    <td className="px-2 py-1 text-black text-[14px]">${user.electronicPayments}</td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="9" className="py-10 text-center text-gray-500 text-sm">
                                    No transactions found.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default Transactions;