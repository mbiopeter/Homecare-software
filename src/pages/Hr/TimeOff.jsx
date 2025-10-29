import React, { useState } from 'react';

const requestData = [
    { 
        id: 1, 
        name: "Jordan Mboya", 
        employeeId: "EMP-2048-73",
        type: "PTO", 
        dates: "2025-11-22 — 2025-11-25", 
        status: "Approved", 
        avatar: "https://placehold.co/40x40/93c5fd/000000?text=JM"
    },
    { 
        id: 2, 
        name: "Ava Nguyen", 
        employeeId: "EMP-2051-12",
        type: "Sick", 
        dates: "2025-10-05", 
        status: "Approved", 
        avatar: "https://placehold.co/40x40/fca5a5/000000?text=AN"
    },
    { 
        id: 3, 
        name: "Ben Clark", 
        employeeId: "EMP-2060-45",
        type: "PTO", 
        dates: "2025-12-01 — 2025-12-05", 
        status: "Pending", 
        avatar: "https://placehold.co/40x40/a78bfa/000000?text=BC"
    },
];
const RequestRow = ({ request, onAction }) => {
    // Determine status badge class
    const statusClass = {
        'Approved': 'bg-green-100 text-green-700',
        'Pending': 'bg-yellow-100 text-yellow-700',
        'Rejected': 'bg-red-100 text-red-700'
    }[request.status] || 'bg-gray-100 text-gray-700';

    return (
        <div className="grid grid-cols-6 py-3 px-2 items-center border-b last:border-b-0 text-sm">
            
            <div className="flex items-center gap-3">
                <img src={request.avatar} alt={request.name} className="w-10 h-10 rounded-full object-cover" />
                <div>
                    <p className="font-semibold text-gray-800">{request.name}</p>
                    <p className="text-xs text-gray-500">{request.employeeId}</p>
                </div>
            </div>
            <div className="text-gray-600">{request.type}</div>
            <div className="text-gray-600">{request.dates}</div>
            <div>
                <span className={`px-2 py-0.5 rounded-sm text-xs font-medium ${statusClass}`}>
                    {request.status}
                </span>
            </div>
            
            {/* Action (Col 5) - Spanning 2 columns for space */}
            <div className="col-span-2 flex gap-2">
                <button 
                    onClick={() => onAction(request.id, 'Approved')}
                    className="px-3 py-1 text-xs text-white bg-green-600 rounded-sm hover:bg-green-700 transition duration-150 font-medium disabled:opacity-50"
                    disabled={request.status !== 'Pending'}>
                    Approve
                </button>
                <button 
                    onClick={() => onAction(request.id, 'Rejected')}
                    className="px-3 py-1 text-xs text-red-600 border border-red-300 rounded-sm hover:bg-red-50 transition duration-150 font-medium disabled:opacity-50"
                    disabled={request.status !== 'Pending'}>
                    Reject
                </button>
            </div>
        </div>
    );
};
const TimeOff = () => {
    const [requests, setRequests] = useState(requestData);
    const [statusFilter, setStatusFilter] = useState('All');

    const handleAction = (id, newStatus) => {
        setRequests(prev => 
            prev.map(req => 
                req.id === id ? { ...req, status: newStatus } : req
            )
        );
        console.log(`Request ${id} set to ${newStatus}`);
    };

    const handleBulkApprove = () => {
        setRequests(prev => 
            prev.map(req => 
                req.status === 'Pending' ? { ...req, status: 'Approved' } : req
            )
        );
        alert("All pending requests have been approved!");
    };

    const filteredRequests = requests.filter(request => 
        statusFilter === 'All' || request.status === statusFilter
    );

    return (
        <div className="background-color border text-black">
            
            {/* Header: Title, Filter, and Bulk Action */}
            <div className="flex justify-between border-b table-background-color items-center mb-6 p-2">
                <h2 className="text-[18px] font-bold text-gray-800">Time Off Requests</h2>
                
                <div className="flex gap-3 items-center">
                    {/* Status Filter Dropdown */}
                    <select
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                        className="retro-input">
                        <option value="All">All</option>
                        <option value="Pending">Pending</option>
                        <option value="Approved">Approved</option>
                        <option value="Rejected">Rejected</option>
                    </select>

                    {/* Bulk Approve Button */}
                    <button 
                        onClick={handleBulkApprove}
                        className="retro-btn">
                        Bulk Approve
                    </button>
                </div>
            </div>

            {/* Requests Table */}
            <div>
                {/* Table Header */}
                <div className="grid grid-cols-6 pb-2 p-2 border-b-1 text-sm font-semibold text-gray-500">
                    <div>Employee</div>
                    <div>Type</div>
                    <div>Dates</div>
                    <div>Status</div>
                    <div className="col-span-2">Action</div>
                </div>

                {/* Table Rows */}
                <div className="mt-2 space-y-1">
                    {filteredRequests.length > 0 ? (
                        filteredRequests.map(request => (
                            <RequestRow 
                                key={request.id} 
                                request={request} 
                                onAction={handleAction}
                            />
                        ))
                    ) : (
                        <p className="text-center py-8 text-gray-500 italic">No time off requests match your filter criteria.</p>
                    )}
                </div>
            </div>

        </div>
    );
}

export default TimeOff;