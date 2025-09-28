import React, { useState } from 'react';
import { Switch, Checkbox, TextField, MenuItem, } from '@mui/material';
import dayjs from 'dayjs';
import PayrollSettingsModal from './PayrollSettings'

const sampleData = [
    {
        caregiver: 'Anderson, Mary J.',
        visits: [
            {
                date: '',
                time: '',
                client: '',
                service: '',
                overtime: 32,
                hours: 21.5,
                days: 1,
                interVisitMileage: '982.11 @ $0.50',
                mileage: '',
                expenses: '',
                qbStatus: ''
            },
            {
                date: 'Mon 03/10/25',
                time: '10:00AM - 12:00PM',
                client: 'Brown, Lisa',
                service: 'Home Based Care - Private Pay',
                overtime: 5,
                hours: 2,
                days: 1,
                interVisitMileage: '22.4 @ $0.50',
                mileage: 45.2,
                expenses: '',
                qbStatus: 'Not Submitted'
            },
            {
                date: 'Tue 03/11/25',
                time: '1:00PM - 3:00PM',
                client: 'Smith, John',
                service: 'Personal Care - Medicaid',
                overtime: 6,
                hours: 3,
                days: '',
                interVisitMileage: '',
                mileage: 38.6,
                expenses: '',
                qbStatus: 'Not Submitted'
            }
        ]
    },
    {
        caregiver: 'Thompson, Mark R.',
        visits: [
            {
                date: '',
                time: '',
                client: '',
                service: '',
                overtime: 40,
                hours: 30,
                days: 2,
                interVisitMileage: '612.34 @ $0.50',
                mileage: '',
                expenses: '',
                qbStatus: ''
            },
            {
                date: 'Wed 03/12/25',
                time: '9:00AM - 11:00AM',
                client: 'Doe, Jane',
                service: 'Companion Care',
                overtime: 8,
                hours: 2,
                days: '',
                interVisitMileage: '30.2 @ $0.50',
                mileage: '',
                expenses: '',
                qbStatus: 'Not Submitted'
            },
            {
                date: 'Thu 03/13/25',
                time: '1:00PM - 2:30PM',
                client: 'Garcia, Elena',
                service: 'Personal Care - Medicaid',
                overtime: 4,
                hours: 1.5,
                days: '',
                interVisitMileage: '',
                mileage: '',
                expenses: '',
                qbStatus: 'Not Submitted'
            }
        ]
    },
    {
        caregiver: 'Lewis, Patricia A.',
        visits: [
            {
                date: '',
                time: '',
                client: '',
                service: '',
                overtime: 25,
                hours: 18.5,
                days: 1,
                interVisitMileage: '415.67 @ $0.50',
                mileage: '',
                expenses: '',
                qbStatus: ''
            },
            {
                date: 'Fri 03/14/25',
                time: '2:00PM - 4:00PM',
                client: 'Nguyen, Minh',
                service: 'Companion Care',
                overtime: 6,
                hours: 2,
                days: '',
                interVisitMileage: '20.3 @ $0.50',
                mileage: 22.8,
                expenses: '',
                qbStatus: 'Not Submitted'
            },
            {
                date: 'Sat 03/15/25',
                time: '3:30PM - 5:00PM',
                client: 'Watson, Henry',
                service: 'Respite',
                overtime: 3,
                hours: 1.5,
                days: '',
                interVisitMileage: '',
                mileage: '',
                expenses: '',
                qbStatus: 'Not Submitted'
            }
        ]
    },
    {
        caregiver: 'Clark, Susan D.',
        visits: [
            {
                date: '',
                time: '',
                client: '',
                service: '',
                overtime: 30,
                hours: 22,
                days: 1,
                interVisitMileage: '389.01 @ $0.50',
                mileage: '',
                expenses: '',
                qbStatus: ''
            },
            {
                date: 'Sun 03/16/25',
                time: '8:00AM - 11:00AM',
                client: 'Lee, Kevin',
                service: 'Home Based Care - Private Pay',
                overtime: 8,
                hours: 3,
                days: '',
                interVisitMileage: '15.9 @ $0.50',
                mileage: '',
                expenses: '',
                qbStatus: 'Not Submitted'
            },
            {
                date: 'Mon 03/17/25',
                time: '12:30PM - 2:00PM',
                client: 'Reed, Daniel',
                service: 'Respite',
                overtime: 2,
                hours: 1.5,
                days: '',
                interVisitMileage: '',
                mileage: '',
                expenses: '',
                qbStatus: 'Not Submitted'
            }
        ]
    },
    {
        caregiver: 'Taylor, Emily S.',
        visits: [
            {
                date: '',
                time: '',
                client: '',
                service: '',
                overtime: 17.5,
                hours: 12.25,
                days: 1,
                interVisitMileage: '148.11 @ $0.50',
                mileage: '',
                expenses: '',
                qbStatus: ''
            },
            {
                date: 'Tue 03/18/25',
                time: '7:00AM - 8:00AM',
                client: 'Smith, John',
                service: 'Home Based Care - Private Pay',
                overtime: 1,
                hours: 1,
                days: '',
                interVisitMileage: '',
                mileage: '',
                expenses: '',
                qbStatus: 'Not Submitted'
            },
            {
                date: 'Wed 03/19/25',
                time: '8:00AM - 9:30AM',
                client: 'Turner, Alice',
                service: 'Companion Care',
                overtime: 1.5,
                hours: 1.5,
                days: '',
                interVisitMileage: '',
                mileage: 19.4,
                expenses: '',
                qbStatus: 'Not Submitted'
            }
        ]
    },
    {
        caregiver: 'Morgan, Olivia L.',
        visits: [
            {
                date: '',
                time: '',
                client: '',
                service: '',
                overtime: 9,
                hours: 7.25,
                days: 1,
                interVisitMileage: '123.50 @ $0.50',
                mileage: '',
                expenses: '',
                qbStatus: ''
            },
            {
                date: 'Thu 03/20/25',
                time: '12:00PM - 2:00PM',
                client: 'Watson, Henry',
                service: 'Respite',
                overtime: 2,
                hours: 2,
                days: '',
                interVisitMileage: '',
                mileage: 17.5,
                expenses: '',
                qbStatus: 'Not Submitted'
            },
            {
                date: 'Fri 03/21/25',
                time: '3:00PM - 5:00PM',
                client: 'Hall, Rebecca',
                service: 'Personal Care - Medicaid',
                overtime: 3,
                hours: 2,
                days: '',
                interVisitMileage: '',
                mileage: '',
                expenses: '',
                qbStatus: 'Not Submitted'
            }
        ]
    }
];

const PayrollPage = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [showPaid, setShowPaid] = useState(true);
    const [biWeekly, setBiWeekly] = useState(false);
    const [startDate, setStartDate] = useState(dayjs('2025-03-10'));
    const [showModal,setShowModal] = useState(false);

    const periodLength = biWeekly ? 14 : 7;
    const endDate = startDate.add(periodLength - 1, 'day');

    const handlePrev = () => setStartDate(startDate.subtract(periodLength, 'day'));
    const handleNext = () => setStartDate(startDate.add(periodLength, 'day'));
    const handleCurrent = () => setStartDate(dayjs().startOf('week'));

    const filteredData = sampleData
        .map(({ caregiver, visits }) => {
            const filteredVisits = visits.filter((v) => {
                const term = searchTerm.toLowerCase();
                return (
                    caregiver.toLowerCase().includes(term) ||
                    v.client.toLowerCase().includes(term) ||
                    v.service.toLowerCase().includes(term)
                );
            });
            return filteredVisits.length > 0 ? { caregiver, visits: filteredVisits } : null;
        }).filter(Boolean);

    return (
        <div className="p-2 space-y-6">
            <div className=" p-2  border ">
                {/* Header */}
                <div className="flex flex-col mt-2 md:flex-row items-stretch md:items-center justify-between p-2 mb-2 border background-color">
                    <h2 className="text-[15px] font-semibold text-gray-700">Payroll Batch</h2>
                    <div className="flex items-center gap-4">
                        <button className='retro-btn' onClick={() => setShowModal(true)}>Settings</button>
                        <span className="text-sm font-medium text-gray-600">Show Paid</span>
                        <Switch checked={showPaid} onChange={() => setShowPaid(!showPaid)} />
                    </div>
                </div>

                {/* Controls */}
                <div className="flex flex-col mt-2 md:flex-row items-stretch md:items-center justify-between p-2 mb-2 border background-color">
                    <div className="flex items-center gap-3">
                        <label className="text-[14px] font-medium text-gray-600">Week</label>
                        <input
                            size="small"
                            value={startDate.format('MMM DD, YYYY')}
                            disabled
                            className='retro-input w-40' />
                        <button className='retro-btn' onClick={handlePrev} >PREV</button>
                        <button className='retro-btn'  onClick={handleCurrent} >CURRENT</button>
                        <button className='retro-btn'  onClick={handleNext} >NEXT</button>
                    </div>

                    <div className="flex items-center gap-3">
                        <label className="text-[14px] font-medium text-gray-600">Payroll Period</label>
                        <input className="retro-input w-40" type="date" value={startDate.format('YYYY-MM-DD')} disabled />
                        <span className="text-sm text-gray-600">to</span>
                        <input className="retro-input w-40" type="date" value={endDate.format('YYYY-MM-DD')} disabled />
                    </div>

                    <div className="flex items-center gap-3">
                        <span className="text-sm text-gray-600">Bi-Weekly</span>
                        <Switch checked={biWeekly} onChange={() => setBiWeekly(!biWeekly)} />
                    </div>
                </div>

                {/* Filters */}
                <div className="flex flex-col mt-2 md:flex-row items-stretch md:items-center justify-between p-2 mb-2 border background-color">
                    <select className="retro-input w-40" label="Caregiver Class" defaultValue="All">
                        <option value="All">All</option>
                    </select>

                    <div className="flex items-center gap-2 text-sm">
                        <Checkbox checked />
                        <label>Group by Caregiver</label>
                    </div>
                </div>

                {/* Table */}
                <div className="overflow-auto border max-h-[55vh]  rounded">
                    <table className="w-full text-[12px] text-gray-700 border-collapse">
                        <thead className="table-background-color sticky top-0 z-10  text-left">
                            <tr>
                                <th className="border  px-2 py-1">Caregiver</th>
                                <th className="border  px-2 py-1">Visit Date</th>
                                <th className="border  px-2 py-1">Client</th>
                                <th className="border  px-2 py-1">Service</th>
                                <th className="border  px-2 py-1 text-right">Overtime</th>
                                <th className="border  px-2 py-1 text-right">Hours</th>
                                <th className="border  px-2 py-1 text-right">Days</th>
                                <th className="border  px-2 py-1">Inter-Visit Mileage</th>
                                <th className="border  px-2 py-1">Mileage</th>
                                <th className="border  px-2 py-1">Expenses</th>
                                <th className="border  px-2 py-1">QB Status</th>
                            </tr>
                        </thead>
                        <tbody className='background-color'>
                            {filteredData.map((group, groupIdx) =>
                                group.visits.map((visit, idx) => (

                                    <tr key={`${groupIdx}-${idx}`} className="border ">
                                        {idx === 0 && (
                                            <td
                                                rowSpan={group.visits.length}
                                                className="border-r  bg-blue-50 text-center align-middle font-semibold"
                                            >
                                                {group.caregiver}
                                            </td>
                                        )}
                                        <td className={`px-2 border  py-1 ${idx === 0 && 'bg-blue-50'}`}>{`${visit.date} ${visit.time}`}</td>
                                        <td className={`px-2 border  py-1 ${idx === 0 && 'bg-blue-50'}`}>{visit.client}</td>
                                        <td className={`px-2 border  py-1 ${idx === 0 && 'bg-blue-50'}`}>{visit.service}</td>
                                        <td className={`px-2 border  py-1 text-right text-red-600 font-bold ${idx === 0 && 'bg-blue-50'}`}>
                                            {visit.overtime > 0 ? visit.overtime.toFixed(2) : ''}
                                        </td>
                                        <td className={`px-2 border  py-1 text-right ${idx === 0 && 'bg-blue-50'}`}>{visit.hours}</td>
                                        <td className={`px-2 border  py-1 text-right ${idx === 0 && 'bg-blue-50'}`}>{visit.days}</td>
                                        <td className={`px-2 border  py-1 ${idx === 0 && 'bg-blue-50'}`}>{visit.interVisitMileage}</td>
                                        <td className={`px-2 border  py-1 ${idx === 0 && 'bg-blue-50'}`}>{visit.mileage}</td>
                                        <td className={`px-2 border  py-1 ${idx === 0 && 'bg-blue-50'}`}>{visit.expenses}</td>
                                        <td className={`px-2 border  py-1 ${idx === 0 && 'bg-blue-50'}`}>{visit.qbStatus}</td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
            <PayrollSettingsModal setShowModal={setShowModal} showModal={showModal}/>
        </div>
    );
};

export default PayrollPage;
