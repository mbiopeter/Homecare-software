import React, { useState } from 'react';
import { RetroModal } from '../../components/RetroModal';
import { ToastModal } from '../../components/ToastModal';
import axios from 'axios';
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
    {
        type: 'PTO',
        days: 14,
        color: 'text-indigo-600',
        bgColor: 'bg-[rgba(79,70,229,0.2)]'
    },
    {
        type: 'Sick',
        days: 6,
        color: 'text-green-600',
        bgColor: 'bg-[rgba(22,163,74,0.2)]'
    },
    {
        type: 'Floating',
        days: 2,
        color: 'text-yellow-600',
        bgColor: 'bg-[rgba(202,138,4,0.2)]'
    },
];

const initialFormState = {
    type: 'PTO',
    from: '',
    to: '',
    reason: '',
};

const BalanceCard = ({ type, days, color, bgColor }) => (
    <div className={`shadow-sm ${bgColor} p-2 text-start border border-t-4 ${color}`}>
        <p className="text-sm font-medium text-gray-500 mb-1">{type}</p>
        <p className={`text-2xl font-bold ${color}`}>{days} days</p>
    </div>
);

const RequestRow = ({ id, from, to, reason, status, onClick }) => {
    let statusClasses = "";

    if (status === "Approved") {
        statusClasses = "bg-green-100 text-green-700 border-green-400";
    } else if (status === "Pending") {
        statusClasses = "bg-yellow-100 text-yellow-700 border-yellow-400";
    }

    return (
        <tr
            className="border-b hover:bg-gray-50 cursor-pointer w-full table-fixed"
            onClick={onClick}>
            {/* Date Range */}
            <td className="px-3 py-2 text-gray-700 font-medium whitespace-nowrap w-1/4">
                {from} — {to}
            </td>

            {/* Status */}
            <td className="px-3 py-2 w-1/6">
                <span
                    className={`text-xs font-semibold px-3 py-1 rounded-full border whitespace-nowrap ${statusClasses}`}
                >
                    {status}
                </span>
            </td>

            {/* Reason */}
            <td className="px-3 py-2 text-gray-900 text-sm italic truncate w-1/2">
                {reason}
            </td>
        </tr>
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
                    className="w-full retro-input">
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
                    className="w-full retro-input"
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
            <FormField 
                label="Reason" 
                name="reason" 
                value={formData.reason} 
                handleChange={handleChange} 
            />
        </div>
    );
};

const Timeoff = ({activeEmployee, userId}) => {
    const [requests, setRequests] = useState(initialRequests);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [formData, setFormData] = useState(initialFormState);
    const balanceTypes = initialBalances.map(b => b.type);

    const [selectedRequest, setSelectedRequest] = useState(null);
    const [isApproveModalOpen, setIsApproveModalOpen] = useState(false);

    const [showPopUp, setShowPopUp] = useState(false);
    const [popUpTitle, setPopUpTitle] = useState("");
    const [popUpMessage, setPopUpMessage] = useState("");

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

    const [loading, setLoading] = useState(false);
    const handleSave = async () => {
        if (!formData.from || !formData.to || !formData.reason) {
            alert("Please fill in all fields.");
            return;
        }
        setLoading(true);
        try{
            const requestBody ={
                type: formData?.type,
                from: formData?.from,
                to: formData?.to,
                reason: formData?.reason,
                status: 'pending',
                user: {
                    userId
                }
            }
            console.log('requestBody:', JSON.stringify(requestBody, null, 4));
            const response = await axios.post('https://api.clockincare.com/RequestTimeOff', requestBody, {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem('token')}`
                }
            });

            if(response){
                const newRequest = {
                    id: Date.now(),
                    ...formData,
                    status: 'Pending',
                };
                console.error("response:", response);
                setPopUpTitle("Time Off");
                setPopUpMessage("Time Off requested successfully!.");
                setShowPopUp(true);
                setRequests(prev => [newRequest, ...prev]); 
                closeModal();                
            }
        }catch(error){
            console.error("Skill save error:", error);
            setPopUpTitle("Time Off");
            setPopUpMessage("Unable to equest time off at the moment.");
            setShowPopUp(true);
        }finally{
            setLoading(false);
        }


    };

    return (
        <>
            {showPopUp && (
                <ToastModal
                    title={popUpTitle}
                    loading={loading}
                    message={popUpMessage}
                    onClose={() => setShowPopUp(false)}
                />
            )}
            <div className="space-y-6">
                
                <div className="bg-white shadow-md border text-black">
                    <div className={`flex ${activeEmployee ? 'back-color text-white': 'background-color text-black'} justify-between items-center border-b p-2`}>
                        <h2 className="text-lg font-bold">Balances</h2>
                        {!activeEmployee &&<button 
                            onClick={openModal}
                            className="retro-btn text-sm">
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
                                bgColor={balance.bgColor} 
                            />
                        ))}
                    </div>
                </div>

                {/* My Requests Section */}
                <div className="bg-white shadow-md border text-black">
                    <div className='back-color p-2 border-b flex items-center justify-between'>
                        <h2 className="text-lg font-bold text-white ">{activeEmployee? 'Requests': 'My Requests'}</h2>
                    </div>
                    
                    <div className="space-y-1">
                        <table className="w-full table-fixed">
                            <tbody>
                                {requests.length > 0 ? (
                                    requests.map(request => (
                                        <>
                                            <RequestRow
                                                key={request.id}
                                                id={request.id}
                                                from={request.from}
                                                to={request.to}
                                                reason={request.reason}
                                                status={request.status}
                                                onClick={() => {
                                                    if (request.status === 'Pending' && activeEmployee) {
                                                        setSelectedRequest(request);
                                                        setIsApproveModalOpen(true);
                                                    }
                                                }}
                                            />
                                        </>
                                    ))
                                ) : (
                                    <p className="text-gray-500 italic">No time off requests found.</p>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Retro Modal for New Request */}
                <RetroModal
                    open={isModalOpen}
                    onClose={closeModal}
                    title="Request Time Off"
                    onSave={handleSave}>
                    <RequestTimeoffModalContent
                        formData={formData}
                        handleChange={handleFormChange}
                        balanceTypes={balanceTypes}
                    />
                </RetroModal>
                <RetroModal
                    open={isApproveModalOpen}
                    onClose={() => setIsApproveModalOpen(false)}
                    title="Approve Request"
                    onSave={() => {
                        setRequests(prev =>
                            prev.map(req =>
                                req.id === selectedRequest.id
                                    ? { ...req, status: 'Approved' }
                                    : req
                            )
                        );
                        setIsApproveModalOpen(false);
                    }}>
                    <div className="p-3 space-y-2">
                        <p><strong>Type:</strong> {selectedRequest?.type}</p>
                        <p><strong>From:</strong> {selectedRequest?.from}</p>
                        <p><strong>To:</strong> {selectedRequest?.to}</p>
                        <p><strong>Reason:</strong> {selectedRequest?.reason}</p>

                        <p className="text-yellow-700 text-sm mt-2">
                            Are you sure you want to approve this request?
                        </p>
                    </div>
                </RetroModal>

            </div>
        </>
    );
}

export default Timeoff;