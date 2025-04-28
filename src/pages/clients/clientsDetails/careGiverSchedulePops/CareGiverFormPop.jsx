import React, { useState } from 'react';

const CaregiverForm = ({ onClose }) => {
    const [selectedCaregiver, setSelectedCaregiver] = useState('');
    
    return (
        <div className="bg-white p-6 w-full max-w-5xl">
            <h2 className="text-xl font-semibold text-gray-800 mb-4 text-[16px]">Add Caregiver to Client</h2>
            
            <div className="space-y-4">
                <div>
                    <label className="block text-gray-700 text-[13px]">Select Caregiver</label>
                    <select 
                        className="w-full p-2 border text-[13px] border-gray-300 drop-shadow-sm rounded outline-none"
                        value={selectedCaregiver}
                        onChange={(e) => setSelectedCaregiver(e.target.value)}
                    >
                        <option value="">Select a caregiver</option>
                        <option value="1">Ferrell, Will</option>
                        <option value="2">Johnson, Sarah</option>
                        <option value="3">Smith, Michael</option>
                        <option value="4">Garcia, Maria</option>
                        <option value="5">Chen, David</option>
                    </select>
                </div>
                
                {selectedCaregiver && (
                    <div className="grid grid-cols-2 gap-6 mt-4">
                        {/* Left Column */}
                        <div className="space-y-4">
                            <div>
                                <label className="block text-gray-700 text-[13px]">Service Type</label>
                                <select className="w-full p-2 border text-[13px] border-gray-300 drop-shadow-sm rounded outline-none">
                                    <option>Personal Care</option>
                                    <option>Companion Care</option>
                                    <option>Skilled Nursing</option>
                                    <option>Physical Therapy</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-gray-700 text-[13px]">Start Date</label>
                                <input type="date" className="w-full p-2 border text-[13px] border-gray-300 drop-shadow-sm rounded outline-none" />
                            </div>
                            <div>
                                <label className="block text-gray-700 text-[13px]">End Date</label>
                                <input type="date" className="w-full p-2 border text-[13px] border-gray-300 drop-shadow-sm rounded outline-none" />
                                <div className="mt-2 flex items-center">
                                    <input type="checkbox" id="noEndDate" className="w-4 h-4" defaultChecked />
                                    <label htmlFor="noEndDate" className="text-gray-700 ml-2 text-[13px]">No end date</label>
                                </div>
                            </div>
                        </div>
                        
                        {/* Right Column */}
                        <div className="space-y-4">
                            <div>
                                <label className="block text-gray-700 text-[13px]">Visit Frequency</label>
                                <select className="w-full p-2 border text-[13px] border-gray-300 drop-shadow-sm rounded outline-none">
                                    <option>Daily</option>
                                    <option>Weekly</option>
                                    <option>Bi-weekly</option>
                                    <option>Monthly</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-gray-700 text-[13px]">Visit Duration</label>
                                <select className="w-full p-2 border text-[13px] border-gray-300 drop-shadow-sm rounded outline-none">
                                    <option>1 hour</option>
                                    <option>2 hours</option>
                                    <option>4 hours</option>
                                    <option>8 hours</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-gray-700 text-[13px]">Notes</label>
                                <textarea className="w-full text-[13px] p-2 border border-gray-300 drop-shadow-sm rounded outline-none" rows="3" placeholder="Additional notes about this assignment"></textarea>
                            </div>
                        </div>
                    </div>
                )}
            </div>
            
            <div className="mt-6 flex justify-end mx-2">
                <button 
                    className="px-6 py-2 bg-gray-300 text-gray-700 rounded hover:bg-gray-400 text-[16px] mr-2"
                    onClick={onClose}
                >
                    Cancel
                </button>
                <button 
                    className="px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 text-[16px]" 
                    disabled={!selectedCaregiver}
                >
                    Assign Caregiver
                </button>
            </div>
        </div>
    );
};

export default CaregiverForm;
