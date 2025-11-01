import React from 'react';

const employmentData = {
    department: "Product Engineering",
    title: "Engineering Manager", 
    employmentType: "Full-time",
    startDate: "2020-03-11",
    manager: "CTO",
};

const teamOrgData = [
    "Web Platform",
    "Frontend Chapter",
];

const InfoPair = ({ label, value }) => (
    <div className="flex py-1">
        <span className="w-1/3 text-gray-500 font-medium">{label}</span>
        <span className="w-2/3 text-gray-800 font-semibold">{value}</span>
    </div>
);


const Employment = () => {
    return (
        <div className="space-y-6">
            
            <div className="background-color shadow-md border text-gray-700">
                <h2 className="text-[18px] table-background-color p-2 border-b font-bold text-gray-800 mb-4">Employment</h2>
                
                <div className="space-y-1 p-2">
                    <InfoPair label="Department" value={employmentData.department} />
                    <InfoPair label="Title" value={employmentData.title} />
                    <InfoPair label="Employment Type" value={employmentData.employmentType} />
                    <InfoPair label="Start Date" value={employmentData.startDate} />
                    <InfoPair label="Manager" value={employmentData.manager} />
                </div>
            </div>

            {/* Team & Org Section */}
            <div className="background-color shadow-md border text-gray-700">
                <h2 className="text-[18px] table-background-color p-2 border-b font-bold text-gray-800 mb-4">Team & Org</h2>
                
                <ul className="list-disc ml-5 p-2 space-y-2">
                    {teamOrgData.map((item, index) => (
                        <li key={index} className="text-gray-600 font-medium">
                            {item}
                        </li>
                    ))}
                </ul>
            </div>
            
        </div>
    );
}

export default Employment;