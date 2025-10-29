import React, { useState } from 'react';
import EnrollmentModal from './EnrollmentModal';

// --- Data Structure ---
const employeeBenefitsData = [
    { 
        id: 1, 
        name: "Jordan Mboya", 
        elections: "Medical (PPO), Dental, Vision, 401(k) 4%, Wellness Stipend" 
    },
    { 
        id: 2, 
        name: "Ava Nguyen", 
        elections: "Medical (PPO), Dental, Vision, 401(k) 4%" 
    },
];

const BenefitRow = ({ employee, onEdit }) => (
    <div className="flex justify-between items-start py-3 border-b px-2 last:border-b-0 text-sm">
        <div className="flex-1 pr-4 text-gray-700">
            <span className="font-semibold text-gray-800">{employee.name}</span>
            <span className="text-gray-600"> — {employee.elections}</span>
        </div>
        <div>
            <button 
                onClick={() => onEdit(employee.id)}
                className="text-indigo-600 font-medium hover:text-indigo-800 transition duration-150">
                Edit
            </button>
        </div>
    </div>
);

const Benefits = () => {
    const [isOpen, setIsOpen] = useState(false);
    const handleOpenEnrollment = () => {
        setIsOpen(true);
    };

    const handleEditEmployeeBenefits = (employeeId) => {
        alert(`Opening benefits editor for employee ID: ${employeeId}`);
        //console.log(`Edit button clicked for employee ID: ${employeeId}`);
    };

    return (
        <div className="background-color border text-gray-700">
            
            <div className="flex p-2 border-b table-background-color justify-between items-center mb-4">
                <h2 className="text-[18px] font-bold text-gray-800">Benefits</h2>
                
                <button 
                    onClick={handleOpenEnrollment}
                    className="retro-btn">
                    Open Enrollment
                </button>
            </div>
            <div className="mt-2 space-y-1">
                {employeeBenefitsData.map(employee => (
                    <BenefitRow 
                        key={employee.id} 
                        employee={employee} 
                        onEdit={handleEditEmployeeBenefits}
                    />
                ))}
            </div>
            <EnrollmentModal isOpen={isOpen} setIsOpen={setIsOpen} />
        </div>
    );
}

export default Benefits;