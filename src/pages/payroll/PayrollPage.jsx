import React, { useState } from 'react';
import SearchIcon from '@mui/icons-material/Search';
import { Switch, Checkbox } from '@mui/material';
import dayjs from 'dayjs';

const sampleData = [
    {
        caregiver: 'Al, Dennis',
        visits: [
            { date: 'Sun 03/30/2025', time: '12:00AM - 2:15AM', client: 'Bobby, Billy', service: 'Personal Care', overtime: 0 },
            { date: 'Tue 04/01/2025', time: '3:15PM - 12:00AM', client: 'Bobby, Billy', service: 'Personal Care', overtime: 0 },
            { date: 'Wed 04/02/2025', time: '12:00AM - 2:15AM', client: 'Bobby, Billy', service: 'Personal Care', overtime: 0 },
            { date: 'Wed 04/02/2025', time: '3:15PM - 12:00AM', client: 'Bobby, Billy', service: 'Personal Care', overtime: 0 },
            { date: 'Thu 04/03/2025', time: '12:00AM - 2:15AM', client: 'Bobby, Billy', service: 'Personal Care', overtime: 314.0163 },
        ],
    },
    {
        caregiver: 'Smith, Jane',
        visits: [
            { date: 'Mon 03/31/2025', time: '8:00AM - 10:00AM', client: 'Doe, John', service: 'Companionship', overtime: 0 },
            { date: 'Tue 04/01/2025', time: '1:00PM - 4:00PM', client: 'Doe, John', service: 'Errands', overtime: 0 },
        ],
    },
    {
        caregiver: 'Nguyen, Lisa',
        visits: [
            { date: 'Fri 04/04/2025', time: '9:00AM - 12:00PM', client: 'Chang, Mei', service: 'Medication Assistance', overtime: 45.5 },
        ],
    },
    {
        caregiver: 'Brown, Michael',
        visits: [
            { date: 'Sat 04/05/2025', time: '6:00PM - 11:00PM', client: 'Allen, Paul', service: 'Night Supervision', overtime: 123.75 },
            { date: 'Sun 04/06/2025', time: '6:00PM - 11:00PM', client: 'Allen, Paul', service: 'Night Supervision', overtime: 0 },
        ],
    },
    {
        caregiver: 'Khan, Amina',
        visits: [
            { date: 'Mon 04/07/2025', time: '7:30AM - 9:30AM', client: 'Patel, Riya', service: 'Meal Prep', overtime: 0 },
            { date: 'Mon 04/07/2025', time: '1:00PM - 3:00PM', client: 'Patel, Riya', service: 'Mobility Support', overtime: 60 },
        ],
    },
];
const PayrollPage = () => {
    const [showPaid, setShowPaid] = useState(true);
    const [biWeekly, setBiWeekly] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const [startDate, setStartDate] = useState(dayjs('2025-03-30'));

    const periodLength = biWeekly ? 14 : 7;
    const endDate = startDate.add(periodLength - 1, 'day');

    const handlePrev = () => setStartDate(startDate.subtract(periodLength, 'day'));
    const handleNext = () => setStartDate(startDate.add(periodLength, 'day'));
    const handleCurrent = () => setStartDate(dayjs().startOf('week'));

    const filteredData = sampleData
        .map(({ caregiver, visits }) => {
        const filteredVisits = visits.filter(v => {
            const term = searchTerm.toLowerCase();
            return (
            caregiver.toLowerCase().includes(term) ||
            v.client.toLowerCase().includes(term) ||
            v.service.toLowerCase().includes(term)
            );
        });
        return filteredVisits.length > 0 ? { caregiver, visits: filteredVisits } : null;
        })
        .filter(Boolean);

    return (
        <div className="p-6 space-y-6 bg-gray-50 overflow-hidden">
            <div className="bg-white p-6 rounded-md shadow-lg border border-gray-200">
                <div className='flex items-center justify-between'>
                    <h2 className="text-[18px] font-semibold mb-4 text-gray-700">Payroll Batch</h2>
                    <div className="flex flex-col justify-between">
                        <div className="flex justify-between items-center">
                            <label className="text-sm font-medium">Show Paid</label>
                            <Switch checked={showPaid} onChange={() => setShowPaid(!showPaid)} />
                        </div>
                    </div>
                </div>
                <p className="text-sm text-gray-600 mb-6">
                    Select the verified visits you would like to include in this payroll batch.
                </p>

                {/* Period Controls */}
                <div className="flex flex-row justify-between gap-10">
                    <div className='flex flex-row items-center gap-5'>
                        <label className="block text-[15px] font-medium mb-1 text-gray-600">Week</label>
                        <div className="flex gap-5 items-center">
                            <input type="text" className="border border-gray-300 rounded px-2 py-2 text-sm text-gray-600" value={startDate.format('MMM DD, YYYY')} disabled/>
                            <button className="px-3 py-2 border text-sm bg-[#291083] text-white rounded" onClick={handlePrev}>PREV</button>
                            <button className="px-3 py-2 border text-sm bg-[#291083] text-white rounded" onClick={handleCurrent}>CURRENT</button>
                            <button className="px-3 py-2 border text-sm bg-[#291083] text-white rounded" onClick={handleNext}>NEXT</button>
                        </div>

                        <div className="flex items-center mt-2 space-x-2">
                            <Switch checked={biWeekly} onChange={() => setBiWeekly(!biWeekly)} />
                            <span className="text-sm text-gray-700">Bi-Weekly</span>
                            </div>
                    </div>

                    <div className='flex flex-row gap-5 items-center'>
                        <label className="block text-[15px] text-gray-600 font-medium mb-1">Payroll Period</label>
                        <div className="flex items-center space-x-2">
                            <input type="date" className="border border-gray-300 rounded px-2 py-2 text-sm" value={startDate.format('YYYY-MM-DD')} disabled/>
                            <span className="text-gray-600 text-[15px]">to</span>
                            <input type="date" className="border border-gray-300 rounded px-2 py-2 text-sm" value={endDate.format('YYYY-MM-DD')} disabled/>
                        </div>
                    </div>

                </div>

                {/* Filters */}
                <div className="flex flex-row justify-between items-center mt-5">
                    <div className='flex flex-row gap-10 items-center'>
                        <div>
                            <label className="text-sm font-medium block mb-1">Caregiver Class</label>
                            <select className="w-full min-w-[250px] border border-gray-300 rounded px-2 py-2 outline-blue-500  text-sm">
                                <option value="All">All</option>
                            </select>
                        </div>
                        <div>
                            <label className="text-sm font-medium block mb-1">Client Region</label>
                            <select className="w-full border min-w-[250px] border-gray-300 rounded px-2 py-2 outline-blue-500  text-sm">
                                <option value="All">All</option>
                            </select>
                        </div>
                        <div>
                        <label className="text-sm font-medium block mb-1">Filter</label>
                            <input type="text" placeholder="Search caregiver, client or service" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="w-64 border border-gray-300 rounded min-w-[250px] px-3 py-2 outline-blue-500 text-sm"/>
                        </div>
                    </div>
                    <div className="flex items-center justify-center gap-2 text-sm">
                        <Checkbox checked />
                        <label>Group by Caregiver</label>
                    </div>
                </div>


                {/* Table */}
                <div className="overflow-x-auto border border-gray-200 shadow rounded mt-5 max-h-[45vh] overflow-auto">
                    <table className="min-w-full text-sm bg-white">
                        <thead className="bg-gray-100 text-gray-700 sticky top-0 left-0">
                        <tr>
                            <th className="p-3 font-medium text-left">Caregiver</th>
                            <th className="p-3 font-medium text-left">Visit Date</th>
                            <th className="p-3 font-medium text-left">Client</th>
                            <th className="p-3 font-medium text-left">Service</th>
                            <th className="p-3 font-medium text-right">Overtime</th>
                        </tr>
                        </thead>
                        <tbody>
                        {filteredData.map(({ caregiver, visits }) => (
                            <React.Fragment key={caregiver}>
                            {visits.map((visit, index) => (
                                <tr key={index} className="border-t border-gray-100 hover:bg-gray-50">
                                {index === 0 && (
                                    <td className="p-3 font-semibold text-blue-600" rowSpan={visits.length}>
                                    {caregiver}
                                    </td>
                                )}
                                <td className="p-3">{`${visit.date} ${visit.time}`}</td>
                                <td className="p-3">{visit.client}</td>
                                <td className="p-3">{visit.service}</td>
                                <td className={`p-3 text-right ${visit.overtime > 0 ? 'text-red-600 font-bold' : ''}`}>
                                    {visit.overtime > 0 ? visit.overtime.toFixed(4) : ''}
                                </td>
                                </tr>
                            ))}
                            </React.Fragment>
                        ))}
                        {filteredData.length === 0 && (
                            <tr>
                            <td className="p-4 text-center text-gray-500" colSpan={5}>No matching results</td>
                            </tr>
                        )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default PayrollPage;
