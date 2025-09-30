import React, { useState, useEffect } from 'react';
import { Delete as DeleteIcon, Edit as EditIcon } from '@mui/icons-material';
import {RetroModal} from '../../../components/RetroModal';

const generateId = () => Date.now() + Math.random();


const initialRate = { id: null, service: '', rate: '', rateType: 'Hourly', frequency: 'Weekly', effectiveDate: '', note: '' };

const PayRateModal = ({ initialData, onSave, showModal, setShowModal }) => {
    const [rateDetails, setRateDetails] = useState(initialRate);

    useEffect(() => {
        setRateDetails(initialData || initialRate);
    }, [initialData, showModal]);

    const handleChange = (field, value) => {
        setRateDetails(prev => ({ ...prev, [field]: value }));
    };

    const handleSave = () => {
        if (!rateDetails.service || !rateDetails.rate || !rateDetails.effectiveDate) {
            alert("Please fill in Service, Rate, and Effective Date.");
            return;
        }
        onSave(rateDetails);
        onClose();
    };

    return (
        <RetroModal open={showModal} onSave={handleSave} onClose={() => setShowModal(false) } title={rateDetails.id ? "Edit Pay Rate" : "Add New Pay Rate"}>
            <div className="space-y-4">
                <div className="flex gap-4">
                    <div className="w-1/2">
                        <label className='block text-[14px] text-black mb-1'>Service Name</label>
                        <input type="text" value={rateDetails.service} onChange={(e) => handleChange('service', e.target.value)}
                            className="retro-input w-full" placeholder="e.g. Personal Care"/>
                    </div>
                    <div className="w-1/2">
                        <label className='block text-[14px] text-black mb-1'>Rate ($)</label>
                        <input type="number" value={rateDetails.rate} onChange={(e) => handleChange('rate', e.target.value)}
                            className="retro-input w-full"/>
                    </div>
                </div>

                {/* Row 2: Rate Type and Frequency */}
                <div className="flex gap-4">
                    <div className="w-1/2">
                        <label className='block text-[14px] text-black mb-1'>Rate Type</label>
                        <select value={rateDetails.rateType} onChange={(e) => handleChange('rateType', e.target.value)}
                            className="retro-input w-full">
                            <option>Hourly</option>
                            <option>Per Visit</option>
                            <option>Daily</option>
                        </select>
                    </div>
                    <div className="w-1/2">
                        <label className='block text-[14px] text-black mb-1'>Pay Frequency</label>
                        <select value={rateDetails.frequency} onChange={(e) => handleChange('frequency', e.target.value)}
                            className="retro-input w-full">
                            <option>Weekly</option>
                            <option>Biweekly</option>
                            <option>Monthly</option>
                        </select>
                    </div>
                </div>

                {/* Row 3: Effective Date and Note */}
                <div className="space-y-4">
                    <div>
                        <label className='block text-[14px] text-black mb-1'>Effective Date</label>
                        <input type="date" value={rateDetails.effectiveDate} onChange={(e) => handleChange('effectiveDate', e.target.value)}
                            className="retro-input w-full"/>
                    </div>
                    <div>
                        <label className='block text-[14px] text-black mb-1'>Note (Optional)</label>
                        <input type="text" value={rateDetails.note} onChange={(e) => handleChange('note', e.target.value)}
                            className="retro-input w-full" placeholder="e.g. Special Rate for Client A"/>
                    </div>
                </div>
            </div>
        </RetroModal>
    );
};


const PolicyModal = ({ initialData, policyType, onSave, showModal, setShowModal }) => {
    let title, fields;

    switch (policyType) {
        case "overtime":
            title = "Edit Overtime Policy";
            fields = ["isEnabled", "multiplier", "appliesAfterHours"];
            break;
        case "holiday":
            title = "Edit Holiday Pay Policy";
            fields = ["enabled", "type", "flatAmount", "holidays", "note"];
            break;
        case "mileage":
            title = "Edit Mileage Reimbursement";
            fields = ["enabled", "type", "amount", "dailyCap", "note"];
            break;
        default:
            title = "Edit Policy";
            fields = [];
    }

    const [policyDetails, setPolicyDetails] = useState(initialData || {});

    useEffect(() => {
        setPolicyDetails(initialData || {});
    }, [initialData, showModal]);

    const handleChange = (field, value) => {
        setPolicyDetails((prev) => ({ ...prev, [field]: value }));
    };

    const handleCheckboxChange = (field, checked) => {
        setPolicyDetails((prev) => ({ ...prev, [field]: checked }));
    };

    const handleHolidayChange = (day) => {
        const holidays = policyDetails?.holidays || [];
        setPolicyDetails({
            ...policyDetails,
            holidays: holidays.includes(day)
                ? holidays.filter((h) => h !== day)
                : [...holidays, day],
        });
    };

    const renderField = (field) => {
        const labelMap = {
            isEnabled: "Enable Overtime",
            multiplier: "OT Multiplier",
            appliesAfterHours: "OT After (Hours/Week)",
            enabled: `Enable ${policyType === "holiday" ? "Holiday Pay" : "Reimbursement"}`,
            type: "Rate Type",
            flatAmount: "Flat Bonus Amount ($)",
            amount: "Amount ($)",
            dailyCap: "Daily Cap ($)",
            note: "Note",
        };

        const currentLabel = labelMap[field] || field;

        // Boolean toggles
        if (field === "isEnabled" || field === "enabled") {
            return (
                <div key={field} className="flex items-center gap-4">
                    <label className="text-[14px] text-black">{currentLabel}</label>
                    <input
                        type="checkbox"
                        checked={policyDetails?.[field] || false}
                        onChange={(e) => handleCheckboxChange(field, e.target.checked)}
                    />
                </div>
            );
        }

        // Skip fields if policy is disabled
        if (
            (policyType === "overtime" && !policyDetails?.isEnabled) ||
            ((policyType === "holiday" || policyType === "mileage") && !policyDetails?.enabled)
        ) {
            if (
                [
                    "multiplier",
                    "appliesAfterHours",
                    "type",
                    "flatAmount",
                    "amount",
                    "dailyCap",
                    "holidays",
                    "note",
                ].includes(field)
            ) {
                return null;
            }
        }

        // Overtime multiplier
        if (field === "multiplier") {
            return (
                <div key={field}>
                    <label className="block text-[14px] text-black mb-1">{currentLabel}</label>
                    <select
                        value={policyDetails?.[field] || "1.5"}
                        onChange={(e) => handleChange(field, e.target.value)}
                        className="retro-input w-full"
                    >
                        <option value="1.5">1.5x</option>
                        <option value="2">2x</option>
                    </select>
                </div>
            );
        }

        // Holiday type
        if (field === "type" && policyType === "holiday") {
            return (
                <div key={field}>
                    <label className="block text-[14px] text-black mb-1">{currentLabel}</label>
                    <select
                        value={policyDetails?.[field] || "1.5x"}
                        onChange={(e) => handleChange(field, e.target.value)}
                        className="retro-input w-full"
                    >
                        <option value="1.5x">1.5x Rate</option>
                        <option value="2x">2x Rate</option>
                        <option value="flat">Flat Bonus</option>
                    </select>
                </div>
            );
        }

        // Mileage type
        if (field === "type" && policyType === "mileage") {
            return (
                <div key={field}>
                    <label className="block text-[14px] text-black mb-1">{currentLabel}</label>
                    <select
                        value={policyDetails?.[field] || "perMile"}
                        onChange={(e) => handleChange(field, e.target.value)}
                        className="retro-input w-full"
                    >
                        <option value="perMile">$ per mile</option>
                        <option value="flatPerVisit">Flat per visit</option>
                    </select>
                </div>
            );
        }

        // Holidays selection
        if (field === "holidays" && policyType === "holiday" && policyDetails?.enabled) {
            const staticHolidays = [
                "New Year's Day",
                "Memorial Day",
                "Independence Day",
                "Labor Day",
                "Thanksgiving",
                "Christmas Day",
            ];
            return (
                <div key={field}>
                    <label className="text-sm text-black block mb-2">Select Holidays</label>
                    <div className="grid grid-cols-2 gap-2">
                        {staticHolidays.map((day) => (
                            <label key={day} className="flex items-center gap-2 text-sm text-black">
                                <input
                                    type="checkbox"
                                    checked={policyDetails?.holidays?.includes(day) || false}
                                    onChange={() => handleHolidayChange(day)}
                                />
                                {day}
                            </label>
                        ))}
                    </div>
                </div>
            );
        }

        // Notes
        if (field === "note") {
            return (
                <div key={field}>
                    <label className="block text-[14px] text-black mb-1">{currentLabel}</label>
                    <input
                        type="text"
                        value={policyDetails?.[field] || ""}
                        onChange={(e) => handleChange(field, e.target.value)}
                        className="retro-input w-full"
                        placeholder="Optional note"
                    />
                </div>
            );
        }

        // Numeric fields
        if (["appliesAfterHours", "flatAmount", "amount", "dailyCap"].includes(field)) {
            return (
                <div key={field}>
                    <label className="block text-[14px] text-black mb-1">{currentLabel}</label>
                    <input
                        type="number"
                        value={policyDetails?.[field] || ""}
                        onChange={(e) => handleChange(field, e.target.value)}
                        className="retro-input w-full"
                    />
                </div>
            );
        }

        return null;
    };

    return (
        <RetroModal
            open={showModal}
            onSave={() => {
                onSave(policyDetails);
                setShowModal(false);
            }}
            onClose={() => setShowModal(false)}
            title={title}>
            <div className="space-y-4">
                {fields.map(renderField)}
            </div>
        </RetroModal>
    );
};


const CaregiverPayDetails = () => {
    const [payRates, setPayRates] = useState([
        { id: generateId(), service: 'Basic Care', rate: '18.00', rateType: 'Hourly', frequency: 'Weekly', effectiveDate: '2024-01-01', note: 'Standard rate' }
    ]);
    const [isRateModalOpen, setIsRateModalOpen] = useState(false);
    const [editingRate, setEditingRate] = useState(null); 

    const openRateModal = (rate = null) => {
        setEditingRate(rate);
        setIsRateModalOpen(true);
    };

    const savePayRate = (rateData) => {
        if (rateData.id) {
            setPayRates(payRates.map(rate => rate.id === rateData.id ? rateData : rate));
        } else {
            setPayRates([...payRates, { ...rateData, id: generateId() }]);
        }
    };

    const removePayRate = (id) => {
        setPayRates(payRates.filter(rate => rate.id !== id));
    };
    const initialOvertimePolicy = { isEnabled: true, multiplier: '1.5', appliesAfterHours: 40 };
    const initialHolidayPay = { enabled: false, type: '1.5x', flatAmount: '', holidays: [], note: '' };
    const initialMileageReimbursement = { enabled: true, type: 'perMile', amount: '0.67', dailyCap: '50', note: 'IRS standard rate' };
    
    const [overtimePolicy, setOvertimePolicy] = useState(initialOvertimePolicy);
    const [holidayPay, setHolidayPay] = useState(initialHolidayPay);
    const [mileageReimbursement, setMileageReimbursement] = useState(initialMileageReimbursement);

    const [isPolicyModalOpen, setIsPolicyModalOpen] = useState(false);
    const [policyType, setPolicyType] = useState(null);
    const [policyData, setPolicyData] = useState(null);

    const openPolicyModal = (type) => {
        setPolicyType(type);
        switch (type) {
            case 'overtime': setPolicyData(overtimePolicy); break;
            case 'holiday': setPolicyData(holidayPay); break;
            case 'mileage': setPolicyData(mileageReimbursement); break;
            default: return;
        }
        setIsPolicyModalOpen(true);
    };

    const savePolicy = (updatedData) => {
        switch (policyType) {
            case 'overtime': setOvertimePolicy(updatedData); break;
            case 'holiday': setHolidayPay(updatedData); break;
            case 'mileage': setMileageReimbursement(updatedData); break;
            default: break;
        }
        setIsPolicyModalOpen(false);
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
            
            <PayRateModal 
                initialData={editingRate}
                onSave={savePayRate}
                showModal={isRateModalOpen}
                setShowModal={setIsRateModalOpen}/>
            <PolicyModal
                initialData={policyData}
                policyType={policyType}
                onSave={savePolicy}
                showModal={isPolicyModalOpen}
                setShowModal={setIsPolicyModalOpen}/>

            {/* Service Pay Rates Section (Table Display) */}
            <section className="border">
                <div className='flex justify-between items-center border-b background-color p-2'>
                    <h2 className="text-[16px] font-semibold text-black">Service Pay Rates</h2>
                    <button
                        onClick={() => openRateModal(null)}
                        className="bg-[#2d21ce] text-white retro-btn text-sm py-1 px-3">
                        + Add Pay Rate
                    </button>
                </div>
                
                {payRates.length === 0 ? (
                    <div className="border border-gray-300 p-3 text-center rounded-md text-black text-[14px] italic">
                        No service pay rates defined.
                    </div>
                ) : (
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead className="table-background-color">
                            <tr>
                                <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Service</th>
                                <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Rate</th>
                                <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Type</th>
                                <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Effective Date</th>
                                <th className="px-3 py-2 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="background-color divide-y divide-gray-200">
                            {payRates.map((item) => (
                                <tr key={item.id}>
                                    <td className="px-3 py-2 whitespace-nowrap text-sm text-gray-900">{item.service}</td>
                                    <td className="px-3 py-2 whitespace-nowrap text-sm font-bold text-gray-900">${item.rate}</td>
                                    <td className="px-3 py-2 whitespace-nowrap text-sm text-gray-900">{item.rateType} ({item.frequency})</td>
                                    <td className="px-3 py-2 whitespace-nowrap text-sm text-gray-900">{item.effectiveDate}</td>
                                    <td className="px-3 py-2 whitespace-nowrap text-center text-sm font-medium space-x-2">
                                        <EditIcon
                                            onClick={() => openRateModal(item)}
                                            className="text-blue-500 cursor-pointer hover:text-blue-700 inline-block h-5 w-5"/>
                                        <DeleteIcon
                                            onClick={() => removePayRate(item.id)}
                                            className="text-red-500 cursor-pointer hover:text-red-700 inline-block h-5 w-5"
                                        />
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </section>

            {/* Pay Policy Sections (Card Display) */}
            
            {/* Overtime Policy */}
            <section className="border ">
                <div className='flex background-color justify-between items-center border-b p-2'>
                    <h2 className="text-[16px] font-semibold text-black">Overtime Policy</h2>
                    <button
                        onClick={() => openPolicyModal('overtime')}
                        className="bg-[#2d21ce] text-white retro-btn text-sm py-1 px-3">
                        Edit Policy
                    </button>
                </div>
                <div className=" p-2">
                    <div className="text-sm">
                        <div className="font-semibold text-gray-700">Status: 
                            <span className={`ml-2 font-bold ${overtimePolicy.isEnabled ? 'text-green-600' : 'text-red-600'}`}>
                                {overtimePolicy.isEnabled ? 'Enabled' : 'Disabled'}
                            </span>
                        </div>
                        {overtimePolicy.isEnabled && (
                            <>
                                <div className="mt-2 text-gray-900">Multiplier: <span className="font-bold">{overtimePolicy.multiplier}x</span></div>
                                <div className="text-gray-900">Applies After: <span className="font-bold">{overtimePolicy.appliesAfterHours} hrs/week</span></div>
                            </>
                        )}
                    </div>
                </div>
            </section>

            {/* Holiday Pay */}
            <section className="border">
                <div className='flex justify-between background-color items-center border-b p-2'>
                    <h2 className="text-[16px] font-semibold text-black">Holiday Pay</h2>
                    <button
                        onClick={() => openPolicyModal('holiday')}
                        className="bg-[#2d21ce] text-white retro-btn text-sm py-1 px-3">
                        Edit Policy
                    </button>
                </div>
                <div className=" p-2">
                    <div className="text-sm">
                        <div className="font-semibold text-gray-700">Status: 
                            <span className={`ml-2 font-bold ${holidayPay.enabled ? 'text-green-600' : 'text-red-600'}`}>
                                {holidayPay.enabled ? 'Enabled' : 'Disabled'}
                            </span>
                        </div>
                        {holidayPay.enabled && (
                            <>
                                <div className="mt-2 text-gray-900">Pay Type: <span className="font-bold">
                                    {holidayPay.type === 'flat' ? `$${holidayPay.flatAmount} Flat Bonus` : holidayPay.type}
                                </span></div>
                                <div className="text-gray-900 mt-2">Applies to: <span className="font-bold">
                                    {holidayPay.holidays?.length > 0 ? holidayPay.holidays.join(', ') : 'No holidays selected'}
                                </span></div>
                                {holidayPay.note && <div className="text-gray-500 italic mt-2">Note: {holidayPay.note}</div>}
                            </>
                        )}
                    </div>
                </div>
            </section>

            {/* Mileage Reimbursement */}
            <section className="border">
                <div className='flex justify-between items-center border-b p-2 background-color'>
                    <h2 className="text-[16px] font-semibold text-black">Mileage Reimbursement</h2>
                    <button
                        onClick={() => openPolicyModal('mileage')}
                        className="bg-[#2d21ce] text-white retro-btn text-sm py-1 px-3">
                        Edit Policy
                    </button>
                </div>
                <div className="p-2">
                    <div className="text-sm">
                        <div className="font-semibold text-gray-700">Status: 
                            <span className={`ml-2 font-bold ${mileageReimbursement.enabled ? 'text-green-600' : 'text-red-600'}`}>
                                {mileageReimbursement.enabled ? 'Enabled' : 'Disabled'}
                            </span>
                        </div>
                        {mileageReimbursement.enabled && (
                            <>
                                <div className="mt-2 text-gray-900">Rate: <span className="font-bold">
                                    ${mileageReimbursement.amount} {mileageReimbursement.type === 'perMile' ? 'per mile' : 'flat per visit'}
                                </span></div>
                                <div className="text-gray-900">Daily Cap: <span className="font-bold">${mileageReimbursement.dailyCap || 'No Cap'}</span></div>
                                {mileageReimbursement.note && <div className="text-gray-500 italic mt-2">Note: {mileageReimbursement.note}</div>}
                            </>
                        )}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default CaregiverPayDetails;