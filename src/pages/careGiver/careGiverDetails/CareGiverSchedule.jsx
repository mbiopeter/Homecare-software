import React, { useState } from 'react';
import CustomeTable from '../../../components/CustomeTable/CustomeTable';

const CareGiverSchedule = () => {
  // State for active tab (Daily, Weekly, Monthly)
  const [activeTab, setActiveTab] = useState("Daily");

  // Dummy data for testing
  const dummySchedules = [
    {
      id: 1,
      type: "Daily",
      caregivers: ["Maria Johnson", "Robert Lee"],
      timeSlot: "Morning",
      purpose: "Medication",
      recurring: true,
      status: "Completed",
      notes: "Client took all medication as prescribed. Vital signs normal.",
      date: "2025-03-22"
    },
    {
      id: 2,
      type: "Daily",
      caregivers: ["Maria Johnson"],
      timeSlot: "Evening",
      purpose: "Check-up",
      recurring: true,
      status: "Scheduled",
      notes: "",
      date: "2025-03-22"
    },
    {
      id: 3,
      type: "Weekly",
      caregivers: ["David Smith"],
      timeSlot: "Morning",
      purpose: "Wound Care",
      recurring: true,
      status: "Scheduled",
      notes: "",
      date: "2025-03-23"
    },
    {
      id: 4,
      type: "Monthly",
      caregivers: ["Robert Lee", "Jennifer Wong"],
      timeSlot: "Morning",
      purpose: "Physical Therapy",
      recurring: false,
      status: "Scheduled",
      notes: "",
      date: "2025-03-25"
    },
    {
      id: 5,
      type: "Daily",
      caregivers: ["Jennifer Wong"],
      timeSlot: "Overnight",
      purpose: "Monitoring",
      recurring: true,
      status: "Scheduled",
      notes: "",
      date: "2025-03-22"
    },
    {
      id: 6,
      type: "Daily",
      caregivers: ["Robert Lee"],
      timeSlot: "Morning",
      purpose: "Medication",
      recurring: true,
      status: "Scheduled",
      notes: "",
      date: "2025-03-23"
    },
    {
      id: 7,
      type: "Daily",
      caregivers: ["Maria Johnson"],
      timeSlot: "Evening",
      purpose: "Check-up",
      recurring: true,
      status: "Scheduled",
      notes: "",
      date: "2025-03-23"
    },
    {
      id: 8,
      type: "Daily",
      caregivers: ["Jennifer Wong"],
      timeSlot: "Overnight",
      purpose: "Monitoring",
      recurring: true,
      status: "Scheduled",
      notes: "",
      date: "2025-03-23"
    }
  ];

  // Filter schedules based on active tab
  const filteredSchedules = dummySchedules.filter(schedule => schedule.type === activeTab);

  // Create a simplified dataset for the schedule table
  const scheduleData = filteredSchedules.map(schedule => {
    return {
      name: schedule.purpose,
      startDate: schedule.date,
      endDate: schedule.date,
      status: schedule.status
    };
  });

  // Schedule column definition
  const scheduleColumn = [
    { name: 'Name', accessor: 'name' },
    { name: 'Start Date', accessor: 'startDate' },
    { name: 'End Date', accessor: 'endDate' },
    { name: 'Status', accessor: 'status' }
  ];

  // Extract unique caregivers and their services based on the filtered data
  const caregiverMap = new Map();
  
  filteredSchedules.forEach(schedule => {
    schedule.caregivers.forEach(caregiver => {
      if (!caregiverMap.has(caregiver)) {
        caregiverMap.set(caregiver, []);
      }
      
      if (!caregiverMap.get(caregiver).some(service => service.name === schedule.purpose)) {
        caregiverMap.get(caregiver).push({
          id: Math.floor(Math.random() * 1000),
          name: schedule.purpose
        });
      }
    });
  });
  
  const caregivers = Array.from(caregiverMap).map(([caregiver, services]) => {
    return { caregiver, services };
  });

  return (
    <div className="w-full flex flex-col bg-white">
      {/* Tab navigation */}
      <div className="flex border-b mb-4 px-8 pt-4">
        {["Daily", "Weekly", "Monthly"].map((tab) => (
          <button
            key={tab}
            className={`py-2 px-4 text-base font-medium ${
              activeTab === tab
                ? "border-b-2 border-blue-500 text-blue-600"
                : "text-gray-500 hover:text-gray-700"
            }`}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="w-full py-4 px-8 flex flex-row justify-between">
        {/* Left Column - Current Schedule */}
        <div className="w-[45%] shadow-lg rounded-[3px] border-[1px] border-gray-300 rounded-0 flex flex-col bg-white">
          <div className="w-full bg-gray-100 p-3 flex items-center justify-between border-b border-gray-300 rounded-t-lg">
            <span className="text-[14px] text-gray-800 font-semibold">Current Schedule</span>
          </div>

          <div className="overflow-auto overflow-x-auto max-h-[250px]">
            {scheduleData.length > 0 ? (
              <CustomeTable columns={scheduleColumn} data={scheduleData} />
            ) : (
              <div className="text-center py-10 bg-gray-50">
                <p className="text-gray-500 text-sm">No {activeTab.toLowerCase()} schedules found.</p>
              </div>
            )}
          </div>
        </div>

        {/* Right Column - Caregivers */}
        <div className="w-[50%] shadow-lg rounded-[3px] border-[1px] border-gray-300 rounded-0 flex flex-col bg-white">
          <div className="w-full bg-gray-100 p-3 flex items-center justify-between border-b border-gray-300 rounded-t-lg">
            <span className="text-[14px] text-gray-800 font-semibold">
              <svg className="inline-block w-5 h-5 mr-1 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
              </svg>
              Assigned Clients
            </span>
          </div>

          <div className="overflow-y-auto max-h-[250px]">
            {caregivers.length > 0 ? (
              <table className="w-full border-collapse">
                <thead className="bg-gray-200 text-gray-700 text-[12px] font-medium sticky top-0">
                  <tr>
                    <th className="py-4 px-3 text-left">CLIENT</th>
                    <th className="py-4 px-3 text-left">SERVICES</th>
                    <th className="py-4 px-3 text-left"></th>
                  </tr>
                </thead>
                <tbody className="text-gray-700 text-[12px]">
                  {caregivers.map((item, index) => (
                    <tr key={index} className="border-b border-gray-300 hover:bg-gray-100 transition">
                      <td className="py-4 px-3">{item.caregiver}</td>
                      <td className="py-4 px-3 flex flex-row gap-3 flex-wrap">
                        {item.services.map((service) => (
                          <button key={service.id} className="px-3 py-1 cursor-pointer text-[13px] font-[500] rounded-[4px] bg-gray-200">
                            {service.name}
                          </button>
                        ))}
                      </td>
                      <td className="py-4 px-3">
                        <svg className="w-4 h-4 cursor-pointer text-gray-500" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                          <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
                        </svg>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <div className="text-center py-10 bg-gray-50">
                <p className="text-gray-500 text-sm">No caregivers found for {activeTab.toLowerCase()} schedules.</p>
              </div>
            )}
          </div>
        </div>
      </div>
      
      <div className="w-full bg-white">
        <div className="w-full flex flex-row justify-between p-[20px] items-center">
          <span className="text-[12px] font-[500] text-gray-500">copywrite &copy; AxisCare Management Software. All rights reserved</span>
          <span className="text-[12px] font-[500] text-gray-500">AxisCare support (800)528-6201 support@AxisCare.com</span>
        </div>
      </div>
    </div>
  );
};

export default CareGiverSchedule;
