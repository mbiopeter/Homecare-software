import React from 'react';

const SchedulingPage = () => {
    const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    const authorizations =[
        { code: "AASK 3", desc: "AASK 3 Child", start: "11/24/2021", end: "11/23/2022", time: "30 hours 0 minutes / Month" },
        { code: "AASK 2", desc: "AASK 2 Child", start: "11/24/2021", end: "11/23/2022", time: "30 hours 0 minutes / Month" },
        { code: "AASK 1", desc: "AASK 1 Child", start: "11/24/2021", end: "11/23/2022", time: "30 hours 0 minutes / Month" },
    ];

    return (
        <div className="min-h-screen flex justify-center items-center bg-white p-6">
            <div className="w-full max-w-5xl bg-white shadow-lg rounded-sm p-6 border border-gray-300">
                <h2 className="text-xl font-semibold text-gray-800 mb-4 text-[16px]" >Schedule Setup</h2>
                
                <div className="grid grid-cols-2 gap-6">
                    {/* Left Column */} 
                    <div className="space-y-4">
                        <div>
                            <label className="block text-gray-700 text-[13px]">Schedule Name</label>
                            <input type="text" className="w-full text-[13px] p-2 border border-gray-300 drop-shadow-sm rounded outline-none" placeholder="Cash, Johnny" />
                        </div>
                        <div>
                            <label className="block text-gray-700 text-[13px]">Visit Type</label>
                            <select className="w-full p-2 border text-[13px] border-gray-300 drop-shadow-sm rounded outline-none">
                                <option>Hourly</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-gray-700 text-[13px]">Service</label>
                            <select className="w-full p-2 border text-[13px] border-gray-300 drop-shadow-sm rounded outline-none">
                                <option>Select Hourly Plan</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-gray-700 text-[13px]">Caregiver</label>
                            <div className="flex items-center gap-2">
                                <select className="w-full p-2 border text-[13px] border-gray-300 drop-shadow-sm rounded outline-none">
                                    <option>Ferrell, Will</option>
                                </select>
                                <button className="bg-blue-600 text-white px-4 py-1 rounded text-[16px]">RECOMMEND</button>
                            </div>
                        </div>
                        <div className="flex items-center gap-4">
                            <input type="checkbox" id="doNotBill" className="w-4 h-4" />
                            <label htmlFor="doNotBill" className="text-gray-700 text-[13px]">Do Not Bill</label>
                            <input type="checkbox" id="doNotPay" className="w-4 h-4" />
                            <label htmlFor="doNotPay" className="text-gray-700 text-[13px]">Do Not Pay</label>
                        </div>
                        <div>
                            <label className="block text-gray-700 text-[13px]">Mileage</label>
                            <input type="text" className="w-full p-2 border border-gray-300 drop-shadow-sm rounded outline-none" />
                        </div>
                        <div className="flex items-center gap-2">
                            <input type="checkbox" id="inheritADLs" className="w-4 h-4 " />
                            <label htmlFor="inheritADLs" className="text-gray-700 text-[13px]">Inherit ADLs from client</label>
                        </div>
                    </div>
                    
                    {/* Right Column */}
                    <div className="space-y-4">
                        <div>
                            <label className="block text-gray-700 text-[13px]">Days</label>
                            <div className="grid grid-cols-4 gap-2">
                                {days.map(day => (
                                    <div key={day} className="flex items-center gap-1">
                                        <input type="checkbox" id={day} className="w-4 h-4" />
                                        <label htmlFor={day} className="text-gray-700 text-[13px]">{day}</label>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div>
                            <label className="block text-gray-700 text-[13px]">Starting Date</label>
                            <input type="date" className="w-full p-2 border text-[13px] border-gray-300 drop-shadow-sm rounded outline-none " value="2022-02-08" />
                        </div>
                        <div>
                            <label className="block text-gray-700 text-[13px]">Ending Date</label>
                            <input type="date" className="w-full p-2 border border-gray-300 drop-shadow-sm rounded text-[13px]" disabled />
                            <div className="mt-2 flex items-center">
                                <input type="checkbox" id="noEndDate" className="w-4 h-4" defaultChecked />
                                <label htmlFor="noEndDate" className="text-gray-700 ml-2 text-[13px]">No end date</label>
                            </div>
                        </div>
                        <div>
                            <label className="block text-gray-700 text-[13px]">Start Time</label>
                            <select className="w-full p-2 border border-gray-300 text-[13px] drop-shadow-sm rounded outline-none">
                                <option>Select Time</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-gray-700 text-[13px]">End Time</label>
                            <select className="w-full p-2 border border-gray-300 text-[13px] drop-shadow-sm rounded outline-none">
                                <option>Select Time</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-gray-700 text-[13px]">Frequency</label>
                            <select className="w-full p-2 border border-gray-300 text-[13px] drop-shadow-sm rounded outline-none">
                                <option>Weekly frequency, En...</option>
                            </select>
                        </div>
                    </div>
                </div>
                
                {/* Authorization Table */}
                <div className="w-3/4 mt-6 border border-gray-300 rounded bg-blue-600 text-white">
                    <div className="p-3 font-semibold text-[13px]">Authorizations 3</div>
                    <div className="bg-white text-gray-700 p-3 rounded-b">
                        <table className="w-full border-collapse">
                            <thead>
                                <tr className="border-b">
                                    <th className="p-2 text-left text-[13px]">CODE</th>
                                    <th className="p-2 text-left text-[13px]">DESCRIPTION</th>
                                    <th className="p-2 text-left text-[13px]">START</th>
                                    <th className="p-2 text-left text-[13px]">END</th>
                                    <th className="p-2 text-left text-[13px]">MAX TIME ALLOWED</th>
                                </tr>
                            </thead>
                            <tbody>
                                {authorizations.map(row => (
                                    <tr key={row.code} className="border-b">
                                        <td className="p-2 text-[13px]">{row.code}</td>
                                        <td className="p-2 text-[13px]">{row.desc}</td>
                                        <td className="p-2 text-[13px]">{row.start}</td>
                                        <td className="p-2 text-[13px]">{row.end}</td>
                                        <td className="p-2 text-[13px]">{row.time}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
                
                <div className="w-3/4 mt-6 flex justify-end">
                    <button className="px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 text-[16px]">Save Schedule</button>
                </div>
            </div>
        </div>
    );
};

export default SchedulingPage;