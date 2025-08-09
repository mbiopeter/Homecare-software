import { useEffect, useRef, useState } from 'react';
import ClearIcon from '@mui/icons-material/Clear';
import dayjs from 'dayjs';
import axios from 'axios';
import { ToastContainer, toast } from 'react-toastify';
import "react-toastify/dist/ReactToastify.css";

const getShiftType = (date, time) => {
    if (!date || !time) return null;

    const dateTime = new Date(`${date}T${time}:00`);
    const hours = dateTime.getHours();
    const minutes = dateTime.getMinutes();

    const totalMinutes = hours * 60 + minutes;

    const inRange = (start, end) => {
        // Support overnight ranges like 22:00–06:00
        if (start > end) {
            return totalMinutes >= start || totalMinutes <= end;
        }
        return totalMinutes >= start && totalMinutes <= end;
    };

    const shifts = [
        {
            code: "DAY",
            start: 7 * 60,    // 07:00
            end: 15 * 60,     // 15:00
            color: "Blue",
            gap: "1hr"
        },
        {
            code: "EVE",
            start: 16 * 60,   // 16:00
            end: 24 * 60 - 1, // 23:59
            color: "Green",
            gap: "1hr"
        },
        {
            code: "NOC",
            start: 0,         // 00:00
            end: 6 * 60,      // 06:00
            color: "Purple",
            gap: "1hr"
        }
    ];

    const match = shifts.find(shift => inRange(shift.start, shift.end));

    if (match) {
        const { code, color, gap } = match;
        return { code, color, gap };
    }

    return {
        code: "UNKNOWN",
        color: "Gray",
        gap: "1hr"
    };
};


export const OpenVisits = ({ showOpenVisits, setShowOpenVisits, allCaregivers, allClients, setInitialVisits }) => {
    const today = new Date().toISOString().split('T')[0];
    const [formData, setFormData] = useState({
        reason: '',
        date: today,
        shift: '',
        startTime: '',
        endTime: '',
        client: '',
        caregiver: '',
        service: '',
    });

    const shifColor = (shift) => {
        const color =  shift === 'DAY'? 'Blue': shift === 'EVE' ? 'Green': shift === 'NOC' ? 'Purple': 'Gray';
        return color;
    }

    const requestBody = {
        reasonForModification: formData.reason || null,
        service: formData.service || null,
        visitId: null,
        startingTime: formData.date && formData.startTime ? `${formData.date}T${formData.startTime}:00` : null,
        endingTime: formData.date && formData.endTime
            ? formData.shift === "NOC"
                ? (() => {
                    const nextDay = new Date(formData.date);
                    nextDay.setDate(nextDay.getDate() + 1);
                    return `${nextDay.toISOString().split("T")[0]}T${formData.endTime}:00`;
                })()
                : `${formData.date}T${formData.endTime}:00`
            : null,
        clockInTime: formData.date && formData.startTime ? `${formData.date}T${formData.startTime}:00` : null,
        clockOutTime: formData.date && formData.endTime
            ? formData.shift === "NOC"
                ? (() => {
                    const nextDay = new Date(formData.date);
                    nextDay.setDate(nextDay.getDate() + 1);
                    return `${nextDay.toISOString().split("T")[0]}T${formData.endTime}:00`;
                })()
                : `${formData.date}T${formData.endTime}:00`
            : null,
        visitStatus: "SCHEDULED",
        visitType: "REGULAR",
        visitNotes: null,
        wasLate: false,
        isNoShow: false,
        mileage: null,
        extraExpensesUSD: null,
        isBilled: false,
        isPaid: false,
        ratePerHour: null,
        travelTimeInMinutes: null,
        carePlan: null,
        caregiver: { caregiverId: formData.caregiver || null },
        client: { clientId: formData.client || null },
        aDLs: [],
        vitals: [],
        visitScheduleHistorys: [],
        visitAlerts: [],
        clockInQuestions: [],
        clockOutQuestions: [],
        visitShiftType: {
            code:formData.shift,
            color:shifColor(formData.shift),
            gap:'1 hr'
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;

        if (name === "shift") {
            let start = "";
            let end = "";
            switch (value) {
                case "DAY":
                    start = "08:00";
                    end = "16:00";
                    break;
                case "EVE":
                    start = "17:00";
                    end = "23:00";
                    break;
                case "NOC":
                    start = "00:00";
                    end = "07:00";
                    break;
                default:
                    start = "";
                    end = "";
            }
            setFormData(prev => ({ ...prev, shift: value, startTime: start, endTime: end }));
        } else {
            setFormData(prev => ({ ...prev, [name]: value }));
        }
    };

    const [loading, setLoading] = useState(false);

    const handleSave = async () => {
        setLoading(true);
        try {
            const response = await axios.post('https://api.clockincare.com/Visit',requestBody,
                {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem('token')}`
                    }
                }
            );

            if (response) {
                const data = response.data;
                const newVisit = {
                    createdDate: data.visitShiftType?.visit?.createdDate || null,
                    visitCode: data.visitId,
                    startingTime: data.startingTime ? data.startingTime.replace("T", " ") + ".000000" : null,
                    endingTime: data.endingTime ? data.endingTime.replace("T", " ") + ".000000" : null,
                    type: data.visitStatus,
                    visitType: data.visitType,
                    wasLate: data.wasLate,
                    isNoShow: data.isNoShow,
                    totalMillage: data.mileage,
                    usedMileage: data.usedMileage,
                    extraExpensesUSD: data.extraExpensesUSD,
                    isBilled: data.isBilled,
                    isPaid: data.isPaid,
                    ratePerHour: data.ratePerHour,
                    travelTimeInMinutes: data.travelTimeInMinutes,
                    carePlan: data.carePlan,
                    reasonForModification: data.reasonForModification,
                    service: data.service,
                    careType: data.careType,
                    client: data.client?.name || null,
                    caregiver: data.caregiver?.name || null,
                    shiftType: {
                        visitShiftTypeId: data.visitShiftType?.visitShiftTypeId,
                        gap: data.visitShiftType?.gap,
                        color: data.visitShiftType?.color,
                        code: data.visitShiftType?.code,
                        start: data.visitShiftType?.start,
                        end: data.visitShiftType?.end,
                        createdDate: data.visitShiftType?.createdDate,
                        lastModifiedDate: data.visitShiftType?.lastModifiedDate,
                        createdBy: data.visitShiftType?.createdBy,
                        lastModifiedBy: data.visitShiftType?.lastModifiedBy,
                    },
                    id: Date.now(), // temporary local ID
                    clientRegion: data.client?.region || null,
                    clientClass: data.client?.classX || null,
                    clientAdmin: data.client?.admin || null,
                    caregiverClass: data.caregiver?.classX || null,
                    caregiverAdmin: data.caregiver?.admin || null,
                    caregiverRegion: data.caregiver?.region || null,
                    visitDuration: data.visitDuration || null,
                    date: data.date || null,
                    time: data.time || null,
                };

                setInitialVisits((prev) => [...prev, newVisit]);
                //console.log(JSON.stringify(newVisit, null, 2));
                toast.success('Visit Schedule successfully opened!', {
                    position: "top-left",
                });
            }
        } catch (error) {
            toast.error(error.response?.data?.message || "An error occurred", {
                position: "top-left",
            });
        } finally {
            setLoading(false);
            setShowOpenVisits(false);
        }
    };

    return (
        <div className={`fixed inset-0 bg-[#ffffff09] z-9999 bg-opacity-50 flex justify-end items-start transition-opacity duration-500 ${showOpenVisits ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
            <div className={`h-full bg-white shadow-lg overflow-y-auto flex flex-col transition-all ease-linear duration-300 ${showOpenVisits ? 'w-full sm:w-1/2 md:w-1/4' : 'w-0'}`}>
                <div className='w-full shadow-lg border-l border-l-gray-200 flex flex-row gap-2 items-center justify-between p-2 bg-[#272727FF]'>
                    <div className='flex flex-row gap-1 items-center'>
                        <ClearIcon className='text-white cursor-pointer p-1' onClick={() => setShowOpenVisits(false)} />
                        <h6 className='text-white text-nowrap text-[14px] font-bold'>Open Visits</h6>
                    </div>
                    <button onClick={handleSave} className='px-2 py-1 text-[12px] cursor-pointer font-bold bg-blue-700 text-white rounded-[2px]'>{loading ? 'Saving..' : 'SAVE'}</button>
                </div>

                <div className='p-4 flex flex-col gap-4 text-[14px]'>
                    <label>
                        <div className="mb-1 font-semibold">Reason for modification</div>
                        <input
                            type="text"
                            name="reason"
                            value={formData.reason}
                            onChange={handleChange}
                            className="w-full outline-none border border-gray-300 rounded px-2 py-1" />
                    </label>

                    <label>
                        <div className="mb-1 font-semibold">Date</div>
                        <input
                            type="date"
                            name="date"
                            value={formData.date}
                            onChange={handleChange}
                            className="w-full outline-none border border-gray-300 rounded px-2 py-1" />
                    </label>
                    <label>
                        <div className="mb-1 font-semibold">Shift Type</div>
                        <select
                            name="shift"
                            value={formData.shift}
                            onChange={handleChange}
                            className="w-full border outline-none border-gray-300 rounded px-2 py-1">
                            <option value="">Select</option>
                            <option value="DAY">DAY(8:00AM-4:00PM)</option>
                            <option value="EVE">EVE(5:00PM-11:00pm)</option>
                            <option value="NOC">NOC(12:00AM-7:00AM)</option>
                        </select>
                    </label>

                    <div className="flex gap-2">
                        <label className="w-1/2">
                            <div className="mb-1 font-semibold">Start</div>
                            <input
                                type="time"
                                name="startTime"
                                value={formData.startTime}
                                onChange={handleChange}
                                className="w-full border outline-none border-gray-300 rounded px-2 py-1" />
                        </label>
                        <label className="w-1/2">
                            <div className="mb-1 font-semibold">End</div>
                            <input
                                type="time"
                                name="endTime"
                                value={formData.endTime}
                                onChange={handleChange}
                                className="w-full border outline-none border-gray-300 rounded px-2 py-1" />
                        </label>
                    </div>

                    <label>
                        <div className="mb-1 font-semibold">Client</div>
                        <select
                            name="client"
                            value={formData.client}
                            onChange={handleChange}
                            className="w-full border outline-none border-gray-300 rounded px-2 py-1">
                            {Array.isArray(allClients) && allClients.length > 0 && allClients.map((item, index) => (<option value={item.clientId} key={index}>{item.name}</option>))}
                        </select>
                    </label>

                    <label>
                        <div className="mb-1 font-semibold">Caregiver</div>
                        <select
                            name="caregiver"
                            value={formData.caregiver}
                            onChange={handleChange}
                            className="w-full border outline-none border-gray-300 rounded px-2 py-1">
                            {Array.isArray(allCaregivers) && allCaregivers.length > 0 && allCaregivers.map((item, index) => (<option value={item.caregiverId} key={index}>{item.name}</option>))}
                        </select>
                    </label>

                    <label>
                        <div className="mb-1 font-semibold">Service</div>
                        <select
                            name="service"
                            value={formData.service}
                            onChange={handleChange}
                            className="w-full border outline-none border-gray-300 rounded px-2 py-1">
                            <option value="">Select a service</option>
                            <option value="personal_care">3-5 HR: Personal Care Assistance – $22.00/hr</option>
                            <option value="companionship">3-5 HR: Companionship & Social Support – $20.00/hr</option>
                            <option value="dementia_care">3-5 HR: Dementia/Alzheimer’s Care – $25.00/hr</option>
                            <option value="overnight_care">8-12 HR: Overnight Supervision – $28.00/hr</option>
                            <option value="respite_care">4-6 HR: Respite Care for Family Caregivers – $23.00/hr</option>
                            <option value="mobility_assistance">2-4 HR: Mobility & Transfer Assistance – $21.00/hr</option>
                        </select>
                    </label>
                </div>
            </div>
        </div>
    );
};


export const  VisitsModification = ({
    data,
    setInitialVisits,
    showVisitsModification,
    setShowVisitsModification,
    allCaregivers = [],
    allClients = [],
    visitTypes = [],
    type
}) => {
    const [formData, setFormData] = useState({
        reason: '',
        date: null,
        shift: '',
        startTime: '',
        endTime: '',
        client: '',
        caregiver: '',
        careType: '',
        millage: '',
        visitDuration: '',
        travelDuration: '',
        type: '',
    });
    const calculateVisitDuration = (start, end) => {
        if (!start || !end) return '';
        const [sh, sm] = start.split(':').map(Number);
        const [eh, em] = end.split(':').map(Number);
        let diff = (eh * 60 + em) - (sh * 60 + sm);
        if (diff < 0) diff += 24 * 60;
        return `${Math.floor(diff / 60)}h ${diff % 60}m`;
    };
    useEffect(() => {
        if (!data) return;

        const formatTime = (timeString) => {
            if (!timeString) return '';
            const str = String(timeString);
            if (str.includes(' ')) {
                const timePart = str.split(' ')[1];
                return timePart.slice(0, 5);
            }
            if (/^\d{2}:\d{2}/.test(str)) {
                return str.slice(0, 5);
            }
            return '';
        };


        setFormData({
            reason: data.reasonForModification || '',
            date: data?.date || null,
            shift: data?.shiftType?.code,
            startTime: formatTime(data.startingTime),
            endTime: formatTime(data.endingTime),
            client: data?.clientId || '',
            caregiver: data?.caregiverId || '',
            careType: data?.type || '',
            millage: data?.totalMillage?.toString() || '',
            visitDuration: data?.visitDuration || '',
            travelDuration: data?.travelTimeInMinutes || '',
            type: data.visitType || '',
        });
        console.log(data?.client);
    }, [data]);


    const initialDataRef = useRef({});
    const [loading, setLoading] = useState(false);

    const shiftColor = (shift) => {
        return shift === 'DAY'
            ? 'Blue'
            : shift === 'EVE'
            ? 'Green'
            : shift === 'NOC'
            ? 'Purple'
            : 'Gray';
    };
    useEffect(() => {
        const duration = calculateVisitDuration(formData.startTime, formData.endTime);
        setFormData((prev) => ({ ...prev, visitDuration: duration }));
    }, [formData.startTime, formData.endTime]);


    const handleChange = (e) => {
        const { name, value } = e.target;
        if (name === 'shift') {
            let start = '';
            let end = '';
            switch (value) {
                case 'DAY':
                    start = '08:00';
                    end = '16:00';
                    break;
                case 'EVE':
                    start = '17:00';
                    end = '23:00';
                    break;
                case 'NOC':
                    start = '00:00';
                    end = '07:00';
                    break;
                default:
                    start = '';
                    end = '';
            }
            setFormData((prev) => ({ ...prev, shift: value, startTime: start, endTime: end }));
        } else {
            setFormData((prev) => ({ ...prev, [name]: value }));
        }
    };

    const getModifiedFields = () => {
        const modified = {};
        for (const key in formData) {
            if (formData[key] !== initialDataRef.current[key]) {
                modified[key] = formData[key];
            }
        }
        return modified;
    };

    const buildRequestBody = () => {
        const modified = getModifiedFields();
        const body = {
            visitStatus: 'SCHEDULED',
            visitNotes: null,
            wasLate: false,
            isNoShow: false,
            extraExpensesUSD: null,
            isBilled: false,
            isPaid: false,
            ratePerHour: null,
            carePlan: null,
            aDLs: [],
            vitals: [],
            visitScheduleHistorys: [],
            visitAlerts: [],
            clockInQuestions: [],
            clockOutQuestions: [],
        };

        if (modified.reason) body.reasonForModification = modified.reason;
        if (modified.careType) body.service = modified.careType;

        if (formData.date && formData.startTime) {
            body.startingTime = `${formData.date}T${formData.startTime}:00`;
            body.clockInTime = body.startingTime;
        }
        if (formData.date && formData.endTime) {
            if (formData.shift === 'NOC') {
                const nextDay = new Date(formData.date);
                nextDay.setDate(nextDay.getDate() + 1);
                const nextDayStr = nextDay.toISOString().split('T')[0];
                body.endingTime = `${nextDayStr}T${formData.endTime}:00`;
                body.clockOutTime = body.endingTime;
            } else {
                body.endingTime = `${formData.date}T${formData.endTime}:00`;
                body.clockOutTime = body.endingTime;
            }
        }

        if (modified.type) body.visitType = modified.type;
        if (modified.millage !== undefined)
            body.mileage = modified.millage !== '' ? parseFloat(modified.millage) : null;
        if (modified.travelDuration !== undefined)
            body.travelTimeInMinutes = modified.travelDuration !== '' ? parseInt(modified.travelDuration) : null;
        if (modified.caregiver) body.caregiver = { caregiverId: modified.caregiver };
        if (modified.client) body.client = { clientId: modified.client };

        if (formData.shift) {
            body.visitShiftType = {
                code: formData.shift,
                color: shiftColor(formData.shift),
                gap: '1 hr'
            };
        }

        return body;
    };

    const handleSave = async () => {
        const visitId = data?.visitCode || data?.id;
        if (!visitId) return;

        const requestBody = buildRequestBody();
        setLoading(true);

        try {
            const response = await axios.patch(
                `https://api.clockincare.com/Visit/${visitId}`,
                requestBody,
                {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem("token")}`,
                    },
                }
            );

            toast.success("Visit updated successfully", { position: "top-left" });
            setShowVisitsModification(false);
        } catch (error) {
            toast.error(
                error.response?.data?.message || "An error occurred",
                { position: "top-left" }
            );
        } finally {
            setLoading(false);
        }
    };

    
    visitTypes = ['REGULAR'];

    return (
        <div className={`fixed inset-0 bg-[#ffffff09] z-9999 bg-opacity-50 flex justify-end items-start transition-opacity duration-500 ${showVisitsModification ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
            <div className={`h-full bg-white shadow-lg overflow-y-auto flex flex-col transition-all ease-linear duration-300 ${showVisitsModification ? 'w-full sm:w-1/2 md:w-1/4' : 'w-0'}`}>
                <div className='w-full shadow-lg border-l sticky top-0 right-0 border-l-gray-200 flex flex-row gap-2 items-center justify-between p-2 bg-[#272727FF]'>
                    <div className='flex flex-row gap-1 items-center'>
                        <ClearIcon className='text-white cursor-pointer p-1' onClick={() => setShowVisitsModification(false)} />
                        <h6 className='text-white text-nowrap text-[14px] font-bold'>Visit Details</h6>
                    </div>
                    <button onClick={handleSave} disabled={loading} className='px-2 py-1 text-[12px] cursor-pointer font-bold bg-blue-700 text-white rounded-[2px]'>
                        {loading ? 'Saving...' : 'SAVE'}
                    </button>
                </div>

                <div className='p-4 flex flex-col gap-4 text-[14px]'>
                    {/* FORM INPUTS */}
                    <label>
                        <div className="mb-1 font-semibold">Reason for modification</div>
                        <input
                            type="text"
                            name="reason"
                            value={formData.reason}
                            onChange={handleChange}
                            className="w-full outline-none border border-gray-300 rounded px-2 py-1" />
                    </label>

                    <label>
                        <div className="mb-1 font-semibold">Date</div>
                        <input
                            type="date"
                            name="date"
                            value={formData.date}
                            onChange={handleChange}
                            className="w-full outline-none border border-gray-300 rounded px-2 py-1" />
                    </label>
                    <label>
                        <div className="mb-1 font-semibold">Shift Type</div>
                        <select
                            name="shift"
                            value={formData.shift}
                            onChange={handleChange}
                            className="w-full border outline-none border-gray-300 rounded px-2 py-1">
                            <option value="">Select</option>
                            <option value="DAY">DAY(8:00AM-4:00PM)</option>
                            <option value="EVE">EVE(5:00PM-11:00pm)</option>
                            <option value="NOC">NOC(12:00AM-7:00AM)</option>
                        </select>
                    </label>
                    <div className="flex gap-2">
                        <label className="w-1/2">
                            <div className="mb-1 font-semibold">Start Time</div>
                            <input
                                type="time"
                                name="startTime"
                                value={formData.startTime}
                                onChange={handleChange}
                                className="w-full border outline-none border-gray-300 rounded px-2 py-1" />
                        </label>
                        <label className="w-1/2">
                            <div className="mb-1 font-semibold">End Time</div>
                            <input
                                type="time"
                                name="endTime"
                                value={formData.endTime}
                                onChange={handleChange}
                                className="w-full border outline-none border-gray-300 rounded px-2 py-1" />
                        </label>
                    </div>

                    {type === undefined && <label>
                        <div className="mb-1 font-semibold">Caregiver</div>
                        <select
                            name="caregiver"
                            value={formData.caregiver}
                            onChange={handleChange}
                            className="w-full border outline-none border-gray-300 rounded px-2 py-1">
                            {Array.isArray(allCaregivers) && allCaregivers.map((item, index) => (
                                <option value={item.caregiverId} key={index}>{item.name}</option>
                            ))}
                        </select>
                    </label>}

                    {type === undefined && <label>
                        <div className="mb-1 font-semibold">Client</div>
                        <select
                            name="client"
                            value={formData.client}
                            onChange={handleChange}
                            className="w-full border outline-none border-gray-300 rounded px-2 py-1">
                            {Array.isArray(allClients) && allClients.map((item, index) => (
                                <option value={item.clientId} key={index}>{item.name}</option>
                            ))}
                        </select>
                    </label>}

                    <label>
                        <div className="mb-1 font-semibold">Care Type</div>
                        <input
                            type="text"
                            name="careType"
                            value={formData.careType}
                            onChange={handleChange}
                            className="w-full border outline-none border-gray-300 rounded px-2 py-1" />
                    </label>

                    <label>
                        <div className="mb-1 font-semibold">Millage</div>
                        <input
                            type="number"
                            step="0.1"
                            name="millage"
                            value={formData.millage}
                            onChange={handleChange}
                            className="w-full border outline-none border-gray-300 rounded px-2 py-1" />
                    </label>

                    <label>
                        <div className="mb-1 font-semibold">Visit Duration</div>
                        <input
                            type="text"
                            name="visitDuration"
                            value={formData.visitDuration}
                            readOnly
                            className="w-full border outline-none border-gray-300 rounded px-2 py-1" />
                    </label>

                    <label>
                        <div className="mb-1 font-semibold">Travel Duration</div>
                        <input
                            type="text"
                            name="travelDuration"
                            value={formData.travelDuration}
                            onChange={handleChange}
                            className="w-full border outline-none border-gray-300 rounded px-2 py-1" />
                    </label>

                    <label>
                        <div className="mb-1 font-semibold">Visit Type</div>
                        <select
                            name="type"
                            value={formData.type}
                            onChange={handleChange}
                            className="w-full border outline-none border-gray-300 rounded px-2 py-1">
                            {visitTypes.map((item, index) => (
                                <option value={item} key={index}>{item}</option>
                            ))}
                        </select>
                    </label>
                </div>
            </div>
        </div>
    
    );
}
