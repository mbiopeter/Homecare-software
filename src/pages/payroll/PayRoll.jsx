import React, { useState } from 'react';
import SearchIcon from '@mui/icons-material/Search';
import { useNavigate } from 'react-router-dom';

const payrollData = [
    {
        id:1,
        firstName: 'John',
        lastName: 'Doe',
        hourlyRate: '$25.00/hr',
        paymentMethod: 'Direct Deposit',
        bankDetails: 'Chase Bank - ****1234',
        taxId: 'XXX-XX-1234',
        overtimeRate: '$37.50/hr',
        paymentFrequency: 'Biweekly',
    },
    {
        id:2,
        firstName: 'Jane',
        lastName: 'Smith',
        hourlyRate: '$30.00/hr',
        paymentMethod: 'Check',
        bankDetails: 'Bank of America - ****5678',
        taxId: 'XXX-XX-5678',
        overtimeRate: '$45.00/hr',
        paymentFrequency: 'Monthly',
    },
    {
        id:3,
        firstName: 'Emily',
        lastName: 'Johnson',
        hourlyRate: '$28.00/hr',
        paymentMethod: 'Direct Deposit',
        bankDetails: 'Wells Fargo - ****9876',
        taxId: 'XXX-XX-9876',
        overtimeRate: '$42.00/hr',
        paymentFrequency: 'Weekly',
    },

];

const BillingTab = ({handleSingleBill}) => {
    const [searchTerm, setSearchTerm] = useState('');

    const filteredData = payrollData.filter((client) =>
        Object.values(client).some((value) =>
            value?.toString().toLowerCase().includes(searchTerm.toLowerCase())
        )
    );

    return(
        <div className="p-6">

            {/* Search bar */}
            <div className='flex flex-row justify-between items-center'>
                <span className='text-[18px] text-gray-700 font-bold'>Clients Billing</span>
                <div className="relative mb-5 w-full max-w-md rounded-[30px]">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <SearchIcon className="text-gray-400" />
                    </div>
                    <input
                        type="text"
                        placeholder="Search by any field..."
                        className="pl-10 pr-4 py-2 w-full border border-gray-300 rounded-full shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}/>
                </div>
            </div>

            {/* Scrollable table with sticky header */}
            <div className="overflow-x-auto max-h-[500px] overflow-y-auto rounded-lg shadow-lg border border-gray-200">
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50 sticky top-0 z-10">
                        <tr>
                            <th className="px-4 py-2 text-left text-sm font-medium text-gray-700 bg-gray-50">First Name</th>
                            <th className="px-4 py-2 text-left text-sm font-medium text-gray-700 bg-gray-50">Last Name</th>
                            <th className="px-4 py-2 text-left text-sm font-medium text-gray-700 bg-gray-50">Hourly Rate/Salary</th>
                            <th className="px-4 py-2 text-left text-sm font-medium text-gray-700 bg-gray-50">Payment Method</th>
                            <th className="px-4 py-2 text-left text-sm font-medium text-gray-700 bg-gray-50">Bank Details</th>
                            <th className="px-4 py-2 text-left text-sm font-medium text-gray-700 bg-gray-50">Tax ID/SSN</th>
                            <th className="px-4 py-2 text-left text-sm font-medium text-gray-700 bg-gray-50">Overtime Pay Rate</th>
                            <th className="px-4 py-2 text-left text-sm font-medium text-gray-700 bg-gray-50">Payment Frequency</th>
                            <th className="px-4 py-2 text-left text-sm font-medium text-gray-700 bg-gray-50">Action</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 bg-white">
                        {filteredData.map((client, index) => (
                            <tr key={index}>
                                <td className="px-4 py-3 text-sm text-gray-800">{client.firstName}</td>
                                <td className="px-4 py-3 text-sm text-gray-800">{client.lastName}</td>
                                <td className="px-4 py-3 text-sm text-gray-800">{client.hourlyRate}</td>
                                <td className="px-4 py-3 text-sm text-gray-800">{client.paymentMethod}</td>
                                <td className="px-4 py-3 text-sm text-gray-800">{client.bankDetails}</td>
                                <td className="px-4 py-3 text-sm text-gray-800">{client.taxId}</td>
                                <td className="px-4 py-3 text-sm text-gray-800">{client.overtimeRate}</td>
                                <td className="px-4 py-3 text-sm text-gray-800">{client.paymentFrequency}</td>
                                <td onClick={() => handleSingleBill(client)} className="px-4 py-3 text-sm text-blue-700 cursor-pointer hover:underline">Start Billing</td>
                            </tr>
                            ))}
                            {filteredData.length === 0 && (
                            <tr>
                                <td colSpan="8" className="text-center px-4 py-4 text-gray-500">
                                No results found.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    )
}

const PayRoll = () => {
    const[active, setActive] = useState('billing');
    const navigate = useNavigate();
    const handleSingleBill = (client) => {
        navigate(`/billing/${client.id}`);
    }


    return (
        <div>
            <BillingTab handleSingleBill={handleSingleBill} />
        </div>
    );
};

export default PayRoll;
