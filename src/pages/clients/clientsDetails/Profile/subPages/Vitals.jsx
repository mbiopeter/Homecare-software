import React, { useState } from 'react';
import { NewVital } from './subPagesComponents/Popups';

/* const initialVitals = [
    {
        bloodPressure: '120/80',
        heartRate: '72 bpm',
        temperature: '98.6 °F',
        pulse: '72',
        weight: '150 lbs',
    },
    {
        bloodPressure: '130/85',
        heartRate: '76 bpm',
        temperature: '99.1 °F',
        pulse: '76',
        weight: '155 lbs',
    },
]; */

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

    return (
        <div className="px-6 w-full bg-gray-100">
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-[14px] font-semibold text-gray-700">Vitals</h2>
                <button
                    className="py-1 px-2 rounded-sm bg-[#3B5998] cursor-pointer text-white font-bold text-[14px]"
                    onClick={() => setShowVitalsForm(true)}>
                    New
                </button>
            </div>
            <div className="w-full bg-white rounded-sm shadow-md overflow-auto">
                <div className="overflow-x-auto max-h-40">
                    <table className="min-w-full text-sm text-gray-800">
                        <thead className="bg-[#3B5998] text-white text-[14px] capitalize sticky top-0 z-20">
                            <tr>
                                <th className="px-4 py-2 text-left">Blood Pressure</th>
                                <th className="px-4 py-2 text-left">Heart Rate</th>
                                <th className="px-4 py-2 text-left">Temperature</th>
                                <th className="px-4 py-2 text-left">Pulse</th>
                                <th className="px-4 py-2 text-left">Weight</th>
                            </tr>
                        </thead>
                        <tbody>
                            {vitals.map((entry, index) => (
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
