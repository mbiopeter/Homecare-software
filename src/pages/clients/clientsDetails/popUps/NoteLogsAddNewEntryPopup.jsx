import React, { useState } from 'react';
import CloseIcon from '@mui/icons-material/Close'; // Import the Close icon

const AddNewEntryPopup = ({ onClose, onSubmit }) => {
    const [newEntry, setNewEntry] = useState({
        name: "",
        date: new Date().toISOString().split('T')[0],
        dailyLogsText: "",
        supervisorFeedbackText: "",
        clientFeedbackText: "",
        performanceReportsText: ""
    });

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setNewEntry({
            ...newEntry,
            [name]: value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit(newEntry);
        onClose();
    };

    return (
        <>
            <div className="bg-gray-100 p-4 border-b border-gray-300 flex items-center justify-between rounded-t-lg">
                <h2 className="text-lg font-semibold text-gray-800">Add New Entry</h2>
                <button 
                    onClick={onClose}
                    className="text-gray-500 hover:text-gray-700 focus:outline-none"
                    aria-label="Close"
                >
                    <CloseIcon fontSize="small" />
                </button>
            </div>
            <div className="p-[20px] rounded-b-lg" style={{ 
                scrollbarGutter: 'stable',
                overflowY: 'auto',
                maxHeight: 'calc(90vh - 60px)',
            }}>
                <form onSubmit={handleSubmit}>
                    <div className="grid grid-cols-2 gap-[10px]">
                        <div className="flex flex-col">
                            <label className="text-[13px] mb-[5px] text-gray-700" htmlFor="name">
                                Name
                            </label>
                            <input
                                type="text"
                                id="name"
                                name="name"
                                value={newEntry.name}
                                onChange={handleInputChange}
                                className="border-[1px] border-gray-300 rounded-[2px] p-[8px] text-[13px] focus:outline-none focus:border-blue-500"
                                placeholder="Enter name"
                                required
                            />
                        </div>
                        <div className="flex flex-col">
                            <label className="text-[13px] mb-[5px] text-gray-700" htmlFor="date">
                                Date
                            </label>
                            <input
                                type="date"
                                id="date"
                                name="date"
                                value={newEntry.date}
                                onChange={handleInputChange}
                                className="border-[1px] border-gray-300 rounded-[2px] p-[8px] text-[13px] focus:outline-none focus:border-blue-500"
                                required
                            />
                        </div>
                    </div>
                    
                    <div className="flex flex-col mt-[10px]">
                        <label className="text-[13px] mb-[5px] text-gray-700" htmlFor="dailyLogsText">
                            Daily Logs
                        </label>
                        <textarea
                            id="dailyLogsText"
                            name="dailyLogsText"
                            value={newEntry.dailyLogsText}
                            onChange={handleInputChange}
                            rows="3"
                            className="border-[1px] border-gray-300 rounded-[2px] p-[8px] text-[13px] focus:outline-none focus:border-blue-500"
                            placeholder="Enter daily logs..."
                            required
                        />
                    </div>
                    
                    <div className="flex flex-col mt-[10px]">
                        <label className="text-[13px] mb-[5px] text-gray-700" htmlFor="supervisorFeedbackText">
                            Supervisor Feedback
                        </label>
                        <textarea
                            id="supervisorFeedbackText"
                            name="supervisorFeedbackText"
                            value={newEntry.supervisorFeedbackText}
                            onChange={handleInputChange}
                            rows="3"
                            className="border-[1px] border-gray-300 rounded-[2px] p-[8px] text-[13px] focus:outline-none focus:border-blue-500"
                            placeholder="Enter supervisor feedback..."
                            required
                        />
                    </div>
                    
                    <div className="flex flex-col mt-[10px]">
                        <label className="text-[13px] mb-[5px] text-gray-700" htmlFor="clientFeedbackText">
                            Client Feedback
                        </label>
                        <textarea
                            id="clientFeedbackText"
                            name="clientFeedbackText"
                            value={newEntry.clientFeedbackText}
                            onChange={handleInputChange}
                            rows="3"
                            className="border-[1px] border-gray-300 rounded-[2px] p-[8px] text-[13px] focus:outline-none focus:border-blue-500"
                            placeholder="Enter client feedback..."
                            required
                        />
                    </div>
                    
                    <div className="flex flex-col mt-[10px]">
                        <label className="text-[13px] mb-[5px] text-gray-700" htmlFor="performanceReportsText">
                            Performance Reports
                        </label>
                        <textarea
                            id="performanceReportsText"
                            name="performanceReportsText"
                            value={newEntry.performanceReportsText}
                            onChange={handleInputChange}
                            rows="3"
                            className="border-[1px] border-gray-300 rounded-[2px] p-[8px] text-[13px] focus:outline-none focus:border-blue-500"
                            placeholder="Enter performance reports..."
                            required
                        />
                    </div>
                    
                    <div className="flex justify-end mt-[20px] gap-[10px]">
                        <button
                            type="button"
                            onClick={onClose}
                            className="bg-gray-200 text-[12px] rounded-[2px] font-[500] w-[100px] text-gray-700 cursor-pointer px-[6px] py-[5px] shadow-md hover:bg-gray-300"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="bg-blue-500 text-[12px] rounded-[2px] font-[500] w-[100px] text-white cursor-pointer px-[6px] py-[5px] shadow-md hover:bg-blue-600"
                        >
                            Save
                        </button>
                    </div>
                </form>
            </div>
        </>
    );
};

export default AddNewEntryPopup;