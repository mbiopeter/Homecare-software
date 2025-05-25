import React, { useEffect, useState } from 'react';
import { Delete } from '@mui/icons-material';
import { FormInput, MuiSelectInput } from '../../../clients/components/InputFields';

const EducationPop = ({ setCaregiverData }) => {
    const [educationList, setEducationList] = useState([{
        school: '',
        degree: '',
        fieldOfStudy: '',
        educationLevel: '',
        startDate: '',
        endDate: '',
        grade: ''
    }]);

    const educationFields = [
        { name: 'school', label: 'School', type: 'text' },
        { name: 'degree', label: 'Degree', type: 'text' },
        { name: 'fieldOfStudy', label: 'Field Of Study', type: 'text' },
        {
        name: 'educationLevel',
        label: 'Education Level',
        type: 'select',
        options: ['High school', 'Associate', 'Bachelors', 'Masters', 'Doctorate', 'Other']
        },
        { name: 'startDate', label: 'Start Date', type: 'date' },
        { name: 'endDate', label: 'End Date', type: 'date' },
        { name: 'grade', label: 'Grade', type: 'text' }
    ];

    useEffect(() => {
        setCaregiverData(prev => ({
        ...prev,
        education: educationList
        }));
    }, [educationList]);

    const handleAddEducation = () => {
        setEducationList(prev => [
        ...prev,
        {
            school: '',
            degree: '',
            fieldOfStudy: '',
            educationLevel: '',
            startDate: '',
            endDate: '',
            grade: ''
        }
        ]);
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
            <fieldset key={i} className="border flex flex-col gap-2 border-gray-300 p-4 rounded relative">
                <legend className="text-sm font-semibold text-gray-700 px-1">Education {i + 1}</legend>
                {educationFields.map(field =>
                    field.type === 'select' ? (
                    <MuiSelectInput
                        key={field.name}
                        label={field.label}
                        name={field.name}
                        value={entry[field.name]}
                        options={field.options}
                        onChange={(name, newValue) => handleChange(i, name, newValue)}/>
                    ) : (
                    <FormInput
                        key={field.name}
                        label={field.label}
                        name={field.name}
                        type={field.type}
                        value={entry[field.name]}
                        onChange={e => handleChange(i, field.name, e.target.value)}/>
                    )
                )}

                <button
                    type="button"
                    onClick={() => handleRemoveEducation(i)}
                    className="text-red-500 text-sm absolute top-2 right-2">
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
