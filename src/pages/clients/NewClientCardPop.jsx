import React, { useState } from 'react';

const NewClientCardPop = ({ onClose, onSave }) => {
    const [clientData, setClientData] = useState({
        name: '',
        status: '',
        admin: '',
        gender: '',
        phone: '',
        email: '',
        location: '',
        exeStatus: '',
        class: '',
        respParty1: '',
        respParty2: ''
    });

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setClientData(prevData => ({
            ...prevData,
            [name]: value
        }));
    };

    const handleSave = () => {
        // Validate input if needed
        onSave(clientData);
    };

    return (
        // Removed the outer wrapper div since it's now handled by the parent component
        <>
            <div className="bg-gray-100 p-4 border-b border-gray-300 flex items-center">
                <h2 className="text-lg font-semibold text-gray-800">New Client</h2>
            </div>
            <div className="p-[20px]">
                <div className="grid grid-cols-2 gap-[10px]">
                    <div className="flex flex-col">
                        <label className="text-[13px] mb-[5px] text-gray-700">Name</label>
                        <input 
                            type="text"
                            name="name"
                            value={clientData.name}
                            onChange={handleInputChange}
                            className="border-[1px] border-gray-300 rounded-[2px] p-[8px] text-[13px] focus:outline-none focus:border-blue-500"
                            placeholder="Enter client name"
                        />
                    </div>
                    <div className="flex flex-col">
                        <label className="text-[13px] mb-[5px] text-gray-700">Status</label>
                        <select 
                            name="status"
                            value={clientData.status}
                            onChange={handleInputChange}
                            className="border-[1px] border-gray-300 rounded-[2px] p-[8px] text-[13px] focus:outline-none focus:border-blue-500"
                        >
                            <option value="">Select Status</option>
                            <option value="Pending">Pending</option>
                            <option value="Active">Active</option>
                            <option value="Assigned">Assigned</option>
                            <option value="Unassigned">Unassigned</option>
                        </select>
                    </div>
                    <div className="flex flex-col">
                        <label className="text-[13px] mb-[5px] text-gray-700">Administrator</label>
                        <input 
                            type="text" 
                            name="admin"
                            value={clientData.admin}
                            onChange={handleInputChange}
                            className="border-[1px] border-gray-300 rounded-[2px] p-[8px] text-[13px] focus:outline-none focus:border-blue-500"
                            placeholder="Enter administrator"
                        />
                    </div>
                    <div className="flex flex-col">
                        <label className="text-[13px] mb-[5px] text-gray-700">Gender</label>
                        <select 
                            name="gender"
                            value={clientData.gender}
                            onChange={handleInputChange}
                            className="border-[1px] border-gray-300 rounded-[2px] p-[8px] text-[13px] focus:outline-none focus:border-blue-500"
                        >
                            <option value="">Select Gender</option>
                            <option value="Male">Male</option>
                            <option value="Female">Female</option>
                            <option value="Other">Other</option>
                        </select>
                    </div>
                    <div className="flex flex-col">
                        <label className="text-[13px] mb-[5px] text-gray-700">Phone</label>
                        <input 
                            type="text" 
                            name="phone"
                            value={clientData.phone}
                            onChange={handleInputChange}
                            className="border-[1px] border-gray-300 rounded-[2px] p-[8px] text-[13px] focus:outline-none focus:border-blue-500"
                            placeholder="Enter phone number"
                        />
                    </div>
                    <div className="flex flex-col">
                        <label className="text-[13px] mb-[5px] text-gray-700">Email</label>
                        <input 
                            type="email" 
                            name="email"
                            value={clientData.email}
                            onChange={handleInputChange}
                            className="border-[1px] border-gray-300 rounded-[2px] p-[8px] text-[13px] focus:outline-none focus:border-blue-500"
                            placeholder="Enter email address"
                        />
                    </div>
                    <div className="flex flex-col col-span-2">
                        <label className="text-[13px] mb-[5px] text-gray-700">Location</label>
                        <input 
                            type="text" 
                            name="location"
                            value={clientData.location}
                            onChange={handleInputChange}
                            className="border-[1px] border-gray-300 rounded-[2px] p-[8px] text-[13px] focus:outline-none focus:border-blue-500"
                            placeholder="Enter client location"
                        />
                    </div>
                    <div className="flex flex-col">
                        <label className="text-[13px] mb-[5px] text-gray-700">Execution Status</label>
                        <select 
                            name="exeStatus"
                            value={clientData.exeStatus}
                            onChange={handleInputChange}
                            className="border-[1px] border-gray-300 rounded-[2px] p-[8px] text-[13px] focus:outline-none focus:border-blue-500"
                        >
                            <option value="">Select Execution Status</option>
                            <option value="Pending">Pending</option>
                            <option value="In Progress">In Progress</option>
                            <option value="Completed">Completed</option>
                        </select>
                    </div>
                    <div className="flex flex-col">
                        <label className="text-[13px] mb-[5px] text-gray-700">Class</label>
                        <select 
                            name="class"
                            value={clientData.class}
                            onChange={handleInputChange}
                            className="border-[1px] border-gray-300 rounded-[2px] p-[8px] text-[13px] focus:outline-none focus:border-blue-500"
                        >
                            <option value="">Select Class</option>
                            <option value="A">A</option>
                            <option value="B">B</option>
                            <option value="C">C</option>
                        </select>
                    </div>
                    <div className="flex flex-col">
                        <label className="text-[13px] mb-[5px] text-gray-700">Responsible Party 1</label>
                        <input 
                            type="text" 
                            name="respParty1"
                            value={clientData.respParty1}
                            onChange={handleInputChange}
                            className="border-[1px] border-gray-300 rounded-[2px] p-[8px] text-[13px] focus:outline-none focus:border-blue-500"
                            placeholder="Enter responsible party 1"
                        />
                    </div>
                    <div className="flex flex-col">
                        <label className="text-[13px] mb-[5px] text-gray-700">Responsible Party 2</label>
                        <input 
                            type="text" 
                            name="respParty2"
                            value={clientData.respParty2}
                            onChange={handleInputChange}
                            className="border-[1px] border-gray-300 rounded-[2px] p-[8px] text-[13px] focus:outline-none focus:border-blue-500"
                            placeholder="Enter responsible party 2"
                        />
                    </div>
                </div>
                <div className="flex justify-end mt-[20px] gap-[10px]">
                    <button 
                        onClick={onClose}
                        className="bg-gray-200 text-[12px] rounded-[2px] font-[500] w-[100px] text-gray-700 cursor-pointer px-[6px] py-[5px] shadow-md hover:bg-gray-300"
                    >
                        Cancel
                    </button>
                    <button 
                        onClick={handleSave}
                        className="bg-blue-500 text-[12px] rounded-[2px] font-[500] w-[100px] text-white cursor-pointer px-[6px] py-[5px] shadow-md hover:bg-blue-600"
                    >
                        Save Client
                    </button>
                </div>
            </div>
        </>
    );
};

export default NewClientCardPop;
