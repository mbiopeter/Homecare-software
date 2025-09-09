import React, { useState } from 'react';
import { NewImmunization } from './subPagesComponents/Popups';

/* const sampleImmunizations = [
    {
        immunization: 'Hepatitis B',
        date: '2023-03-15',
        outcome: 'Successful',
        notes: 'No complications observed',
    },
    {
        immunization: 'Tetanus',
        date: '2022-10-10',
        outcome: 'Successful',
        notes: 'Mild swelling',
    },
];
 */
const Immune = ({selectedClient}) => {
    const [showImmunizationForm, setShowImmunizationForm] = useState(false);

    const sampleImmunizations =
        selectedClient?.clientHealthHistory?.clientImmunizations
        ?.filter(
        (item) => item.date || item.outcome?.trim() !== ""
        )
        .map((item) => ({
        immunization: item.label || "Unknown",
        date: item.date
            ? new Date(item.date).toISOString().split("T")[0]
            : "N/A",
        outcome: item.outcome || "Not specified",
        notes: "N/A", 
    })) || [];

    const [immunizations, setImmunizations] = useState(sampleImmunizations);

    return (
        <div className="px-2 w-full">
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-[14px] font-semibold text-gray-700">Immunizations</h2>
                <button
                    className="retro-btn back-color text-white"
                    onClick={() => setShowImmunizationForm(true)}>
                    New
                </button>
            </div>
            <div className="w-full border overflow-auto">
                <div className="overflow-x-auto md:max-h-40">
                    <table className="min-w-full text-sm text-gray-800">
                        <thead className="back-color text-white text-[14px] capitalize sticky top-0 z-20">
                            <tr>
                                <th className="px-4 py-2 text-left">Immunization</th>
                                <th className="px-4 py-2 text-left">Date</th>
                                <th className="px-4 py-2 text-left">Outcome</th>
                                <th className="px-4 py-2 text-left">Notes</th>
                            </tr>
                        </thead>
                        <tbody className='background-color'>
                            {immunizations.map((entry, index) => (
                                <tr key={index} className={` border-b`}>
                                    <td className="px-4 py-2">{entry.immunization}</td>
                                    <td className="px-4 py-2">{entry.date}</td>
                                    <td className="px-4 py-2">{entry.outcome}</td>
                                    <td className="px-4 py-2">{entry.notes}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
            <NewImmunization
                showImmunizationForm={showImmunizationForm}
                setShowImmunizationForm={setShowImmunizationForm}
                addImmunization={(data) => setImmunizations(prev => [...prev, data])}/>
        </div>
    );
};

export default Immune;
