import React, { useEffect, useState } from 'react';
import { Delete } from '@mui/icons-material';
import { FormInput } from '../../../clients/components/InputFields';

const ProfessionalReferees = ({ setCaregiverData }) => {
    const [referees, setReferees] = useState([{
        fullName: '',
        relationship: '',
        company: '',
        phone: '',
        email: ''
    }]);

    const refereeFields = [
        { name: 'fullName', label: 'Full Name', type: 'text' },
        { name: 'relationship', label: 'Relationship', type: 'text' },
        { name: 'company', label: 'Company', type: 'text' },
        { name: 'phone', label: 'Phone Number', type: 'tel' },
        { name: 'email', label: 'Email Address', type: 'email' }
    ];

    useEffect(() => {
        setCaregiverData(prev => ({
        ...prev,
        professionalReferees: referees
        }));
    }, [referees]);

    const handleAddReferee = () => {
        setReferees(prev => [
        ...prev,
        {
            fullName: '',
            relationship: '',
            company: '',
            phone: '',
            email: ''
        }
        ]);
    };

    const handleRemoveReferee = index => {
        setReferees(prev => prev.filter((_, i) => i !== index));
    };

    const handleChange = (index, key, value) => {
        const updatedList = [...referees];
        updatedList[index][key] = value;
        setReferees(updatedList);
    };

    return (
        <div className="flex flex-col gap-5">
        {referees.map((referee, i) => (
            <fieldset key={i} className="border flex flex-col gap-2 border-gray-300 p-4 rounded relative">
                <legend className="text-sm font-semibold text-gray-700 px-1">Referee {i + 1}</legend>

                {refereeFields.map(field => (
                    <FormInput
                    key={field.name}
                    label={field.label}
                    name={field.name}
                    type={field.type}
                    value={referee[field.name]}
                    onChange={e => handleChange(i, field.name, e.target.value)}
                    required
                    />
                ))}

                <button
                    type="button"
                    onClick={() => handleRemoveReferee(i)}
                    className="text-red-500 text-sm absolute top-2 right-2">
                    <Delete />
                </button>
            </fieldset>
        ))}

        <button
            type="button"
            onClick={handleAddReferee}
            className="self-start px-3 py-1 bg-blue-100 text-blue-700 rounded hover:bg-blue-200">
            + Add Referee
        </button>
        </div>
    );
};

export default ProfessionalReferees;
