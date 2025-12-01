import axios from 'axios';
import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { ToastModal } from '../../../components/ToastModal';
import { handleFetchSpecificDetails } from '../../../api/AllCaregiversApi';


const TrashIcon = (props) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        className="w-3.5 h-3.5 text-slate-900"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        {...props}>
        <path d="M3 6h18M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2M10 11v6M14 11v6M5 6l1 14a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2l1-14"/>
    </svg>
);

const initialFormData = {

    caregiverId: "CG-10293",
    agencyId: "AG-4410",
    baseRate: "24.50",
    overtime: {
        multiplier: "1.5",
        thresholdHoursPerWeek: "40",
    },
    payRules: [
        {
            id: "PR-1001",
            name: "Standard In-Home Visit",
            visitType: "Non-complex ADLs",
            rate: "24.50",
            overtimeEligible: true,
            status: "active"
        },
        {
            id: "PR-1002",
            name: "Complex Case Visit",
            visitType: "Wounds / dementia / high acuity",
            rate: "28.00",
            overtimeEligible: true,
            status: "active"
        },
        {
            id: "PR-1003",
            name: "Overnight NOC Shift",
            visitType: "NOC (10p–6a)",
            rate: "26.50",
            overtimeEligible: true,
            status: "active"
        },
    ],
    holiday: {
        standardMultiplier: "1.5",
        premiumMultiplier: "2.0",
    },
holidays: [
        { id: "HOL-NEWYEAR", name: "New Year's Day", code: "NEW_YEAR", rateDisplay: "Standard (1.5x)", isFixed: true },
        { id: "HOL-THX", name: "Thanksgiving Day", code: "THANKSGIVING", rateDisplay: "Premium (2.0x)", isFixed: true },
        { id: "HOL-XMAS", name: "Christmas Day", code: "CHRISTMAS", rateDisplay: "Premium (2.0x)", isFixed: true },
    ],
    mileage: {
        ratePerMile: "0.67",
        appliesWhen: "clientHome",
        notes: " Reimburse at $0.67/mi for documented trips between clients or from home office to client homes within Yakima county.",
    },
};

const newPayRuleTemplate = {
    name: "New Custom Rule",
    visitType: "Enter description",
    rate: "0.00",
    overtimeEligible: true,
    status: "active"
};

const newHolidayTemplate = {
    name: "Enter Holiday Name",
    code: "CUSTOM_HOLIDAY", 
    rateDisplay: 'Standard (1.5x)',
    isFixed: false
};

function CaregiverPayDetails() {
    const [formData, setFormData] = useState(initialFormData);
    const [isDirty, setIsDirty] = useState(false);
    const [isSaving, setIsSaving] = useState(false);
    const {clientName, clientId} = useParams();

    const [loading, setLoading] = useState(false);

    const [caregiverPayDetailsItem, setCaregiverPayDetailsItem] = useState(null);
    const [caregiverPayRulesItems, setCaregiverPayRulesItems] = useState([]);

    useEffect(() => {
        const fetchCaregiverPayDetails = async () => {
            setLoading(true);
            try {
                const res = await handleFetchSpecificDetails(clientId, "caregiverPayDetails");
                setCaregiverPayDetailsItem(res[0].caregiverPayDetails);
            } catch (err) {
                console.error('Error fetching caregiver pay details:', err);
            } finally{
                setLoading(false);
            }
        };
        fetchCaregiverPayDetails();
    }, [clientId]);
    const handleAddPayRule = () => {
        const tempId = `TEMP-PR-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
        const newRule = {
            ...newPayRuleTemplate,
            id: tempId
        };

        setFormData(prevData => ({
            ...prevData,
            payRules: [...prevData.payRules, newRule]
        }));

        setIsDirty(true); 
        console.log(`Added temporary pay rule with ID: ${tempId}`);
    };

    const handleAddHoliday = () => {
        const tempId = `TEMP-HOL-${Date.now()}`;
        const newHoliday = {
            ...newHolidayTemplate,
            id: tempId,
            code: newHolidayTemplate.code + '_' + Date.now(),
        };

        setFormData(prevData => ({
            ...prevData,
            holidays: [...prevData.holidays, newHoliday]
        }));

        setIsDirty(true);
        console.log(`Added temporary holiday with ID: ${tempId}`);
    };

    const handleChange = (e) => {
        const { name, value, type, checked, dataset } = e.target;
        if (!isDirty) {
            setIsDirty(true);
        }

        setFormData(prevData => {
            const keys = name.split('.');
            let newData = { ...prevData };
            let current = newData;
            for (let i = 0; i < keys.length - 1; i++) {
                current = current[keys[i]];
            }
            
            const finalKey = keys[keys.length - 1];

            if (keys[0].includes('payRules') && dataset.index !== undefined) {
                const index = parseInt(dataset.index, 10);
                const payRulesArray = [...prevData.payRules];
                payRulesArray[index] = {
                    ...payRulesArray[index],
                    [finalKey]: type === 'checkbox' ? checked : value
                };
                newData = { ...prevData, payRules: payRulesArray };
            }

            else if (keys.length > 1) {
                current[finalKey] = type === 'checkbox' ? checked : value;
            }

            else {
                newData[finalKey] = type === 'checkbox' ? checked : value;
            }

            return newData;
        });
    };

    const[showPopUp, setShowPopUp] = useState(false);
    const[popUpTitle, setPopUpTitle] = useState('');
    const[popUpMessage, setPopUpMessage] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (isSaving || !isDirty) return;
        setIsSaving(true);

        try {
            const headers = {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${localStorage.getItem("token")}`
            };

            const caregiverId = clientId;

            // ------------------------------
            // 1) CAREGIVER PAY DETAILS BODY
            // ------------------------------
            const payDetailsBody = {
                agencyId: formData.agencyId,
                baseRate: parseFloat(formData.baseRate),
                overtimeMultiplier: parseFloat(formData.overtime.multiplier),
                overtimeThresholdHoursPerWeek: parseInt(formData.overtime.thresholdHoursPerWeek, 10),
                caregiver: { caregiverId }
            };

            // ------------------------------
            // 2) PAY RULES (BULK /AddAll)
            // ------------------------------
            const payRulesArray = formData.payRules.map(rule => ({
                caregiverPayRulesId: rule.id || null,
                name: rule.name,
                visitType: rule.visitType,
                rate: parseFloat(rule.rate),
                overTimeEligible: rule.overtimeEligible,
                status: rule.status,
                caregiver: { caregiverId }
            }));

            // ------------------------------
            // 3) HOLIDAY CONFIG
            // ------------------------------
            const holidayConfigBody = {
                caregiverHolidayConfigId: null,
                standardMultiplier: parseFloat(formData.holiday.standardMultiplier),
                premiumMultiplier: parseFloat(formData.holiday.premiumMultiplier),
                caregiver: { caregiverId }
            };

            // ------------------------------
            // 4) ACTIVE HOLIDAYS (BULK /AddAll)
            // ------------------------------
            const activeHolidayArray = formData.holidays.map(h => ({
                name: h.name || h.code,
                description: h.description || "",
                date: h.date || new Date().toISOString().split("T")[0],
                caregiver: { caregiverId }
            }));

            // ------------------------------
            // 5) MILEAGE PAY DETAILS
            // ------------------------------
            const mileageBody = {
                ratePerMile: parseFloat(formData.mileage.ratePerMile),
                appliesWhen: formData.mileage.appliesWhen,
                notes: formData.mileage.notes,
                caregiver: { caregiverId }
            };

            console.log("Submitting Payload:", {
                payDetailsBody,
                payRulesArray,
                holidayConfigBody,
                activeHolidayArray,
                mileageBody
            });

            // -----------------------------------
            // SEND ALL REQUESTS (In sequence)
            // -----------------------------------
            console.log('payDetailsBody:', JSON.stringify(payDetailsBody, null, 4));
            console.log('payRulesArray:', JSON.stringify(payRulesArray, null, 4));
            console.log('holidayConfigBody:', JSON.stringify(holidayConfigBody, null, 4));
            console.log('activeHolidayArray:', JSON.stringify(activeHolidayArray, null, 4));
            console.log('mileageBody:', JSON.stringify(mileageBody, null, 4));

            if(caregiverPayDetailsItem === null){
                await axios.post("https://api.clockincare.com/CaregiverPayDetails", payDetailsBody, { headers });
            }else{
                console.log('caregiverPayDetailsItem:', caregiverPayDetailsItem)
                const res = await axios.patch(`https://api.clockincare.com/CaregiverPayDetails/${caregiverPayDetailsItem?.caregiverPayDetailsId}`, payDetailsBody, { headers });
                if(res.data){
                    await axios.post("https://api.clockincare.com/CaregiverPayRules/addAll", payRulesArray, { headers });

                    await axios.post("https://api.clockincare.com/CaregiverHolidayConfig", holidayConfigBody, { headers });

                    await axios.post("https://api.clockincare.com/CaregiverActiveHoliday/addAll", activeHolidayArray, { headers });

                    await axios.post("https://api.clockincare.com/CaregiverMileagePayDetails", mileageBody, { headers });                    
                }
            }
            



            // -----------------------------------
            // SUCCESS UI
            // -----------------------------------
            setShowPopUp(true);
            setPopUpTitle("Caregiver Pay");
            setPopUpMessage("Pay settings saved successfully.");

            setIsSaving(false);
            setIsDirty(false);

        }catch (err) {
            // Determine which API failed by checking err.config.url
            const failedEndpoint = err?.config?.url || "Unknown endpoint";
            const status = err?.response?.status || "No status";
            const data = err?.response?.data || "No response data";

            console.error("❌ API REQUEST FAILED");
            console.error("Endpoint:", failedEndpoint);
            console.error("Status:", status);
            console.error("Response Data:", data);
            console.error("Full Error:", err);

            setShowPopUp(true);
            setPopUpTitle("Caregiver Pay");
            setPopUpMessage(`Failed to save pay settings. API failed: ${failedEndpoint}`);

            setIsSaving(false);
        }
    };

    const handleDeletePayRule = (id) => {
        if (!window.confirm(`Are you sure you want to delete pay rule ${id}?`)) return;

        setFormData(prevData => {
            const newPayRules = prevData.payRules.filter(rule => rule.id !== id);
            return {
                ...prevData,
                payRules: newPayRules
            };
        });
        setIsDirty(true);
        console.log(`Simulated DELETE call for pay rule ID: ${id}`);
    };
    
    const handleDeleteHoliday = (id) => {
        if (!window.confirm(`Are you sure you want to delete holiday ${id}?`)) return;

        setFormData(prevData => {
            const newHolidays = prevData.holidays.filter(holiday => holiday.id !== id);
            return {
                ...prevData,
                holidays: newHolidays
            };
        });
        setIsDirty(true);
        console.log(`Simulated DELETE call for holiday ID: ${id}`);
    };

    return (
        <>
            {showPopUp && <ToastModal
                title={popUpTitle}
                message={popUpMessage}
                onClose={() => setShowPopUp(false)}
            />}
            <div className="max-h-[70vh] overflow-auto text-slate-900 text-[13px]">
                <div className="mx-auto px-2 pt-2 pb-2">

                    <header
                        className={`flex items-center justify-end p-2 mb-2 border transition-all duration-300 ease-in-out background-color
                            ${isDirty ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-full absolute pointer-events-none'}`}>

                        {/* Toolbar */}
                        <div className="flex items-center gap-2">
                            {isDirty && (
                                <span className="text-orange-600 text-[12px] font-semibold italic animate-pulse">Unsaved Changes...</span>
                            )}
                            <button
                                className="retro-btn"
                                type="button"
                                onClick={() => {
                                    setFormData(initialFormData); 
                                    setIsDirty(false); 
                                }}>
                                Cancel Changes
                            </button>
                            <button
                                className={`retro-btn ${!isDirty || isSaving ? 'opacity-50 cursor-not-allowed' : ''}`}
                                type="submit"
                                form="payDetailsForm"
                                disabled={!isDirty || isSaving}>
                                {isSaving ? 'Saving...' : 'Save All Changes'}
                            </button>
                        </div>
                    </header>

                    {/* FORM */}
                    <form
                        id="payDetailsForm"
                        className="grid grid-cols-1 md:grid-cols-3 gap-3"
                        onSubmit={handleSubmit}>
                        <input type="hidden" name="caregiverId" value={formData.caregiverId} />
                        <input type="hidden" name="agencyId" value={formData.agencyId} />

                        {/* LEFT SIDE: BASE, OVERTIME, PAY RULES CRUD */}
                        <section className="md:col-span-2 border">

                            <div className="flex items-center justify-between px-2 py-1 background-color border-b">
                                <div className="text-[13px] font-semibold text-slate-900">
                                    Base & Overtime Pay
                                    <span className="ml-1 text-[12px] font-normal text-slate-900">
                                        (US: overtime after 40 hours/week)
                                    </span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <button
                                        type="button"
                                        className="retro-btn"
                                        onClick={() => console.log('Simulated reset to agency defaults')}>
                                        Reset to Agency Defaults
                                    </button>
                                </div>
                            </div>

                            {/* PANEL BODY */}
                            <div className="p-2 space-y-2 text-[13px]">

                                {/* BASE PAY / OT CONFIG */}
                                <fieldset className="border px-2 pb-2 pt-2">
                                    <legend className="px-1 text-[12px] font-semibold text-slate-900">
                                        Base Hourly & Overtime Configuration
                                    </legend>

                                    <div className="grid gap-2 md:grid-cols-3">
                                        <div className="flex items-center gap-2">
                                            <label className="w-32 text-[12px] text-slate-900">Base hourly rate</label>
                                            <div className="flex-1 flex items-center gap-1">
                                                <span className="text-[12px] text-slate-900">$</span>
                                                <input
                                                    type="number"
                                                    step="0.01"
                                                    name="baseRate"
                                                    value={formData.baseRate}
                                                    onChange={handleChange}
                                                    className="w-full border border-slate-400 px-2 py-1  text-right focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-300"
                                                />
                                                <span className="text-[12px] text-slate-900">/hr</span>
                                            </div>
                                        </div>

                                        <div className="flex items-center gap-2">
                                            <label className="w-32 text-[12px] text-slate-900">Overtime multiplier</label>
                                            <select
                                                name="overtime.multiplier"
                                                value={formData.overtime.multiplier}
                                                onChange={handleChange}
                                                className="flex-1 border border-slate-400 px-2 py-1  focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-300">
                                                <option value="1.5">1.5x (Time & Half)</option>
                                                <option value="2.0">2.0x (Double Time)</option>
                                            </select>
                                        </div>

                                        <div className="flex items-center gap-2">
                                            <label className="w-40 text-[12px] text-slate-900">OT threshold (weekly)</label>
                                            <div className="flex-1 flex items-center gap-1">
                                                <input
                                                    type="number"
                                                    name="overtime.thresholdHoursPerWeek"
                                                    value={formData.overtime.thresholdHoursPerWeek}
                                                    onChange={handleChange}
                                                    className="w-full border border-slate-400 px-2 py-1  text-right focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-300"
                                                />
                                                <span className="text-[12px] text-slate-900">hours</span>
                                            </div>
                                        </div>
                                    </div>

                                    <p className="mt-1 text-[12px] text-slate-700">
                                        {clientName} earns <span className="font-semibold">${formData.baseRate}/hr</span> for regular hours. Hours above {formData.overtime.thresholdHoursPerWeek}/week pay
                                        <span className="font-semibold"> {formData.overtime.multiplier}x</span> base rate.
                                    </p>
                                </fieldset>

                                {/* PAY RULES CRUD TABLE */}
                                <fieldset className="border px-2 pb-2 pt-2">
                                    <legend className="px-1 text-[12px] font-semibold text-slate-800">
                                        Pay Rules (Visit Types, Different Rates)
                                    </legend>

                                    {/* CRUD HEADER */}
                                    <div className="mb-2 flex items-center justify-between">
                                        <p className="text-[12px] text-slate-900">
                                            Manage rate exceptions by visit type or client acuity. These override base rate when matched.
                                        </p>
                                        <button
                                            type="button"
                                            className="retro-btn text-[11px]"
                                            onClick={handleAddPayRule}>
                                            + Add Pay Rule
                                        </button>
                                    </div>

                                    {/* EXISTING RULES TABLE (READ/UPDATE/DELETE) */}
                                    <div className="overflow-x-auto border border-slate-400">
                                        <table className="min-w-full border-collapse text-[12px]">
                                            <thead className="back-color text-white">
                                                <tr>
                                                    <th className="border-b border-slate-400 px-2 py-1 text-left w-40">Rule name</th>
                                                    <th className="border-b border-slate-400 px-2 py-1 text-left w-40">Visit type</th>
                                                    <th className="border-b border-slate-400 px-2 py-1 text-left w-32">Rate</th>
                                                    <th className="border-b border-slate-400 px-2 py-1 text-left w-24">OT?</th>
                                                    <th className="border-b border-slate-400 px-2 py-1 text-left w-28">Status</th>
                                                    <th className="border-b border-slate-400 px-2 py-1 text-left w-24">Actions</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {formData.payRules.map((rule, index) => (
                                                    <tr key={rule.id} className="odd:bg-white even:bg-slate-50" data-pay-rule-id={rule.id}>
                                                        <td className={index < formData.payRules.length - 1 ? "border-b border-slate-200 px-2 py-1" : "px-2 py-1"}>
                                                            <input
                                                                type="text"
                                                                name={`payRules.${index}.name`}
                                                                value={rule.name}
                                                                onChange={handleChange}
                                                                data-index={index}
                                                                className="w-full border border-transparent px-1 py-0.5  hover:border-slate-400 focus:border-blue-600 focus:ring-1 focus:ring-blue-300 focus:outline-none"
                                                            />
                                                            <input type="hidden" name={`payRules[${index}].id`} value={rule.id}/>
                                                        </td>
                                                        <td className={index < formData.payRules.length - 1 ? "border-b border-slate-200 px-2 py-1" : "px-2 py-1"}>
                                                            <input
                                                                type="text"
                                                                name={`payRules.${index}.visitType`}
                                                                value={rule.visitType}
                                                                onChange={handleChange}
                                                                data-index={index}
                                                                className="w-full border border-transparent px-1 py-0.5  hover:border-slate-400 focus:border-blue-600 focus:ring-1 focus:ring-blue-300 focus:outline-none"
                                                            />
                                                        </td>
                                                        <td className={index < formData.payRules.length - 1 ? "border-b border-slate-200 px-2 py-1" : "px-2 py-1"}>
                                                            <div className="flex items-center gap-1">
                                                                <span className="text-[12px] text-slate-900">$</span>
                                                                <input
                                                                    type="number"
                                                                    step="0.01"
                                                                    name={`payRules.${index}.rate`}
                                                                    value={rule.rate}
                                                                    onChange={handleChange}
                                                                    data-index={index}
                                                                    className="w-full border border-slate-400 px-1 py-0.5  text-right focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-300"
                                                                />
                                                                <span className="text-[12px] text-slate-900">/hr</span>
                                                            </div>
                                                        </td>
                                                        <td className={index < formData.payRules.length - 1 ? "border-b border-slate-200 px-2 py-1" : "px-2 py-1"}>
                                                            <label className="inline-flex items-center gap-1">
                                                                <input
                                                                    type="checkbox"
                                                                    name={`payRules.${index}.overtimeEligible`}
                                                                    checked={rule.overtimeEligible}
                                                                    onChange={handleChange}
                                                                    data-index={index}
                                                                    className="h-3.5 w-3.5 border-slate-400"
                                                                    value="true"
                                                                />
                                                                <span className="text-[12px]">Yes</span>
                                                            </label>
                                                        </td>
                                                        <td className={index < formData.payRules.length - 1 ? "border-b border-slate-200 px-2 py-1" : "px-2 py-1"}>
                                                            <select
                                                                name={`payRules.${index}.status`}
                                                                value={rule.status}
                                                                onChange={handleChange}
                                                                data-index={index}
                                                                className="w-full border border-slate-400 px-1 py-0.5  text-[12px] focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-300"
                                                            >
                                                                <option value="active">Active</option>
                                                                <option value="inactive">Inactive</option>
                                                            </select>
                                                        </td>
                                                        <td className={index < formData.payRules.length - 1 ? "border-b border-slate-200 px-2 py-1" : "px-2 py-1"}>
                                                            <div className="flex items-center gap-1">
                                                                <button
                                                                    type="button"
                                                                    className="border border-slate-400 bg-gradient-to-b from-white to-slate-100  px-1.5 py-0.5 hover:from-slate-50 hover:to-slate-200"
                                                                    title="Delete rule"
                                                                    onClick={() => handleDeletePayRule(rule.id)}>
                                                                    <TrashIcon />
                                                                </button>
                                                            </div>
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                </fieldset>
                            </div>
                        </section>

                        {/* RIGHT SIDE: HOLIDAY & MILEAGE */}
                        <aside className="border border-[color:var(--tw-legacy-borderDark,#9a9a9a)] bg-[color:var(--tw-legacy-panel,#ffffff)] shadow-legacy">

                            {/* HOLIDAY PAY PANEL */}
                            <div className="back-color text-white border-b border-[color:var(--tw-legacy-border,#c7c7c7)] px-3 py-1.5 text-[12px] font-semibold ">
                                Holiday & Special Pay
                            </div>

                            <div className="p-3 space-y-3 text-[12px]">

                                {/* HOLIDAY BASE CONFIG */}
                                <fieldset className="border  px-2 pb-2 pt-2">
                                    <legend className="px-1 text-[12px] font-semibold text-slate-800">
                                        Holiday Multipliers 
                                    </legend>

                                    <div className="space-y-2">
                                        <div className="flex items-center gap-2">
                                            <label className="w-36 text-[12px] text-slate-900">Standard holiday rate</label>
                                            <select
                                                name="holiday.standardMultiplier"
                                                value={formData.holiday.standardMultiplier}
                                                onChange={handleChange}
                                                className="flex-1 border border-slate-400 px-2 py-1  focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-300">
                                                <option value="1.5">1.5x base rate</option>
                                                <option value="2.0">2.0x base rate</option>
                                                <option value="2.0">2.5x base rate</option>
                                            </select>
                                        </div>

                                        <div className="flex items-center gap-2">
                                            <label className="w-36 text-[12px] text-slate-900">Premium holiday rate</label>
                                            <select
                                                name="holiday.premiumMultiplier"
                                                value={formData.holiday.premiumMultiplier}
                                                onChange={handleChange}
                                                className="flex-1 border border-slate-400 px-2 py-1  focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-300">
                                                <option value="1.5">1.5x base rate</option>
                                                <option value="2.0">2.0x (e.g. Thanksgiving, Christmas)</option>
                                            </select>
                                        </div>
                                    </div>

                                    <p className="mt-1 text-[12px] text-slate-700">
                                        New Year’s Day, Memorial Day, Independence Day, Labor Day = {formData.holiday.standardMultiplier}x. Thanksgiving & Christmas = {formData.holiday.premiumMultiplier}x.
                                    </p>
                                </fieldset>

                                {/* HOLIDAY CRUD LIST */}
                                <fieldset className="border px-2 pb-2 pt-2">
                                    <legend className="px-1 text-[12px] font-semibold text-slate-800">
                                        Holiday List
                                    </legend>

                                    <div className="mb-2 flex items-center justify-between">
                                        <p className="text-[12px] text-slate-900">
                                            Configure which days should trigger holiday pay for this caregiver.
                                        </p>
                                        <button
                                            type="button"
                                            className="text-[11px] text-nowrap retro-btn"
                                            onClick={handleAddHoliday}>
                                            + Add
                                        </button>
                                    </div>
                                    <div className="border border-slate-200 max-h-40 overflow-auto">
                                        <table className="w-full border-collapse text-[11px]">
                                            <thead className="back-color text-white">
                                                <tr>
                                                    <th className="border-b border-slate-300 px-2 py-1 text-left">Holiday</th>
                                                    <th className="border-b border-slate-300 px-2 py-1 text-left w-24">Date</th>
                                                    <th className="border-b border-slate-300 px-2 py-1 text-left w-24">Rate</th>
                                                    <th className="border-b border-slate-300 px-2 py-1 text-left w-16">Actions</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {formData.holidays.map((holiday, index) => (
                                                    <tr key={holiday.id} className="odd:bg-white even:bg-slate-100" data-holiday-id={holiday.id}>
                                                        <td className={index < formData.holidays.length - 1 ? "border-b border-slate-200 px-2 py-1" : "px-2 py-1"}>
                                                            {/* Renders an input field for temporary/custom holidays */}
                                                            {holiday.id.startsWith("TEMP-HOL-") ? (
                                                                <input
                                                                    type="text"
                                                                    name={`holidays.name`}
                                                                    value={holiday.name}
                                                                    onChange={handleChange}
                                                                    data-index={index}
                                                                    data-array-name="holidays"
                                                                    placeholder="e.g. Juneteenth"
                                                                    className="w-full border border-slate-300 px-1 py-0.5 rounded-sm focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-300"
                                                                />
                                                            ) : (
                                                                holiday.name 
                                                            )}
                                                            <input type="hidden" name={`holidays.id`} value={holiday.id} data-index={index}/>
                                                            <input type="hidden" name={`holidays.code`} value={holiday.code} data-index={index}/>
                                                        </td>
                                                        <td className={index < formData.holidays.length - 1 ? "border-b border-slate-200 px-2 py-1" : "px-2 py-1"}>
                                                            {/* Static date display for fixed holidays, or a placeholder for new ones */}
                                                            {holiday.isFixed ? (
                                                                holiday.id === "HOL-NEWYEAR" ? "01-01" :
                                                                holiday.id === "HOL-THX" ? "4th Thu Nov" : "12-25"
                                                            ) : (
                                                                <input type='date' className="text-slate-500"/>
                                                            )}
                                                        </td>
                                                        <td className={index < formData.holidays.length - 1 ? "border-b border-slate-200 px-2 py-1" : "px-2 py-1"}>
                                                            {/* Rate selector for new/custom holidays */}
                                                            {holiday.id.startsWith("TEMP-HOL-") ? (
                                                                <select
                                                                    name={`holidays.rateDisplay`}
                                                                    value={holiday.rateDisplay}
                                                                    onChange={handleChange}
                                                                    data-index={index}
                                                                    data-array-name="holidays"
                                                                    className="w-full border border-slate-300 px-1 py-0.5 rounded-sm text-[10px] focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-300">
                                                                    <option value={`Standard (${formData.holiday.standardMultiplier}x)`}>{`Standard (${formData.holiday.standardMultiplier}x)`}</option>
                                                                    <option value={`Premium (${formData.holiday.premiumMultiplier}x)`}>{`Premium (${formData.holiday.premiumMultiplier}x)`}</option>
                                                                </select>
                                                            ) : (
                                                                // Static rate display for fixed holidays
                                                                holiday.rateDisplay
                                                            )}
                                                        </td>
                                                        <td className={index < formData.holidays.length - 1 ? "border-b border-slate-200 px-2 py-1" : "px-2 py-1"}>
                                                            <button
                                                                type="button"
                                                                className="border border-slate-300 bg-gradient-to-b from-white to-slate-100 rounded-sm px-1 py-0.5 hover:from-slate-50 hover:to-slate-200"
                                                                onClick={() => handleDeleteHoliday(holiday.id)}>
                                                                Del
                                                            </button>
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                </fieldset>

                                {/* MILEAGE PANEL */}
                                <fieldset className="border border-slate-400 px-2 pb-2 pt-2">
                                    <legend className="px-1 text-[12px] font-semibold text-slate-800">
                                        Mileage Reimbursement
                                    </legend>

                                    <div className="space-y-2">
                                        <div className="flex items-center gap-2">
                                            <label className="w-36 text-[12px] text-slate-900">Mileage rate</label>
                                            <div className="flex-1 flex items-center gap-1">
                                                <span className="text-[12px] text-slate-900">$</span>
                                                <input
                                                    type="number"
                                                    step="0.01"
                                                    name="mileage.ratePerMile"
                                                    value={formData.mileage.ratePerMile}
                                                    onChange={handleChange}
                                                    className="w-full border border-slate-400 px-2 py-1  text-right focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-300"
                                                />
                                                <span className="text-[12px] text-slate-900">/mile</span>
                                            </div>
                                        </div>

                                        <div className="flex items-center gap-2">
                                            <label className="w-36 text-[12px] text-slate-900">Applies when</label>
                                            <select
                                                name="mileage.appliesWhen"
                                                value={formData.mileage.appliesWhen}
                                                onChange={handleChange}
                                                className="flex-1 border border-slate-400 px-2 py-1  focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-300">
                                                <option value="clientHome">Caregiver drives to client home</option>
                                                <option value="betweenClients">Between consecutive client visits</option>
                                                <option value="custom">Custom rules (see notes)</option>
                                            </select>
                                        </div>

                                        <div>
                                            <p className="text-[12px] text-slate-900 mb-1">Mileage notes (internal)</p>
                                            <textarea
                                                name="mileage.notes"
                                                rows="3"
                                                value={formData.mileage.notes}
                                                onChange={handleChange}
                                                className="w-full border border-slate-400 px-2 py-1  text-[12px] focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-300"
                                            />
                                        </div>
                                    </div>

                                    <p className="mt-1 text-[12px] text-slate-500">
                                        Mileage claims are usually entered from visit timeline or payroll audit screens. This config only sets reimbursement rules.
                                    </p>
                                </fieldset>

                                {/* PAY SUMMARY HINT */}
{/*                                 <div className="border border-dashed border-slate-400 bg-slate-50 px-3 py-2 text-[12px] text-slate-900">
                                    <div className="font-semibold mb-1">
                                        Summary:
                                    </div>
                                    <ul className="list-disc pl-4 space-y-0.5">
                                        <li>Regular: <span className="font-semibold">${formData.baseRate}/hr</span> up to {formData.overtime.thresholdHoursPerWeek} hrs/week.</li>
                                        <li>Overtime: <span className="font-semibold">{formData.overtime.multiplier}x</span> above {formData.overtime.thresholdHoursPerWeek} hrs/week.</li>
                                        {formData.payRules.map(rule => (
                                            <li key={rule.id}>{rule.name}: <span className="font-semibold">${rule.rate}/hr</span> ({rule.id}).</li>
                                        ))}
                                        <li>Holiday: {formData.holiday.standardMultiplier}x or {formData.holiday.premiumMultiplier}x depending on holiday, plus OT if applicable.</li>
                                        <li>Mileage: <span className="font-semibold">${formData.mileage.ratePerMile}/mile</span> when conditions met.</li>
                                    </ul>
                                </div> */}
                            </div>
                        </aside>
                    </form>

                    {/* (Optional) SIMPLE CONFIRM MODAL FOR DELETE */}
                    {/* Note: In a real app, this modal would be shown/hidden via state */}
                    <div
                        id="deleteConfirmStub"
                        className="hidden fixed inset-0 bg-black/30 items-center justify-center text-[13px]">
                        <div className="w-full max-w-sm border border-[color:var(--tw-legacy-borderDark,#9a9a9a)] bg-white shadow-legacy ">
                            <div className="bg-gradient-to-b from-white to-[color:var(--tw-legacy-header,#e5edf7)] border-b border-[color:var(--tw-legacy-border,#c7c7c7)] px-3 py-1.5 font-semibold text-slate-900">
                                Confirm Delete
                            </div>
                            <div className="p-3 space-y-2">
                                <p className="text-[12px] text-slate-800">
                                    Are you sure you want to delete this pay rule? This will remove it from future payroll calculations.
                                </p>
                                <div className="flex items-center justify-end gap-2 mt-2">
                                    <button type="button" className="border border-slate-400 bg-gradient-to-b from-white to-slate-100 text-[12px] px-3 py-1 ">
                                        Cancel
                                    </button>
                                    <button type="button" className="border border-rose-700 bg-gradient-to-b from-white to-rose-200 text-[12px] font-semibold text-rose-800 px-3 py-1 ">
                                        Delete
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </>
    );
}

export default CaregiverPayDetails;