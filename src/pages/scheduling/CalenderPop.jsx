import { useContext, useEffect, useRef, useState } from 'react';
import ClearIcon from '@mui/icons-material/Clear';
import dayjs from 'dayjs';
import axios from 'axios';
import { ToastContainer, toast } from 'react-toastify';
import "react-toastify/dist/ReactToastify.css";
import { ItemsContext } from '../../api/FetchContextApi';
import { RepeatOneSharp } from '@mui/icons-material';
import { ToastModal } from '../../components/ToastModal';

const reasonsForModification = [
    'Patient condition change',
    'Caregiver availability',
    'New medications/treatments',
    'Patient relocation',
    'Caregiver/family feedback',
];

export const OpenVisits = ({ showOpenVisits, setShowOpenVisits, type}) => {
    const [showPopup, setShowPopup] = useState(false);
    const {visitTypes, allCaregivers, allClients, setInitialVisits,shiftTemplates  } = useContext(ItemsContext);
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
        visitShiftTypeId:'',
        visitTypeId:'',
    });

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
        visitStatus: formData.caregiver === '' ? "Unassigned" :"Scheduled",
        visitType: {
            visitTypeId:formData.visitTypeId
        },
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
        caregiver: formData.caregiver 
            ? { caregiverId: formData.caregiver } 
            : null,
        client: { clientId: formData.client || null },
        aDLs: [],
        vitals: [],
        visitScheduleHistorys: [],
        visitAlerts: [],
        clockInQuestions: [],
        clockOutQuestions: [],
        visitShiftType: {
            visitShiftTypeId:formData.visitShiftTypeId
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;

        if (name === "shift") {
        const selectedShift = shiftTemplates?.find(template => template.code === value);
        let start = "";
        let end = "";
        let visitShiftTypeId = "";


        if (selectedShift) {
            start = selectedShift.start;
            end = selectedShift.end;
            visitShiftTypeId = selectedShift.visitShiftTypeId
        }

            setFormData(prev => ({ ...prev, shift: value, startTime: start, endTime: end,visitShiftTypeId: visitShiftTypeId }));
        } else {
            setFormData(prev => ({ ...prev, [name]: value }));
        }
    };

    const [loading, setLoading] = useState(false);

    function formatDateTime(isoString) {
        const date = new Date(isoString);
        const pad = (n) => n.toString().padStart(2, "0");
        return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())} ${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`;
    }

    function extractDate(isoString) {
        return isoString.split("T")[0];
    }
    function extractTimeRange(startIso, endIso) {
        const start = new Date(startIso);
        const end = new Date(endIso);
        const options = { hour: 'numeric', minute: '2-digit', hour12: true };
        return `${start.toLocaleTimeString('en-US', options)} – ${end.toLocaleTimeString('en-US', options)}`;
    }
    
    const handleSave = async () => {
        setLoading(true);
        try {
            const response = await axios.post('https://api.clockincare.com/Custom/Visit',requestBody,
                {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem('token')}`
                    }
                }
            );

            if (response) {
                const responseData = response.data;
                const shift = shiftTemplates.find(s => s.visitShiftTypeId === requestBody.visitShiftType.visitShiftTypeId);
                const client = allClients.find(s => s.clientId === formData.client);
                const caregiver = allCaregivers.find(s => s.caregiverId === formData.caregiver);

                const newVisit = {
                    createdDate: formatDateTime(new Date()),
                    visitCode: responseData?.visitId, 
                    startingTime: formatDateTime(requestBody?.startingTime),
                    endingTime: formatDateTime(requestBody?.endingTime),
                    type: requestBody?.visitStatus,
                    visitType: requestBody?.visitType,
                    wasLate: requestBody?.wasLate,
                    isNoShow: requestBody?.isNoShow,
                    totalMillage: requestBody?.mileage,
                    usedMileage: null,
                    extraExpensesUSD: requestBody?.extraExpensesUSD,
                    isBilled: requestBody?.isBilled,
                    isPaid: requestBody?.isPaid,
                    ratePerHour: requestBody?.ratePerHour,
                    travelTimeInMinutes: requestBody?.travelTimeInMinutes,
                    carePlan: requestBody?.carePlan,
                    reasonForModification: requestBody?.reasonForModification,
                    service: requestBody?.service,
                    careType: responseData?.careType,
                    client:client?.name,
                    caregiver: caregiver?.name || null,
                    shiftType:{
                        visitShiftTypeId: shift?.visitShiftTypeId,
                        gap: shift?.gap,
                        color: shift?.color,
                        code:  shift?.code,
                        label:  shift?.label,
                        duration:  shift?.duration,
                        start: formatDateTime(requestBody.startingTime),
                        end: formatDateTime(requestBody.endingTime),
                    },
                    id: Math.floor(Math.random() * 1000000) + 1000000,
                    clientRegion: null,
                    clientClass: null,
                    clientId: requestBody.client.clientId,
                    clientAdmin: null,
                    caregiverId: requestBody?.caregiver?.caregiverId ||null,
                    caregiverClass: null,
                    caregiverAdmin: null,
                    caregiverRegion: null,
                    visitDuration: shift?.duration || null,
                    date: extractDate(requestBody.startingTime),
                    time: extractTimeRange(requestBody.startingTime, requestBody.endingTime),
                };

                setInitialVisits(prevVisits => [...prevVisits, newVisit]);
                setShowPopup(true);
            }
        } catch (error) {
            console.log(error);
            toast.error("Unable to open a visit", {
                position: "top-left",
            });
        } finally {
            setLoading(false);
            setShowOpenVisits(false);
        }
    };

    return (
        <>
            {showPopup &&<ToastModal 
                title='Visit Schedule successfully opened!'
                message={`Visit opened on ${formData.date} for ${formData.shift} Shift starting at ${formData.startTime} to ${formData.endTime} `}
                onClose={() => setShowPopup(false)}
            />}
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
                            <select
                                type="text"
                                name="reason"
                                value={formData.reason}
                                onChange={handleChange}
                                className="w-full outline-none border border-gray-300 rounded px-2 py-1" >
                                    <option value="">Select reason</option>
                                    {reasonsForModification.map((item, index) => (
                                        <option value={item}>{item}</option>
                                    ))}
                            </select>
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
                                {shiftTemplates?.map((item,index) => (
                                    <option key={index} value={item.code}>
                                        {item.code} ({item.start}-{item.end})
                                        </option>
                                ))}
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

                        {type !== 'clients' &&<label>
                            <div className="mb-1 font-semibold">Client</div>
                            <select
                                name="client"
                                value={formData.client}
                                onChange={handleChange}
                                className="w-full border outline-none border-gray-300 rounded px-2 py-1">
                                {Array.isArray(allClients) && allClients.length > 0 && allClients.map((item, index) => (<option value={item.clientId} key={index}>{item.name}</option>))}
                            </select>
                        </label>}

                        {type !== 'caregivers' &&<label>
                            <div className="mb-1 font-semibold">Caregiver</div>
                            <select
                                name="caregiver"
                                value={formData.caregiver}
                                onChange={handleChange}
                                className="w-full border outline-none border-gray-300 rounded px-2 py-1">
                                <option value="">Select a service</option>
                                {Array.isArray(allCaregivers) && allCaregivers.length > 0 && allCaregivers.map((item, index) => (<option value={item.caregiverId} key={index}>{item.name}</option>))}
                            </select>
                        </label>}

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
                        <label>
                            <div className="mb-1 font-semibold">Visit Type</div>
                            
                            <select
                                name="visitTypeId"
                                value={formData.visitTypeId}
                                onChange={handleChange}
                                className="w-full border outline-none border-gray-300 rounded px-2 py-1">
                                <option value="" selected>select</option>
                                {(visitTypes || []).map((item, index) => (
                                    <option key={index} value={item.visitTypeId}>{item.label}</option>
                                ))}
                            </select>
                        </label>
                    </div>
                </div>
            </div>
        </>
    );
};


export const  VisitsModification = ({
    data,
    showVisitsModification,
    setShowVisitsModification,
    type,
}) => {
    const [showPopup, setShowPopup] = useState(false);
    const {visitTypes, allCaregivers, allClients, setInitialVisits,shiftTemplates  } = useContext(ItemsContext);
    const [formData, setFormData] = useState({
        reason: '',
        date: null,
        shift: {},
        startTime: '',
        endTime: '',
        client: '',
        caregiver: '',
        careType: '',
        millage: '',
        visitDuration: '',
        travelDuration: '',
        type: '',
        visitTypeId:'',
        visitShiftId:''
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
            visitTypeId: data.visitType?.visitTypeId || '',
            type:data?.type,
            visitTypeId:data?.visitType?.visitTypeId,
            visitShiftId:data?.shiftType?.visitShiftTypeId,
        });
    }, [data]);


    const initialDataRef = useRef({});
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const duration = calculateVisitDuration(formData.startTime, formData.endTime);
        setFormData((prev) => ({ ...prev, visitDuration: duration }));
    }, [formData.startTime, formData.endTime]);


    const handleChange = (e) => {
        const { name, value } = e.target;

        if (name === "shift") {
        const selectedShift = shiftTemplates?.find(template => template.code === value);
        let start = "";
        let end = "";
        let visitShiftTypeId = "";


        if (selectedShift) {
            start = selectedShift.start;
            end = selectedShift.end;
            visitShiftTypeId = selectedShift.visitShiftTypeId
        }

            setFormData(prev => ({ ...prev, shift: value, startTime: start, endTime: end,visitShiftTypeId: visitShiftTypeId }));
        } else {
            setFormData(prev => ({ ...prev, [name]: value }));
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
        if (modified.caregiver || modified.caregiver === ''){ 
            body.caregiver = modified.caregiver ? { caregiverId: modified.caregiver } : null
            body.visitStatus = modified.caregiver ? 'Scheduled':'Unassigned'
        };
        if (modified.client) body.client = { clientId: modified.client };

        if (formData.shift) {
            body.visitShiftType = {
                visitShiftTypeId:formData?.visitShiftId,
                shiftCode:formData?.shift
            };
        }
        if (formData.visitTypeId) {
            body.visitType = {
                visitTypeId:formData?.visitTypeId,
            };
        }

        return body;
    };

    function formatDateTime(isoString) {
        const date = new Date(isoString);
        const pad = (n) => n.toString().padStart(2, "0");
        return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())} ${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`;
    }

    function extractDate(isoString) {
        return isoString.split("T")[0];
    }
    function extractTimeRange(startIso, endIso) {
        const start = new Date(startIso);
        const end = new Date(endIso);
        const options = { hour: 'numeric', minute: '2-digit', hour12: true };
        return `${start.toLocaleTimeString('en-US', options)} – ${end.toLocaleTimeString('en-US', options)}`;
    }    


    const handleSave = async () => {
        const visitId = data?.visitCode || data?.id;
        if (!visitId) return;

        const requestBody = buildRequestBody();
        setLoading(true)
        console.log('Modify visit request body', JSON.stringify(requestBody, null, 2));
        try {
            const response = await axios.patch(
                `https://api.clockincare.com/Custom/Visit/${visitId}`,
                requestBody,
                {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem("token")}`,
                    },
                }
            );
            if(response){
                console.log('Modify visit response body', JSON.stringify( response.data, null, 2));
                const responseData = response.data;
                const shift = shiftTemplates.find(s => s.visitShiftTypeId === requestBody.visitShiftType.visitShiftTypeId);
                const client = allClients.find(s => s.clientId === formData.client);
                const caregiver = allCaregivers.find(s => s.caregiverId === formData.caregiver);

                const modifiedVisit = {
                    createdDate: formatDateTime(new Date()),
                    visitCode: responseData.visitId, 
                    startingTime: formatDateTime(requestBody.startingTime),
                    endingTime: formatDateTime(requestBody.endingTime),
                    type: requestBody.visitStatus,
                    visitType: requestBody.visitType,
                    wasLate: requestBody.wasLate,
                    isNoShow: requestBody.isNoShow,
                    totalMillage: requestBody.mileage,
                    usedMileage: null,
                    extraExpensesUSD: requestBody.extraExpensesUSD,
                    isBilled: requestBody.isBilled,
                    isPaid: requestBody.isPaid,
                    ratePerHour: requestBody.ratePerHour,
                    travelTimeInMinutes: requestBody.travelTimeInMinutes,
                    carePlan: requestBody.carePlan,
                    reasonForModification: requestBody.reasonForModification,
                    service: requestBody.service,
                    careType: responseData.careType,
                    client:client.name,
                    caregiver: caregiver?.name || null,
                    shiftType:{
                        visitShiftTypeId: shift?.visitShiftTypeId,
                        gap: shift?.gap,
                        color: shift?.color,
                        code:  shift?.code,
                        label:  shift?.label,
                        duration:  shift?.duration,
                        start: formatDateTime(requestBody.startingTime),
                        end: formatDateTime(requestBody.endingTime),
                    },
                    id: Math.floor(Math.random() * 1000000) + 1000000,
                    clientRegion: null,
                    clientClass: null,
                    clientId: requestBody.client.clientId,
                    clientAdmin: null,
                    caregiverId: requestBody?.caregiver?.caregiverId || null,
                    caregiverClass: null,
                    caregiverAdmin: null,
                    caregiverRegion: null,
                    visitDuration: shift?.duration || null,
                    date: extractDate(requestBody.startingTime),
                    time: extractTimeRange(requestBody.startingTime, requestBody.endingTime),
                };
                setInitialVisits(prevVisits =>
                    prevVisits.map(visit =>
                        visit.visitCode === modifiedVisit.visitCode ? modifiedVisit : visit
                    )
                );
                setShowPopup(true)
                setShowVisitsModification(false);
            }

        } catch (error) {
            console.log(error);
            toast.error("An error occurred",{ position: "top-left" });
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            {showPopup &&<ToastModal 
                title='Visit modified successfully!'
                message={`Visit succesfully updated on the server!`}
                onClose={() => setShowPopup(false)}
            />}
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

                            <select
                                type="text"
                                name="reason"
                                value={formData.reason}
                                onChange={handleChange}
                                className="w-full outline-none border border-gray-300 rounded px-2 py-1" >
                                    <option value="">Select reason</option>
                                    {reasonsForModification.map((item, index) => (
                                        <option value={item}>{item}</option>
                                    ))}
                                </select>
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
                                {shiftTemplates?.map((item,index) => (
                                    <option key={index} value={item.code}>
                                        {item.code} ({item.start}-{item.end})
                                        </option>
                                ))}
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

                        {type !== 'caregivers' && <label>
                            <div className="mb-1 font-semibold">Caregiver</div>
                            <select
                                name="caregiver"
                                value={formData.caregiver}
                                onChange={handleChange}
                                className="w-full border outline-none border-gray-300 rounded px-2 py-1">
                                <option value=""></option>
                                {Array.isArray(allCaregivers) && allCaregivers.map((item, index) => (
                                    <option value={item.caregiverId} key={index}>{item.name}</option>
                                ))}
                            </select>
                        </label>}

                        {type !== 'clients' && <label>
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
                            <div className="mb-1 font-semibold">Visit Status</div>
                            <input
                                type="text"
                                readOnly
                                name="careType"
                                value={formData.type}
                                onChange={handleChange}
                                className="w-full border cursor-not-allowed outline-none border-gray-300 rounded px-2 py-1" />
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
                                value={formData.visitTypeId}
                                onChange={handleChange}
                                className="w-full border outline-none border-gray-300 rounded px-2 py-1">
                                {(visitTypes || []).map((item, index) => (
                                    <option value={item.visitTypeId} key={index}>{item.label}</option>
                                ))}
                            </select>
                        </label>
                    </div>
                </div>
            </div>
        </>
    
    );
}
