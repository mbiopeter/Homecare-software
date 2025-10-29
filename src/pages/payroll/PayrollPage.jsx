import React, { useState } from 'react';
import { Switch } from '@mui/material';
import dayjs from 'dayjs';
import PayrollSettingsModal from './PayrollSettings';

const normalRate = 10;
const overtimeRate = 15;

const sampleData = [
    {
        caregiver: 'Anderson, Mary J.',
        class: 'A',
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
                paid: true,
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
                paid: false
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
                paid: true
            }
        ]
    },
    {
        caregiver: 'Thompson, Mark R.',
        class: 'B',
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
                paid: true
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
                paid: false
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
                paid: true
            }
        ]
    },
    {
        caregiver: 'Lewis, Patricia A.',
        class: 'C',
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
                paid: true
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
                paid: false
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
                paid: true
            }
        ]
    },
    {
        caregiver: 'Clark, Susan D.',
        class: 'A',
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
                paid: false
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
                paid: true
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
                paid: false
            }
        ]
    },
    {
        caregiver: 'Taylor, Emily S.',
        class: 'B',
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
                paid: true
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
                paid: false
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
                paid: true
            }
        ]
    },
    {
        caregiver: 'Morgan, Olivia L.',
        class: 'C',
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
                paid: true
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
                paid: false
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

                paid: true
            }
        ]
    }
];

const PayrollPage = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [showPaid, setShowPaid] = useState(true);
    const [biWeekly, setBiWeekly] = useState(false);
    const [startDate, setStartDate] = useState(dayjs('2025-03-10'));
    const [showModal, setShowModal] = useState(false);
    const [classFilter, setClassFilter] = useState('All');

    const periodLength = biWeekly ? 14 : 7;
    const endDate = startDate.add(periodLength - 1, 'day');

    const handlePrev = () => setStartDate(startDate.subtract(periodLength, 'day'));
    const handleNext = () => setStartDate(startDate.add(periodLength, 'day'));
    const handleCurrent = () => setStartDate(dayjs().startOf('week'));

    const fmt = (num) => {
        const n = typeof num === 'number' ? num : Number(num || 0);
        return n.toLocaleString('en-US', { style: 'currency', currency: 'USD' });
    };

    const filteredData = sampleData
        .filter((d) => classFilter === 'All' || d.class === classFilter)
        .map(({ caregiver, visits, class: caregiverClass }) => {
            const visitsCopy = visits.map((v) => ({ ...v }));

            const subsequent = visitsCopy.slice(1);

            const computedVisits = visitsCopy.map((v, i) => {
                if (i === 0) {
                    return { ...v };
                }

                const hours = Number(v.hours || 0);
                const overtime = Number(v.overtime || 0);

                let expensesVal = 0;
                if (v.expenses === '' || v.expenses === null || typeof v.expenses === 'undefined') {
                    expensesVal = 50;
                } else if (typeof v.expenses === 'number') {
                    expensesVal = v.expenses;
                } else {
                    const cleaned = String(v.expenses).replace(/[^0-9.-]+/g, '');
                    const parsed = parseFloat(cleaned);
                    expensesVal = isNaN(parsed) ? 50 : parsed;
                }

                const totalAmount = (hours * normalRate) + (overtime * overtimeRate) + expensesVal;
                const bonus = totalAmount * 0.04;
                const netAmount = totalAmount + bonus;

                return {
                    ...v,
                    _computedExpenses: expensesVal,
                    _computedBonus: bonus,
                    _computedTotalAmount: totalAmount,
                    _computedNetAmount: netAmount
                };
            });

            const totalOvertime = subsequent.reduce((sum, v) => sum + (Number(v.overtime) || 0), 0);
            const totalHours = subsequent.reduce((sum, v) => sum + (Number(v.hours) || 0), 0);
            const totalDays = subsequent.reduce((sum, v) => {
                if (typeof v.days === 'number') return sum + v.days;
                const parsed = parseFloat(v.days);
                return sum + (isNaN(parsed) ? 0 : parsed);
            }, 0);

            const totalInterVisitMileage = subsequent.reduce((sum, v) => {
                const txt = v.interVisitMileage || '';
                const match = txt.match(/([\d,.]+)\s*@/);
                if (match) {
                    const num = parseFloat(match[1].replace(/,/g, '')) || 0;
                    return sum + num;
                }
                return sum;
            }, 0);

            const totalExpenses = computedVisits.slice(1).reduce((sum, v) => {
                return sum + (Number(v._computedExpenses || 0));
            }, 0);

            const totalAmountSum = computedVisits.slice(1).reduce((sum, v) => {
                return sum + (Number(v._computedTotalAmount || 0));
            }, 0);

            const totalBonusSum = computedVisits.slice(1).reduce((sum, v) => {
                return sum + (Number(v._computedBonus || 0));
            }, 0);

            const totalNetSum = computedVisits.slice(1).reduce((sum, v) => {
                return sum + (Number(v._computedNetAmount || 0));
            }, 0);

            if (computedVisits.length > 0) {
                computedVisits[0].overtime = totalOvertime;
                computedVisits[0].hours = totalHours;
                computedVisits[0].days = totalDays;
                computedVisits[0].interVisitMileage = `${totalInterVisitMileage.toFixed(2)} @ $0.50`;
                computedVisits[0]._computedExpenses = totalExpenses;
                computedVisits[0]._computedBonus = totalBonusSum;
                computedVisits[0]._computedTotalAmount = totalAmountSum;
                computedVisits[0]._computedNetAmount = totalNetSum;
            }

            const filteredVisits = computedVisits.filter((v) => {
                const term = searchTerm.toLowerCase();
                const matchesSearch =
                    caregiver.toLowerCase().includes(term) ||
                    (v.client || '').toLowerCase().includes(term) ||
                    (v.service || '').toLowerCase().includes(term);
                const matchesPaid = showPaid ? true : !v.paid;
                return matchesSearch && matchesPaid;
            });

            return filteredVisits.length > 0 ? { caregiver, class: caregiverClass, visits: filteredVisits } : null;
        })
        .filter(Boolean);

    return (
        <div className="p-2">
            <div className="p-2 border">
                <div className="flex flex-col mt-2 md:flex-row items-stretch md:items-center justify-between p-2 mb-2 border background-color">
                    <h2 className="text-[15px] font-semibold text-gray-700">Payroll Batch</h2>
                    <div className="flex items-center gap-4">
                        <button className="retro-btn" onClick={() => setShowModal(true)}>Settings</button>
                        <span className="text-sm font-medium text-gray-600">Show Paid</span>
                        <Switch checked={showPaid} onChange={() => setShowPaid(!showPaid)} />
                    </div>
                </div>

                <div className="flex flex-col mt-2 md:flex-row items-stretch md:items-center justify-between p-2 mb-2 border background-color">
                    <div className="flex items-center gap-3">
                        <label className="text-[14px] font-medium text-gray-600">Week</label>
                        <input size="small" value={startDate.format('MMM DD, YYYY')} disabled className="retro-input w-40" />
                        <button className="retro-btn" onClick={handlePrev}>PREV</button>
                        <button className="retro-btn" onClick={handleCurrent}>CURRENT</button>
                        <button className="retro-btn" onClick={handleNext}>NEXT</button>
                    </div>

                    <div className="flex items-center gap-3">
                        <label className="text-[14px] font-medium text-gray-600">Payroll Period</label>
                        <input className="retro-input w-40" type="date" value={startDate.format('YYYY-MM-DD')} disabled />
                        <span className="text-sm text-gray-600">to</span>
                        <input className="retro-input w-40" type="date" value={endDate.format('YYYY-MM-DD')} disabled />
                    </div>
                </div>

                <div className="flex flex-col mt-2 md:flex-row items-stretch md:items-center justify-between p-2 mb-2 border background-color">
                    <div className='flex flex-row gap-4 items-center'>
                        <select className="retro-input w-40" value={classFilter} onChange={(e) => setClassFilter(e.target.value)}>
                            <option value="All">All</option>
                            <option value="A">Class A</option>
                            <option value="B">Class B</option>
                            <option value="C">Class C</option>
                        </select>
                        <div className="flex items-center gap-3">
                            <span className="text-sm text-gray-600">Bi-Weekly</span>
                            <Switch checked={biWeekly} onChange={() => setBiWeekly(!biWeekly)} />
                        </div>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                        <button className='retro-btn'>Run PayRoll</button>
                    </div>
                </div>

                <div className="overflow-auto border max-h-[55vh] rounded">
                    <table className="w-full text-[12px] text-gray-700 border-collapse">
                        <thead className="table-background-color sticky top-0 z-10 text-left">
                            <tr>
                                <th className="border px-2 py-1">Caregiver</th>
                                <th className="border px-2 py-1">Visit Date</th>
                                <th className="border px-2 py-1">Client</th>
                                <th className="border px-2 py-1">Service</th>
                                <th className="border px-2 py-1 text-right">Overtime</th>
                                <th className="border px-2 py-1 text-right">Hours</th>
                                <th className="border px-2 py-1 text-right">Days</th>
                                <th className="border px-2 py-1">Inter-Visit Mileage</th>
                                <th className="border px-2 py-1">Mileage</th>
                                <th className="border px-2 py-1">Expenses</th>
                                <th className="border px-2 py-1 text-right">Bonus (4%)</th>
                                <th className="border px-2 py-1 text-right">Total Amount</th>
                                <th className="border px-2 py-1 text-right">Net Amount</th>
                            </tr>
                        </thead>
                        <tbody className="background-color">
                            {filteredData.map((group, groupIdx) =>
                                group.visits.map((visit, idx) => {
                                    const hours = Number(visit.hours || 0);
                                    const overtime = Number(visit.overtime || 0);

                                    const perVisitTotal = (hours * normalRate) + (overtime * overtimeRate);

                                    const expVal = idx === 0
                                        ? Number(visit._computedExpenses || 0)
                                        : Number(visit._computedExpenses || 0);

                                    const bonusVal = idx === 0
                                        ? Number(visit._computedBonus || 0)
                                        : Number(visit._computedBonus || 0);

                                    const totalAmountVal = idx === 0
                                        ? Number(visit._computedTotalAmount || 0)
                                        : Number(visit._computedTotalAmount || 0);

                                    const netAmountVal = idx === 0
                                        ? Number(visit._computedNetAmount || 0)
                                        : Number(visit._computedNetAmount || 0);

                                    return (
                                        <tr key={`${groupIdx}-${idx}`} className="border">
                                            {idx === 0 && (
                                                <td
                                                    rowSpan={group.visits.length}
                                                    className="border-r bg-blue-50 text-center align-middle font-semibold">
                                                    <div>{group.caregiver}</div>
                                                    <div className="text-xs text-gray-500">Class {group.class}</div>
                                                </td>
                                            )}
                                            <td className={`px-2 border border-black py-1 ${idx === 0 && 'bg-blue-50'}`}>{`${visit.date} ${visit.time}`}</td>
                                            <td className={`px-2 border border-black py-1 ${idx === 0 && 'bg-blue-50'}`}>{visit.client}</td>
                                            <td className={`px-2 border border-black py-1 ${idx === 0 && 'bg-blue-50'}`}>{visit.service}</td>
                                            <td className={`px-2 border border-black py-1 text-right text-red-600 font-bold ${idx === 0 && 'bg-blue-50'}`}>
                                                {visit.overtime > 0 ? Number(visit.overtime).toFixed(2) : ''}
                                            </td>
                                            <td className={`px-2 border border-black py-1 text-right ${idx === 0 && 'bg-blue-50'}`}>{visit.hours}</td>
                                            <td className={`px-2 border border-black py-1 text-right ${idx === 0 && 'bg-blue-50'}`}>{visit.days}</td>
                                            <td className={`px-2 border border-black py-1 ${idx === 0 && 'bg-blue-50'}`}>{visit.interVisitMileage}</td>
                                            <td className={`px-2 border border-black py-1 ${idx === 0 && 'bg-blue-50'}`}>{visit.mileage}</td>

                                            <td className={`px-2 border border-black py-1 text-right font-semibold ${idx === 0 ? 'bg-blue-50 text-blue-700' : ''}`}>
                                                {fmt(expVal)}
                                            </td>

                                            <td className={`px-2 border border-black py-1 text-right font-semibold ${idx === 0 ? 'bg-blue-50 text-blue-700' : ''}`}>
                                                {fmt(bonusVal)}
                                            </td>

                                            <td className={`px-2 border border-black py-1 text-right font-semibold ${idx === 0 ? 'bg-blue-50 text-blue-700' : ''}`}>
                                                {fmt(totalAmountVal)}
                                            </td>

                                            <td className={`px-2 border border-black py-1 text-right font-semibold ${idx === 0 ? 'bg-blue-50 text-blue-700' : ''}`}>
                                                {fmt(netAmountVal)}
                                            </td>
                                        </tr>
                                    );
                                })
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            <PayrollSettingsModal setShowModal={setShowModal} showModal={showModal} />
        </div>
    );
};

export default PayrollPage;
