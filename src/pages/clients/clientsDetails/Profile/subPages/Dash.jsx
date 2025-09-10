import React, { useState } from 'react';
import { sortData, toggleSort } from "../../../../../utils/sorting";
import { ArrowDownUp } from 'lucide-react';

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

    const [sortConfigVitals, setSortConfigVitals] = useState({ key: null, direction: null });
    const [sortConfigDiet, setSortConfigDiet] = useState({ key: null, direction: null });

    const sortedVitals = sortData(vitals, sortConfigVitals);
    const sortedDiet = sortData(dietOrders, sortConfigDiet);

    const requestSortVitals = (key) => {
        setSortConfigVitals(toggleSort(sortConfigVitals, key));
    };
    const requestSortDiets = (key) => {
        setSortConfigDiet(toggleSort(sortConfigDiet, key));
    };

    return (
        <div className="flex flex-col gap-6 px-2 py-1">
            <div className="grid grid-cols-1 md:grid-cols-[3fr_1fr] gap-6">
                {/* Vitals Table */}
                <div className="shadow-md max-h-60 border overflow-auto">
                <div className="back-color  text-white px-4 py-2 font-medium text-sm sticky top-0 z-30">Most Recent Vitals</div>
                    <table className="min-w-full text-[14px] text-gray-700">
                        <thead className="table-background-color sticky top-[36px] z-20 border-b  text-left text-xs uppercase">
                            <tr>
                                <th className="px-4 py-2">                                 
                                    <div className='flex gap-2 items-center'>
                                        <span>Vital sign</span>
                                        <ArrowDownUp size={12} onClick={() => requestSortVitals('vital')} />
                                    </div>
                                </th>
                                <th className="px-4 py-2">
                                <th className="px-4 py-2">                                 
                                    <div className='flex gap-2 items-center'>
                                        <span>Value</span>
                                        <ArrowDownUp size={12} onClick={() => requestSortVitals('value')} />
                                    </div>
                                </th>
                                </th>
                                <th className="px-4 py-2">
                                <th className="px-4 py-2">                                 
                                    <div className='flex gap-2 items-center'>
                                        <span>Date</span>
                                        <ArrowDownUp size={12} onClick={() => requestSortVitals('date')} />
                                    </div>
                                </th>
                                </th>
                                <th className="px-4 py-2">
                                <th className="px-4 py-2">                                 
                                    <div className='flex gap-2 items-center'>
                                        <span>Time</span>
                                        <ArrowDownUp size={12} onClick={() => requestSortVitals('time')} />
                                    </div>
                                </th>
                                </th>
                            </tr>
                        </thead>
                        <tbody className='background-color'>
                        {sortedVitals.map((item, index) => (
                            <tr key={index} className={` border-b last:border-0`}>
                                <td className="px-4 py-2">{item.vital}</td>
                                <td className="px-4 py-2 font-bold">{item.value}</td>
                                <td className="px-4 py-2 font-bold">{item.date}</td>
                                <td className="px-4 py-2 font-bold">{item.time}</td>
                            </tr>
                        ))}
                        </tbody>
                    </table>
                </div>

                {/* CAA List */}
                <div className=" shadow-md border max-h-60 overflow-auto">
                    <div className="back-color back-color text-white px-4 py-2 font-medium text-[14px] sticky top-0 z-30">
                        Proceed to Care Plan RAPs
                    </div>
                    <ul className="text-[14px] background-color text-gray-800">
                        {caaList.map((item, index) => (
                            <li key={index} className={` border-b p-2 last:border-none`}>
                                {item}
                            </li>
                        ))}
                    </ul>
                </div>

            </div>

            <div className="grid grid-cols-1 md:grid-cols-[3fr_1fr] gap-6">
                {/* Diet Table */}
                <div className="bg-white border md:max-h-60 overflow-auto">
                <div className="back-color text-white px-4 py-2 font-medium text-[14px] sticky top-0 z-30">Diet</div>
                    <table className="min-w-full table-background-color text-sm text-gray-700">
                        <thead className=" sticky top-[36px] z-20 border-b border-b-gray-300 text-left text-xs uppercase">
                            <tr>
                                <th className="px-4 py-2">
                                <th className="px-4 py-2">                                 
                                    <div className='flex gap-2 items-center'>
                                        <span>Start Date</span>
                                        <ArrowDownUp size={12} onClick={() => requestSortDiets('startDate')} />
                                    </div>
                                </th>
                                </th>
                                <th className="px-4 py-2">
                                <th className="px-4 py-2">                                 
                                    <div className='flex gap-2 items-center'>
                                        <span>Order Category</span>
                                        <ArrowDownUp size={12} onClick={() => requestSortDiets('category')} />
                                    </div>
                                </th>
                                </th>
                                <th className="px-4 py-2">
                                <th className="px-4 py-2">                                 
                                    <div className='flex gap-2 items-center'>
                                        <span>Orders</span>
                                        <ArrowDownUp size={12} onClick={() => requestSortDiets('order')} />
                                    </div>
                                </th>
                                </th>
                                <th className="px-4 py-2">
                                <th className="px-4 py-2">                                 
                                    <div className='flex gap-2 items-center'>
                                        <span>Order status</span>
                                        <ArrowDownUp size={12} onClick={() => requestSortDiets('status')} />
                                    </div>
                                </th>
                                </th>
                                <th className="px-4 py-2">
                                <th className="px-4 py-2">                                 
                                    <div className='flex gap-2 items-center'>
                                        <span>Revision Date</span>
                                        <ArrowDownUp size={12} onClick={() => requestSortDiets('revisionDate')} />
                                    </div>
                                </th>
                                </th>
                            </tr>
                        </thead>
                        <tbody className='background-color'>
                            {sortedDiet.map((item, index) => (
                                <tr key={index} className={` border-b  last:border-0`}>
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
                <div className="bg-white border md:max-h-60 overflow-auto">
                    <div className="back-color text-white px-4 py-2 font-medium text-sm sticky top-0 z-30">Activities of Daily Living</div>
                        <ul className="text-[14px] background-color text-gray-800">
                            {adlActivities.map((item, index) => (
                            <li
                                key={index}
                                className={` p-2 border-b border-b-gray-300 pb-1 last:border-none`}>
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
