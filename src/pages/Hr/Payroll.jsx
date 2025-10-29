import React, { useState } from 'react';

// --- Data Structure ---
const payrollData = [
    { 
        id: 1, 
        name: "Jordan Mboya", 
        base: "$155,000.00", 
        bonus: "12%", 
        taxes: "$2,245.00", 
        net: "$4,213.90", 
        schedule: "Biweekly"
    },
    { 
        id: 2, 
        name: "Ava Nguyen", 
        base: "$190,000.00", 
        bonus: "15%", 
        taxes: "$3,100.00", 
        net: "$5,200.00", 
        schedule: "Biweekly"
    },
];

// --- Reusable Payroll Row Component ---
const PayrollRow = ({ employee }) => (
    <div className="grid grid-cols-6 py-3 items-center border-b px-2 last:border-b-0 text-sm">
        <div className="font-semibold text-gray-800">{employee.name}</div>
        <div className="text-gray-700">{employee.base}</div>
        <div className="text-gray-700">{employee.bonus}</div>
        <div className="text-gray-700">{employee.taxes}</div>
        <div className="font-bold text-green-600">{employee.net}</div>
        <div className="text-gray-600">{employee.schedule}</div>
    </div>
);

const Payroll = () => {
    const handleRunPayroll = () => {
        alert("Payroll process initiated for all employees based on current data.");
        console.log("Running payroll...");
    };

    return (
        <div className="background-color border text-black">
        
            <div className="flex justify-between p-2 border-b items-center mb-6">
                <h2 className="text-[18px] font-bold text-gray-800">Payroll</h2>
                
                <button 
                    onClick={handleRunPayroll}
                    className="retro-btn">
                    Run Payroll
                </button>
            </div>

            {/* Payroll Table */}
            <div>
                {/* Table Header */}
                <div className="grid grid-cols-6 pb-2 border-b-1 p-2 text-sm font-semibold text-gray-500">
                    <div>Employee</div>
                    <div>Base</div>
                    <div>Bonus</div>
                    <div>Taxes</div>
                    <div>Net</div>
                    <div>Pay Schedule</div>
                </div>

                {/* Table Rows */}
                <div className="mt-2 space-y-1">
                    {payrollData.map(employee => (
                        <PayrollRow key={employee.id} employee={employee} />
                    ))}
                </div>
            </div>

        </div>
    );
}

export default Payroll;