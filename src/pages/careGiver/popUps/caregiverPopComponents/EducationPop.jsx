import React, { useEffect, useState } from 'react';
import { FormInput, MuiSelectInput } from '../../../clients/components/InputFields';
import { Delete } from '@mui/icons-material';

const EducationPop = ({ setCaregiverData, educationData = [], errors = {} }) => {
    const blankEducation = {
        school: '',
        degree: '',
        fieldOfStudy: '',
        educationLevel: '',
        startDate: '',
        endDate: '',
        grade: ''
    };

    const educationFields = [
        { name: 'school', label: 'School', type: 'text', required: true },
        { name: 'degree', label: 'Degree', type: 'text', required: true },
        { name: 'fieldOfStudy', label: 'Field Of Study', type: 'text', required: true },
        {
            name: 'educationLevel',
            label: 'Education Level',
            type: 'select',
            options: ['High school', 'Associate', 'Bachelors', 'Masters', 'Doctorate', 'Other'],
            required: true
        },
        { name: 'startDate', label: 'Start Date', type: 'date', required: true },
        { name: 'endDate', label: 'End Date', type: 'date' },
        { name: 'grade', label: 'Grade', type: 'text' }
    ];

    // Ensure default values are complete using the schema from blankEducation
    const initializeEducationList = (data) => {
        if (!Array.isArray(data) || data.length === 0) {
            return [blankEducation];
        }
        return data.map(entry => ({
            ...blankEducation,
            ...entry // override defaults with actual values
        }));
    };

    const [educationList, setEducationList] = useState(() =>
        initializeEducationList(educationData)
    );

    useEffect(() => {
        setCaregiverData(prev => ({
            ...prev,
            education: educationList
        }));
    }, [educationList]);

    const handleAddEducation = () => {
        setEducationList(prev => [...prev, { ...blankEducation }]);
    };

    const handleRemoveEducation = index => {
        setEducationList(prev => prev.filter((_, i) => i !== index));
    };

    const handleChange = (index, key, value) => {
        const updatedList = [...educationList];
        updatedList[index][key] = value;
        setEducationList(updatedList);
    };

    return (
        <div className="flex flex-col gap-5">
            {educationList.map((entry, i) => (
                <fieldset
                    key={i}
                    className="border flex flex-col gap-2 border-gray-300 p-4 rounded relative"
                >
                    <legend className="text-sm font-semibold text-gray-700 px-1">
                        Education {i + 1}
                    </legend>
                    {educationFields.map(field =>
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
                        onClick={() => handleRemoveEducation(i)}
                        className="text-red-500 text-sm absolute top-2 right-2"
                    >
                        <Delete />
                    </button>
                </fieldset>
            ))}

            <button
                type="button"
                onClick={handleAddEducation}
                className="self-start px-3 py-1 bg-blue-100 text-blue-700 rounded hover:bg-blue-200"
            >
                + Add Education
            </button>
        </div>
    );
};

export default EducationPop;
