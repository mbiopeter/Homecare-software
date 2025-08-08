import React, { useEffect, useState } from 'react';
import { Delete } from '@mui/icons-material';
import { FormInput, MuiSelectInput } from '../../../clients/components/InputFields';

const EmploymentHistory = ({ setCaregiverData, employmentData = [], errors = {} }) => {
    const blankEmployment = {
        companyName: '',
        jobTitle: '',
        employmentType: '',
        startDate: '',
        endDate: ''
    };

    const employmentFields = [
        { name: 'companyName', label: 'Company Name', type: 'text', required: true },
        { name: 'jobTitle', label: 'Job Title', type: 'text', required: true },
        {
            name: 'employmentType',
            label: 'Employment Type',
            type: 'select',
            options: ['Full-time', 'Part-time', 'Contract', 'Internship', 'Freelance', 'Other'],
            required: true
        },
        { name: 'startDate', label: 'Start Date', type: 'date', required: true },
        { name: 'endDate', label: 'End Date', type: 'date' }
    ];

    // Merge blank structure with provided data
    const initializeEmploymentList = (data) => {
        if (!Array.isArray(data) || data.length === 0) {
            return [blankEmployment];
        }
        return data.map(item => ({
            ...blankEmployment,
            ...item
        }));
    };

    const [employmentList, setEmploymentList] = useState(() =>
        initializeEmploymentList(employmentData)
    );

    useEffect(() => {
        setCaregiverData(prev => ({
            ...prev,
            employmentHistory: employmentList
        }));
    }, [employmentList]);

    const handleAddEmployment = () => {
        setEmploymentList(prev => [...prev, { ...blankEmployment }]);
    };

    const handleRemoveEmployment = index => {
        setEmploymentList(prev => prev.filter((_, i) => i !== index));
    };

    const handleChange = (index, key, value) => {
        const updatedList = [...employmentList];
        updatedList[index][key] = value;
        setEmploymentList(updatedList);
    };

    return (
        <div className="flex flex-col gap-5">
            {employmentList.map((entry, i) => (
                <fieldset
                    key={i}
                    className="border flex flex-col gap-2 border-gray-300 p-4 rounded relative"
                >
                    <legend className="text-sm font-semibold text-gray-700 px-1">Employment {i + 1}</legend>

                    {employmentFields.map(field =>
                        field.type === 'select' ? (
                            <MuiSelectInput
                                key={field.name}
                                label={field.label}
                                name={field.name}
                                value={entry[field.name]}
                                options={field.options}
                                onChange={(name, newValue) => handleChange(i, name, newValue)}
                                required={field.required}
                                error={errors?.[i]?.[field.name]}
                            />
                        ) : (
                            <FormInput
                                key={field.name}
                                label={field.label}
                                name={field.name}
                                type={field.type}
                                value={entry[field.name]}
                                onChange={e => handleChange(i, field.name, e.target.value)}
                                required={field.required}
                                error={errors?.[i]?.[field.name]}
                            />
                        )
                    )}

                    <button
                        type="button"
                        onClick={() => handleRemoveEmployment(i)}
                        className="text-red-500 text-sm absolute top-2 right-2"
                    >
                        <Delete />
                    </button>
                </fieldset>
            ))}

            <button
                type="button"
                onClick={handleAddEmployment}
                className="self-start px-3 py-1 bg-blue-100 text-blue-700 rounded hover:bg-blue-200"
            >
                + Add Employment
            </button>
        </div>
    );
};

export default EmploymentHistory;
