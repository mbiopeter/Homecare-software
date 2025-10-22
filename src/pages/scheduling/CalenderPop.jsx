import { useContext, useEffect, useRef, useState } from 'react';
import ClearIcon from '@mui/icons-material/Clear';
import dayjs from 'dayjs';
import axios from 'axios';
import { ToastContainer, toast } from 'react-toastify';
import "react-toastify/dist/ReactToastify.css";
import { ItemsContext } from '../../api/FetchContextApi';
import { RepeatOneSharp } from '@mui/icons-material';
import { ToastModal } from '../../components/ToastModal';
import { RetroModal } from '../../components/RetroModal';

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
    const [isStandalone, setIsStandalone] = useState(false);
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
        clockInTime:  null,
        clockOutTime:null,
        visitStatus: formData.caregiver === '' && !isStandalone ? "Unassigned" : isStandalone ? 'Standalone' : "Scheduled",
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
        console.log('visit request body', JSON.stringify(requestBody, null, 4));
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
                console.log('response body', JSON.stringify(responseData, null, 4));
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
            <RetroModal open={showOpenVisits} onClose={() => setShowOpenVisits(false)} onSave={handleSave} title="Create New Visit">
                {/* Toggle Standalone */}
                <div className="flex items-center justify-between w-full border px-3 py-4">
                    <span className={`text-sm font-medium transition-colors duration-300 ${isStandalone ? "text-slate-900" : "text-slate-500"}`}>
                        Standalone
                    </span>
                    <div
                        onClick={() => setIsStandalone(!isStandalone)}
                        className={`relative w-12 h-6 cursor-pointer border border-gray-600 flex items-center rounded-full transition-all duration-300 ${isStandalone ? "bg-slate-700" : "bg-slate-400"}`}>
                        <div
                            className={`absolute top-[1px] left-[1px] w-5 h-5 bg-gray-200 rounded-full shadow-sm transform transition-all duration-300 ${isStandalone ? "translate-x-[24px]" : "translate-x-0"}`}></div>
                    </div>
                </div>
                
                <div className='p-4 flex flex-col gap-4 text-[14px]'>
                    <label>
                        <div className="mb-1 font-semibold">Reason for modification</div>
                        <select
                            type="text"
                            name="reason"
                            value={formData.reason}
                            onChange={handleChange}
                            className="retro-input w-full" >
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
                            className="retro-input w-full" />
                    </label>
                    <label>
                        <div className="mb-1 font-semibold">Shift Type</div>
                        <select
                            name="shift"
                            value={formData.shift}
                            onChange={handleChange}
                            className="retro-input w-full">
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
                                className="retro-input w-full" />
                        </label>
                        <label className="w-1/2">
                            <div className="mb-1 font-semibold">End</div>
                            <input
                                type="time"
                                name="endTime"
                                value={formData.endTime}
                                onChange={handleChange}
                                className="retro-input w-full" />
                        </label>
                    </div>

                    {type !== 'clients' &&<label>
                        <div className="mb-1 font-semibold">Client</div>
                        <select
                            name="client"
                            value={formData.client}
                            onChange={handleChange}
                            className="retro-input w-full">
                            {Array.isArray(allClients) && allClients.length > 0 && allClients.map((item, index) => (<option value={item.clientId} key={index}>{item.name}</option>))}
                        </select>
                    </label>}

                    {type !== 'caregivers' && !isStandalone &&<label>
                        <div className="mb-1 font-semibold">Caregiver</div>
                        <select
                            name="caregiver"
                            value={formData.caregiver}
                            onChange={handleChange}
                            className="retro-input w-full">
                            <option value="">Select a service</option>
                            {Array.isArray(allCaregivers) && allCaregivers.length > 0 && allCaregivers.map((item, index) => (<option value={item.caregiverId} key={index}>{item.name}</option>))}
                        </select>
                    </label>}
                    {isStandalone &&<label>
                        <div className="mb-1 font-semibold">Standalone Description</div>
                        <textarea className='retro-input w-full'></textarea>
                    </label>}

                    <label>
                        <div className="mb-1 font-semibold">Service</div>
                        <select
                            name="service"
                            value={formData.service}
                            onChange={handleChange}
                            className="retro-input w-full">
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
                            className="retro-input w-full">
                            <option value="" selected>select</option>
                            {(visitTypes || []).map((item, index) => (
                                <option key={index} value={item.visitTypeId}>{item.label}</option>
                            ))}
                        </select>
                    </label>
                </div>
            </RetroModal>

        </>
    );
};


export const  VisitsModification = ({
    data,
    showVisitsModification,
    setShowVisitsModification,
    type,
}) => {
    console.log('editable data',JSON.stringify(data, null, 4));
    const {visitTypes, allCaregivers, allClients, setInitialVisits,shiftTemplates  } = useContext(ItemsContext);
    const [isStandalone, setIsStandalone] = useState(false);
    const [formData, setFormData] = useState({
        reason: '',
        visitId:'',
        service:'',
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
            visitId: data.visitCode || '',
            service: data.service || '',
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
        setIsStandalone(data?.type === 'Standalone' ? true: false)
    }, [data]);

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

            setFormData(prev => ({ ...prev, shift: value, startTime: start, endTime: end,visitShiftId: visitShiftTypeId }));
        } else {
            setFormData(prev => ({ ...prev, [name]: value }));
        }
    };

    const requestBody = {
        reasonForModification: formData.reason,
        service: formData.service,
        visitId: formData.visitId,
        startingTime: `${formData.date}T${formData.startTime}:00`,
        endingTime: `${formData.date}T${formData.endTime}:00`,
        clockInTime: `${formData.date}T${formData.startTime}:00`,
        clockOutTime: `${formData.date}T${formData.endTime}:00`,
        visitStatus:formData.caregiver && !isStandalone ? 'Scheduled' : isStandalone ? 'Standalone': 'Unassigned',
        visitType: {
            visitTypeId: formData.visitTypeId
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
        caregiver: formData.caregiver && !isStandalone ? {caregiverId: formData.caregiver}: null,
        client: {
            clientId: formData.client
        },
        aDLs: [],
        vitals: [],
        visitScheduleHistorys: [],
        visitAlerts: [],
        clockInQuestions: [],
        clockOutQuestions: [],
        visitShiftType: {
            visitShiftTypeId: formData.visitShiftId
        }
    }

    const [showPopup, setShowPopup] = useState(false);
    const [popupTitle, setPopupTitle] = useState('');
    const [popupMessage, setPopupMessage] = useState('');
    const handleSave = async () => {
        const visitId = data?.visitCode || data?.id;
        if (!visitId) return;
        setLoading(true)
        try {
            const response = await axios.put(
                `https://api.clockincare.com/Custom/Visit/${visitId}`,
                requestBody,
                {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem("token")}`,
                    },
                }
            );
            if(response){
                setShowVisitsModification(true);
                setShowPopup(true);
                setPopupTitle("Visit!");
                setPopupMessage("Visit was modified successfully!");
            }

        } catch (error) {
            setShowVisitsModification(false);
            setShowPopup(true);
            setPopupTitle("Visit!");
            setPopupMessage("Visit modification was  unsuccessfully!");
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            {showPopup && <ToastModal 
                title={popupTitle}
                message={popupMessage}
                onClose={() => setShowPopup(false)}
            />}
            <RetroModal open={showVisitsModification} onClose={() => setShowVisitsModification(false)} onSave={handleSave} title="Modify Visit">
                {/* Toggle Standalone */}
                <div className="flex items-center justify-between w-full border px-3 py-4">
                    <span className={`text-sm font-medium transition-colors duration-300 ${isStandalone ? "text-slate-900" : "text-slate-500"}`}>
                        Standalone
                    </span>
                    <div
                        onClick={() => setIsStandalone(!isStandalone)}
                        className={`relative w-12 h-6 cursor-pointer border border-gray-600 flex items-center rounded-full transition-all duration-300 ${isStandalone ? "bg-slate-700" : "bg-slate-400"}`}>
                        <div
                            className={`absolute top-[1px] left-[1px] w-5 h-5 bg-gray-200 rounded-full shadow-sm transform transition-all duration-300 ${isStandalone ? "translate-x-[24px]" : "translate-x-0"}`}></div>
                    </div>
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
                            className="retro-input w-full" >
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
                            className="retro-input w-full" />
                    </label>
                    <label>
                        <div className="mb-1 font-semibold">Shift Type</div>
                        <select
                            name="shift"
                            value={formData.shift}
                            onChange={handleChange}
                            className="retro-input w-full">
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
                                className="retro-input w-full" />
                        </label>
                        <label className="w-1/2">
                            <div className="mb-1 font-semibold">End Time</div>
                            <input
                                type="time"
                                name="endTime"
                                value={formData.endTime}
                                onChange={handleChange}
                                className="retro-input w-full" />
                        </label>
                    </div>

                    {type !== 'caregivers' && !isStandalone && <label>
                        <div className="mb-1 font-semibold">Caregiver</div>
                        <select
                            name="caregiver"
                            value={formData.caregiver}
                            onChange={handleChange}
                            className="retro-input w-full">
                            <option value=""></option>
                            {Array.isArray(allCaregivers) && allCaregivers.map((item, index) => (
                                <option value={item.caregiverId} key={index}>{item.name}</option>
                            ))}
                        </select>
                    </label>}

                    {isStandalone &&<label>
                        <div className="mb-1 font-semibold">Standalone Description</div>
                        <textarea className='retro-input w-full'></textarea>
                    </label>}

                    {type !== 'clients' && <label>
                        <div className="mb-1 font-semibold">Client</div>
                        <select
                            name="client"
                            value={formData.client}
                            onChange={handleChange}
                            className="retro-input w-full">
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
                            className="retro-input w-full" />
                    </label>

                    <label>
                        <div className="mb-1 font-semibold">Millage</div>
                        <input
                            type="number"
                            step="0.1"
                            name="millage"
                            value={formData.millage}
                            onChange={handleChange}
                            className="retro-input w-full" />
                    </label>

                    <label>
                        <div className="mb-1 font-semibold">Visit Duration</div>
                        <input
                            type="text"
                            name="visitDuration"
                            value={formData.visitDuration}
                            readOnly
                            className="retro-input w-full" />
                    </label>

                    <label>
                        <div className="mb-1 font-semibold">Travel Duration</div>
                        <input
                            type="text"
                            name="travelDuration"
                            value={formData.travelDuration}
                            onChange={handleChange}
                            className="retro-input w-full" />
                    </label>

                    <label>
                        <div className="mb-1 font-semibold">Visit Type</div>
                        <select
                            name="type"
                            value={formData.visitTypeId}
                            onChange={handleChange}
                            className="retro-input w-full">
                            {(visitTypes || []).map((item, index) => (
                                <option value={item.visitTypeId} key={index}>{item.label}</option>
                            ))}
                        </select>
                    </label>
                </div>

            </RetroModal>
        </>
    
    );
}
