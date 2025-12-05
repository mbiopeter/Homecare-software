import React, { useContext, useEffect, useState } from 'react';
import { getGlobalShifts, VisitsContext } from '../../../api/FetchContextApi';
import { useParams } from 'react-router-dom';
import { ToastModal } from '../../../components/ToastModal';
import axios from 'axios';
import { handleFetchSpecificDetails } from '../../../api/AllCaregiversApi';
const getInitialAvailabilityState = () => {
    const defaultDay = { enabled: false, start: '', end: '', maxHours: '' };
    const defaultShifts = { day: false, eve: false, noc: false };

    return {
        monday: { ...defaultDay, enabled: true, start: '08:00', end: '16:00', maxHours: '8', shifts: { ...defaultShifts, day: true } },
        tuesday: { ...defaultDay, enabled: true, start: '08:00', end: '16:00', maxHours: '8', shifts: { ...defaultShifts, day: true } },
        wednesday: { ...defaultDay, enabled: true, start: '08:00', end: '16:00', maxHours: '8', shifts: { ...defaultShifts, day: true, noc: true } },
        thursday: { ...defaultDay, enabled: true, start: '09:00', end: '17:00', maxHours: '8', shifts: { ...defaultShifts, day: true } },
        friday: { ...defaultDay, enabled: true, start: '08:00', end: '14:00', maxHours: '6', shifts: { ...defaultShifts, day: true } },
        saturday: { ...defaultDay, shifts: defaultShifts },
        sunday: { ...defaultDay, shifts: defaultShifts },
    };
};

const mapPreferenceResponseToState = (data) => ({
    travelRadiusMiles: data.travelRadiusMiles ?? 25,
    clientTypes: {
        geriatric: data.clientTypeGeriatric ?? true,
        postAcute: data.clientTypePostAcute ?? false,
        memoryCare: data.clientTypeMemoryCare ?? true,
        behavioral: data.clientTypeBehavioral ?? false,
    },
    clinicalComfort: 'standard',
    notifications: {
        schedule: {
            sms: data.notificationScheduleSms ?? true,
            email: data.notificationScheduleEmail ?? true,
            inApp: data.notificationScheduleInApp ?? false
        },
        openShifts: {
            daytime: data.notificationOpenShiftDayTime ?? true,
            overnight: data.notificationOpenShiftOverNight ?? false
        }
    },
    reminderLeadTime: data.reminderLeadTime ?? '4h',
    allowDoubleShifts: data.allowDoubleShifts ?? true,
    avoidClassDays: data.avoidClassDays ?? false,
    internalNotes: data.internalNotes ?? ''
});


const CaregiverAvailability = ({agencyId = 'AG-4410' }) => {
    // 1. STATE MANAGEMENT
    
    const {clientId, clientName} = useParams();
    const [availability, setAvailability] = useState();
    const [preferences, setPreferences] = useState();
    const [pattern, setPattern] = useState({
        days: 'Mon–Fri',
        defaultStart: '08:00',
        defaultEnd: '16:00',
    });
    const [isDirty, setIsDirty] = useState(false);
    const [isSaving, setIsSaving] = useState(false);

    const { fetchVisits } = useContext(VisitsContext);
    const [shifts, setShifts] = useState([]);

    const [caregiverAvailabilityItems, setCaregiverAvailabilityItems] = useState(null);
    const [caregiverPreferenceItem, setCaregiverPreferenceItem] = useState(null);
    const [loading, setLoading] = useState(false);

    const [caregiverDefaultHours, setCaregiverDefaultHours] = useState(null);


    useEffect(() => {
        fetchVisits();
        const allShifts = getGlobalShifts();
        setShifts(allShifts);
    }, [])


    const WEEK_TEMPLATE_ID = 'WEEKDAY-STD-001';

    const fetchCaregiverDefaultHours = async () => {
        setLoading(true);
        try {
            const res = await handleFetchSpecificDetails(clientId, "caregiverDefaultWorkingHours");
            setCaregiverDefaultHours(res[0].caregiverDefaultWorkingHours);
            setPattern(res[0].caregiverDefaultWorkingHours);
        } catch (err) {
            console.error('Error fetching caregiver pay details:', err);
        } finally{
            setLoading(false);
        }
    };

    const fetchCaregiverAvailabilitys = async () => {
        setLoading(true);
        try {
            const res = await handleFetchSpecificDetails(clientId, "caregiverAvailabilitys");
            setCaregiverAvailabilityItems(res[0].caregiverAvailabilitys);
        } catch (err) {
            console.error('Error fetching caregiver pay details:', err);
        } finally{
            setLoading(false);
        }
    };

    const fetchCaregiverPreference = async () => {
        setLoading(true);
        try {
            const res = await handleFetchSpecificDetails(clientId, "caregiverPreference");
            const fetchedPreference = res[0].caregiverPreference;

            if (fetchedPreference) {
                setPreferences(mapPreferenceResponseToState(fetchedPreference));
                setCaregiverPreferenceItem(fetchedPreference)
            }
        } catch (err) {
            console.error('Error fetching caregiver preference:', err);
        } finally {
            setLoading(false);
        }
    };



    useEffect(() => {
        fetchCaregiverAvailabilitys();
        fetchCaregiverPreference();
        fetchCaregiverDefaultHours();
    }, [clientId]);


    const handlePatternChange = (e) => {
        if(!isDirty){
            setIsDirty(true);
        }
        const { name, value } = e.target;
        setPattern(prev => ({ ...prev, [name.split('.')[1]]: value }));
    };

    const handleAvailabilityChange = (day, field) => (e) => {
        if(!isDirty){
            setIsDirty(true);
        }
        const { type, checked, value } = e.target;
        const isCheckbox = type === 'checkbox';

        setAvailability(prev => ({
            ...prev,
            [day]: {
                ...prev[day],
                ...(field.startsWith('shifts.') ?
                    { shifts: { ...prev[day].shifts, [field.split('.')[1]]: checked } } :
                    { [field]: isCheckbox ? checked : value })
            },
        }));
    };

    const handlePreferencesChange = (e) => {
        if(!isDirty){
            setIsDirty(true);
        }
        const { name, value, type, checked } = e.target;
        const parts = name.split('.');

        if (parts.length === 2) {
            setPreferences(prev => ({
                ...prev,
                [parts[1]]: type === 'checkbox' ? checked : value
            }));
        } else if (parts.length === 3) {
            setPreferences(prev => ({
                ...prev,
                [parts[1]]: {
                    ...prev[parts[1]],
                    [parts[2]]: type === 'checkbox' ? checked : value,
                },
            }));
        } else if (parts.length === 4) {
            setPreferences(prev => ({
                ...prev,
                [parts[1]]: {
                    ...prev[parts[1]],
                    [parts[2]]: {
                        ...prev[parts[1]][parts[2]],
                        [parts[3]]: checked,
                    },
                },
            }));
        }
    };


    const[showPopUp, setShowPopUp] = useState(false);
    const[popUpTitle, setPopUpTitle] = useState('');
    const[popUpMessage, setPopUpMessage] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSaving(true);

        try {
            // ----------------------------------------------------------
            // 1. BUILD CLEANED AVAILABILITY
            // ----------------------------------------------------------
            const cleanedAvailability = Object.fromEntries(
                Object.entries(availability)
                    .filter(([_, day]) => day.enabled)
                    .map(([dayName, day]) => {
                        const shifts = Object.entries(day.shifts)
                            .filter(([_, value]) => value)
                            .map(([shiftName]) => {
                                const times = day.shiftTimes?.[shiftName] || {};
                                return {
                                    name: shiftName,
                                    start: times.start || "",
                                    end: times.end || "",
                                    visitShiftId: times.visitShiftId || ""
                                };
                            });
                        return [
                            dayName,
                            {
                                maxHours: parseInt(day.maxHours) || 0,
                                shifts
                            }
                        ];
                    })
            );
            // ----------------------------------------------------------
            // 2. FLATTEN INTO DESIRED LIST
            // ----------------------------------------------------------
            const desired = [];
            for (const [dayName, day] of Object.entries(cleanedAvailability)) {
                for (const shift of day.shifts) {
                    desired.push({
                        dayOfWeek: dayName.toUpperCase(),
                        fromTime: shift.start,
                        toTime: shift.end,
                        maxHours: day.maxHours,
                        notes: "",
                        caregiver: { caregiverId: clientId }
                    });
                }
            }
            // ----------------------------------------------------------
            // 3. NULL SAFE EXISTING ITEMS
            // ----------------------------------------------------------
            const existing = Array.isArray(caregiverAvailabilityItems)
                ? caregiverAvailabilityItems
                : [];
            const toCreate = [];
            const toUpdate = [];
            const toDelete = [];
            // ----------------------------------------------------------
            // 4. MATCH DESIRED → EXISTING (POST / PATCH)
            // ----------------------------------------------------------
            for (const item of desired) {
                const match = existing.find(
                    (e) =>
                        e.dayOfWeek === item.dayOfWeek &&
                        e.fromTime === item.fromTime &&
                        e.toTime === item.toTime
                );
                if (match) {
                    toUpdate.push({
                        id: match.caregiverAvailabilityId,
                        body: item
                    });
                } else {
                    toCreate.push(item);
                }
            }
            // ----------------------------------------------------------
            // 5. DELETE old shifts that are no longer selected
            // ----------------------------------------------------------
            for (const e of existing) {
                const stillExists = desired.find(
                    (d) =>
                        d.dayOfWeek === e.dayOfWeek &&
                        d.fromTime === e.fromTime &&
                        d.toTime === e.toTime
                );
                if (!stillExists) {
                    toDelete.push(e.caregiverAvailabilityId);
                }
            }
            // ----------------------------------------------------------
            // 6. EXECUTE REQUESTS
            // ----------------------------------------------------------


            const defaultHoursBody = {
                days: pattern.days,
                defaultStart: pattern.defaultStart,
                defaultEnd: pattern.defaultEnd,
                caregiver: {
                    caregiverId:clientId
                }
            }
            console.log('defaultHoursBody:', defaultHoursBody);
            if(caregiverDefaultHours === null){
                await axios.post(
                    "https://api.clockincare.com/CaregiverDefaultWorkingHours ",
                    defaultHoursBody,
                    {
                        headers: {
                            Authorization: `Bearer ${localStorage.getItem("token")}`
                        }
                    }
                );
            }else{
                await axios.patch(
                    `https://api.clockincare.com/CaregiverDefaultWorkingHours/${caregiverDefaultHours.caregiverDefaultWorkingHoursId}`,
                    defaultHoursBody,
                    {
                        headers: {
                            Authorization: `Bearer ${localStorage.getItem("token")}`
                        }
                    }
                );
            }

            // POST (array)
            if (toCreate.length > 0) {
                const res = await axios.post(
                    "https://api.clockincare.com/CaregiverAvailability/addAll",
                    toCreate,
                    {
                        headers: {
                            Authorization: `Bearer ${localStorage.getItem("token")}`
                        }
                    }
                );
                console.log("POST response:", res.data);
            }
            // PATCH (one-by-one)
            for (const update of toUpdate) {
                const res = await axios.patch(
                    `https://api.clockincare.com/CaregiverAvailability/${update.id}`,
                    update.body,
                    {
                        headers: {
                            Authorization: `Bearer ${localStorage.getItem("token")}`
                        }
                    }
                );
                console.log("PATCH response:", res.data);
            }
            // DELETE (one-by-one)
            for (const id of toDelete) {
                const res = await axios.delete(
                    `https://api.clockincare.com/CaregiverAvailability/${id}`,
                    {
                        headers: {
                            Authorization: `Bearer ${localStorage.getItem("token")}`
                        }
                    }
                );
                console.log("DELETE response:", res.data);
            }
            // ----------------------------------------------------------
            // 7. REFRESH AVAILABILITY STATE AFTER SAVE
            // ----------------------------------------------------------
            fetchCaregiverAvailabilitys();
            // ----------------------------------------------------------
            // 8. HANDLE PREFERENCES (PATCH / POST)
            // ----------------------------------------------------------
            const pref = preferences;
            const preferencesPayload = {
                travelRadiusMiles: pref.travelRadiusMiles ?? 0,
                clientTypeGeriatric: pref.clientTypes?.geriatric ?? false,
                clientTypePostAcute: pref.clientTypes?.postAcute ?? false,
                clientTypeMemoryCare: pref.clientTypes?.memoryCare ?? false,
                clientTypeBehavioral: pref.clientTypes?.behavioral ?? false,
                notificationScheduleSms: pref.notifications?.schedule?.sms ?? false,
                notificationScheduleEmail:pref.notifications?.schedule?.email ?? false,
                notificationScheduleInApp:pref.notifications?.schedule?.inApp ?? false,
                notificationOpenShiftDayTime:pref.notifications?.openShifts?.daytime ?? false,
                notificationOpenShiftOverNight:pref.notifications?.openShifts?.overnight ?? false,
                reminderLeadTime: pref.reminderLeadTime ?? "",
                allowDoubleShifts: pref.allowDoubleShifts ?? false,
                avoidClassDays: pref.avoidClassDays ?? false,
                internalNotes: pref.internalNotes ?? "",
                caregiver: { caregiverId: clientId }
            };
            if (caregiverPreferenceItem?.caregiverPreferenceId) {
                await axios.patch(
                    `https://api.clockincare.com/CaregiverPreference/${caregiverPreferenceItem.caregiverPreferenceId}`,
                    preferencesPayload,
                    {
                        headers: {
                            Authorization: `Bearer ${localStorage.getItem("token")}`
                        }
                    }
                );
            } else {
                await axios.post(
                    "https://api.clockincare.com/CaregiverPreference",
                    preferencesPayload,
                    {
                        headers: {
                            Authorization: `Bearer ${localStorage.getItem("token")}`
                        }
                    }
                );
            }
            fetchCaregiverPreference();
            setShowPopUp(true);
            setPopUpTitle("Availability Saved");
            setPopUpMessage("Saved caregiver availability successfully.");
            setIsDirty(false);
        } catch (error) {
            console.error("Error saving availability:", error);
            setShowPopUp(true);
            setPopUpTitle("Error");
            setPopUpMessage("Failed to save availability.");
        } finally {
            console.log("=== END SUBMIT ===");
            setIsSaving(false);
        }
    };

    const getShiftNamesForDay = () => {
        if (!shifts) return [];

        return shifts.map(s => ({
            key: s.code.toLowerCase(),
            code: s.code,
            start: s.start,
            end: s.end
        }));
    };

    useEffect(() => {
        if (!shifts || shifts.length === 0) return;

        const defaultDay = () => ({
            shiftId: "",
            enabled: false,
            start: "",
            end: "",
            maxHours: "",
            shifts: {},
            shiftTimes: {},
        });

        const allDays = [
            "monday","tuesday","wednesday","thursday","friday","saturday","sunday"
        ];

        setAvailability(prev => {
            const base = prev || {};
            const updated = { ...base };

            allDays.forEach(day => {
                if (!updated[day]) updated[day] = defaultDay();

                shifts.forEach(s => {
                    const key = s.code.toLowerCase();
                    if (updated[day].shifts[key] === undefined) {
                        updated[day].shifts[key] = false;
                    }
                    if (!updated[day].shiftTimes[key]) {
                        updated[day].shiftTimes[key] = {
                            start: s.start,
                            end: s.end,
                            visitShiftId: s.visitShiftTypeId
                        };
                    } else if (!updated[day].shiftTimes[key].visitShiftId) {
                        updated[day].shiftTimes[key].visitShiftId = s.visitShiftTypeId;
                    }
                });
            });

            if (Array.isArray(caregiverAvailabilityItems)) {
                caregiverAvailabilityItems.forEach(item => {
                    const dayKey = item.dayOfWeek.toLowerCase(); 
                    if (!updated[dayKey]) updated[dayKey] = defaultDay();
                    updated[dayKey].enabled = item.maxHours > 0;
                    updated[dayKey].maxHours = item.maxHours;
                    for (const [shiftKey, shiftInfo] of Object.entries(updated[dayKey].shiftTimes)) {
                        if (
                            shiftInfo.start === item.fromTime &&
                            shiftInfo.end === item.toTime
                        ) {
                            updated[dayKey].shifts[shiftKey] = true;
                            updated[dayKey].shiftTimes[shiftKey] = {
                                start: item.fromTime || shiftInfo.start,
                                end: item.toTime || shiftInfo.end,
                                visitShiftId: shiftInfo.visitShiftId || ""
                            };
                        }
                    }
                });
            }
            return updated;
        });
    }, [shifts, caregiverAvailabilityItems]);


    // Helper function for rendering table rows (for clean JSX)
    const renderAvailabilityRow = (day) => {
        const dayData = availability[day];
        const shiftNames = getShiftNamesForDay(day);

        const selectedShiftKeys = shiftNames
            .filter(s => dayData.shifts[s.key])
            .map(s => s.key);

        const hasSelectedShifts = selectedShiftKeys.length > 0;

        // ---------------------------------------------
        // Render shift time rows ONLY for selected shifts
        // ---------------------------------------------
        const renderShiftTimeInputs = () => {
            return selectedShiftKeys.map((shiftKey) => {
                const shift = shiftNames.find((s) => s.key === shiftKey);
                const shiftTimes = dayData.shiftTimes?.[shiftKey] || { start: "", end: "" };

                return (
                    <tr key={`${day}-${shiftKey}-times`} className="bg-blue-50">
                        <td className="border-b border-slate-200 px-2 py-1"></td>

                        <td className="border-b border-slate-200 px-2 py-1 text-[12px] font-medium">
                            {shift.code} Shift
                        </td>

                        {/* Shift Start */}
                        <td className="border-b border-slate-200 px-2 py-1">
                            <input
                                type="time"
                                value={shiftTimes.start}
                                disabled={!dayData.enabled}
                                onChange={(e) =>
                                    handleAvailabilityChange(day, `shiftTimes.${shiftKey}.start`)(e)
                                }
                                className="w-full border border-slate-500 px-1 py-0.5 focus:outline-none 
                                    focus:border-blue-600 focus:ring-1 focus:ring-blue-300 disabled:bg-slate-100"
                            />
                        </td>

                        {/* Shift End */}
                        <td className="border-b border-slate-200 px-2 py-1">
                            <input
                                type="time"
                                value={shiftTimes.end}
                                disabled={!dayData.enabled}
                                onChange={(e) =>
                                    handleAvailabilityChange(day, `shiftTimes.${shiftKey}.end`)(e)
                                }
                                className="w-full border border-slate-500 px-1 py-0.5 focus:outline-none 
                                    focus:border-blue-600 focus:ring-1 focus:ring-blue-300 disabled:bg-slate-100"
                            />
                        </td>

                        <td className="border-b border-slate-200 px-2 py-1"></td>
                        <td className="border-b border-slate-200 px-2 py-1"></td>
                    </tr>
                );
            });
        };

        // ---------------------------------------------
        // Main Row
        // hide global start/end when shifts are selected
        // ---------------------------------------------
        return (
            <>
                <tr key={day} className="odd:bg-white even:bg-slate-100" data-day={day}>
                    {/* Day label */}
                    <td className="border-b border-slate-200 px-2 py-1 font-medium text-slate-900 capitalize">
                        {day}
                    </td>

                    {/* Enabled checkbox */}
                    <td className="border-b border-slate-200 px-2 py-1">
                        <label className="inline-flex items-center gap-1 text-[12px]">
                            <input
                                type="checkbox"
                                name={`availability.${day}.enabled`}
                                className="h-3.5 w-3.5 border-slate-500"
                                checked={dayData.enabled}
                                onChange={handleAvailabilityChange(day, 'enabled')}
                            />
                            <span>Available</span>
                        </label>
                    </td>

                    {/* Global Start (HIDE if shift selected) */}
                    <td className="border-b border-slate-200 px-2 py-1">
                        {!hasSelectedShifts && (
                            <input
                                type="time"
                                name={`availability.${day}.start`}
                                value={dayData.start}
                                onChange={handleAvailabilityChange(day, 'start')}
                                disabled={!dayData.enabled}
                                className="w-full border border-slate-500 px-1 py-0.5 focus:outline-none 
                                    focus:border-blue-600 focus:ring-1 focus:ring-blue-300 disabled:bg-slate-100"
                            />
                        )}
                    </td>

                    {/* Global End (HIDE if shift selected) */}
                    <td className="border-b border-slate-200 px-2 py-1">
                        {!hasSelectedShifts && (
                            <input
                                type="time"
                                name={`availability.${day}.end`}
                                value={dayData.end}
                                onChange={handleAvailabilityChange(day, 'end')}
                                disabled={!dayData.enabled}
                                className="w-full border border-slate-500 px-1 py-0.5 focus:outline-none 
                                    focus:border-blue-600 focus:ring-1 focus:ring-blue-300 disabled:bg-slate-100"
                            />
                        )}
                    </td>

                    {/* Preferred Shifts */}
                    <td className="border-b border-slate-200 px-2 py-1">
                        <div className="flex flex-wrap gap-2">
                            {shiftNames.map((shift) => (
                                <label
                                    key={`${day}-${shift.key}`}
                                    className="inline-flex items-center gap-1"
                                >
                                    <input
                                        type="checkbox"
                                        className="h-3.5 w-3.5 border-slate-500"
                                        checked={dayData.shifts[shift.key] || false}
                                        disabled={!dayData.enabled}
                                        onChange={(e) => {
                                            const checked = e.target.checked;
                                            handleAvailabilityChange(day, `shifts.${shift.key}`)(e);

                                            if (checked) {
                                                // Auto-fill shift start & end
                                                handleAvailabilityChange(
                                                    day,
                                                    `shiftTimes.${shift.key}.start`
                                                )({ target: { value: shift.start } });

                                                handleAvailabilityChange(
                                                    day,
                                                    `shiftTimes.${shift.key}.end`
                                                )({ target: { value: shift.end } });
                                            }
                                        }}
                                    />
                                    <span className="text-[11px]">{shift.code}</span>
                                </label>
                            ))}
                        </div>
                    </td>

                    {/* Max hours */}
                    <td className="border-b border-slate-200 px-2 py-1">
                        <input
                            type="number"
                            min="0" step="0.5"
                            name={`availability.${day}.maxHours`}
                            value={dayData.maxHours}
                            onChange={handleAvailabilityChange(day, 'maxHours')}
                            disabled={!dayData.enabled}
                            className="w-full border border-slate-400 px-1 py-0.5 text-right focus:outline-none 
                                focus:border-blue-600 focus:ring-1 focus:ring-blue-300 disabled:bg-slate-100"
                        />
                    </td>
                </tr>

                {/* Dynamically rendered shift rows */}
                {renderShiftTimeInputs()}
            </>
        );
    };


    // 3. JSX RENDER
    return (
        <>
            {showPopUp &&<ToastModal
                title={popUpTitle}
                message={popUpMessage}
                onClose={() => setShowPopUp(false)}/>}
            <div className=" bg-slate-100 max-h-[70vh] overflow-auto text-slate-800 text-[13px]">
                <div className="mx-auto p-2">

                    {/* Page Header */}
                    <header
                        className={`flex items-center justify-end border p-2 background-color mb-2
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
                                    setPreferences(getInitialPreferencesState()); 
                                    setIsDirty(false); 
                                }}>
                                Cancel
                            </button>
                            <button
                                className="retro-btn"
                                type="submit"
                                onClick={handleSubmit}>
                                {isSaving ? 'Saving...' : 'Save All Changes'}
                            </button>
                        </div>
                    </header>

                    {/* FORM WRAPPER */}
                    <form onSubmit={handleSubmit} id="caregiverAvailabilityForm" className="grid grid-cols-1 md:grid-cols-3 gap-3">
                        {/* Hidden IDs for backend */}
                        <input type="hidden" name="caregiverId" value={clientId} />
                        <input type="hidden" name="agencyId" value={agencyId} />
                        <input type="hidden" name="weekTemplateId" value={WEEK_TEMPLATE_ID} />

                        {/* Left: Weekly Availability */}
                        <section className={`md:col-span-2 border `}>
                            {/* Panel header */}
                            <div className={`flex items-center justify-between  border-b p-2 back-color text-white`}>
                                <div className="text-[14px] font-semibold text-slate-8900">
                                    Weekly Availability
                                    <span className="ml-1 text-[13px] font-normal text-white">
                                        (Drives auto-matching, open shifts &amp; overtime rules)
                                    </span>
                                </div>
                                <div className="flex items-center gap-2 text-[11px] text-white">
                                    <span className="inline-flex items-center gap-1">
                                        <span className="w-3 h-3 border border-slate-400 bg-slate-100 inline-block"></span>
                                        Unavailable
                                    </span>
                                    <span className="inline-flex items-center gap-1">
                                        <span className="w-3 h-3 border border-blue-600 bg-blue-400 inline-block"></span>
                                        Available
                                    </span>
                                </div>
                            </div>

                            {/* Body */}
                            <div className="p-3 space-y-3">
                                {/* General pattern */}
                                <fieldset className="border  px-2 pb-2 pt-2">
                                    <legend className="px-1 text-[11px] font-semibold text-slate-900">
                                        General Pattern
                                    </legend>
                                    <div className="grid gap-2 md:grid-cols-3 text-[13px]">
                                        <div className="flex items-center gap-2">
                                            <label htmlFor="defaultWorkDays" className="w-32 text-[11px] text-slate-900">Default work days</label>
                                            <input type="text" id="defaultWorkDays" name="pattern.defaultWorkDays"
                                                className="flex-1 border border-slate-500 px-2 py-1  focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-300"
                                                value={pattern?.days} onChange={handlePatternChange} placeholder="Mon–Fri, Weekends, Custom" />
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <label htmlFor="defaultStart" className="w-28 text-[11px] text-slate-900">Default start</label>
                                            <input type="time" id="defaultStart" name="pattern.defaultStart"
                                                className="flex-1 border border-slate-500 px-2 py-1  focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-300"
                                                value={pattern?.defaultStart} onChange={handlePatternChange} />
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <label htmlFor="defaultEnd" className="w-28 text-[11px] text-slate-900">Default end</label>
                                            <input type="time" id="defaultEnd" name="pattern.defaultEnd"
                                                className="flex-1 border border-slate-500 px-2 py-1  focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-300"
                                                value={pattern?.defaultEnd} onChange={handlePatternChange} />
                                        </div>
                                    </div>
                                    <p className="mt-1 text-[13px] text-slate-900">
                                        {clientName} is available weekdays 8am–4pm by default. Day-specific overrides below.
                                    </p>
                                </fieldset>

                                {/* Weekly table */}
                                <fieldset className="border px-2 pb-2 pt-2">
                                    <legend className="px-1 text-[11px] font-semibold text-slate-900">
                                        Day-by-Day Availability (Demo)
                                    </legend>

                                    <div className="overflow-x-auto border " data-week-template="standard-week">
                                        <table className="min-w-full border-collapse text-[12px]">
                                            <thead className="back-color text-white">
                                                <tr>
                                                    <th className="border-b border-slate-500 px-2 py-1 text-left w-28">Day</th>
                                                    <th className="border-b border-slate-500 px-2 py-1 text-left w-28">Available?</th>
                                                    <th className="border-b border-slate-500 px-2 py-1 text-left w-28">Start</th>
                                                    <th className="border-b border-slate-500 px-2 py-1 text-left w-28">End</th>
                                                    <th className="border-b border-slate-500 px-2 py-1 text-left">Preferred shifts</th>
                                                    <th className="border-b border-slate-500 px-2 py-1 text-left w-32">Max hrs</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {availability ? Object.keys(availability).map(renderAvailabilityRow) :
                                                    <tr>
                                                        <td colSpan={6} className='text-[12px] text-slate-900 p-2'>No shift available at the moment</td>
                                                    </tr>}
                                            </tbody>
                                        </table>
                                    </div>

                                    <div className="mt-2 flex items-center justify-between text-[11px] text-slate-900" data-demo-weekly-summary data-configured-hours="38" data-target-hours="40">
                                        <span>
                                            Configured hours Mon–Fri ≈ <span className="font-semibold">38h</span> of a target 40h/week for Clementine.
                                        </span>
                                        <span>
                                            Last updated: <span className="font-mono">2025-11-24 09:12</span> by <span className="font-semibold">Admin (DM)</span>
                                        </span>
                                    </div>
                                </fieldset>
                            </div>
                        </section>

                        {/* Right: General Preferences */}
                        <aside className={`border`}>
                            <div className={`p-2 back-color border-b text-[13px] font-semibold text-white`}>
                                General Preferences
                            </div>

                            {/* Body */}
                            <div className="p-3 space-y-3 text-[13px]">
                                {/* Assignment preferences */}
                                <fieldset className="border px-2 pb-2 pt-2">
                                    <legend className="px-1 text-[12px] font-semibold text-slate-900">
                                        Assignment Preferences
                                    </legend>

                                    <div className="space-y-2">
                                        <div className="flex items-center gap-2">
                                            <label htmlFor="travelRadius" className="w-32 text-[13px] text-slate-900">Max travel radius</label>
                                            <input type="number" id="travelRadius" name="preferences.travelRadiusMiles"
                                                className="w-20 border border-slate-500 px-2 py-1  text-right focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-300"
                                                value={preferences?.travelRadiusMiles} onChange={handlePreferencesChange} />
                                            <span className="text-[i3px] text-slate-690">miles</span>
                                        </div>

                                        <div>
                                            <p className="text-[12px] text-slate-900 mb-1">Preferred client types</p>
                                            <div className="flex flex-wrap gap-1.5">
                                                {preferences?.clientTypes && Object?.keys(preferences?.clientTypes).map(type => (
                                                        <label key={type} className="inline-flex items-center gap-1">
                                                            <input type="checkbox" name={`preferences.clientTypes.${type}`} className="h-3.5 w-3.5 border-slate-400"
                                                                value="true" checked={preferences?.clientTypes[type]} onChange={handlePreferencesChange} />
                                                            <span className="text-[11px] capitalize">{type.replace(/([A-Z])/g, ' $1').trim()}</span>
                                                        </label>
                                                    ))
                                                }
                                            </div>
                                        </div>

                                        <div>
                                            <p className="text-[13px] text-slate-900 mb-1">Clinical comfort level</p>
                                            <select name="preferences.clinicalComfort"
                                                className="w-full border border-slate-400 px-2 py-1  focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-300"
                                                value={preferences?.clinicalComfort} onChange={handlePreferencesChange} >
                                                <option value="standard">Standard ADLs, med reminders</option>
                                                <option value="advanced">Advanced skills (wounds, catheters, vents)</option>
                                                <option value="nonClinical">Non-clinical support only</option>
                                            </select>
                                        </div>
                                    </div>
                                </fieldset>

                                {/* Notification preferences */}
                                <fieldset className="border px-2 pb-2 pt-2">
                                    <legend className="px-1 text-[13px] font-semibold text-slate-900">
                                        Notification Preferences
                                    </legend>

                                    <div className="space-y-2">
                                        <div>
                                            <p className="text-[13px] text-slate-900 mb-1">Schedule changes</p>
                                            <div className="flex flex-wrap gap-2">
                                                {preferences?.notifications?.schedule &&
                                                    Object.keys(preferences?.notifications?.schedule).map(channel => (
                                                        <label key={channel} className="inline-flex items-center gap-1">
                                                            <input type="checkbox" name={`preferences.notifications.schedule.${channel}`}
                                                                className="h-3.5 w-3.5 border-slate-400" value="true" checked={preferences?.notifications?.schedule[channel]} onChange={handlePreferencesChange} />
                                                            <span className="text-[12px] uppercase">{channel}</span>
                                                        </label>
                                                    ))
                                                }
                                            </div>
                                        </div>

                                        <div>
                                            <p className="text-[13px] text-slate-900 mb-1">Open shift offers</p>
                                            <div className="flex flex-wrap gap-2">
                                                <label className="inline-flex items-center gap-1">
                                                    <input type="checkbox" name="preferences?.notifications?.openShifts.daytime"
                                                        className="h-3.5 w-3.5 border-slate-400" value="true" checked={preferences?.notifications?.openShifts?.daytime} onChange={handlePreferencesChange} />
                                                    <span className="text-[12px]">Send during day (7a–9p)</span>
                                                </label>
                                                <label className="inline-flex items-center gap-1">
                                                    <input type="checkbox" name="preferences?.notifications?.openShifts.overnight"
                                                        className="h-3.5 w-3.5 border-slate-400" value="true" checked={preferences?.notifications?.openShifts?.overnight} onChange={handlePreferencesChange} />
                                                    <span className="text-[12px]">Allow overnight alerts</span>
                                                </label>
                                            </div>
                                        </div>

                                        <div>
                                            <p className="text-[12px] text-slate-900 mb-1">Reminder lead time</p>
                                            <select name="preferences.reminderLeadTime"
                                                className="w-full border border-slate-400 px-2 py-1  focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-300"
                                                value={preferences?.reminderLeadTime} onChange={handlePreferencesChange} >
                                                <option value="2h">2 hours before visit</option>
                                                <option value="4h">4 hours before visit</option>
                                                <option value="1d">1 day before visit</option>
                                                <option value="custom">Custom (set per visit)</option>
                                            </select>
                                        </div>
                                    </div>
                                </fieldset>

                                {/* Misc preferences */}
                                <fieldset className="border px-2 pb-2 pt-2">
                                    <legend className="px-1 text-[13px] font-semibold text-slate-900">
                                        Miscellaneous
                                    </legend>

                                    <div className="space-y-2">
                                        <div>
                                            <label className="inline-flex items-center gap-2 text-[12px] text-slate-900">
                                                <input type="checkbox" name="preferences.allowDoubleShifts" className="h-3.5 w-3.5 border-slate-400"
                                                    checked={preferences?.allowDoubleShifts} onChange={handlePreferencesChange} />
                                                <span>Allow double shifts when under weekly hour cap</span>
                                            </label>
                                        </div>
                                        <div>
                                            <label className="inline-flex items-center gap-2 text-[12px] text-slate-900">
                                                <input type="checkbox" name="preferences.avoidClassDays" className="h-3.5 w-3.5 border-slate-400"
                                                    checked={preferences?.avoidClassDays} onChange={handlePreferencesChange} />
                                                <span>Avoid scheduling on academic class days</span>
                                            </label>
                                        </div>
                                        <div>
                                            <p className="text-[12px] text-slate-900 mb-1">Internal notes (scheduler only)</p>
                                            <textarea name="preferences.internalNotes" rows="3"
                                                className="w-full border border-slate-400 px-2 py-1  text-[12px] focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-300"
                                                placeholder="e.g. Prefers Yakima area, avoid long-distance winter driving, strong with dementia care."
                                                value={preferences?.internalNotes} onChange={handlePreferencesChange}
                                            ></textarea>
                                        </div>
                                    </div>
                                </fieldset>


                            </div>
                        </aside>
                    </form>
                </div>
            </div>
        </>
    );
};

export default CaregiverAvailability;