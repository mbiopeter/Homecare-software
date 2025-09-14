import React, { useState } from 'react';
import { Delete as DeleteIcon } from '@mui/icons-material';

const CaregiverPayDetails = () => {
    const [payRates, setPayRates] = useState([
        { service: '', rate: '', rateType: 'Hourly', frequency: 'Weekly', effectiveDate: '', note: '' }
    ]);

    const [overtimePolicy, setOvertimePolicy] = useState({
        isEnabled: false,
        multiplier: '1.5',
        appliesAfterHours: 40
    });

    const [holidayPay, setHolidayPay] = useState({
        enabled: false,
        type: '1.5x',
        flatAmount: '',
        holidays: [],
        note: '',
    });

    const [mileageReimbursement, setMileageReimbursement] = useState({
        enabled: false,
        type: 'perMile',
        amount: '',
        dailyCap: '',
        note: '',
    });

    const addPayRate = () => {
        setPayRates([
            ...payRates,
            { service: '', rate: '', rateType: 'Hourly', frequency: 'Weekly', effectiveDate: '', note: '' }
        ]);
    };

    const removePayRate = (index) => {
        setPayRates(payRates.filter((_, i) => i !== index));
    };

    const handlePayRateChange = (index, field, value) => {
        const updated = [...payRates];
        updated[index][field] = value;
        setPayRates(updated);
    };

    const collectData = () => {
        const payload = {
            payRates,
            overtimePolicy,
            holidayPay,
            mileageReimbursement
        };
        console.log('Sending to API:', payload);
    };

    return (
        <div className="p-2 w-full mx-auto space-y-6 h-[72vh] overflow-auto">
            <div className='w-full flex flex-row items-center justify-end'>
                <button onClick={collectData} className="retro-btn">
                    Save
                </button>
            </div>
            {/* Pay Rate Section */}
            <section className="border background-color p-4">
                <div className="border-b  mb-2">
                    <h2 className="text-[16px] font-semibold mb-2 text-black">Service Pay Rates</h2>
                </div>

                {payRates.map((item, index) => (
                    <div key={index} className="flex flex-wrap items-center gap-4 mb-3 relative py-3 px-2 rounded">
                        <div className="flex flex-col w-[20%]">
                            <label className="text-sm text-black mb-1">Service</label>
                            <input
                                type="text"
                                value={item.service}
                                onChange={(e) => handlePayRateChange(index, 'service', e.target.value)}
                                className="retro-input"
                                placeholder="e.g. Bathing Assist"/>
                        </div>
                        <div className="flex flex-col w-[15%]">
                            <label className="text-sm text-black mb-1">Rate ($)</label>
                            <input
                                type="number"
                                value={item.rate}
                                onChange={(e) => handlePayRateChange(index, 'rate', e.target.value)}
                                className="retro-input"/>
                        </div>
                        <div className="flex flex-col w-[19.5%]">
                            <label className="text-sm text-gray-500 mb-1">Rate Type</label>
                            <select
                                value={item.rateType}
                                onChange={(e) => handlePayRateChange(index, 'rateType', e.target.value)}
                                className="retro-input">
                                <option>Hourly</option>
                                <option>Per Visit</option>
                                <option>Daily</option>
                            </select>
                        </div>
                        <div className="flex flex-col w-[20%]">
                            <label className="text-sm text-black mb-1">Pay Frequency</label>
                            <select
                                value={item.frequency}
                                onChange={(e) => handlePayRateChange(index, 'frequency', e.target.value)}
                                className="retro-input">
                                <option>Weekly</option>
                                <option>Biweekly</option>
                                <option>Monthly</option>
                            </select>
                        </div>
                        <div className="flex flex-col w-[20%]">
                            <label className="text-sm text-black mb-1">Effective Date</label>
                            <input
                                type="date"
                                value={item.effectiveDate}
                                onChange={(e) => handlePayRateChange(index, 'effectiveDate', e.target.value)}
                                className="retro-input"
                            />
                        </div>
                        <div className="flex flex-col flex-1">
                            <label className="text-sm text-black mb-1">Note</label>
                            <input
                                type="text"
                                value={item.note}
                                onChange={(e) => handlePayRateChange(index, 'note', e.target.value)}
                                className="retro-input"
                                placeholder="Optional"
                            />
                        </div>
                        {index > 0 && (
                            <DeleteIcon onClick={() => removePayRate(index)} className="text-red-500 cursor-pointer hover:text-red-700 absolute right-2 top-2"/>
                        )}
                    </div>
                ))}
                <button onClick={addPayRate} className="bg-[#2d21ce] retro-btn text-white">
                    + Add another pay rate
                </button>
            </section>

            {/* Overtime Policy */}
            <section className="border background-color p-4">
                <h2 className="text-[16px] font-semibold mb-4 text-black border-b pb-1">Overtime Policy</h2>
                <div className="flex items-center gap-4">
                    <label className="text-sm text-black">Enable Overtime</label>
                    <input
                        type="checkbox"
                        checked={overtimePolicy.isEnabled}
                        onChange={(e) => setOvertimePolicy({ ...overtimePolicy, isEnabled: e.target.checked })}/>
                    {overtimePolicy.isEnabled && (
                        <>
                            <span className="text-sm text-black">Multiplier</span>
                            <select
                                value={overtimePolicy.multiplier}
                                onChange={(e) => setOvertimePolicy({ ...overtimePolicy, multiplier: e.target.value })}
                                className="retro-input min-w-[150px]">
                                <option value="1.5">1.5x</option>
                                <option value="2">2x</option>
                            </select>
                            <span className="text-sm text-black">After</span>
                            <input
                                type="number"
                                value={overtimePolicy.appliesAfterHours}
                                onChange={(e) => setOvertimePolicy({ ...overtimePolicy, appliesAfterHours: e.target.value })}
                                className="w-20 retro-input min-w-[150px]"/>
                            <span className="text-sm text-black">hrs/week</span>
                        </>
                    )}
                </div>
            </section>

            <section className="border background-color p-4">
                <h2 className="text-[16px] font-semibold mb-4 text-black border-b pb-1 ">Holiday Pay</h2>
                <div className="space-y-3">
                    <div className="flex items-center gap-4">
                    <label className="text-sm text-black">Enable Holiday Pay</label>
                    <input
                        type="checkbox"
                        checked={holidayPay.enabled}
                        onChange={(e) =>
                        setHolidayPay({ ...holidayPay, enabled: e.target.checked })}/>
                    </div>

                    {holidayPay.enabled && (
                        <div className="space-y-4">
                            <div className="flex flex-wrap gap-4 items-center">
                                <label className="text-sm text-black">Pay Type</label>
                                <select
                                    value={holidayPay.type}
                                    onChange={(e) => setHolidayPay({ ...holidayPay, type: e.target.value })}
                                    className="retro-input min-w-[150px]">
                                    <option value="1.5x">1.5x Rate</option>
                                    <option value="2x">2x Rate</option>
                                    <option value="flat">Flat Bonus</option>
                                </select>

                                {holidayPay.type === 'flat' && (
                                    <input
                                    type="number"
                                    placeholder="Flat bonus $"
                                    value={holidayPay.flatAmount}
                                    onChange={(e) => setHolidayPay({ ...holidayPay, flatAmount: e.target.value })}
                                    className="w-32 retro-input"/>
                                )}
                            </div>

                            <div>
                                <label className="text-sm text-black block mb-1">Select Holidays</label>
                                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                                    {[
                                    'New Year\'s Day',
                                    'Memorial Day',
                                    'Independence Day',
                                    'Labor Day',
                                    'Thanksgiving',
                                    'Christmas Day',
                                    ].map((day) => (
                                    <label key={day} className="flex items-center gap-2 text-sm text-black">
                                        <input
                                        type="checkbox"
                                        checked={holidayPay.holidays?.includes(day)}
                                        onChange={() => {
                                            const holidays = holidayPay.holidays || [];
                                            setHolidayPay({
                                            ...holidayPay,
                                            holidays: holidays.includes(day)
                                                ? holidays.filter((h) => h !== day)
                                                : [...holidays, day],
                                            });
                                        }}
                                        />
                                        {day}
                                    </label>
                                    ))}
                                </div>
                            </div>

                            <div>
                                <label className="text-sm text-black block mb-1">Note</label>
                                <input
                                    type="text"
                                    value={holidayPay.note}
                                    onChange={(e) => setHolidayPay({ ...holidayPay, note: e.target.value })}
                                    className="w-full retro-input"
                                    placeholder="Optional note"/>
                            </div>
                        </div>
                    )}
                </div>
            </section>

            <section className="border background-color p-4">
                <h2 className="text-[16px] font-semibold mb-4 text-black border-b pb-1 ">🔷 Mileage Reimbursement</h2>
                <div className="space-y-4">
                    <div className="flex items-center gap-4">
                        <label className="text-sm text-black">Enable Mileage Reimbursement</label>
                        <input
                            type="checkbox"
                            checked={mileageReimbursement.enabled}
                            onChange={(e) =>
                            setMileageReimbursement({ ...mileageReimbursement, enabled: e.target.checked })}/>
                    </div>

                    {mileageReimbursement.enabled && (
                        <div className='flex flex-col gap-5'>
                            <div className='flex flex-rwo gap-10 items-center'>
                                <div className="flex flex-wrap items-center gap-4">
                                    <label className="text-sm text-black">Rate Type</label>
                                    <select
                                        value={mileageReimbursement.type}
                                        onChange={(e) =>
                                        setMileageReimbursement({ ...mileageReimbursement, type: e.target.value })}
                                        className="retro-input w-[200px]">
                                        <option value="perMile">$ per mile</option>
                                        <option value="flatPerVisit">Flat per visit</option>
                                    </select>

                                    <label className="text-sm text-black">Amount ($)</label>
                                    <input
                                        type="number"
                                        value={mileageReimbursement.amount}
                                        onChange={(e) => setMileageReimbursement({ ...mileageReimbursement, amount: e.target.value })}
                                        className="retro-input w-[200px]"/>
                                </div>

                                <div className="flex flex-wrap items-center gap-4">
                                    <label className="text-sm text-black">Daily Cap ($)</label>
                                    <input
                                        type="number"
                                        value={mileageReimbursement.dailyCap}
                                        onChange={(e) => setMileageReimbursement({ ...mileageReimbursement, dailyCap: e.target.value })}
                                        className="w-[200px] retro-input"/>
                                </div>
                            </div>

                            <div>
                                <label className="text-sm text-black block mb-1">Note</label>
                                <input
                                    type="text"
                                    value={mileageReimbursement.note}
                                    onChange={(e) => setMileageReimbursement({ ...mileageReimbursement, note: e.target.value })}
                                    className="w-full retro-input"
                                    placeholder="Optional note"/>
                            </div>
                        </div>
                    )}
                </div>
            </section>
        </div>
    );
};

export default CaregiverPayDetails;
