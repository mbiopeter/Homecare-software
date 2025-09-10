import React, { useState } from 'react';
import { NewVital } from './subPagesComponents/Popups';
import { sortData, toggleSort } from "../../../../../utils/sorting";
import { ArrowDownUp } from 'lucide-react';

const Vitals = ({selectedClient}) => {
    const [showVitalsForm, setShowVitalsForm] = useState(false);

    const initialVitals =
    selectedClient?.clientVitals?.map((item) => ({
        bloodPressure: item.bloodPressure ? `${item.bloodPressure} mmHg`: "N/A",
        heartRate: item.heartRate ? `${item.heartRate} bpm` : "N/A",
        temperature: item.temperature ? `${item.temperature} °F` : "N/A",
        pulse: item.pulse ?? "N/A",
        weight: item.weight ? `${item.weight} lbs`: "N/A",
    })) || [];
    const [vitals, setVitals] = useState(initialVitals);

    const [sortConfig, setSortConfig] = useState({ key: null, direction: null });

    const sortedItems = sortData(vitals, sortConfig);

    const requestSort = (key) => {
        setSortConfig(toggleSort(sortConfig, key));
    };

    return (
        <div className="px-2 w-full">
            <div className="flex justify-between items-center mb-4 pt-4">
                <h2 className="text-[14px] font-semibold text-gray-700">Vitals</h2>
                <button
                    className="retro-btn back-color text-white"
                    onClick={() => setShowVitalsForm(true)}>
                    New
                </button>
            </div>
            <div className="w-full  border overflow-auto min-h-[62vh]">
                <div className="overflow-x-auto ">
                    <table className="min-w-full background-color text-sm text-gray-800">
                        <thead className="back-color text-white text-[14px] capitalize sticky top-0 z-20">
                            <tr>
                                <th className="px-4 py-2 text-left">
                                        <div className='flex gap-2 items-center'>
                                            Blood Pressure
                                            <ArrowDownUp size={12} onClick={() => requestSort('bloodPressure')} />
                                        </div>
                                </th>
                                <th className="px-4 py-2 text-left">
                                        <div className='flex gap-2 items-center'>
                                            Heart Rate
                                            <ArrowDownUp size={12} onClick={() => requestSort('heartRate')} />
                                        </div>
                                </th>
                                <th className="px-4 py-2 text-left">
                                        <div className='flex gap-2 items-center'>
                                            Temperature
                                            <ArrowDownUp size={12} onClick={() => requestSort('temperature')} />
                                        </div>
                                </th>
                                <th className="px-4 py-2 text-left">
                                        <div className='flex gap-2 items-center'>
                                            Pulse
                                            <ArrowDownUp size={12} onClick={() => requestSort('pulse')} />
                                        </div>
                                </th>
                                <th className="px-4 py-2 text-left">
                                        <div className='flex gap-2 items-center'>
                                            Weight
                                            <ArrowDownUp size={12} onClick={() => requestSort('weight')} />
                                        </div>
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            {sortedItems.map((entry, index) => (
                                <tr key={index} className={`${index % 2 === 1 && 'bg-gray-200'} border-b border-gray-300 `}>
                                    <td className="px-4 py-2">{entry.bloodPressure}</td>
                                    <td className="px-4 py-2">{entry.heartRate}</td>
                                    <td className="px-4 py-2">{entry.temperature}</td>
                                    <td className="px-4 py-2">{entry.pulse}</td>
                                    <td className="px-4 py-2">{entry.weight}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
            <NewVital
                showVitalsForm={showVitalsForm}
                setShowVitalsForm={setShowVitalsForm}
                addVital={(data) => setVitals(prev => [...prev, data])}
            />
        </div>
    );
};

export default Vitals;
