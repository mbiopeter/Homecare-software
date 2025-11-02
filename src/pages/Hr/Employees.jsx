import React, { useState, useEffect } from 'react';
import { RetroModal } from "../../components/RetroModal";
import { UploadCloud, Loader2 } from "lucide-react";

const initialEmployeeData = [
    { 
        id: 1, 
        firstName: "Jordan",
        lastName: "Mboya",
        name: "Jordan Mboya", 
        email: "jordan.mboya@tekobliss.com", 
        phone: "+1 (415) 555-0137", 
        dept: "Product Engineering",
        title: "Senior Frontend Engineer",
        employmentType: "Full-time", 
        status: "Active", 
        start: "2021-05-17",
        avatar: "https://placehold.co/40x40/93c5fd/000000?text=JM"
    },
    { 
        id: 2, 
        firstName: "Ava",
        lastName: "Nguyen",
        name: "Ava Nguyen", 
        email: "ava.nguyen@tekobliss.com", 
        phone: "+1 (415) 555-0138", 
        dept: "Product Engineering",
        title: "Engineering Manager",
        employmentType: "Full-time", 
        status: "Active", 
        start: "2020-03-11",
        avatar: "https://placehold.co/40x40/fca5a5/000000?text=AN"
    },
];

const REQUIRED_FIELDS = [
    "firstName", "lastName", "email", "dept", "title", "employmentType", "start"
];

const EmployeeRow = ({ employee, setActivePage, setActiveEmployee }) => {
    const statusClass = employee.status === 'Active'
        ? 'bg-green-100 text-green-700'
        : 'bg-gray-100 text-gray-700';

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
                <button
                    onClick={() => {
                        setActivePage('Employee Details');
                        setActiveEmployee(employee);
                    }}
                    className="text-indigo-600 font-medium hover:text-indigo-800 transition duration-150">
                    View
                </button>
            </div>
        </div>
    );
};

const AddEmployeeContent = ({ formData, handleChange }) => (
    <div className="p-4 grid grid-cols-1 gap-x-6 gap-y-4">
        <input name="firstName" value={formData.firstName} onChange={handleChange} placeholder="First Name" className="retro-input p-2 border " required/>
        <input name="lastName" value={formData.lastName} onChange={handleChange} placeholder="Last Name" className="retro-input p-2 border " required/>
        <input name="email" value={formData.email} onChange={handleChange} placeholder="Email" type="email" className="retro-input p-2 border " required/>
        <input name="phone" value={formData.phone} onChange={handleChange} placeholder="Phone" className="retro-input p-2 border "/>
        <input name="dept" value={formData.dept} onChange={handleChange} placeholder="Department" className="retro-input p-2 border " required/>
        <input name="title" value={formData.title} onChange={handleChange} placeholder="Title" className="retro-input p-2 border " required/>
        <select name="employmentType" value={formData.employmentType} onChange={handleChange} className="retro-input p-2 border ">
            <option value="Full-time">Full-time</option>
            <option value="Part-time">Part-time</option>
            <option value="Contract">Contract</option>
        </select>
        <input name="start" value={formData.start} onChange={handleChange} placeholder="Start Date (YYYY-MM-DD)" className="retro-input p-2 border " required/>
    </div>
);

const ImportEmployeeContent = ({ handleFileSelect, progress, errorMessage }) => (
    <div className="p-6 space-y-5 text-center">
        <div className="flex flex-col items-center justify-center border-2 border-dashed  p-6 table-background-color hover:bg-gray-100 transition duration-150">
            <label htmlFor="upload">
                <UploadCloud size={40} className="text-gray-500 mb-2" />
            </label>
            <p className="text-gray-700 mb-2 font-medium">Upload Employee File</p>
            <input 
                type="file"
                id='upload'
                accept=".json, .csv"
                onChange={handleFileSelect}
                className="text-sm text-gray-600 file:retro-btn file:mr-3 file:px-4 file:py-2"
            />
        </div>

        {progress > 0 && (
            <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
                <div
                    className={`h-4 rounded-full transition-all duration-300 ${progress < 100 ? 'bg-blue-600' : 'bg-green-600'}`}
                    style={{ width: `${progress}%` }}
                />
            </div>
        )}

        {progress > 0 && (
            <p className="text-sm text-gray-700">
                {progress < 100 ? `Processing... ${progress}%` : 'Completed! Updating employees...'}
            </p>
        )}

        {errorMessage && (
            <p className="text-sm text-red-600 font-medium mt-3">{errorMessage}</p>
        )}
    </div>
);

const Employees = ({ setActivePage, setActiveEmployee }) => {
    const [employees, setEmployees] = useState(initialEmployeeData);
    const [searchTerm, setSearchTerm] = useState('');
    const [departmentFilter, setDepartmentFilter] = useState('All');
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
    const [isImportModalOpen, setIsImportModalOpen] = useState(false);
    const [addFormData, setAddFormData] = useState({
        firstName: '', lastName: '', email: '', phone: '', dept: '', title: '', employmentType: 'Full-time', start: ''
    });

    const [progress, setProgress] = useState(0);
    const [errorMessage, setErrorMessage] = useState('');

    const departments = ['All', ...new Set(employees.map(e => e.dept))];

    const filteredEmployees = employees.filter(employee => {
        const textMatch = (
            employee.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            employee.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
            employee.dept.toLowerCase().includes(searchTerm.toLowerCase())
        );
        const deptMatch = departmentFilter === 'All' || employee.dept === departmentFilter;
        return textMatch && deptMatch;
    });

    const handleAddOpen = () => setIsAddModalOpen(true);
    const handleAddClose = () => {
        setIsAddModalOpen(false);
        setAddFormData({
            firstName: '', lastName: '', email: '', phone: '', dept: '', title: '', employmentType: 'Full-time', start: ''
        });
    };

    const handleAddChange = (e) => {
        const { name, value } = e.target;
        setAddFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleAddSave = () => {
        if (!addFormData.firstName || !addFormData.lastName || !addFormData.email || !addFormData.dept || !addFormData.title || !addFormData.start) {
            alert("Please fill in all required fields.");
            return;
        }

        const newEmployee = {
            id: Date.now(),
            name: `${addFormData.firstName} ${addFormData.lastName}`,
            status: "Active",
            avatar: `https://placehold.co/40x40/93c5fd/000000?text=${addFormData.firstName.charAt(0)}${addFormData.lastName.charAt(0)}`,
            ...addFormData
        };

        setEmployees(prev => [newEmployee, ...prev]);
        alert(`New employee ${newEmployee.name} added successfully!`);
        handleAddClose();
    };

    const handleImportOpen = () => {
        setProgress(0);
        setErrorMessage('');
        setIsImportModalOpen(true);
    };

    const handleImportClose = () => setIsImportModalOpen(false);

    const simulateProgress = (callback, hasError = false) => {
        let count = 0;
        const interval = setInterval(() => {
            count += 5;
            setProgress(count);
            if (hasError && count === 40) {
                clearInterval(interval);
                setErrorMessage("Invalid employee data format. Import aborted.");
            }
            if (count >= 100) {
                clearInterval(interval);
                callback();
            }
        }, 1000);
    };

    const isValidEmployeeData = (data) => {
        return Array.isArray(data) && data.every(item =>
            REQUIRED_FIELDS.every(field => item[field])
        );
    };

    const handleFileSelect = (e) => {
        const file = e.target.files[0];
        if (!file) return;
        setErrorMessage('');
        setProgress(0);

        const reader = new FileReader();
        reader.onload = (event) => {
            const content = event.target.result;
            try {
                let importedData = [];

                if (file.name.endsWith('.json')) {
                    importedData = JSON.parse(content);
                } else if (file.name.endsWith('.csv')) {
                    const [headerLine, ...rows] = content.split('\n').filter(Boolean);
                    const headers = headerLine.split(',').map(h => h.trim());
                    importedData = rows.map(row => {
                        const values = row.split(',').map(v => v.trim());
                        const obj = {};
                        headers.forEach((h, i) => obj[h] = values[i]);
                        return obj;
                    });
                }

                const valid = isValidEmployeeData(importedData);
                if (!valid) {
                    simulateProgress(() => {}, true);
                    return;
                }

                simulateProgress(() => {
                    const formatted = importedData.map(emp => ({
                        id: Date.now() + Math.random(),
                        status: emp.status || 'Active',
                        avatar: emp.avatar || `https://placehold.co/40x40/93c5fd/000000?text=${(emp.firstName?.[0] || 'U')}${(emp.lastName?.[0] || 'N')}`,
                        ...emp,
                        name: emp.name || `${emp.firstName} ${emp.lastName}`.trim()
                    }));

                    setEmployees(prev => [...formatted, ...prev]);
                    alert(`Successfully imported ${formatted.length} employees.`);
                    handleImportClose();
                });

            } catch (error) {
                setErrorMessage("File parsing failed. Please check file format.");
                console.error(error);
            }
        };

        reader.readAsText(file);
    };

    const convertToCSV = (objArray) => {
        const array = [Object.keys(objArray[0])].concat(objArray);
        return array.map(it => Object.values(it).toString()).join('\n');
    };

    const handleExport = () => {
        const csvData = convertToCSV(filteredEmployees);
        const blob = new Blob([csvData], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.setAttribute('href', url);
        link.setAttribute('download', 'employees_export.csv');
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        alert(`Exported ${filteredEmployees.length} employee records to CSV!`);
    };

    return (
        <>
            <div className="background-color shadow-xl border text-gray-900">
                <div className="flex justify-between items-center table-background-color border-b p-2">
                    <h2 className='text-xl font-bold text-gray-800'>Employees</h2>
                    <div className="flex gap-3 items-center">
                        <button onClick={handleAddOpen} className='retro-btn bg-black text-white'>Add</button>
                        <button onClick={handleImportOpen} className='retro-btn'>Import</button>
                        <button onClick={handleExport} className='retro-btn'>Export</button>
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

                <div>
                    <div className="grid grid-cols-7 pb-2 px-2 border-b-2 p-2 table-background-color text-sm font-semibold text-gray-500">
                        <div className="col-span-2">Employee</div>
                        <div>Department</div>
                        <div>Title</div>
                        <div>Status</div>
                        <div>Start</div>
                        <div>Actions</div>
                    </div>

                    <div className="mt-2 space-y-1">
                        {filteredEmployees.length > 0 ? (
                            filteredEmployees.map(employee => (
                                <EmployeeRow
                                    key={employee.id}
                                    employee={employee}
                                    setActivePage={setActivePage}
                                    setActiveEmployee={setActiveEmployee}
                                />
                            ))
                        ) : (
                            <p className="text-center py-8 text-gray-500 italic">
                                No employees match your search or filter criteria.
                            </p>
                        )}
                    </div>
                </div>
            </div>

            <RetroModal
                open={isAddModalOpen}
                onClose={handleAddClose}
                title="Add New Employee"
                onSave={handleAddSave}
                saveButtonLabel="Create Employee">
                <AddEmployeeContent
                    formData={addFormData}
                    handleChange={handleAddChange}/>
            </RetroModal>

            <RetroModal
                open={isImportModalOpen}
                onClose={handleImportClose}
                title="Import Employees">
                <ImportEmployeeContent
                    handleFileSelect={handleFileSelect}
                    progress={progress}
                    errorMessage={errorMessage}
                />
            </RetroModal>
        </>
    );
};

export default Employees;
