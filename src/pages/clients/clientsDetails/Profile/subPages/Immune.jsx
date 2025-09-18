import React, { useState } from 'react';
import { NewImmunization } from './subPagesComponents/Popups';
import { sortData, toggleSort } from "../../../../../utils/sorting";
import { ArrowDownUp } from 'lucide-react';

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
    const [sortConfig, setSortConfig] = useState({ key: null, direction: null });

    const sortedItems = sortData(immunizations, sortConfig);

    const requestSort = (key) => {
        setSortConfig(toggleSort(sortConfig, key));
    };

    return (
        <div className="px-2 w-full">
            <div className="flex flex-col mt-2 md:flex-row items-stretch md:items-center justify-between p-2 mb-2 border background-color">
                <h2 className="text-[14px] font-semibold text-gray-700">Immunizations</h2>
                <button
                    className="retro-btn back-color text-white"
                    onClick={() => setShowImmunizationForm(true)}>
                    New
                </button>
            </div>
            <div className="w-full border overflow-auto min-h-[62vh]">
                <div className="overflow-x-auto ">
                    <table className="min-w-full text-sm text-gray-800">
                        <thead className="back-color text-white text-[14px] capitalize sticky top-0 z-20">
                            <tr>
                                <th className="px-4 py-2 text-left">
                                        <div className='flex gap-2 items-center'>
                                            Immunization
                                            <ArrowDownUp size={12} onClick={() => requestSort('immunization')} />
                                        </div>
                                </th>
                                <th className="px-4 py-2 text-left">
                                        <div className='flex gap-2 items-center'>
                                            Date
                                            <ArrowDownUp size={12} onClick={() => requestSort('date')} />
                                        </div>
                                </th>
                                <th className="px-4 py-2 text-left">
                                        <div className='flex gap-2 items-center'>
                                            Outcome
                                            <ArrowDownUp size={12} onClick={() => requestSort('outcome')} />
                                        </div>
                                </th>
                                <th className="px-4 py-2 text-left">
                                    <div className='flex gap-2 items-center'>
                                        Notes
                                        <ArrowDownUp size={12} onClick={() => requestSort('notes')} />
                                    </div>
                                </th>
                            </tr>
                        </thead>
                        <tbody className='background-color'>
                            {sortedItems.map((entry, index) => (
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
