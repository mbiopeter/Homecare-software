import React from 'react';

const caaList = [
    'Cognitive Loss / Dementia',
    'Communication',
    'ADL Functional / Rehabilitation Potential',
    'Urinary Incontinence and Indwelling Catheter',
    'Behavioral Symptoms',
    'Falls',
    'Nutritional Status',
    'Pressure Ulcer/Injury',
    'Psychotropic Drug Use',
];

const dietOrders = [
    {
        startDate: '4/15/2023',
        category: 'Therapeutic',
        order: 'Low Sodium Diet',
        status: 'Active',
        revisionDate: '5/1/2023',
    },
    {
        startDate: '3/20/2023',
        category: 'Supplement',
        order: 'Ensure Plus, 2x daily',
        status: 'Discontinued',
        revisionDate: '4/25/2023',
    },
];

const adlActivities = [
    { activity: 'Bathing assistance' },
    { activity: 'Toileting support' },
    { activity: 'Mobility supervision' },
];

const Dash = ({CurrentVitals, selectedClient}) => {

    const lastSeen = selectedClient?.user?.lastSeen;

    let date = "N/A";
    let time = "N/A";

    if (lastSeen) {
        const [datePart, timePart] = lastSeen.split(" ");
        date = new Date(datePart).toLocaleDateString();
        time = timePart.substring(0, 5); 
    }
    const vitals = [
        { vital: 'Weight', value: CurrentVitals.weight, date:date, time: time },
        { vital: 'Blood Pressure', value:CurrentVitals.bloodPressure, date:date, time: time },
        { vital: 'Temperature', value: CurrentVitals.temperature, date:date, time: time },
        { vital: 'Pulse', value: CurrentVitals.pulse, date:date, time: time },
        { vital: 'Respirations', value: '7', date:date, time: time },
        { vital: 'Blood Sugar', value: '10.0', date:date, time: time },
        { vital: 'O2 sats', value: '96.0 %', date:date, time: time },
        { vital: 'Height', value: '139.0', date: date, time: time },
    ];

    return (
        <div className="flex flex-col gap-6 px-6 py-1 bg-gray-100">
            <div className="grid grid-cols-1 md:grid-cols-[3fr_1fr] gap-6">
                {/* Vitals Table */}
                <div className="bg-white shadow-md max-h-60 rounded-sm overflow-auto">
                <div className="bg-[#3B5998] text-white px-4 py-2 font-medium text-sm sticky top-0 z-30">Most Recent Vitals</div>
                    <table className="min-w-full text-[14px] text-gray-700">
                        <thead className="bg-gray-200 sticky top-[36px] z-20 border-b border-b-gray-300 text-left text-xs uppercase">
                            <tr>
                                <th className="px-4 py-2">Vital Sign</th>
                                <th className="px-4 py-2">Recent Value</th>
                                <th className="px-4 py-2">Date</th>
                                <th className="px-4 py-2">Time</th>
                            </tr>
                        </thead>
                        <tbody>
                        {vitals.map((item, index) => (
                            <tr key={index} className={`${index % 2 === 1 && 'bg-gray-200'} border-b border-b-gray-300 last:border-0`}>
                                <td className="px-4 py-2">{item.vital}</td>
                                <td className="px-4 py-2">{item.value}</td>
                                <td className="px-4 py-2">{item.date}</td>
                                <td className="px-4 py-2">{item.time}</td>
                            </tr>
                        ))}
                        </tbody>
                    </table>
                </div>

                {/* CAA List */}
                <div className="bg-white shadow-md rounded-sm max-h-60 overflow-auto">
                    <div className="bg-[#3B5998] text-white px-4 py-2 font-medium text-[14px] sticky top-0 z-30">
                        Proceed to Care Plan RAPs
                    </div>
                    <ul className="text-[14px] text-gray-800">
                        {caaList.map((item, index) => (
                            <li key={index} className={`${index % 2 === 1 && 'bg-gray-200'} border-b border-b-gray-300 p-2 last:border-none`}>
                                {item}
                            </li>
                        ))}
                    </ul>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-[3fr_1fr] gap-6">
                {/* Diet Table */}
                <div className="bg-white shadow-md rounded-sm md:max-h-60 overflow-auto">
                <div className="bg-[#3B5998] text-white px-4 py-2 font-medium text-[14px] sticky top-0 z-30">Diet</div>
                    <table className="min-w-full text-sm text-gray-700">
                        <thead className="bg-gray-200 sticky top-[36px] z-20 border-b border-b-gray-300 text-left text-xs uppercase">
                            <tr>
                                <th className="px-4 py-2">Start Date</th>
                                <th className="px-4 py-2">Order Category</th>
                                <th className="px-4 py-2">Order</th>
                                <th className="px-4 py-2">Order Status</th>
                                <th className="px-4 py-2">Revision Date</th>
                            </tr>
                        </thead>
                        <tbody>
                            {dietOrders.map((item, index) => (
                                <tr key={index} className={`${index % 2 === 1 && 'bg-gray-200'} border-b border-gray-300 last:border-0`}>
                                    <td className="px-4 py-2">{item.startDate}</td>
                                    <td className="px-4 py-2">{item.category}</td>
                                    <td className="px-4 py-2">{item.order}</td>
                                    <td className="px-4 py-2">{item.status}</td>
                                    <td className="px-4 py-2">{item.revisionDate}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* ADL Activities */}
                <div className="bg-white shadow-md rounded-sm md:max-h-60 overflow-auto">
                    <div className="bg-[#3B5998] text-white px-4 py-2 font-medium text-sm sticky top-0 z-30">Activities of Daily Living</div>
                        <ul className="text-[14px] text-gray-800">
                            {adlActivities.map((item, index) => (
                            <li
                                key={index}
                                className={`${index % 2 === 1 && 'bg-gray-200'} p-2 border-b border-b-gray-300 pb-1 last:border-none`}
                            >
                                {item.activity}
                            </li>
                            ))}
                        </ul>
                    </div>
            </div>
        </div>
    );
};

export default Dash;
