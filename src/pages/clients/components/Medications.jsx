import React, { useState } from 'react'
import { FormInput, MuiSelectInput } from './InputFields';
import { Delete } from '@mui/icons-material';
const Medications = () => {
    const [medications, setMedications] = useState([
        { name: '', dosage: '', schedule: '', reason: '', instructions: '', medicationType: '', date: '', genericName: '', frequency: '', period: '', note: '' }
    ]);

    const handleAddMedication = () => {
        setMedications(prev => [
            ...prev,
            { name: '', dosage: '', schedule: '', reason: '', instructions: '', medicationType: '', date: '', genericName: '', frequency: '', period: '', note: '' }
        ]);
    };

    const handleRemoveMedication = (i) => {
        setMedications(prev => prev.filter((_, index) => index !== i));
    };

    const handleMedicationChange = (i, field, val) => {
        const updated = [...medications];
        updated[i][field] = val;
        setMedications(updated);
    };

    return (
        <div className="flex flex-col gap-4">
            {medications.map((med, i) => (
                <fieldset key={i} className="relative border border-gray-300 p-4 rounded grid grid-cols-2 gap-2">
                    <legend className="text-sm font-semibold text-gray-700 px-1">Medical History</legend>
                    <FormInput label="Generic Name" name="genericName" value={med.genericName} onChange={e => handleMedicationChange(i, 'genericName', e.target.value)} />
                    <FormInput label="Dosage" name="dosage" value={med.dosage} onChange={e => handleMedicationChange(i, 'dosage', e.target.value)} required />
                    <FormInput label="Schedule" name="schedule" value={med.schedule} onChange={e => handleMedicationChange(i, 'schedule', e.target.value)} />
                    <FormInput label="Instructions" name="instructions" value={med.instructions} onChange={e => handleMedicationChange(i, 'instructions', e.target.value)} />
                    <MuiSelectInput label="Medication Type" name="medicationType" value={med.medicationType} options={['Tablet', 'Capsule', 'Injection', 'Syrup']} onChange={e => handleMedicationChange(i, 'medicationType', e.target.value)} />
                    <FormInput label="Date" name="date" type="date" value={med.date} onChange={e => handleMedicationChange(i, 'date', e.target.value)} />
                    <FormInput label="Frequency" name="frequency" value={med.frequency} onChange={e => handleMedicationChange(i, 'frequency', e.target.value)} />
                    <FormInput label="Period" name="period" value={med.period} onChange={e => handleMedicationChange(i, 'period', e.target.value)} />
                    <FormInput label="Additional Info" name="note" value={med.note} onChange={e => handleMedicationChange(i, 'note', e.target.value)} />
                    {i !== 0 &&<button onClick={() => handleRemoveMedication(i)} className="text-red-500 text-sm absolute top-2 right-2">
                        <Delete />
                    </button>}
                </fieldset>
            ))}
            <button onClick={handleAddMedication} className="self-start px-3 py-1 bg-blue-100 text-blue-700 rounded hover:bg-blue-200">+ Add Medication</button>
        </div>
    );
};

export default Medications;
