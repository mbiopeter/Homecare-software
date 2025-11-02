import React, { useState } from 'react';
import { RetroModal } from '../../components/RetroModal';
const initialRequests = [
    { 
        id: 1, 
        type: 'PTO', 
        from: '2025-11-22', 
        to: '2025-11-25', 
        reason: 'Thanksgiving', 
        status: 'Pending' 
    },
    { 
        id: 2, 
        type: 'PTO', 
        from: '2025-08-21', 
        to: '2025-08-25', 
        reason: 'Family trip', 
        status: 'Approved' 
    },
];

const initialBalances = [
    { type: 'PTO', days: 14, color: 'text-indigo-600' },
    { type: 'Sick', days: 6, color: 'text-green-600' },
    { type: 'Floating', days: 2, color: 'text-yellow-600' },
];

const initialFormState = {
    type: 'PTO',
    from: '',
    to: '',
    reason: '',
};

const BalanceCard = ({ type, days, color }) => (
    <div className="background-color shadow-sm  p-4 text-start border border-t-4">
        <p className="text-sm font-medium text-gray-500 mb-1">{type}</p>
        <p className={`text-2xl font-bold ${color}`}>{days} days</p>
    </div>
);

const RequestRow = ({ from, to, reason, status }) => {
    
    let statusClasses = '';
    if (status === 'Approved') {
        statusClasses = 'bg-green-100 text-green-700 border-green-400';
    } else if (status === 'Pending') {
        statusClasses = 'bg-yellow-100 text-yellow-700 border-yellow-400';
    }

    return (
        <div className="flex justify-between items-center p-2 border-b  last:border-b-0">
            <span className="text-gray-700 font-medium w-1/3">{from} — {to}</span>
            <span 
                className={`text-xs font-semibold px-3 py-1 rounded-full border ${statusClasses}`}>
                {status}
            </span>
            <span className="text-gray-900 text-sm italic">{reason}</span>
        </div>
    );
};

const RequestTimeoffModalContent = ({ formData, handleChange, balanceTypes }) => {
    const FormField = ({ label, name, type = "text", value, options }) => (
        <div className="flex flex-col mb-4">
            <label htmlFor={name} className="text-sm font-medium text-gray-700 mb-1">
                {label}
            </label>
            {type === 'select' ? (
                <select
                    id={name}
                    name={name}
                    value={value}
                    onChange={handleChange}
                    className="p-2 border border-gray-400 bg-white shadow-inner focus:outline-none focus:border-blue-500 transition duration-150">
                    {options.map(opt => (
                        <option key={opt} value={opt}>{opt}</option>
                    ))}
                </select>
            ) : (
                <input
                    type={type}
                    id={name}
                    name={name}
                    value={value}
                    onChange={handleChange}
                    className="p-2 border border-gray-400 bg-white shadow-inner focus:outline-none focus:border-blue-500 transition duration-150"
                />
            )}
        </div>
    );

    return (
        <div className="p-2">
            <FormField 
                label="Type" 
                name="type" 
                value={formData.type} 
                handleChange={handleChange} 
                type="select"
                options={balanceTypes} 
            />
            <div className="flex gap-4">
                <FormField 
                    label="From" 
                    name="from" 
                    value={formData.from} 
                    handleChange={handleChange} 
                    type="date"
                />
                <FormField 
                    label="To" 
                    name="to" 
                    value={formData.to} 
                    handleChange={handleChange} 
                    type="date"
                />
            </div>
            <FormField 
                label="Reason" 
                name="reason" 
                value={formData.reason} 
                handleChange={handleChange} 
            />
        </div>
    );
};

const Timeoff = ({activeEmployee}) => {
    const [requests, setRequests] = useState(initialRequests);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [formData, setFormData] = useState(initialFormState);
    const balanceTypes = initialBalances.map(b => b.type);

    const openModal = () => {
        setFormData(initialFormState);
        setIsModalOpen(true);
    };

    const closeModal = () => {
        setIsModalOpen(false);
    };

    const handleFormChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSave = () => {
        if (!formData.from || !formData.to || !formData.reason) {
            alert("Please fill in all fields.");
            return;
        }

        const newRequest = {
            id: Date.now(),
            ...formData,
            status: 'Pending',
        };

        setRequests(prev => [newRequest, ...prev]); 
        closeModal();
    };

    return (
        <div className="space-y-6">
            
            <div className="table-background-color shadow-md border text-black">
                <div className="flex justify-between items-center border-b p-2">
                    <h2 className="text-xl font-bold text-gray-800 ">Balances</h2>
                    {!activeEmployee &&<button 
                        onClick={openModal}
                        className="retro-btn">
                        Request
                    </button>}
                </div>
                
                {/* Balance Cards Grid */}
                <div className="grid grid-cols-1 p-2 md:grid-cols-3 gap-4">
                    {initialBalances.map(balance => (
                        <BalanceCard 
                            key={balance.type} 
                            type={balance.type} 
                            days={balance.days} 
                            color={balance.color} 
                        />
                    ))}
                </div>
            </div>

            {/* My Requests Section */}
            <div className="background-color shadow-md border text-black">
                <h2 className="text-xl font-bold text-gray-800 p-2 border-b">My Requests</h2>
                <div className="space-y-1">
                    {requests.length > 0 ? (
                        requests.map(request => (
                            <RequestRow 
                                key={request.id}
                                from={request.from}
                                to={request.to}
                                reason={request.reason}
                                status={request.status}
                            />
                        ))
                    ) : (
                        <p className="text-gray-500 italic">No time off requests found.</p>
                    )}
                </div>
            </div>

            {/* Retro Modal for New Request */}
            <RetroModal
                open={isModalOpen}
                onClose={closeModal}
                title="Request Time Off"
                onSave={handleSave}
                // No clear button needed for a simple request form, but could be added
            >
                <RequestTimeoffModalContent
                    formData={formData}
                    handleChange={handleFormChange}
                    balanceTypes={balanceTypes}
                />
            </RetroModal>
        </div>
    );
}

export default Timeoff;