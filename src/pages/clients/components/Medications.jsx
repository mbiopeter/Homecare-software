import React, { useEffect, useState } from 'react';
import { FormInput, MuiSelectInput } from './InputFields';
import { Delete } from '@mui/icons-material';

const Medications = ({setClientData, finishedMedications}) => {
    const [medications, setMedications] = useState([
        {
            medicationName: '',
            dateFilled: '',
            strengthValue: '',
            strengthUnit: '',
            dosageValue: '',
            dosageUnit: '',
            frequency: '',
            time: '',
            route: '',
            duration: '',
            dateDiscontinued: '',
            enterPrescription: false,
            genericName: '',
            sideEffect: '',
            notes: ''
        }
    ]);

    const handleAddMedication = () => {
        setMedications(prev => [
            ...prev,
            {
                medicationName: '',
                dateFilled: '',
                strengthValue: '',
                strengthUnit: '',
                dosageValue: '',
                dosageUnit: '',
                frequency: '',
                time: '',
                route: '',
                duration: '',
                dateDiscontinued: '',
                enterPrescription: false,
                genericName: '',
                sideEffect: '',
                notes: ''
            }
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
    //console.log(medications);
    useEffect(() => {
        setClientData((prev) => ({
            ...prev,
            medications: medications
        }));
    }, [finishedMedications, medications]);

    return (
        <div className="flex flex-col gap-4">
            {medications.map((med, i) => (
                <fieldset key={i} className="relative border border-gray-300 p-4 rounded grid grid-cols-2 gap-2">
                    <legend className="text-sm font-semibold text-gray-700 px-1">Medication</legend>

                    <FormInput
                        label="Medication Name"
                        name="medicationName"
                        value={med.medicationName}
                        onChange={e => handleMedicationChange(i, 'medicationName', e.target.value)}/>
                    <FormInput
                        label="Date Filled"
                        name="dateFilled"
                        type="datetime-local"
                        value={med.dateFilled}
                        onChange={e => handleMedicationChange(i, 'dateFilled', e.target.value)}/>
                    <FormInput
                        label="Strength Value"
                        name="strengthValue"
                        value={med.strengthValue}
                        onChange={e => handleMedicationChange(i, 'strengthValue', e.target.value)}/>
                    <MuiSelectInput
                        label="Strength Unit"
                        name="strengthUnit"
                        value={med.strengthUnit}
                        options={['mg', 'g', 'ml', 'mcg']}
                        onChange={(name, value) => handleMedicationChange(i, name, value)}/>
                    <FormInput
                        label="Dosage Value"
                        name="dosageValue"
                        value={med.dosageValue}
                        onChange={e => handleMedicationChange(i, 'dosageValue', e.target.value)}/>
                    <MuiSelectInput
                        label="Dosage Unit"
                        name="dosageUnit"
                        value={med.dosageUnit}
                        options={['Tablet', 'Capsule', 'Syrup', 'Injection']}
                        onChange={(name, value) => handleMedicationChange(i, name, value)}/>
                    <MuiSelectInput
                        label="Frequency"
                        name="frequency"
                        value={med.frequency}
                        options={['QD(Once daily)', 'BID(Twice daily)', 'TID(Thrice daily)', 'QID(Four times daily)', 'PRN(Take when needed)']}
                        onChange={(name, value) => handleMedicationChange(i, name, value)}/>
                    <FormInput
                        label="Time"
                        name="time"
                        type="time"
                        value={med.time}
                        onChange={e => handleMedicationChange(i, 'time', e.target.value)}/>
                    <MuiSelectInput
                        label="Route"
                        name="route"
                        value={med.route}
                        options={['Oral', 'Injection']}
                        onChange={(name, value) => handleMedicationChange(i, name, value)}/>
                    <FormInput
                        label="Duration"
                        name="duration"
                        value={med.duration}
                        onChange={e => handleMedicationChange(i, 'duration', e.target.value)}/>
                    <FormInput
                        label="Date Discontinued"
                        name="dateDiscontinued"
                        type="date"
                        value={med.dateDiscontinued}
                        onChange={e => handleMedicationChange(i, 'dateDiscontinued', e.target.value)}/>
                    <MuiSelectInput
                        label="Enter Prescription Info"
                        name="enterPrescription"
                        value={med.enterPrescription ? 'Yes' : 'No'}
                        options={['Yes', 'No']}
                        onChange={(name, value) => handleMedicationChange(i, name, value === 'Yes')}/>
                    <FormInput
                        label="Generic Name"
                        name="genericName"
                        value={med.genericName}
                        onChange={e => handleMedicationChange(i, 'genericName', e.target.value)}/>
                    <FormInput
                        label="Side Effect"
                        name="sideEffect"
                        value={med.sideEffect}
                        onChange={e => handleMedicationChange(i, 'sideEffect', e.target.value)}/>
                    <FormInput
                        label="Notes"
                        name="notes"
                        value={med.notes}
                        onChange={e => handleMedicationChange(i, 'notes', e.target.value)}/>
                    {i !== 0 && (
                        <button
                        onClick={() => handleRemoveMedication(i)}
                        className="text-red-500 text-sm absolute top-2 right-2">
                        <   Delete />
                        </button>
                    )}
                </fieldset>
            ))}
            <button onClick={handleAddMedication} className="self-start px-3 py-1 bg-blue-100 text-blue-700 rounded hover:bg-blue-200" title='add'>
                + Add Medication
            </button>
        </div>
    );
};

export default Medications;