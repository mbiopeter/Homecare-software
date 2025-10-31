import React, { useState } from 'react';

// --- Data Structure ---
const employeeData = [
    { 
        id: 1, 
        name: "Jordan Mboya", 
        email: "jordan.mboya@tekobliss.com", 
        dept: "Admin", 
        title: "Scheduler Admin", 
        status: "Active", 
        start: "2021-05-17",
        avatar: "https://placehold.co/40x40/93c5fd/000000?text=JM"
    },
    { 
        id: 2, 
        name: "Ava Nguyen", 
        email: "ava.nguyen@tekobliss.com", 
        dept: "Admin", 
        title: "Scheduler Admin", 
        status: "Active", 
        start: "2020-03-11",
        avatar: "https://placehold.co/40x40/fca5a5/000000?text=AN"
    },
];

const EmployeeRow = ({ employee, setActivePage, setActiveEmployee }) => {
    const statusClass = employee.status === 'Active' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700';

    return (
        <div className="grid grid-cols-7 py-3 items-center border-b p-2 last:border-b-0 text-sm">
            
            <div className="col-span-2 flex items-center gap-3">
                <img src={employee.avatar} alt={employee.name} className="w-10 h-10 rounded-full object-cover" />
                <div>
                    <p className="font-semibold text-gray-800">{employee.name}</p>
                    <p className="text-xs text-gray-500">{employee.email}</p>
                </div>
            </div>
            <div className="text-gray-600">{employee.dept}</div>
            <div className="text-gray-600">{employee.title}</div>
            <div>
                <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${statusClass}`}>
                    {employee.status}
                </span>
            </div>
            <div className="text-gray-600">{employee.start}</div>
            <div>
                <button onClick={() => {
                    setActivePage('Employee Details');
                    setActiveEmployee(employee)
                }} className="text-indigo-600 font-medium hover:text-indigo-800 transition duration-150">
                    View
                </button>
            </div>
        </div>
    );
};

const Employees = ({setActivePage, setActiveEmployee}) => {
    const [searchTerm, setSearchTerm] = useState('');
    const [departmentFilter, setDepartmentFilter] = useState('All');
    const departments = ['All', ...new Set(employeeData.map(e => e.dept))];
    const filteredEmployees = employeeData.filter(employee => {
        const nameMatch = employee.name.toLowerCase().includes(searchTerm.toLowerCase());
        const deptMatch = departmentFilter === 'All' || employee.dept === departmentFilter;
        return nameMatch && deptMatch;
    });

    const handleAdd = () => alert("Add Employee modal opened.");
    const handleImport = () => alert("Import Employees modal opened.");

    return (
        <div className="background-color border text-gray-700">
            <div className="flex justify-between table-background-color border-b  p-2 items-center mb-6">
                <h6 className='text-[18px]'>Employees</h6>
                <div className="flex gap-4 items-center">
                    <input
                        type="text"
                        placeholder="Search name, email, dept..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="retro-input"/>
                    
                    <select
                        value={departmentFilter}
                        onChange={(e) => setDepartmentFilter(e.target.value)}
                        className="retro-input">
                        {departments.map(dept => (
                            <option key={dept} value={dept}>{dept}</option>
                        ))}
                    </select>
                </div>
            </div>

            {/* Employee Table */}
            <div>
                {/* Table Header */}
                <div className="grid grid-cols-7 pb-2 px-2 border-b text-sm font-semibold text-gray-500">
                    <div className="col-span-2">Employee</div>
                    <div>Department</div>
                    <div>Title</div>
                    <div>Status</div>
                    <div>Start</div>
                    <div>Actions</div>
                </div>

                {/* Table Rows */}
                <div className="mt-2 space-y-1">
                    {filteredEmployees.length > 0 ? (
                        filteredEmployees.map(employee => (
                            <EmployeeRow key={employee.id} employee={employee}  setActivePage={setActivePage} setActiveEmployee={setActiveEmployee}/>
                        ))
                    ) : (
                        <p className="text-center py-8 text-gray-500 italic">No employees match your search or filter criteria.</p>
                    )}
                </div>
            </div>

        </div>
    );
}

export default Employees;