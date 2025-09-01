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
        <div className="px-6 w-full bg-gray-100">
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-[14px] font-semibold text-gray-700">Immunizations</h2>
                <button
                    className="py-1 px-2 rounded-sm bg-[#3B5998] cursor-pointer text-white font-bold text-[14px]"
                    onClick={() => setShowImmunizationForm(true)}>
                    New
                </button>
            </div>
            <div className="w-full bg-white rounded-sm shadow-md overflow-auto">
                <div className="overflow-x-auto md:max-h-40">
                    <table className="min-w-full text-sm text-gray-800">
                        <thead className="bg-[#3B5998] text-white text-[14px] capitalize sticky top-0 z-20">
                            <tr>
                                <th className="px-4 py-2 text-left">Immunization</th>
                                <th className="px-4 py-2 text-left">Date</th>
                                <th className="px-4 py-2 text-left">Outcome</th>
                                <th className="px-4 py-2 text-left">Notes</th>
                            </tr>
                        </thead>
                        <tbody>
                            {immunizations.map((entry, index) => (
                                <tr key={index} className={`${index % 2 === 1 && 'bg-gray-200'} border-b border-gray-300`}>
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
