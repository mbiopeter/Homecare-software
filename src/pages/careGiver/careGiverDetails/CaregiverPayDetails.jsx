import axios from 'axios';
import React, { useState, useEffect, useMemo } from 'react';
import { useParams } from 'react-router-dom';
import { ToastModal } from '../../../components/ToastModal';
import { handleFetchSpecificDetails } from '../../../api/AllCaregiversApi';
import { Plus, X, Clock, HelpCircle, ChevronDown } from 'lucide-react';
import { RetroModal } from '../../../components/RetroModal';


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

const tabs = [
    { name: 'Pay Details' },
    { name: 'Pay Schedule' },
    { name: 'Deductions & Reimb' },
    { name: 'Approval' },
    { name: 'Exports' },
];



function CaregiverPayDetails() {
    const { clientName, clientId } = useParams();
    const [caregiverPayDetailsItem, setCaregiverPayDetailsItem] = useState({});
    const [caregiverPayRulesItems, setCaregiverPayRulesItems] = useState([]);
    const [CaregiverHolidayConfig, setCaregiverHoliDayConfig] = useState({});
    const [CaregiverActiveHolidays, setCaregiverActiveHolidays] = useState([]);
    const [caregiverMileagePayDetails, setCaregiverMileagePayDetails] = useState({});

    const getInitialFormData = () => ({
        caregiverId: clientId || "",
        agencyId: caregiverPayDetailsItem?.agencyId || "",
        baseRate: caregiverPayDetailsItem?.baseRate?.toString() || "",
        overtime: {
            multiplier: caregiverPayDetailsItem?.overtimeMultiplier?.toString() || "1.5",
            thresholdHoursPerWeek: caregiverPayDetailsItem?.overtimeThresholdHoursPerWeek?.toString() || "40",
        },
        payRules: (caregiverPayRulesItems?.length
            ? caregiverPayRulesItems.map(pr => ({
                id: pr?.caregiverPayRuleId || null,
                name: pr.name || "",
                visitType: pr.visitType || "",
                rate: pr.rate?.toString() || "0",
                overtimeEligible: pr.overTimeEligible ?? true,
                status: pr.status || "active"
            }))
            : []),
        holiday: {
            standardMultiplier: CaregiverHolidayConfig?.standardMultiplier?.toString() || "1.5",
            premiumMultiplier: CaregiverHolidayConfig?.premiumMultiplier?.toString() || "2.0"
        },
        holidays: (CaregiverActiveHolidays?.length
            ? CaregiverActiveHolidays.map(h => ({
                id: h?.caregiverActiveHolidayId || null,
                name: h.name || "",
                code: h.code || h.name || "",
                rateDisplay: h.rateDisplay || "Standard (1.5x)",
                isFixed: h.isFixed ?? true,
                date: h.date || new Date().toISOString().split("T")[0],
                description: h.description || ""
            }))
            : []),
        mileage: {
            ratePerMile: caregiverMileagePayDetails?.ratePerMile?.toString() || "",
            appliesWhen: caregiverMileagePayDetails?.appliesWhen || "",
            notes: caregiverMileagePayDetails?.notes || " "
        }
    });

    const [formData, setFormData] = useState(getInitialFormData());


    const [isDirty, setIsDirty] = useState(false);
    const [isSaving, setIsSaving] = useState(false);


    const [loading, setLoading] = useState(false);

    const fetchAll = async () => {
        setLoading(true);
        try {
            const [
                payDetailsRes,
                payRulesRes,
                holidayConfigRes,
                activeHolidaysRes,
                mileageRes
            ] = await Promise.all([
                handleFetchSpecificDetails(clientId, "caregiverPayDetails"),
                handleFetchSpecificDetails(clientId, "caregiverPayRules"),
                handleFetchSpecificDetails(clientId, "caregiverHolidayConfig"),
                handleFetchSpecificDetails(clientId, "caregiverActiveHolidays"),
                handleFetchSpecificDetails(clientId, "caregiverMileagePayDetails")
            ]);

            const payDetails = payDetailsRes[0].caregiverPayDetails;
            const payRules = payRulesRes[0].caregiverPayRules;
            const holidayConfig = holidayConfigRes[0].caregiverHolidayConfig;
            const activeHolidays = activeHolidaysRes[0].caregiverActiveHolidays;
            const mileage = mileageRes[0].caregiverMileagePayDetails;

            setCaregiverPayDetailsItem(payDetails);
            setCaregiverPayRulesItems(payRules);
            setCaregiverHoliDayConfig(holidayConfig);
            setCaregiverActiveHolidays(activeHolidays);
            setCaregiverMileagePayDetails(mileage);

            // Build formData directly from fetched responses
            setFormData({
                caregiverId: payDetails?.caregiverId || "",
                agencyId: payDetails?.agencyId || "",
                baseRate: payDetails?.baseRate?.toString() || "",
                overtime: {
                    multiplier: payDetails?.overtimeMultiplier?.toString() || "1.5",
                    thresholdHoursPerWeek: payDetails?.overtimeThresholdHoursPerWeek?.toString() || "",
                },
                payRules: payRules?.map(pr => ({
                    id: pr?.caregiverPayRuleId || null,
                    name: pr.name || "",
                    visitType: pr.visitType || "",
                    rate: pr.rate?.toString() || "0",
                    overtimeEligible: pr.overTimeEligible ?? true,
                    status: pr.status || "active"
                })) || [],
                holiday: {
                    standardMultiplier: holidayConfig?.standardMultiplier?.toString() || "1.5",
                    premiumMultiplier: holidayConfig?.premiumMultiplier?.toString() || "2.0"
                },
                holidays: activeHolidays?.map(h => ({
                    id: h?.caregiverActiveHolidayId || null,
                    name: h.name || "",
                    code: h.code || h.name || "",
                    rateDisplay: h.rateDisplay || "Standard (1.5x)",
                    isFixed: h.isFixed ?? true,
                    date: h.date || new Date().toISOString().split("T")[0],
                    description: h.description || ""
                })) || [],
                mileage: {
                    ratePerMile: mileage?.ratePerMile?.toString() || "",
                    appliesWhen: mileage?.appliesWhen || "",
                    notes: mileage?.notes || ""
                }
            });

        } catch (err) {
            console.error("Error fetching caregiver pay data:", err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchAll();
    }, [clientId]);



    useEffect(() => {
        console.log('caregiverPayDetailsItem: ', JSON.stringify(caregiverPayDetailsItem, null, 4));
        console.log('formData: ', JSON.stringify(formData, null, 4));
    }, [formData])

    const handleAddPayRule = () => {
        const tempId = `TEMP-PR-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
        const newRule = {
            ...newPayRuleTemplate,
            id: tempId
        };

        setFormData(prevData => ({
            ...prevData,
            payRules: [...prevData?.payRules, newRule]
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

    const [showPopUp, setShowPopUp] = useState(false);
    const [popUpTitle, setPopUpTitle] = useState('');
    const [popUpMessage, setPopUpMessage] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (isSaving || !isDirty) return;
        setIsSaving(true);

        try {
            const headers = {
                "Content-Type": "application/json",
                Authorization: `Bearer ${localStorage.getItem("token")}`
            };

            const caregiverId = clientId;

            console.log(" START SUBMIT");

            // ------------------------------
            // 1) PAY DETAILS BODY
            // ------------------------------
            const payDetailsBody = {
                agencyId: formData.agencyId,
                baseRate: parseFloat(formData.baseRate),
                overtimeMultiplier: parseFloat(formData.overtime.multiplier),
                overtimeThresholdHoursPerWeek: parseInt(formData.overtime.thresholdHoursPerWeek, 10),
                caregiver: { caregiverId }
            };
            console.log("PayDetails body:", JSON.stringify(payDetailsBody, null, 4));

            // ------------------------------
            // 2) PAY RULES
            // ------------------------------
            const formRules = formData.payRules.map(pr => ({
                caregiverPayRuleId: pr.id || null,
                name: pr.name,
                visitType: pr.visitType,
                rate: parseFloat(pr.rate),
                overTimeEligible: pr.overtimeEligible,
                status: pr.status,
                caregiver: { caregiverId }
            }));
            const existingRules = caregiverPayRulesItems || [];
            console.log("Form PayRules:", JSON.stringify(formRules, null, 4));
            console.log("Existing PayRules:", JSON.stringify(existingRules, null, 4));

            // ------------------------------
            // 3) HOLIDAY CONFIG
            // ------------------------------
            const holidayConfigBody = {
                caregiverHolidayConfigId: CaregiverHolidayConfig?.caregiverHolidayConfigId || null,
                standardMultiplier: parseFloat(formData.holiday.standardMultiplier),
                premiumMultiplier: parseFloat(formData.holiday.premiumMultiplier),
                caregiver: { caregiverId }
            };
            console.log("HolidayConfig body:", JSON.stringify(holidayConfigBody, null, 4));

            // ------------------------------
            // 4) ACTIVE HOLIDAYS
            // ------------------------------
            const formHolidays = formData.holidays.map(h => ({
                caregiverActiveHolidayId: h.id || null,
                name: h.name,
                description: h.description || "",
                date: h.date || new Date().toISOString().split("T")[0],
                caregiver: { caregiverId }
            }));
            const existingHolidays = CaregiverActiveHolidays || [];
            console.log("Form ActiveHolidays:", JSON.stringify(formHolidays, null, 4));
            console.log("Existing ActiveHolidays:", JSON.stringify(existingHolidays, null, 4));

            // ------------------------------
            // 5) MILEAGE PAY DETAILS
            // ------------------------------
            const mileageBody = {
                caregiverMileagePayDetailsId: caregiverMileagePayDetails?.caregiverMileagePayDetailsId || null,
                ratePerMile: parseFloat(formData.mileage.ratePerMile),
                appliesWhen: formData.mileage.appliesWhen,
                notes: formData.mileage.notes,
                caregiver: { caregiverId }
            };
            console.log("Mileage body:", JSON.stringify(mileageBody, null, 4));

            // =======================================================
            // PAY DETAILS: PATCH OR POST
            // =======================================================
            let payDetailsResponse;
            if (!caregiverPayDetailsItem?.caregiverPayDetailsId) {
                console.log("Creating PayDetails...");
                payDetailsResponse = await axios.post(
                    "https://api.clockincare.com/CaregiverPayDetails",
                    payDetailsBody,
                    { headers }
                );
            } else {
                console.log("Updating PayDetails...");
                payDetailsResponse = await axios.patch(
                    `https://api.clockincare.com/CaregiverPayDetails/${caregiverPayDetailsItem.caregiverPayDetailsId}`,
                    payDetailsBody,
                    { headers }
                );
            }
            console.log("PayDetails saved:", JSON.stringify(payDetailsResponse.data, null, 4));

            // =======================================================
            // PAY RULES: SYNC ADD/UPDATE/DELETE
            // =======================================================
            const formRuleIds = formRules.map(r => r.caregiverPayRuleId).filter(Boolean);
            const existingRuleIds = existingRules.map(r => r.caregiverPayRuleId);

            const rulesToAdd = formRules.filter(
                r => !r.caregiverPayRuleId || r.caregiverPayRuleId.startsWith("TEMP")
            );
            const rulesToUpdate = formRules.filter(
                r => r.caregiverPayRuleId &&
                    !r.caregiverPayRuleId.startsWith("TEMP") &&
                    existingRuleIds.includes(r.caregiverPayRuleId)
            );
            const rulesToDelete = existingRules.filter(
                r => !formRuleIds.includes(r.caregiverPayRuleId)
            );

            console.log("Rules to ADD:", JSON.stringify(rulesToAdd, null, 4));
            console.log("Rules to UPDATE:", JSON.stringify(rulesToUpdate, null, 4));
            console.log("Rules to DELETE:", JSON.stringify(rulesToDelete, null, 4));

            await axios.post("https://api.clockincare.com/CaregiverPayRule/addAll", rulesToAdd, { headers });
            for (const r of rulesToUpdate) {
                await axios.patch(
                    `https://api.clockincare.com/CaregiverPayRule/${r.caregiverPayRuleId}`,
                    r,
                    { headers }
                );
            }
            for (const r of rulesToDelete) {
                await axios.delete(
                    `https://api.clockincare.com/CaregiverPayRule/${r.caregiverPayRuleId}`,
                    { headers }
                );
            }

            // =======================================================
            // HOLIDAY CONFIG: PATCH OR POST
            // =======================================================
            if (!CaregiverHolidayConfig?.caregiverHolidayConfigId) {
                console.log("Creating HolidayConfig...");
                await axios.post(
                    "https://api.clockincare.com/CaregiverHolidayConfig",
                    holidayConfigBody,
                    { headers }
                );
            } else {
                console.log("Updating HolidayConfig...");
                await axios.patch(
                    `https://api.clockincare.com/CaregiverHolidayConfig/${CaregiverHolidayConfig.caregiverHolidayConfigId}`,
                    holidayConfigBody,
                    { headers }
                );
            }

            // =======================================================
            // ACTIVE HOLIDAYS: SYNC ADD/UPDATE/DELETE
            // =======================================================
            const formHolidayIds = formHolidays.map(h => h.caregiverActiveHolidayId).filter(Boolean);
            const existingHolidayIds = existingHolidays.map(h => h.caregiverActiveHolidayId);

            const holidaysToAdd = formHolidays.filter(h =>
                !h.caregiverActiveHolidayId ||
                h.caregiverActiveHolidayId.startsWith("TEMP")
            );

            // --- UPDATES: must exist on server & not TEMP ----
            const holidaysToUpdate = formHolidays.filter(h =>
                h.caregiverActiveHolidayId &&
                !h.caregiverActiveHolidayId.startsWith("TEMP") &&
                existingHolidayIds.includes(h.caregiverActiveHolidayId)
            );

            // --- DELETES: exist on server but removed from form ---
            const holidaysToDelete = existingHolidays.filter(h =>
                !formHolidayIds.includes(h.caregiverActiveHolidayId)
            );

            console.log("Holidays to ADD:", JSON.stringify(holidaysToAdd, null, 4));
            console.log("Holidays to UPDATE:", JSON.stringify(holidaysToUpdate, null, 4));
            console.log("Holidays to DELETE:", JSON.stringify(holidaysToDelete, null, 4));

            await axios.post("https://api.clockincare.com/CaregiverActiveHoliday/addAll", holidaysToAdd, { headers });
            for (const h of holidaysToUpdate) {
                await axios.patch(
                    `https://api.clockincare.com/CaregiverActiveHoliday/${h.caregiverActiveHolidayId}`,
                    h,
                    { headers }
                );
            }
            for (const h of holidaysToDelete) {
                await axios.delete(
                    `https://api.clockincare.com/CaregiverActiveHoliday/${h.caregiverActiveHolidayId}`,
                    { headers }
                );
            }

            // =======================================================
            // MILEAGE PAY DETAILS: PATCH OR POST
            // =======================================================
            if (!caregiverMileagePayDetails?.caregiverMileagePayDetailsId) {
                console.log("Creating MileagePayDetails...");
                await axios.post(
                    "https://api.clockincare.com/CaregiverMileagePayDetails",
                    mileageBody,
                    { headers }
                );
            } else {
                console.log("Updating MileagePayDetails...");
                await axios.patch(
                    `https://api.clockincare.com/CaregiverMileagePayDetails/${caregiverMileagePayDetails.caregiverMileagePayDetailsId}`,
                    mileageBody,
                    { headers }
                );
            }

            // =======================================================
            // SUCCESS UI
            // =======================================================
            console.log("ALL PAY SETTINGS SAVED SUCCESSFULLY!");
            setShowPopUp(true);
            setPopUpTitle("Caregiver Pay");
            setPopUpMessage("Pay settings saved successfully.");
            fetchAll();
            setIsSaving(false);
            setIsDirty(false);

        } catch (err) {
            const failedEndpoint = err?.config?.url || "Unknown endpoint";

            console.error("❌ API REQUEST FAILED");
            console.error("Endpoint:", failedEndpoint);
            console.error("Details:", err);

            setShowPopUp(true);
            setPopUpTitle("Caregiver Pay");
            setPopUpMessage(`Failed to save settings. Error at: ${failedEndpoint}`);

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
                        <input type="hidden" name="caregiverId" value={formData?.caregiverId} />
                        <input type="hidden" name="agencyId" value={formData?.agencyId} />

                        {/* LEFT SIDE: BASE, OVERTIME, PAY RULES CRUD */}
                        <section className="md:col-span-2 border">

                            <div className="flex items-center justify-between px-2 py-1 background-color border-b">
                                <div className="text-[13px] text-black font-bold ">
                                    Base & Overtime Pay
                                    <span className="ml-1 text-[12px] text-black font-bold ">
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
                                    <legend className="px-1 text-[12px] text-black font-bold ">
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
                                                    value={formData?.baseRate}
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
                                                value={formData?.overtime?.multiplier}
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
                                                    value={formData?.overtime?.thresholdHoursPerWeek}
                                                    onChange={handleChange}
                                                    className="w-full border border-slate-400 px-2 py-1  text-right focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-300"
                                                />
                                                <span className="text-[12px] text-slate-900">hours</span>
                                            </div>
                                        </div>
                                    </div>

                                    <p className="mt-1 text-[12px] text-black">
                                        {clientName} earns <span className="font-semibold">${formData?.baseRate}/hr</span> for regular hours. Hours above {formData?.overtime?.thresholdHoursPerWeek}/week pay
                                        <span className="font-semibold"> {formData?.overtime?.multiplier}x</span> base rate.
                                    </p>
                                </fieldset>

                                {/* PAY RULES CRUD TABLE */}
                                <fieldset className="border px-2 pb-2 pt-2">
                                    <legend className="px-1 text-[12px] text-black font-bold ">
                                        Pay Rules (Visit Types, Different Rates)
                                    </legend>

                                    {/* CRUD HEADER */}
                                    <div className="mb-2 flex items-center justify-between">
                                        <p className="text-[12px] text-black font-bold ">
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
                                                {formData?.payRules?.map((rule, index) => (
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
                                                            <input type="hidden" name={`payRules[${index}].id`} value={rule.id} />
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
                                                                className="w-full border border-slate-400 px-1 py-0.5  text-[12px] focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-300">
                                                                <option value="active">Active</option>
                                                                <option value="inactive">Inactive</option>
                                                            </select>
                                                        </td>
                                                        <td className={index < formData.payRules.length - 1 ? "border-b border-slate-200 px-2 py-1" : "px-2 py-1"}>
                                                            <div className="flex items-center gap-1">
                                                                <button
                                                                    type="button"
                                                                    className="border border-slate-400 back-color text-white rounded px-1.5 py-0.5 hover:from-slate-50 hover:to-slate-200"
                                                                    title="Delete rule"
                                                                    onClick={() => handleDeletePayRule(rule.id)}>
                                                                    Del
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
                                    <legend className="px-1 text-[12px] text-black font-bold ">
                                        Holiday Multipliers
                                    </legend>

                                    <div className="space-y-2">
                                        <div className="flex items-center gap-2">
                                            <label className="w-36 text-[12px] text-slate-900">Standard holiday rate</label>
                                            <select
                                                name="holiday.standardMultiplier"
                                                value={formData?.holiday?.standardMultiplier}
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
                                                value={formData?.holiday?.premiumMultiplier}
                                                onChange={handleChange}
                                                className="flex-1 border border-slate-400 px-2 py-1  focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-300">
                                                <option value="1.5">1.5x base rate</option>
                                                <option value="2.0">2.0x (e.g. Thanksgiving, Christmas)</option>
                                            </select>
                                        </div>
                                    </div>

                                    <p className="mt-1 text-[12px] text-black">
                                        New Year’s Day, Memorial Day, Independence Day, Labor Day = {formData?.holiday?.standardMultiplier}x. Thanksgiving & Christmas = {formData?.holiday?.premiumMultiplier}x.
                                    </p>
                                </fieldset>

                                {/* HOLIDAY CRUD LIST */}
                                <fieldset className="border px-2 pb-2 pt-2">
                                    <legend className="px-1 text-[12px] text-black font-bold ">
                                        Holiday List
                                    </legend>

                                    <div className="mb-2 flex items-center justify-between">
                                        <p className="text-[12px] text-black font-bold ">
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
                                                {formData?.holidays?.map((holiday, index) => (
                                                    <tr key={holiday.id} className="odd:bg-white even:bg-slate-100" data-holiday-id={holiday.id}>
                                                        <td className={index < formData.holidays.length - 1 ? "border-b border-slate-200 px-2 py-1" : "px-2 py-1"}>
                                                            {/* Renders an input field for temporary/custom holidays */}
                                                            {holiday.id.startsWith("TEMP-HOL-") ? (
                                                                <input
                                                                    type="text"
                                                                    value={holiday.name}
                                                                    name={`holidays.name`}
                                                                    onChange={handleChange}
                                                                    data-index={index}
                                                                    data-array-name="holidays"
                                                                    placeholder="e.g. Juneteenth"
                                                                    className="w-full border border-slate-300 px-1 py-0.5 focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-300"
                                                                />
                                                            ) : (
                                                                holiday.name
                                                            )}
                                                            <input type="hidden" name={`holidays.id`} value={holiday.id} data-index={index} />
                                                            <input type="hidden" name={`holidays.code`} value={holiday.code} data-index={index} />
                                                        </td>
                                                        <td className={index < formData.holidays.length - 1 ? "border-b border-slate-200 px-2 py-1" : "px-2 py-1"}>
                                                            {/* Static date display for fixed holidays, or a placeholder for new ones */}
                                                            {holiday.isFixed ? (
                                                                holiday.id === "HOL-NEWYEAR" ? "01-01" :
                                                                    holiday.id === "HOL-THX" ? "4th Thu Nov" : "12-25"
                                                            ) : (
                                                                <input type='date' className="text-slate-900" />
                                                            )}
                                                        </td>
                                                        <td className={index < formData.holidays.length - 1 ? "border-b border-slate-200 px-2 py-1" : "px-2 py-1"}>
                                                            {/* Rate selector for new/custom holidays */}
                                                            {holiday.id.startsWith("TEMP-HOL-") ? (
                                                                <select
                                                                    name={`holidays.rateDisplay`}
                                                                    onChange={handleChange}
                                                                    data-index={index}
                                                                    data-array-name="holidays"
                                                                    className="w-full border border-slate-300 px-1 py-0.5 text-[10px] focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-300">
                                                                    <option value={`${formData.holiday.standardMultiplier}`}>{`Standard (${formData.holiday.standardMultiplier}x)`}</option>
                                                                    <option value={`${formData.holiday.premiumMultiplier}`}>{`Premium (${formData.holiday.premiumMultiplier}x)`}</option>
                                                                </select>
                                                            ) : (
                                                                // Static rate display for fixed holidays
                                                                holiday.rateDisplay
                                                            )}
                                                        </td>
                                                        <td className={index < formData.holidays.length - 1 ? "border-b border-slate-200 px-2 py-1" : "px-2 py-1"}>
                                                            <button
                                                                type="button"
                                                                className="border border-slate-300 back-color text-white rounded-sm px-1 py-0.5 hover:from-slate-50 hover:to-slate-200"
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
                                    <legend className="px-1 text-[12px] text-black font-bold ">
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
                                                    value={formData?.mileage?.ratePerMile}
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
                                                value={formData?.mileage?.appliesWhen}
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
                                                value={formData?.mileage?.notes}
                                                onChange={handleChange}
                                                className="w-full border border-slate-400 px-2 py-1  text-[12px] focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-300"
                                            />
                                        </div>
                                    </div>

                                    <p className="mt-1 text-[12px] text-slate-900">
                                        Mileage claims are usually entered from visit timeline or payroll audit screens. This config only sets reimbursement rules.
                                    </p>
                                </fieldset>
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

const PaySchedule = () => {
    const [formData, setFormData] = useState({
        payFrequency: "Biweekly",
        workWeekStart: "Monday",
        payDateOffset: "5",
        cutoffTime: "17:00",
        cutoffDayRule: "Day before period end",
        lockEntries: true,
        tenantNote: ""
    });

    const computedPayDate = useMemo(() => {
        const today = new Date();
        const offset = parseInt(formData.payDateOffset || "0", 10);

        const payDate = new Date(today);
        payDate.setDate(today.getDate() + offset);

        return payDate.toISOString().split("T")[0];
    }, [formData.payDateOffset]);

    const cutoffLabel = useMemo(() => {
        return `${formData.cutoffDayRule} @ ${formData.cutoffTime}`;
    }, [formData.cutoffDayRule, formData.cutoffTime]);

    return (
        <div className="p-2 font-sans">
            <div className="mx-auto bg-white border shadow-sm overflow-hidden">
                {/* Header */}
                <div className="px-2 py-2 border-b back-color flex justify-between items-center">
                    <h2 className="text-[16px] font-semibold text-white">
                        Pay Schedule
                    </h2>
                    <button className="text-xs text-white">
                        Configure pay period generation & cutoff rules.
                    </button>
                </div>

                <div className="p-2 grid grid-cols-12 gap-2">
                    {/* Left Column */}
                    <fieldset className="col-span-12 lg:col-span-7 border border-black p-2">
                        <legend className="px-2 text-xs font-medium text-slate-900">
                            Schedule
                        </legend>

                        <div className="space-y-6">
                            {/* Pay Frequency */}
                            <div>
                                <label className="block text-xs font-semibold text-black mb-1">
                                    Pay Frequency
                                </label>
                                <select
                                    className="text-xs retro-input p-2.5 w-full"
                                    value={formData.payFrequency}
                                    onChange={(e) =>
                                        setFormData({
                                            ...formData,
                                            payFrequency: e.target.value
                                        })
                                    }
                                >
                                    <option>Biweekly</option>
                                    <option>Weekly</option>
                                    <option>Semi-monthly (1st–15th / 16th–EOM)</option>
                                    <option>Monthly</option>
                                </select>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                {/* Work Week Start */}
                                <div>
                                    <label className="block text-xs font-semibold text-black mb-1">
                                        Default Work Week Starts
                                    </label>
                                    <select
                                        className="text-xs retro-input p-2.5 w-full"
                                        value={formData.workWeekStart}
                                        onChange={(e) =>
                                            setFormData({
                                                ...formData,
                                                workWeekStart: e.target.value
                                            })
                                        }
                                    >
                                        <option>Monday</option>
                                        <option>Sunday</option>
                                    </select>
                                </div>

                                {/* Pay Date Offset */}
                                <div>
                                    <label className="block text-xs font-semibold text-black mb-1">
                                        Pay Date Offset
                                    </label>
                                    <div className="flex items-center gap-2">
                                        <input
                                            type="number"
                                            className="w-full retro-input p-2"
                                            value={formData.payDateOffset}
                                            onChange={(e) =>
                                                setFormData({
                                                    ...formData,
                                                    payDateOffset: e.target.value
                                                })
                                            }
                                        />
                                        <span className="text-xs text-slate-900 whitespace-nowrap">
                                            days after period end
                                        </span>
                                    </div>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                {/* Cutoff Time */}
                                <div>
                                    <label className="block text-xs font-semibold text-black mb-1">
                                        Timesheet Cutoff Time
                                    </label>
                                    <input
                                        type="time"
                                        className="w-full retro-input p-2"
                                        value={formData.cutoffTime}
                                        onChange={(e) =>
                                            setFormData({
                                                ...formData,
                                                cutoffTime: e.target.value
                                            })
                                        }
                                    />
                                    <p className="mt-1 text-[11px] text-slate-900">
                                        Example: 17:00 means 5 PM local time.
                                    </p>
                                </div>

                                {/* Cutoff Day Rule */}
                                <div>
                                    <label className="block text-xs font-semibold text-black mb-1">
                                        Cutoff Day Rule
                                    </label>
                                    <select
                                        className="text-xs retro-input p-2.5 w-full"
                                        value={formData.cutoffDayRule}
                                        onChange={(e) =>
                                            setFormData({
                                                ...formData,
                                                cutoffDayRule: e.target.value
                                            })
                                        }
                                    >
                                        <option>Day before period end</option>
                                        <option>At period end</option>
                                        <option>Two days before end</option>
                                    </select>
                                    <p className="mt-1 text-[11px] text-slate-900">
                                        Helps ensure managers approve hours before payroll run.
                                    </p>
                                </div>
                            </div>

                            {/* Lock Entries */}
                            <div className="flex items-center gap-2">
                                <input
                                    type="checkbox"
                                    checked={formData.lockEntries}
                                    onChange={(e) =>
                                        setFormData({
                                            ...formData,
                                            lockEntries: e.target.checked
                                        })
                                    }
                                />
                                <label className="text-xs font-semibold text-slate-800 italic">
                                    Lock entries after marked "Paid"
                                </label>
                            </div>

                            {/* Tenant Note */}
                            <fieldset className="border p-2">
                                <legend className="px-2 text-xs font-medium text-slate-900">
                                    Tenant note
                                </legend>
                                <textarea
                                    className="w-full h-24 text-xs outline-none resize-none"
                                    placeholder="Optional note (shown to payroll admins only)"
                                    value={formData.tenantNote}
                                    onChange={(e) =>
                                        setFormData({
                                            ...formData,
                                            tenantNote: e.target.value
                                        })
                                    }
                                />
                            </fieldset>
                        </div>
                    </fieldset>

                    {/* Right Column */}
                    <div className="col-span-12 lg:col-span-5 space-y-2">
                        {/* Validation */}
                        <fieldset className="border p-2">
                            <legend className="px-2 text-xs font-medium text-slate-900">
                                Validation
                            </legend>
                            <ul className="list-disc ml-4 space-y-1">
                                <li className="text-xs text-slate-800">
                                    Cutoff rule should allow approval time before payroll export.
                                </li>
                                <li className="text-xs text-slate-800">
                                    Offset days should match your pay processor timing.
                                </li>
                                <li className="text-xs text-slate-800">
                                    Lock after pay prevents accidental retro edits.
                                </li>
                            </ul>
                        </fieldset>

                        {/* System Preview */}
                        <fieldset className="border p-2">
                            <legend className="px-2 text-xs font-medium text-slate-900">
                                System Preview
                            </legend>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="border p-2 table-background-color">
                                    <p className="text-[10px] text-slate-900 mb-1">
                                        Computed pay date example
                                    </p>
                                    <p className="text-xl font-bold text-slate-800">
                                        {computedPayDate}
                                    </p>
                                    <p className="text-[10px] text-slate-900">
                                        Uses today as example period end.
                                    </p>
                                </div>
                                <div className="border p-2 table-background-color">
                                    <p className="text-[10px] text-slate-900 mb-1">
                                        Cutoff label
                                    </p>
                                    <p className="text-xl font-bold text-slate-800">
                                        {cutoffLabel}
                                    </p>
                                    <p className="text-[10px] text-slate-900">
                                        For manager approvals.
                                    </p>
                                </div>
                            </div>
                        </fieldset>
                    </div>
                </div>
            </div>
        </div>
    );
};


const Deductions = () => {
    const [deductions, setDeductions] = useState([
        { id: 1, name: "Uniform fee", amount: "12.00", notes: "Optional per policy" },
        { id: 2, name: "Advance repayment", amount: "0.00", notes: "Use when caregiver took an advance" }
    ]);

    const [reimbursements, setReimbursements] = useState([
        { id: 1, name: "Supplies", amount: "0.00", notes: "Gloves, wipes, etc." },
        { id: 2, name: "Phone stipend", amount: "0.00", notes: "If applicable" }
    ]);

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [activeLibrary, setActiveLibrary] = useState("Deduction");
    const [editingId, setEditingId] = useState(null);

    const [formData, setFormData] = useState({
        name: "",
        amount: "0.00",
        notes: ""
    });

    const handleOpenAdd = (libraryType) => {
        setActiveLibrary(libraryType);
        setEditingId(null);
        setFormData({ name: "", amount: "0.00", notes: "" });
        setIsModalOpen(true);
    };

    const handleOpenEdit = (libraryType, item) => {
        setActiveLibrary(libraryType);
        setEditingId(item.id);
        setFormData({
            name: item.name,
            amount: item.amount,
            notes: item.notes
        });
        setIsModalOpen(true);
    };

    const handleDelete = (libraryType, id) => {
        if (libraryType === "Deduction") {
            setDeductions(deductions.filter((item) => item.id !== id));
        } else {
            setReimbursements(reimbursements.filter((item) => item.id !== id));
        }
    };

    const handleSave = () => {
        if (!formData.name) return;

        const updatedItem = {
            id: editingId ?? Date.now(),
            name: formData.name,
            amount: parseFloat(formData.amount || 0).toFixed(2),
            notes: formData.notes
        };

        if (activeLibrary === "Deduction") {
            setDeductions(
                editingId
                    ? deductions.map((item) =>
                        item.id === editingId ? updatedItem : item
                    )
                    : [...deductions, updatedItem]
            );
        } else {
            setReimbursements(
                editingId
                    ? reimbursements.map((item) =>
                        item.id === editingId ? updatedItem : item
                    )
                    : [...reimbursements, updatedItem]
            );
        }

        setIsModalOpen(false);
    };

    const LibrarySection = ({ title, subtitle, items, libraryType }) => (
        <div className="border relative h-full">
            <div className="flex justify-between  background-color border-b p-2 items-start mb-2">
                <div>
                    <h3 className="text-[11px] font-black text-black uppercase tracking-wider">
                        {title}
                    </h3>
                    <p className="text-[11px] text-black leading-relaxed">
                        {subtitle}
                    </p>
                </div>
                <button
                    onClick={() => handleOpenAdd(libraryType)}
                    className="text-xs retro-btn">
                    <Plus size={14} strokeWidth={4} /> ADD
                </button>
            </div>

            <table className="w-full p-2 border border-slate-400">
                <thead>
                    <tr className="text-[10px] font-black text-white back-color border-b border-slate-400 uppercase tracking-widest">
                        <th className="text-left p-2">Name</th>
                        <th className="text-right p-2 px-4">Default $</th>
                        <th className="text-left p-2">Notes</th>
                        <th className="text-right p-2">Actions</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-slate-400">
                    {items.map((item) => (
                        <tr
                            key={item.id}
                            className="odd:bg-white even:bg-slate-100 transition-colors">
                            <td className="p-2 text-xs font-bold text-slate-900">
                                {item.name}
                            </td>
                            <td className="p-2 text-xs text-slate-900 text-right px-4 font-mono">
                                ${item.amount}
                            </td>
                            <td className="p-2 text-[11px] text-black italic truncate max-w-[150px]">
                                {item.notes}
                            </td>
                            <td className="p-2 text-right">
                                <div className="flex justify-end gap-1.5">
                                    <button
                                        onClick={() =>
                                            handleOpenEdit(libraryType, item)
                                        }
                                        className="retro-btn text-white px-2.5 py-1 text-[10px]"
                                    >
                                        Edit
                                    </button>
                                    <button
                                        onClick={() =>
                                            handleDelete(libraryType, item.id)
                                        }
                                        className="retro-btn text-white px-2.5 py-1 text-[10px]"
                                    >
                                        Del
                                    </button>
                                </div>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );

    return (
        <div className="p-2 font-sans text-slate-900">
            <div className="mx-auto border shadow-sm overflow-hidden">
                <div className="p-2 border-b back-color flex justify-between items-center">
                    <h2 className="text-[16px] text-white font-semibold">
                        Deductions & Reimb
                    </h2>
                    <button className="text-xs text-white">
                        Templates for common payroll lines.
                    </button>
                </div>

                <div className="p-2 grid grid-cols-1 lg:grid-cols-2 gap-8">
                    <LibrarySection
                        title="Deductions Library"
                        subtitle="Used to add standard deduction lines on payroll."
                        items={deductions}
                        libraryType="Deduction" />

                    <LibrarySection
                        title="Reimbursements Library"
                        subtitle="Used to add standard reimbursement lines on payroll."
                        items={reimbursements}
                        libraryType="Reimbursement" />
                </div>
            </div>

            <RetroModal
                open={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onSave={handleSave}
                title={`${editingId ? "Edit" : "Add New"} ${activeLibrary}`}>
                <div className="space-y-5">
                    <div>
                        <label className="block text-[12px] font-black uppercase mb-1">
                            Line Item Name
                        </label>
                        <input
                            autoFocus
                            className="w-full retro-input p-2"
                            value={formData.name}
                            onChange={(e) =>
                                setFormData({
                                    ...formData,
                                    name: e.target.value
                                })
                            }
                        />
                    </div>

                    <div>
                        <label className="block text-[12px] font-black uppercase mb-1">
                            Default Amount ($)
                        </label>
                        <input
                            type="number"
                            className="w-full retro-input p-2"
                            value={formData.amount}
                            onChange={(e) =>
                                setFormData({
                                    ...formData,
                                    amount: e.target.value
                                })
                            }
                        />
                    </div>

                    <div>
                        <label className="block text-[12px] font-black uppercase mb-1">
                            Internal Admin Notes
                        </label>
                        <textarea
                            className="w-full retro-input"
                            value={formData.notes}
                            onChange={(e) =>
                                setFormData({
                                    ...formData,
                                    notes: e.target.value
                                })
                            }
                        />
                    </div>
                </div>
            </RetroModal>
        </div>
    );
};


const Approval = () => {
    const [workflow, setWorkflow] = useState({
        requireApproval: true,
        twoPersonApproval: false,
        lockAfterApproved: false,
        allowReopen: true,
        reopenReasons: [
            "Missing timesheet approval",
            "Clock-out correction",
            "Mileage correction"
        ]
    });

    const [newReason, setNewReason] = useState("");

    const [permissions] = useState({
        adminMarkPaid: true,
        adminExport: true,
        adminEdit: true,
        managerApprove: true,
        managerHold: true,
        managerEditDraft: true
    });

    const toggleWorkflow = (field) => {
        setWorkflow((prev) => ({
            ...prev,
            [field]: !prev[field]
        }));
    };

    const addReason = () => {
        if (!newReason.trim()) return;

        setWorkflow((prev) => ({
            ...prev,
            reopenReasons: [...prev.reopenReasons, newReason.trim()]
        }));

        setNewReason("");
    };

    const removeReason = (index) => {
        setWorkflow((prev) => ({
            ...prev,
            reopenReasons: prev.reopenReasons.filter((_, i) => i !== index)
        }));
    };

    const PermissionRow = ({ label, checked }) => (
        <div className="flex items-center gap-2">
            <input
                type="checkbox"
                checked={checked}
                readOnly
                className="w-4 h-4 rounded border-slate-400"
            />
            <span className="text-xs font-semibold text-slate-700">
                {label}
            </span>
        </div>
    );

    return (
        <div className="p-2 font-sans text-slate-900">
            <div className="mx-auto border shadow-sm overflow-hidden bg-white">
                {/* Header */}
                <div className="p-2 border-b back-color flex justify-between items-center">
                    <h2 className="text-[16px] font-semibold text-white">
                        Approvals & Locks
                    </h2>
                    <span className="text-xs text-white">
                        Approval workflow, locks, permissions.
                    </span>
                </div>

                <div className="p-2 grid grid-cols-12 gap-2">
                    {/* Approval Workflow */}
                    <fieldset className="col-span-12 lg:col-span-7 border border-black p-2">
                        <legend className="px-2 text-xs font-medium text-slate-900">
                            Approval Workflow
                        </legend>

                        <div className="space-y-4">
                            <label className="flex items-center gap-2">
                                <input
                                    type="checkbox"
                                    checked={workflow.requireApproval}
                                    onChange={() => toggleWorkflow("requireApproval")}
                                />
                                <span className="text-xs font-semibold">
                                    Require manager approval before payroll export
                                </span>
                            </label>

                            <label className="flex items-center gap-2">
                                <input
                                    type="checkbox"
                                    checked={workflow.twoPersonApproval}
                                    onChange={() => toggleWorkflow("twoPersonApproval")}
                                />
                                <span className="text-xs font-semibold">
                                    Two-person approval (Manager + Payroll Admin)
                                </span>
                            </label>

                            {/* Locking Rules */}
                            <fieldset className="border p-2 mt-4">
                                <legend className="px-2 text-xs font-medium text-slate-900">
                                    Locking Rules
                                </legend>

                                <div className="space-y-3">
                                    <label className="flex items-center gap-2">
                                        <input
                                            type="checkbox"
                                            checked={workflow.lockAfterApproved}
                                            onChange={() =>
                                                toggleWorkflow("lockAfterApproved")
                                            }
                                        />
                                        <span className="text-xs font-semibold italic">
                                            Lock editing after "Approved"
                                        </span>
                                    </label>

                                    <label className="flex items-center gap-2">
                                        <input
                                            type="checkbox"
                                            checked={workflow.allowReopen}
                                            onChange={() =>
                                                toggleWorkflow("allowReopen")
                                            }
                                        />
                                        <span className="text-xs font-semibold italic">
                                            Allow reopen (reason required)
                                        </span>
                                    </label>

                                    {/* Reopen Reasons */}
                                    {workflow.allowReopen && (
                                        <div className="mt-4 space-y-2">
                                            <label className="block text-[11px] font-black uppercase tracking-widest text-slate-600">
                                                Reopen Reason Codes
                                            </label>

                                            <div className="space-y-1">
                                                {workflow.reopenReasons.map(
                                                    (reason, index) => (
                                                        <div
                                                            key={index}
                                                            className="flex items-center justify-between border p-2 text-xs bg-slate-50"
                                                        >
                                                            <span>{reason}</span>
                                                            <button
                                                                onClick={() =>
                                                                    removeReason(
                                                                        index
                                                                    )
                                                                }
                                                                className="text-red-600"
                                                            >
                                                                <X size={14} />
                                                            </button>
                                                        </div>
                                                    )
                                                )}
                                            </div>

                                            <div className="flex gap-2 mt-2">
                                                <input
                                                    className="flex-1 retro-input p-2 text-xs"
                                                    placeholder="Add new reason..."
                                                    value={newReason}
                                                    onChange={(e) =>
                                                        setNewReason(
                                                            e.target.value
                                                        )
                                                    }
                                                />
                                                <button
                                                    onClick={addReason}
                                                    className="retro-btn text-xs px-3"
                                                >
                                                    <Plus size={14} />
                                                </button>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </fieldset>
                        </div>
                    </fieldset>

                    {/* Permissions */}
                    <fieldset className="col-span-12 lg:col-span-5 border border-black p-2 h-fit">
                        <legend className="px-2 text-xs font-medium text-slate-900">
                            Permissions (Demo RBAC)
                        </legend>

                        <div className="space-y-4">
                            <div className="border p-2">
                                <p className="text-xs font-bold mb-2">
                                    Payroll Admin can:
                                </p>
                                <div className="space-y-1">
                                    <PermissionRow
                                        label="Mark Paid"
                                        checked={permissions.adminMarkPaid}
                                    />
                                    <PermissionRow
                                        label="Export CSV"
                                        checked={permissions.adminExport}
                                    />
                                    <PermissionRow
                                        label="Edit approved (if reopened)"
                                        checked={permissions.adminEdit}
                                    />
                                </div>
                            </div>

                            <div className="border p-2">
                                <p className="text-xs font-bold mb-2">
                                    Manager can:
                                </p>
                                <div className="space-y-1">
                                    <PermissionRow
                                        label="Approve"
                                        checked={permissions.managerApprove}
                                    />
                                    <PermissionRow
                                        label="Put on hold"
                                        checked={permissions.managerHold}
                                    />
                                    <PermissionRow
                                        label="Edit draft hours"
                                        checked={permissions.managerEditDraft}
                                    />
                                </div>
                            </div>

                            <p className="text-[11px] text-slate-500 italic">
                                Enforce via backend RBAC + audit logs.
                            </p>
                        </div>
                    </fieldset>
                </div>
            </div>
        </div>
    );
};

const Exports = () => {
    const [config, setConfig] = useState({
        exportFormat: "CSV (Standard)",
        includeDeductions: true,
        includeReimbursements: true,
        fileNamePattern: "payroll_{period_start}_{period_end}.csv",
        headers: {
            caregiver: "Caregiver",
            employeeId: "EmployeeID",
            gross: "Gross",
            net: "Net"
        }
    });

    const handleHeaderChange = (field, value) => {
        setConfig((prev) => ({
            ...prev,
            headers: {
                ...prev.headers,
                [field]: value
            }
        }));
    };

    const HeaderInput = ({ label, value, onChange }) => (
        <div>
            <label className="block text-xs font-semibold text-black mb-1">
                {label}
            </label>
            <input
                className="w-full retro-input p-2"
                value={value}
                onChange={(e) => onChange(e.target.value)}
            />
        </div>
    );

    return (
        <div className="p-2 font-sans text-slate-900">
            <div className="mx-auto border shadow-sm overflow-hidden bg-white">
                {/* Header */}
                <div className="p-2 border-b back-color flex justify-between items-center">
                    <h2 className="text-[16px] font-semibold text-white">
                        Exports
                    </h2>
                    <span className="text-xs text-white">
                        Export formats, headers, mapping.
                    </span>
                </div>

                <div className="p-2 grid grid-cols-12 gap-2">
                    {/* Export Templates */}
                    <fieldset className="col-span-12 lg:col-span-5 border border-black p-2">
                        <legend className="px-2 text-xs font-medium text-slate-900">
                            Export Templates
                        </legend>

                        <div className="space-y-5">
                            {/* Export Format */}
                            <div>
                                <label className="block text-xs font-semibold text-black mb-1">
                                    Default export format
                                </label>
                                <select
                                    className="w-full retro-input p-2.5 text-xs"
                                    value={config.exportFormat}
                                    onChange={(e) =>
                                        setConfig({
                                            ...config,
                                            exportFormat: e.target.value
                                        })
                                    }
                                >
                                    <option>CSV (Standard)</option>
                                    <option>Excel (.xlsx)</option>
                                    <option>PDF Summary</option>
                                </select>
                            </div>

                            {/* Column Toggles */}
                            <div className="space-y-2">
                                <label className="flex items-center gap-2">
                                    <input
                                        type="checkbox"
                                        checked={config.includeDeductions}
                                        onChange={() =>
                                            setConfig({
                                                ...config,
                                                includeDeductions:
                                                    !config.includeDeductions
                                            })
                                        }
                                    />
                                    <span className="text-xs font-semibold">
                                        Include deductions columns
                                    </span>
                                </label>

                                <label className="flex items-center gap-2">
                                    <input
                                        type="checkbox"
                                        checked={config.includeReimbursements}
                                        onChange={() =>
                                            setConfig({
                                                ...config,
                                                includeReimbursements:
                                                    !config.includeReimbursements
                                            })
                                        }
                                    />
                                    <span className="text-xs font-semibold">
                                        Include reimbursements columns
                                    </span>
                                </label>
                            </div>

                            {/* File Naming */}
                            <fieldset className="border p-2">
                                <legend className="px-2 text-xs font-medium text-slate-900">
                                    File naming
                                </legend>

                                <div>
                                    <label className="block text-xs font-semibold text-black mb-1">
                                        Pattern
                                    </label>
                                    <input
                                        className="w-full retro-input p-2 text-xs"
                                        value={config.fileNamePattern}
                                        onChange={(e) =>
                                            setConfig({
                                                ...config,
                                                fileNamePattern:
                                                    e.target.value
                                            })
                                        }
                                    />
                                    <p className="mt-1 text-[11px] text-slate-600">
                                        Tokens: {"{period_start} {period_end} {pay_date} {tenant}"}
                                    </p>
                                </div>
                            </fieldset>
                        </div>
                    </fieldset>

                    {/* Column Mapping */}
                    <fieldset className="col-span-12 lg:col-span-7 border border-black p-2">
                        <legend className="px-2 text-xs font-medium text-slate-900">
                            Column Mapping (CSV Standard)
                        </legend>

                        <p className="text-[11px] text-slate-600 italic mb-3">
                            Change header labels without changing internal fields.
                        </p>

                        <div className="grid grid-cols-2 gap-4">
                            <HeaderInput
                                label="Caregiver Name Header"
                                value={config.headers.caregiver}
                                onChange={(val) =>
                                    handleHeaderChange("caregiver", val)
                                }
                            />
                            <HeaderInput
                                label="Employee ID Header"
                                value={config.headers.employeeId}
                                onChange={(val) =>
                                    handleHeaderChange("employeeId", val)
                                }
                            />
                            <HeaderInput
                                label="Gross Header"
                                value={config.headers.gross}
                                onChange={(val) =>
                                    handleHeaderChange("gross", val)
                                }
                            />
                            <HeaderInput
                                label="Net Header"
                                value={config.headers.net}
                                onChange={(val) =>
                                    handleHeaderChange("net", val)
                                }
                            />
                        </div>

                        {/* Preview */}
                        <fieldset className="border p-2 mt-4">
                            <legend className="px-2 text-xs font-medium text-slate-900">
                                Preview header row
                            </legend>

                            <div className="font-mono text-[11px] text-slate-700 leading-relaxed break-all">
                                {config.headers.caregiver},{" "}
                                {config.headers.employeeId}, RegHours, OtHours,
                                HolidayHours, Mileage, {config.headers.gross},
                                {config.includeDeductions
                                    ? " Deductions,"
                                    : ""}
                                {config.includeReimbursements
                                    ? " Reimbursements,"
                                    : ""}{" "}
                                {config.headers.net}
                            </div>
                        </fieldset>
                    </fieldset>
                </div>
            </div>
        </div>
    );
};


const MainCaregiverPayroll = () => {
    const [activeTab, setActiveTab] = useState('Pay Details');

    const RenderCaregiverPayroll = () => {
        switch (activeTab) {
            case 'Pay Details':
                return <CaregiverPayDetails />;
            case 'Pay Schedule':
                return <PaySchedule />;
            case 'Deductions & Reimb':
                return <Deductions />;
            case 'Approval':
                return <Approval />;
            case 'Exports':
                return <Exports />;
            default:
                return null;
        }
    };
    return (
        <div>
            <div className="retro-tab-container">
                {tabs.map((tab, index) => (
                    <button
                        key={index}
                        className={`px-3 py-1 font-medium  whitespace-nowrap text-xs ${tab.name === activeTab ? 'retro-tab-active' : 'retro-tab-inactive'}`}
                        onClick={() => {
                            setActiveTab(tab.name);
                        }}>
                        {tab.name}
                    </button>
                ))}
            </div>
            <div>
                {RenderCaregiverPayroll()}
            </div>
        </div>
    )
}

export default MainCaregiverPayroll;
