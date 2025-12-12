import { useContext, useEffect, useRef, useState } from 'react';
import ClearIcon from '@mui/icons-material/Clear';
import axios from 'axios';
import "react-toastify/dist/ReactToastify.css";
import { getGlobalCaregivers, getGlobalClients, getGlobalShifts, getGlobalVisitTypes,} from '../../api/FetchContextApi';
import { RepeatOneSharp } from '@mui/icons-material';
import { ToastModal } from '../../components/ToastModal';
import { RetroLargeModal, RetroModal } from '../../components/RetroModal';
import { User, Car, Clock } from "lucide-react";
import { ConfirmationModal } from '../../components/ConfirmationModal';
import { format, addDays } from 'date-fns';
import { useParams } from 'react-router-dom';

const reasonsForModification = [
    'Patient condition change',
    'Caregiver availability',
    'New medications/treatments',
    'Patient relocation',
    'Caregiver/family feedback',
];


export const OpenVisits = ({ showOpenVisits, setShowOpenVisits, type}) => {
    const [showPopup, setShowPopup] = useState(false);
    const [showPopupTitle, setShowPopupTiltle] = useState("");
    const [showPopupMessage, setShowPopupMessage] = useState("");
    const {clientId} = useParams();

    const visitTypes = getGlobalVisitTypes();
    const allCaregivers = getGlobalCaregivers();
    const allClients = getGlobalClients();
    const shiftTemplates = getGlobalShifts();

    const [isStandalone, setIsStandalone] = useState(false);
    const today = new Date().toISOString().split('T')[0];
    const [services, setServices] = useState([]);
    const [formData, setFormData] = useState({
        reason: '',
        date: today,
        shift: '',
        startTime: '',
        endTime: '',
        client: type === 'clients' ? clientId : '',
        caregiver: type === 'caregivers' ? clientId : '',
        service: '',
        visitShiftTypeId:'',
        visitTypeId:'',
        inheritAdls: true,
        isPayable: true,
        isBillable: true,
    });

    const requestBody = {
        reasonForModification: formData.reason || null,
        VService: {
            VServiceId: formData.service || null
        },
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
        isBilled: formData.isBillable,
        isPaid: formData.isPayable,
        ratePerHour: null,
        travelTimeInMinutes: null,
        carePlan: null,
        caregiver: formData.caregiver 
            ? { caregiverId: formData.caregiver } 
            : null,
        client: { clientId: formData.client || null },
        aDLs: formData.inheritAdls,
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
        const { name, value, type, checked } = e.target;
        if (type === "checkbox") {
            setFormData(prev => ({ ...prev, [name]: checked }));
            return;
        }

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
    const handleSave = async () => {
        setLoading(true);
        try {
            console.log('Request Body:', JSON.stringify(requestBody, null, 4));
            const response = await axios.post('https://api.clockincare.com/Custom/Visit',requestBody,
                {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem('token')}`
                    }
                }
            );

            if (response) {
                setShowPopup(true);
                setShowPopupTiltle('Visit');
                setShowPopupMessage('Visit Successfully created!');
                setShowOpenVisits(false);
            }
        } catch (error) {
            setShowPopup(true);
            setShowPopupTiltle('Visit');
            setShowPopupMessage('Unable to create Visit at the monent!');
        } finally {
            setLoading(false);
            setShowOpenVisits(false);
        }
    };

    const handleFetch = async () => {
        try {
            setLoading(true);
            const response = await axios.get(
                "https://api.clockincare.com/VService/Size1/list",
                {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem("token")}`,
                    },
                }
            );

            console.log("response:", JSON.stringify(response.data, null, 4));

            if (response?.data) {
                const formattedServices = response.data.map((item) => ({
                    id: item.vserviceId, 
                    type: item.type,
                    price: item.price,
                    overtime: item.overtime,
                    hours: item.hours,
                    createdDate: item.createdDate,
                    lastModifiedDate: item.lastModifiedDate,
                    createdBy: item.createdBy,
                    lastModifiedBy: item.lastModifiedBy,
                }));

                setServices(formattedServices);
            }
        } catch (error) {
            console.error("Error fetching services:", error);
        } finally {
            setLoading(false);
        }
    };
    useEffect(() => {
        handleFetch();
    },[showPopup])


    return (
        <>
            {showPopup &&<ToastModal 
                title={showPopupTitle}
                message={showPopupMessage}
                
                onClose={() => setShowPopup(false)}
            />}
            <RetroModal open={showOpenVisits} onClose={() => setShowOpenVisits(false)} onSave={handleSave} title={`Create Reguler Visit`} loading={loading} >
                
                <div className='p-4 flex flex-col gap-4 text-[14px]'>
                    {!isStandalone &&<label>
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
                    </label>}

                    <label>
                        <div className="mb-1 font-semibold">Visit Date<span className='text-red-600'>*</span></div>
                        <input
                            type="date"
                            name="date"
                            value={formData.date}
                            onChange={handleChange}
                            className="retro-input w-full" />
                    </label>
                    <label>
                        <div className="mb-1 font-semibold">Shift Type<span className='text-red-600'>*</span></div>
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
                            <div className="mb-1 font-semibold">Shift Start Time<span className='text-red-600'>*</span></div>
                            <input
                                type="time"
                                name="startTime"
                                value={formData.startTime}
                                onChange={handleChange}
                                className="retro-input w-full" />
                        </label>
                        <label className="w-1/2">
                            <div className="mb-1 font-semibold">Shift End Time<span className='text-red-600'>*</span></div>
                            <input
                                type="time"
                                name="endTime"
                                value={formData.endTime}
                                onChange={handleChange}
                                className="retro-input w-full" />
                        </label>
                    </div>

                    <label>
                        <div className="mb-1 font-semibold">Client to attend to <span className='text-red-600'>*</span></div>
                        <select
                            name="client"
                            value={formData.client}
                            disabled={type === 'clients'}
                            onChange={handleChange}
                            className="retro-input w-full">
                                <option value="">Select client</option>
                            {Array.isArray(allClients) && allClients.length > 0 && allClients.map((item, index) => (<option value={item.clientId} key={index}>{item.name}</option>))}
                        </select>
                    </label>

                    <label>
                        <div className="mb-1 font-semibold">Caregiver Name</div>
                        <select
                            name="caregiver"
                            value={formData.caregiver}
                            onChange={handleChange}
                            disabled={type === 'caregivers'}
                            className="retro-input w-full">
                            <option value="">Select a cargiver</option>
                            {Array.isArray(allCaregivers) && allCaregivers.length > 0 && allCaregivers.map((item, index) => (<option value={item.caregiverId} key={index}>{item.name}</option>))}
                        </select>
                    </label>

                    <label>
                        <div className="mb-1 font-semibold">Service to be offered<span className='text-red-600'>*</span></div>
                        <select
                            name="service"
                            value={formData.service}
                            onChange={handleChange}
                            className="retro-input w-full">
                            <option value="">Select a service</option>
                            {services.map((item, index) => (
                                <option key={index} value={item.id}>{item.type}</option>
                            ))}
                        </select>
                    </label>
                    <label>
                        <div className="mb-1 font-semibold">Visit Type<span className='text-red-600'>*</span></div>
                        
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
                    <div className='flex flex-row items-center gap-5'>
                        <label className='flex flex-row items-center gap-2'>
                            <div className="font-semibold">Do Not Bill</div>
                            <input type="checkbox" className='w-4 h-4' checked={formData.isBilled} name="isBillable" onChange={handleChange} />
                        </label>
                        <label className='flex flex-row items-center gap-2'>
                            <div className="font-semibold">Don Not Pay</div>
                            <input type="checkbox" className='w-4 h-4' checked={formData.isPaid} name="isPayable" onChange={handleChange} />
                        </label>
                        <label className='flex flex-row items-center gap-2'>
                            <div className="font-semibold">Inherit Adls</div>
                            <input type="checkbox" className='w-4 h-4' checked={formData.inheritAdls} name="inheritAdls" onChange={handleChange} />
                        </label>
                    </div>
                </div>
            </RetroModal>

        </>
    );
};

export const StandaloneVisitModal = ({ showStandAlone, setShowStandAlone, type }) => {
    const shiftTemplates = getGlobalShifts();
    const today = new Date().toISOString().split("T")[0];
    const visitTypes = getGlobalVisitTypes();
    const allClients = getGlobalClients();
    const {clientId} = useParams();

    const [showPopup, setShowPopup] = useState(false);
    const [showPopupTitle, setShowPopupTiltle] = useState("");
    const [showPopupMessage, setShowPopupMessage] = useState("");
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        title: "",
        client:type === 'clients' ? clientId : '',
        visitType: "",
        date: today,
        shift: "",
        startTime: "",
        endTime: "",
        visitShiftTypeId: "",
        location: "",
        participants: "",
        notes: "",
        repeat: false,
        repeatFrom: today,
        repeatTo: today,
        reminderType: "Notification",
        reminderMinutes: 60,
    });

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;

        // Auto-fill shift times
        if (name === "shift") {
            const selectedShift = shiftTemplates?.find((s) => s.code === value);

            let start = "";
            let end = "";
            let visitShiftTypeId = "";

            if (selectedShift) {
                start = selectedShift.start;
                end = selectedShift.end;
                visitShiftTypeId = selectedShift.visitShiftTypeId;
            }

            setFormData((prev) => ({
                ...prev,
                shift: value,
                startTime: start,
                endTime: end,
                visitShiftTypeId,
            }));
            return;
        }

        setFormData((prev) => ({
            ...prev,
            [name]: type === "checkbox" ? checked : value,
        }));
    };

    // Save Handler
    const handleSaveClick = async () => {

        if(formData.title === '' || formData.client === '' || formData.visitType === '' || formData.date === '' || formData.shift === '' || formData.startTime === '' || formData.endTime === ''){
            setShowPopup(true);
            setShowPopupTiltle('Visit');
            setShowPopupMessage('Ensure all the required field are not blank!');
            return;
        }
        try{
            setLoading(true);
            const start = new Date(formData.repeatFrom);
            const end = new Date(formData.repeatTo);
            const requestBodies = [];
            for (let current = start; current <= end; current = addDays(current, 1)) {
                const dateStr = format(current, 'yyyy-MM-dd');
                const endDateObj = new Date(current);
                if (formData.shift === 'NOC') {
                    endDateObj.setDate(endDateObj.getDate() + 1);
                }

                requestBodies.push({
                    title: formData.title,
                    visitType: {
                        visitTypeId:formData.visitType
                    },
                    visitDate: dateStr,
                    visitStatus:'Standalone',
                    startingTime: `${dateStr}T${formData.startTime}:00`,
                    endingTime: `${format(endDateObj, 'yyyy-MM-dd')}T${formData.endTime}:00`,
                    location: formData.location,
                    participants: formData.participants,
                    notes: formData.notes,
                    visitShiftType: {
                        visitShiftTypeId:formData.visitShiftTypeId
                    },
                    client: {
                        clientId: formData.client 
                    },
                    reminderType: formData.reminderType,
                    reminderMinutes: formData.reminderMinutes,
                });
            }

            const response = await axios.post(
                `https://api.clockincare.com/Custom/Visit/addAll`,
                requestBodies,
                {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem('token')}`,
                    },
                },
            );

            if (response) {
                setShowPopup(true);
                setShowPopupTiltle('Visit');
                setShowPopupMessage('Visit Successfully created!');
                setShowStandAlone(false);
            }
        }catch(error){
            console.log(error);
            setShowPopup(true);
            setShowPopupTiltle('Visit');
            setShowPopupMessage('Unable to create Visit at the monent!');
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            {showPopup &&<ToastModal 
                title={showPopupTitle}
                message={showPopupMessage}
                onClose={() => setShowPopup(false)}
            />}
            <RetroModal
                open={showStandAlone}
                onClose={() => setShowStandAlone(false)}
                onSave={handleSaveClick}
                title="Create On-shift Visit"
                loading={loading}
                large={true}>
                <div className="p-4 flex flex-col gap-4 text-[14px]">
                    {/* Title */}
                    <label>
                        <div className="mb-1 font-semibold">Title<span className="text-red-600">*</span></div>
                        <input
                            type="text"
                            name="title"
                            value={formData.title}
                            onChange={handleChange}
                            className="retro-input w-full"
                            placeholder="Visit title"
                        />
                    </label>
                    {/* client name */}
                    <label>
                        <div className="mb-1 font-semibold">Client Name <span className='text-red-600'>*</span></div>
                        <select
                            name="client"
                            value={formData.client}
                            onChange={handleChange}
                            disabled={type === 'clients'}
                            className="retro-input w-full">
                                <option value="">Select client</option>
                            {Array.isArray(allClients) && allClients.length > 0 && allClients.map((item, index) => (<option value={item.clientId} key={index}>{item.name}</option>))}
                        </select>
                    </label>
                    {/* Visit Type */}
                    <label>
                        <div className="mb-1 font-semibold">Visit Type<span className="text-red-600">*</span></div>
                        <select
                            name="visitType"
                            value={formData.visitType}
                            onChange={handleChange}
                            className="retro-input w-full">
                            <option value="" selected>select</option>
                            {(visitTypes || []).map((item, index) => (
                                <option key={index} value={item.visitTypeId}>{item.label}</option>
                            ))}
                        </select>
                    </label>
                    {/* Date */}
                    <label>
                        <div className="mb-1 font-semibold">Date<span className="text-red-600">*</span></div>
                        <input
                            type="date"
                            name="date"
                            value={formData.date}
                            onChange={handleChange}
                            className="retro-input w-full"/>
                    </label>

                    {/* Shift Type */}
                    <label>
                        <div className="mb-1 font-semibold">Shift Type<span className="text-red-600">*</span></div>
                        <select
                            name="shift"
                            value={formData.shift}
                            onChange={handleChange}
                            className="retro-input w-full">
                            <option value="">Select shift</option>
                            {shiftTemplates?.map((item, index) => (
                                <option key={index} value={item.code}>
                                    {item.code} ({item.start}-{item.end})
                                </option>
                            ))}
                        </select>
                    </label>

                    {/* Start/End Time */}
                    <div className="flex gap-2">
                        <label className="w-1/2">
                            <div className="mb-1 font-semibold">Start Time<span className="text-red-600">*</span></div>
                            <input
                                type="time"
                                name="startTime"
                                value={formData.startTime}
                                onChange={handleChange}
                                className="retro-input w-full"/>
                        </label>

                        <label className="w-1/2">
                            <div className="mb-1 font-semibold">End Time<span className="text-red-600">*</span></div>
                            <input
                                type="time"
                                name="endTime"
                                value={formData.endTime}
                                onChange={handleChange}
                                className="retro-input w-full"/>
                        </label>
                    </div>

                    {/* Location */}
                    <label>
                        <div className="mb-1 font-semibold">Location</div>
                        <input
                            type="text"
                            name="location"
                            value={formData.location}
                            onChange={handleChange}
                            className="retro-input w-full"
                            placeholder="e.g., Clinic, Patient home, Telehealth"/>
                    </label>

                    {/* Participants */}
                    <label>
                        <div className="mb-1 font-semibold">Participants (optional)</div>
                        <textarea
                            name="participants"
                            value={formData.participants}
                            onChange={handleChange}
                            className="retro-input w-full"
                            placeholder="e.g., Therapist, RN, Daughter, Case Manager"/>
                    </label>

                    {/* Notes */}
                    <label>
                        <div className="mb-1 font-semibold">Notes</div>
                        <textarea
                            name="notes"
                            value={formData.notes}
                            onChange={handleChange}
                            className="retro-input w-full"
                            placeholder="Add visit purpose, prep notes, follow-up items..."/>
                    </label>

                    {/* Repeat */}
                    <label className="flex items-center gap-2">
                        <input
                            type="checkbox"
                            name="repeat"
                            checked={formData.repeat}
                            onChange={handleChange}
                            className="w-4 h-4"/>
                        <div className="font-semibold">Repeat</div>
                    </label>

                    {formData.repeat && (
                        <div className="flex flex-col gap-4">
                            <label>
                                <div className="mb-1 font-semibold">Repeat From</div>
                                <input
                                    type="date"
                                    name="repeatFrom"
                                    value={formData.repeatFrom}
                                    onChange={handleChange}
                                    className="retro-input w-full"/>
                            </label>
                            <label>
                                <div className="mb-1 font-semibold">Repeat To</div>
                                <input
                                    type="date"
                                    name="repeatTo"
                                    value={formData.repeatTo}
                                    onChange={handleChange}
                                    className="retro-input w-full"/>
                            </label>
                        </div>
                    )}

                    {/* Reminders */}
                    <div className='grid grid-cols-2 gap-3'>
                        <div className="flex flex-col">
                            <div className="mb-1 font-semibold">Reminders</div>
                            <select
                                name="reminderType"
                                value={formData.reminderType}
                                onChange={handleChange}
                                className="retro-input w-full">
                                <option value="Notification">Notification</option>
                                <option value="SMS">EMAIL</option>
                            </select>
                        </div>
                        <div className="flex flex-col">
                            <div className="mb-1 font-semibold">Time before reminders</div>
                            <input
                                type="number"
                                name="reminderMinutes"
                                value={formData.reminderMinutes}
                                onChange={handleChange}
                                className="retro-input w-full"
                                placeholder="Minutes before"/>
                        </div>
                    </div>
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

    const visitTypes = getGlobalVisitTypes();
    const allCaregivers = getGlobalCaregivers();
    const allClients = getGlobalClients();
    const shiftTemplates = getGlobalShifts()
    const [isStandalone, setIsStandalone] = useState(false);
    const [formData, setFormData] = useState({
        reason: '',
        visitId:'',
        service:'',
        date: null,
        shift: {},
        startTime: '',
        endTime: '',
        clockInTime:'',
        clockOutTime:'',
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
            clockInTime: formatTime(data.clockInTime),
            clockOutTime: formatTime(data.clockOutTime),
            client: data?.clientId || '',
            caregiver: data?.caregiverId || '',
            careType: data?.type || '',
            millage: data?.totalMillage?.toString() || '',
            visitDuration: data?.visitDuration || '',
            travelDuration: data?.travelTimeInMinutes || '',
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
        VService: {
            VServiceId: formData.service || null
        },
        visitId: formData.visitId,
        startingTime: `${formData.date}T${formData.startTime}:00`,
        endingTime: `${formData.date}T${formData.endTime}:00`,
        clockInTime: formData.clockInTime ?`${formData.date}T${formData.clockInTime}:00`:null,
        clockOutTime: formData.clockOutTime ?`${formData.date}T${formData.clockOutTime}:00`:null,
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
        console.log('Modification body',
            JSON.stringify(requestBody, null, 4)
        )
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
                setShowVisitsModification(false);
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
            <RetroModal open={showVisitsModification} onClose={() => setShowVisitsModification(false)} onSave={handleSave} title={`Modify ${isStandalone ? 'Standalone': 'Reguler'} Visit`} loading={loading}>
                <div className='p-4 flex flex-col gap-4 text-[14px]'>
                    {/* FORM INPUTS */}
                    {!isStandalone && <label>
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
                    </label>}

                    <label>
                        <div className="mb-1 font-semibold">Visit Date<span className='text-red-600'>*</span></div>
                        <input
                            type="date"
                            name="date"
                            value={formData.date}
                            onChange={handleChange}
                            className="retro-input w-full" />
                    </label>
                    <label>
                        <div className="mb-1 font-semibold">Shift Type<span className='text-red-600'>*</span></div>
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
                            <div className="mb-1 font-semibold">Shift Start Time<span className='text-red-600'>*</span></div>
                            <input
                                type="time"
                                name="startTime"
                                value={formData.startTime}
                                onChange={handleChange}
                                className="retro-input w-full" />
                        </label>
                        <label className="w-1/2">
                            <div className="mb-1 font-semibold">Shift End Time<span className='text-red-600'>*</span></div>
                            <input
                                type="time"
                                name="endTime"
                                value={formData.endTime}
                                onChange={handleChange}
                                className="retro-input w-full" />
                        </label>
                    </div>

                    {type !== 'caregivers'  && <label>
                        <div className="mb-1 font-semibold">Caregiver</div>
                        <select
                            name="caregiver"
                            value={formData.caregiver}
                            onChange={handleChange}
                            className="retro-input w-full">
                            <option value="">None</option>
                            {Array.isArray(allCaregivers) && allCaregivers.map((item, index) => (
                                <option value={item.caregiverId} key={index}>{item.name}</option>
                            ))}
                        </select>
                    </label>}

                    {type !== 'clients' && <label>
                        <div className="mb-1 font-semibold">Client to attend to<span className='text-red-600'>*</span></div>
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

                    {!isStandalone && <label>
                        <div className="mb-1 font-semibold">Millage</div>
                        <input
                            type="number"
                            step="0.1"
                            name="millage"
                            value={formData.millage}
                            onChange={handleChange}
                            className="retro-input w-full" />
                    </label>}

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
                        <div className="mb-1 font-semibold">Visit Type<span className='text-red-600'>*</span></div>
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

export const StandaloneModification = ({ data, open, onClose }) => {
    const visitTypes = getGlobalVisitTypes();
    const allClients = getGlobalClients();
    const shiftTemplates = getGlobalShifts();

    const [loading, setLoading] = useState(false);
    const [showPopup, setShowPopup] = useState(false);
    const [popupTitle, setPopupTitle] = useState("");
    const [popupMessage, setPopupMessage] = useState("");

    const [formData, setFormData] = useState({
        visitId: "",
        title: "",
        client: "",
        visitTypeId: "",
        date: "",
        shift: "",
        visitShiftId: "",
        startTime: "",
        endTime: "",
        location: "",
        participants: "",
        notes: ""
    });

    const formatTime = (timeString) => {
        if (!timeString) return "";
        const str = String(timeString);
        if (str.includes("T")) return str.split("T")[1].slice(0, 5);
        if (/^\d{2}:\d{2}/.test(str)) return str.slice(0, 5);
        return "";
    };

    useEffect(() => {
        if (!data) return;

        setFormData({
            visitId: data.visitCode,
            title: data.title || "",
            client: data.clientId || "",
            visitTypeId: data?.visitType?.visitTypeId,
            date: data.date || "",
            shift: data?.shiftType?.code,
            visitShiftId: data?.shiftType?.visitShiftTypeId,
            startTime: formatTime(data.startingTime),
            endTime: formatTime(data.endingTime),
            location: data.location || "",
            participants: data.participants || "",
            notes: data.notes || ""
        });
    }, [data]);

    const handleChange = (e) => {
        const { name, value } = e.target;

        if (name === "shift") {
            const selectedShift = shiftTemplates.find((s) => s.code === value);
            let start = "";
            let end = "";
            let visitShiftTypeId = "";

            if (selectedShift) {
                start = selectedShift.start;
                end = selectedShift.end;
                visitShiftTypeId = selectedShift.visitShiftTypeId;
            }

            setFormData((prev) => ({
                ...prev,
                shift: value,
                startTime: start,
                endTime: end,
                visitShiftId: visitShiftTypeId
            }));
        } else {
            setFormData((prev) => ({ ...prev, [name]: value }));
        }
    };

    const requestBody = {
        title: formData.title,
        visitId: formData.visitId,
        visitDate: formData.date,
        startingTime: `${formData.date}T${formData.startTime}:00`,
        endingTime: `${formData.date}T${formData.endTime}:00`,
        location: formData.location,
        participants: formData.participants,
        notes: formData.notes,
        client: { clientId: formData.client },
        visitType: { visitTypeId: formData.visitTypeId },
        visitShiftType: { visitShiftTypeId: formData.visitShiftId },
        visitStatus: "Standalone"
    };

    const handleSave = async () => {
        if (!formData.visitId) return;

        setLoading(true);
        try {
            const response = await axios.put(
                `https://api.clockincare.com/Custom/Visit/${formData.visitId}`,
                requestBody,
                {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem("token")}`
                    }
                }
            );

            if (response) {
                setPopupTitle("Standalone Visit");
                setPopupMessage("Visit updated successfully!");
                setShowPopup(true);
                onClose();
            }
        } catch (error) {
            setPopupTitle("Standalone Visit");
            setPopupMessage("Failed to update visit!");
            setShowPopup(true);
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            {showPopup && (
                <ToastModal
                    title={popupTitle}
                    message={popupMessage}
                    onClose={() => setShowPopup(false)}
                />
            )}

            <RetroModal
                open={open}
                onClose={onClose}
                onSave={handleSave}
                title="Modify Standalone Visit"
                loading={loading}
            >
                <div className="p-4 flex flex-col gap-4 text-[14px]">

                    <label>
                        <div className="mb-1 font-semibold">Title</div>
                        <input
                            type="text"
                            name="title"
                            value={formData.title}
                            onChange={handleChange}
                            className="retro-input w-full"
                        />
                    </label>

                    <label>
                        <div className="mb-1 font-semibold">Client</div>
                        <select
                            name="client"
                            value={formData.client}
                            onChange={handleChange}
                            className="retro-input w-full"
                        >
                            {allClients?.map((c) => (
                                <option key={c.clientId} value={c.clientId}>
                                    {c.name}
                                </option>
                            ))}
                        </select>
                    </label>

                    <label>
                        <div className="mb-1 font-semibold">Visit Type</div>
                        <select
                            name="visitTypeId"
                            value={formData.visitTypeId}
                            onChange={handleChange}
                            className="retro-input w-full"
                        >
                            {(visitTypes || []).map((t) => (
                                <option key={t.visitTypeId} value={t.visitTypeId}>
                                    {t.label}
                                </option>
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
                            className="retro-input w-full"
                        />
                    </label>

                    <label>
                        <div className="mb-1 font-semibold">Shift</div>
                        <select
                            name="shift"
                            value={formData.shift}
                            onChange={handleChange}
                            className="retro-input w-full"
                        >
                            {shiftTemplates?.map((s) => (
                                <option key={s.code} value={s.code}>
                                    {s.code} ({s.start} - {s.end})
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
                                className="retro-input w-full"
                            />
                        </label>
                        <label className="w-1/2">
                            <div className="mb-1 font-semibold">End Time</div>
                            <input
                                type="time"
                                name="endTime"
                                value={formData.endTime}
                                onChange={handleChange}
                                className="retro-input w-full"
                            />
                        </label>
                    </div>

                    <label>
                        <div className="mb-1 font-semibold">Location</div>
                        <input
                            type="text"
                            name="location"
                            value={formData.location}
                            onChange={handleChange}
                            className="retro-input w-full"
                        />
                    </label>

                    <label>
                        <div className="mb-1 font-semibold">Participants</div>
                        <textarea
                            name="participants"
                            value={formData.participants}
                            onChange={handleChange}
                            className="retro-input w-full"
                        />
                    </label>

                    <label>
                        <div className="mb-1 font-semibold">Notes</div>
                        <textarea
                            name="notes"
                            value={formData.notes}
                            onChange={handleChange}
                            className="retro-input w-full"
                        />
                    </label>
                </div>
            </RetroModal>
        </>
    );
};


export const StandaloneDetailsModal = ({ data, standAloneDetails, setStandAloneDetails }) => {
    const [showPopup, setShowPopup] = useState(false);
    const [popupMessage, setPopupMessage] = useState("");
    const [loading, setLoading] = useState(false);

    const statusStyle = {
        backgroundColor: "#7c3aed",
        color: "white",
        padding: "4px 10px",
        borderRadius: "4px",
        fontSize: "12px",
        fontWeight: 600,
    };

    const handleVerifyCompleted = async (status) => {
        setLoading(true);
        try {
            const requestBody = { visitStatus: status };
            const visit_Id = data?.visitCode;
            if (!visit_Id) return;

            const response = await axios.patch(
                `https://api.clockincare.com/Custom/Visit/${visit_Id}`,
                requestBody,
                {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem("token")}`,
                    },
                }
            );
            if(response){
                setPopupMessage(`Visit marked as ${status}!`);
                setShowPopup(true);
                setStandAloneDetails(false);
            }
        } catch (error) {
            console.log(error);
            setPopupMessage(`Unable to mark visit as ${status}!`);
            setShowPopup(true);
        } finally{
            setLoading(false)
        }
    };

    const safeLabel = (obj) => obj?.label || "N/A";

    return (
        <>
            {showPopup && (
                <ToastModal
                    title="Status Update"
                    message={popupMessage}
                    onClose={() => setShowPopup(false)}
                />
            )}

            <RetroLargeModal
                open={standAloneDetails}
                onClose={() => setStandAloneDetails(false)}
                loading={loading}
                title="on-shift Visit Details">
                <div className="p-5 text-sm space-y-6 print-modal">

                    {/* STATUS TAG */}
                    <div className="flex justify-end mb-4">
                        <span style={statusStyle}>{data?.status === 'Standalone' ? 'On-shift' : "N/A"}</span>
                    </div>

                    {/* GRID SECTION */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-sm">
                        <InfoCard label="Title" value={data?.title || "N/A"} />
                        <InfoCard label="Visit Type" value={safeLabel(data?.visitType)} />
                        <InfoCard label="Date" value={data?.date || "N/A"} />
                        <InfoCard label="Time" value={data?.time || "N/A"} />
                        <InfoCard 
                            label="Shift" 
                            value={`${safeLabel(data?.shiftType)} (${data?.shiftType?.start || "N/A"} → ${data?.shiftType?.end || "N/A"})`} 
                        />
                        <InfoCard label="Location" value={data?.location || "N/A"} />
                        <InfoCard label="Client" value={data?.client || "N/A"} />
                    </div>

                    {/* PARTICIPANTS */}
                    <div className="border table-background-color p-4">
                        <h3 className="text-sm font-semibold mb-2">Participants</h3>
                        <p>{data?.participants || "N/A"}</p>
                    </div>

                    {/* NOTES */}
                    <div className="border table-background-color p-4">
                        <h3 className="text-sm font-semibold mb-2">Notes</h3>
                        <p className="whitespace-pre-wrap text-gray-700">{data?.notes || data?.visitNotes || "No notes recorded."}</p>
                    </div>

                    {/* REMINDERS */}
                    <div className="border table-background-color p-4">
                        <h3 className="text-sm font-semibold mb-2">Reminders</h3>
                        <p>{data?.reminderType ? `${data.reminderType} — ${data.reminderMinutes || 0} min before` : "None"}</p>
                    </div>

                    {/* ACTION BUTTONS */}
                    <div className="flex justify-end gap-3 border-t pt-5">
                        <button
                            className="retro-btn bg-green-600 hover:bg-green-700"
                            onClick={() => handleVerifyCompleted("Completed")}>
                            Mark as Complete
                        </button>

                        <button
                            className="retro-btn bg-blue-600 hover:bg-blue-700"
                            onClick={() => handleVerifyCompleted("Verified")}>
                            Verify
                        </button>
                    </div>
                </div>
            </RetroLargeModal>
        </>
    );
};


export const VisitDetailsModal = ({data,verifyModalType,showVisitDetails,setShowVisitDetails, colors,defaultColors }) => {
    const visitTypes = getGlobalVisitTypes();
    const allCaregivers = getGlobalCaregivers();
    const allClients = getGlobalClients();
    const [showResolveOptions, setShowResolveOptions] = useState(false);
    const [checkedItems, setCheckedItems] = useState([]);
    const [description, setDescription] = useState(""); 
    const [descriptionsMap, setDescriptionsMap] = useState({}); 
    const [showPopup, setShowPopup] = useState(false);
    const [showPopupTitle, setShowPopupTiltle] = useState("");
    const [showPopupMessage, setShowPopupMessage] = useState("");
    const [isTyping, setIsTyping] = useState(false);

    const resolveRef = useRef(null);

    useEffect(() => {
        if (showResolveOptions && resolveRef.current) {
            resolveRef.current.scrollIntoView({ behavior: "smooth" });
        }
    }, [showResolveOptions]);

    const statusConfig = {
        Unassigned: {
            style: { backgroundColor: colors ? colors.unassigned :defaultColors.unassigned},
        },
        Verified: {
            style: { backgroundColor: colors ? colors.verified :defaultColors.verified },
        },
        Completed: {
            style: { backgroundColor: colors ? colors.completed :defaultColors.completed },
        },
        Scheduled: {
            style: { backgroundColor: colors ? colors.scheduled :defaultColors.scheduled },
        },
        Standalone: {
            style: { backgroundColor: colors ? colors.standalone :defaultColors.standalone, textColor:'white' },
        },
        Inprogress: {
            style: { backgroundColor: colors ? colors.inProgress :defaultColors.inProgress },
        },
        Missed: {
            style: { backgroundColor: colors ? colors.missed :defaultColors.missed },
        },
        Requested: {
            style: { backgroundColor: colors ? colors.requested :defaultColors.requested },
        },
    };

    const cfg = statusConfig[data?.status] || statusConfig.Unassigned;

    // Toggle a checkbox in the Resolve options
    const toggleCheckbox = (item) => {
        setCheckedItems((prev) =>
            prev.includes(item) ? prev.filter((i) => i !== item) : [...prev, item]
        );
    };

    useEffect(() => {
        // when no checked items, clear description and typing flag
        if (checkedItems.length === 0) {
            setDescription("");
            setIsTyping(false);
        }
    }, [checkedItems]);

    const handleBottomDescriptionChange = (value) => {
        setDescription(value);
        setIsTyping(value.trim().length > 0);
        const newMap = { ...descriptionsMap };
        checkedItems.forEach((itm) => {
            newMap[itm] = value;
        });
        setDescriptionsMap(newMap);
    };

    const handleResolve = () => {
        if (!showResolveOptions) {
            setShowResolveOptions(true);
            return;
        }

        if (!isTyping) {
            setShowResolveOptions(false);
            setCheckedItems([]);
            setDescription("");
            setDescriptionsMap({});
            return;
        }
        const payload = {
            visitId: data?.visitCode,
            resolvedItems: checkedItems,
            descriptions: descriptionsMap, 
            resolvedAt: new Date().toISOString(),
        };

        // TODO: replace console.log with API call to persist resolution
        console.log("Resolve payload:", payload);

        setShowPopupTiltle("Resolution");
        setShowPopupMessage("Resolution saved successfully.");
        setShowPopup(true);
        setShowResolveOptions(false);
        setCheckedItems([]);
        setDescription("");
        setDescriptionsMap({});
        setIsTyping(false);
        setShowVisitDetails(false);
    };

    const getLabel = (list, key, id, labelKey = "name") =>
        list?.find((item) => item[key] === id)?.[labelKey] || "N/A";

    const displayValue = (value) => (value ? value : "N/A");

    const updateVisitStatus = async (newStatus) => {
        try {
            const visit_Id = data?.visitCode;
            if (!visit_Id) return;

            const requestBody = { visitStatus: newStatus };

            const response = await axios.patch(
                `https://api.clockincare.com/Custom/Visit/${visit_Id}`,
                requestBody,
                {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem("token")}`,
                    },
                }
            );

            if (response) {
                setShowPopup(true);
                setShowPopupMessage(`Visit marked as ${newStatus}!`);
                setShowPopupTiltle("Visit Status Updated");
                setShowVisitDetails(false);
            }
        } catch (error) {
            setShowPopup(true);
            setShowPopupMessage(
                "Unable to update visit status right now. Please try again later."
            );
            setShowPopupTiltle("Error");
            console.log("Error updating visit:", error);
        }
    };


    const handleVerify = async () => {
        try {
            const requestBody = { visitStatus: "Verified" };
            const visit_Id = data?.visitCode;
            if (!visit_Id) return;

            const response = await axios.patch(
                `https://api.clockincare.com/Custom/Visit/${visit_Id}`,
                requestBody,
                {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem("token")}`,
                    },
                }
            );

            if (response) {
                setShowPopup(true);
                setShowVisitDetails(false);
                setShowPopupMessage("Visit successfully Verified!");
                setShowPopupTiltle("Verification");
            }
        } catch (error) {
            setShowPopup(true);
            setShowPopupMessage(
                "Unable to verify the visit at the moment. Please try again later or contact the admin."
            );
            setShowPopupTiltle("Verification");
            console.log("Error verifying visit", error);
        }
    };

    const formatTime = (datetime) => {
        if (!datetime) return "N/A";
        const date = new Date(datetime);
        return date.toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
            hour12: false,
        });
    };

    const formatDateTime = (datetime) => {
        if (!datetime) return "N/A";
        const date = new Date(datetime);
        const formattedDate = date.toLocaleDateString([], {
            year: "numeric",
            month: "short",
            day: "2-digit",
        });
        const formattedTime = date.toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
            hour12: true,
        });
        return `${formattedDate} ${formattedTime}`;
    };

    const getTimelineData = () => {
        // determine which steps are completed
        const scheduledDone = !!data?.startingTime;
        const clockedInDone = !!data?.clockInTime;
        const clockedOutDone = !!data?.clockOutTime;
        const verifiedDone = data?.status === "Verified";

        // calculate duration if clocked in and out
        let durationDesc = "";
        if (clockedInDone && clockedOutDone) {
            const diffMs = new Date(data.clockOutTime) - new Date(data.clockInTime);
            const hours = Math.floor(diffMs / (1000 * 60 * 60));
            const mins = Math.floor((diffMs / (1000 * 60)) % 60);
            durationDesc = `Visit duration: ${hours > 0 ? `${hours}h ` : ""}${mins}m`;
        }

        // define mandatory steps
        const timelineSteps = [
            {
                key: "scheduled",
                title: "Scheduled",
                time: `${formatDateTime(data?.startingTime)} → ${formatDateTime(data?.endingTime)}`,
                desc: "Visit scheduled.",
                done: scheduledDone,
            },
            {
                key: "clockin",
                title: "Clocked In",
                time: formatDateTime(data?.clockInTime),
                desc: clockedInDone ? "Caregiver started the visit." : "Awaiting clock-in.",
                done: clockedInDone,
            },
            {
                key: "clockout",
                title: "Clocked Out",
                time: formatDateTime(data?.clockOutTime),
                desc: clockedOutDone
                    ? `Caregiver completed the visit. ${durationDesc}`
                    : "Awaiting clock-out.",
                done: clockedOutDone,
            },
            {
                key: "verified",
                title: "Verified",
                time: verifiedDone ? formatDateTime(data?.verifiedTime) : "Pending",
                desc: verifiedDone ? "Visit verified by admin." : "Awaiting verification.",
                done: verifiedDone,
            },
        ];
        // SPECIAL CASE: Standalone or Completed with NO clock-in/out
        const noClockInOut = !data?.clockInTime && !data?.clockOutTime;
        const isStandaloneOrCompleted = ["Standalone", "Completed", "Missed"].includes(data?.status);

        if (isStandaloneOrCompleted && noClockInOut) {
            return [
                {
                    key: "scheduled",
                    title: "Scheduled",
                    time: `${formatDateTime(data?.startingTime)} → ${formatDateTime(data?.endingTime)}`,
                    desc: "Visit was scheduled.",
                    done: true,
                },
                {
                    key: "completed_or_missed",
                    title: data?.status === "Missed" ? "Missed" : "Completed",
                    time: formatDateTime(data?.endingTime),
                    desc:
                        data?.status === "Missed"
                            ? "Visit was missed. No caregiver clock-in/out recorded."
                            : "Visit completed without a caregiver clock-in/out.",
                    done: true,
                    icon: data?.status === "Missed" ? "missed" : "check",
                },
                {
                    key: "verified",
                    title: "Verified",
                    time: data?.status === "Verified" ? formatDateTime(data?.verifiedTime) : "Pending",
                    desc:
                        data?.status === "Verified"
                            ? "Visit verified by admin."
                            : "Awaiting verification.",
                    done: data?.status === "Verified",
                },
            ];
        }

        // ---------------------------------------------------------
        // OPTIONAL STATUS INJECTION
        // ---------------------------------------------------------

        // Requested → before Clock In
        if (data?.status === "Requested") {
            const requestedStep = {
                key: "requested",
                title: "Requested",
                time: formatDateTime(data?.createdDate),
                desc: "Visit was requested and pending approval.",
                done: true,
                icon: "request",
            };

            const clockInIndex = timelineSteps.findIndex((s) => s.key === "clockin");
            if (clockInIndex > -1) {
                timelineSteps.splice(clockInIndex, 0, requestedStep);
            } else {
                timelineSteps.unshift(requestedStep);
            }
        }

        // In Progress → between Clock In and Clock Out
        if (data?.status === "Inprogress") {
            const now = new Date();
            const currentTime = formatDateTime(now);
            const inProgressStep = {
                key: "inprogress",
                title: "In Progress",
                time: currentTime,
                desc: "Caregiver is currently performing the visit.",
                done: false,
                icon: "progress",
            };

            const clockInIndex = timelineSteps.findIndex((s) => s.key === "clockin");
            if (clockInIndex > -1) {
                timelineSteps.splice(clockInIndex + 1, 0, inProgressStep);
            } else {
                timelineSteps.push(inProgressStep);
            }
        }

        // Missed → after Clock Out
        if (data?.status === "Missed") {
            const missedStep = {
                key: "missed",
                title: "Missed",
                time: formatDateTime(data?.missedTime || data?.endingTime),
                desc: "Visit was marked as missed. No clock-out recorded.",
                done: true,
                icon: "missed",
            };

            const clockOutIndex = timelineSteps.findIndex((s) => s.key === "clockout");
            if (clockOutIndex > -1) {
                timelineSteps.splice(clockOutIndex + 1, 0, missedStep);
            } else {
                timelineSteps.push(missedStep);
            }
        }

        return timelineSteps;
    };

    const handlePrint = () => window.print();

    const timeline = getTimelineData();

    const resolveOptions = ["Notes", "Expenses", "Mileage", "ADLs"];
    const modalRef = useRef();

    const noClockInOut = !data?.clockInTime && !data?.clockOutTime;
    const isStandaloneOrCompleted = ["Standalone", "Completed", "Missed"].includes(data?.status);
    return (
        <>
            {showPopup && (
                <ToastModal
                    title={showPopupTitle}
                    message={showPopupMessage}
                    onClose={() => setShowPopup(false)}/>
            )}

            <RetroLargeModal
                open={showVisitDetails}
                onClose={() => setShowVisitDetails(false)}
                onPrint={handlePrint}
                title="Visit Details">
                <div ref={modalRef} className="print-modal">      
                    {/* STATUS DISPLAY */}
                    <div className="flex justify-end mb-4">
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium text-white ring-1 ring-gray-300" style={cfg?.style}>
                            <span
                                className={`h-1.5 w-1.5 bg-amber-50 text-white rounded-full `}/>
                            {data?.status || "Pending"}
                        </span>
                    </div>

                    {/* MAIN DETAILS GRID */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-sm">
                        <InfoCard label="Date" value={displayValue(data?.date)} />
                        <InfoCard label="Shift" value={displayValue(data?.shiftType?.code)} />
                        <InfoCard
                            label="Time Window"
                            value={`${formatTime(data?.startingTime)} → ${formatTime(
                                data?.endingTime
                            )}`}/>
                        <InfoCard
                            label="Visit Type"
                            value={getLabel(
                                visitTypes,
                                "visitTypeId",
                                data?.visitType?.visitTypeId,
                                "label"
                            )}
                        />
                    </div>

                    {/* SECONDARY DETAILS */}
                    <div className="mt-5 grid grid-cols-1 lg:grid-cols-3 gap-5 text-sm">
                        {/* LEFT */}
                        <div className="lg:col-span-2 border table-background-color p-4">
                            <h3 className="text-sm font-semibold mb-3">Schedule & Logistics</h3>
                            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3">
                                <InfoCard label="Service" value={displayValue(data?.service)} />
                                <InfoCard label="Mileage" value={displayValue(`${data?.visitMileage?.distance} Miles`)} />
                                <InfoCard
                                    label="Travel Duration"
                                    value={
                                        data?.travelTimeInMinutes
                                            ? `${data.travelTimeInMinutes} min`
                                            : "N/A"
                                    }/>
                            </div>
                        </div>

                        {/* RIGHT */}
                        <div className="border table-background-color p-4">
                            <h3 className="text-sm font-semibold mb-3">People</h3>
                            <div className="space-y-3">
                                <PersonCard
                                    role="Client"
                                    name={getLabel(allClients, "clientId", data?.clientId)}/>
                                <PersonCard
                                    role="Caregiver"
                                    name={getLabel(allCaregivers, "caregiverId", data?.caregiverId)}/>
                            </div>
                        </div>
                    </div>

                    {/* NOTES */}
                    <div className="mt-6 border table-background-color p-4">
                        <h3 className="text-sm font-semibold">Notes</h3>
                        <p className="mt-2 text-sm text-gray-700">
                            {(data?.visitNotes && data?.visitNotes.length > 0) ? data?.visitNotes[0]?.notes : "No notes recoded."}
                        </p>
                    </div>

                    {/* TIMELINE SECTION */}
                    <section className="mt-6 border table-background-color p-5">
                        <div className="flex items-center justify-between">
                            <h3 className="text-sm font-semibold text-gray-900">Timeline</h3>
                            <span
                                className={`inline-flex items-center gap-1  px-2.5 py-0.5 text-xs text-white font-semibold  `} style={cfg?.style}>
                                <span
                                className="bg-white"
                                style={cfg?.style}/>
                                {data?.status || "Pending"}
                            </span>
                        </div>

                        <div className="mt-4 relative">
                            <div className="absolute left-5.5 top-0 bottom-4 w-[2px] bg-gray-700"></div>
                            <ul className="mt-6 space-y-6 pl-6 ">
                                {timeline.map((step, idx) => {
                                    const getIcon = () => {
                                        switch (step.iconType) {
                                            case "alert":
                                                return (
                                                    <svg
                                                        className="h-3.5 w-3.5 text-rose-600"
                                                        viewBox="0 0 24 24"
                                                        fill="none"
                                                        stroke="currentColor"
                                                        strokeWidth="2">
                                                        <path d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z" />
                                                    </svg>
                                                );
                                            case "check":
                                                return (
                                                    <svg
                                                        className="h-3.5 w-3.5 text-green-600"
                                                        fill="none"
                                                        stroke="currentColor"
                                                        strokeWidth="2"
                                                        viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                                    </svg>
                                                );
                                            case "progress":
                                                return (
                                                    <svg
                                                        className="h-3.5 w-3.5 text-amber-600 animate-spin"
                                                        fill="none"
                                                        stroke="currentColor"
                                                        strokeWidth="2"
                                                        viewBox="0 0 24 24">
                                                        <circle cx="12" cy="12" r="10" strokeOpacity="0.25" />
                                                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 2a10 10 0 0110 10" />
                                                    </svg>
                                                );
                                            default:
                                                return <span className={`h-2.5 w-2.5 rounded-full ${step.dotClass}`}></span>;
                                        }
                                    };

                                    return (
                                        <li key={idx} className="relative pl-10">
                                            {/* Connector and Icon */}
                                            <span
                                                className={`absolute -left-2.75 top-0 h-5 w-5 flex items-center justify-center rounded-full border 
                                                    ${
                                                        step.icon === "missed"
                                                            ? "border-rose-500 bg-rose-500"
                                                            : step.icon === "request"
                                                            ? "border-blue-500 bg-blue-500"
                                                            : step.icon === "progress"
                                                            ? "border-amber-500 bg-amber-600 animate-pulse"
                                                            : step.done
                                                            ? "border-green-700 bg-green-700"
                                                            : "border-gray-300 bg-gray-100"
                                                    }`}>
                                                {step.icon === "missed" ? (
                                                    //Missed red X
                                                    <svg
                                                        className="h-3.5 w-3.5 text-white"
                                                        fill="none"
                                                        stroke="currentColor"
                                                        strokeWidth="2"
                                                        viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                                                    </svg>
                                                ) : step.icon === "request" ? (
                                                    //Requested blue +
                                                    <svg
                                                        className="h-3.5 w-3.5 text-white"
                                                        fill="none"
                                                        stroke="currentColor"
                                                        strokeWidth="2"
                                                        viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                                                    </svg>
                                                ) : step.icon === "progress" ? (
                                                    // In Progress yellow spinner
                                                    <svg
                                                        className="h-3.5 w-3.5 text-white"
                                                        fill="none"
                                                        stroke="currentColor"
                                                        strokeWidth="2"
                                                        viewBox="0 0 24 24">
                                                        <path
                                                            strokeLinecap="round"
                                                            strokeLinejoin="round"
                                                            d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                                                        />
                                                    </svg>
                                                ) : step.done ? (
                                                    //Completed green check
                                                    <svg
                                                        className="h-3.5 w-3.5 text-white"
                                                        fill="none"
                                                        stroke="currentColor"
                                                        strokeWidth="2"
                                                        viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                                    </svg>
                                                ) : (
                                                    //Pending gray dot
                                                    <span className="h-2 w-2 rounded-full bg-gray-400"></span>
                                                )}
                                            </span>

                                            {/* Title and Time */}
                                            <div className="flex flex-wrap items-center gap-2">
                                                
                                                <p
                                                    className={`text-sm font-semibold ${
                                                        step.icon === "missed"
                                                            ? "text-rose-700"
                                                            : step.icon === "request"
                                                            ? "text-blue-700"
                                                            : step.icon === "progress"
                                                            ? "text-amber-600"
                                                            : step.done
                                                            ? "text-gray-900"
                                                            : "text-gray-400"
                                                    }`}>
                                                    {step.title}
                                                </p>

                                                <time className={`text-xs  ${step.icon === "progress" ? 'text-amber-500' : 'text-gray-500'}`}>{step.time}</time>
                                            </div>

                                            {/* Description */}
                                            <p
                                                className={`mt-1 text-sm ${
                                                    step.icon === "missed"
                                                        ? "text-rose-600"
                                                        : step.icon === "request"
                                                        ? "text-blue-600"
                                                        : step.icon === "progress"
                                                        ? "text-amber-600"
                                                        : step.done
                                                        ? "text-gray-700"
                                                        : "text-gray-400"
                                                }`}>
                                                {step.desc}
                                            </p>


                                            {/* Vertical Connector Line (except last) */}
                                            {idx !== timeline.length - 1 && (
                                                <span
                                                    className={`absolute left-[9px] top-5 h-full w-px ${
                                                        step.borderClass || "border-gray-300"
                                                    }`}></span>
                                            )}
                                        </li>
                                    );
                                })}
                            </ul>
                        </div>

                        {/* RESOLVE OPTIONS (appears only when Resolve clicked) */}
                        {showResolveOptions && (
                            <div ref={resolveRef} className="mt-4 border table-background-color p-4">
                                <div className="font-semibold mb-3">Where to update:</div>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                    {resolveOptions.map((opt) => (
                                        <label
                                            key={opt}
                                            className="flex items-center gap-2 cursor-pointer select-none">
                                            <input
                                                type="checkbox"
                                                className="accent-gray-700"
                                                checked={checkedItems.includes(opt)}
                                                onChange={() => toggleCheckbox(opt)}/>
                                            <span className="text-sm">{opt}</span>
                                        </label>
                                    ))}
                                </div>

                                {/* single textarea that appears at the bottom when any checkbox is selected */}
                                {checkedItems.length > 0 && (
                                    <div className="mt-4">
                                        <p className="text-xs text-gray-900 mb-2">
                                            Add resolution details for:{" "}
                                            <span className="font-medium">{checkedItems.join(", ")}</span>
                                        </p>
                                        <textarea
                                            className="retro-input w-full min-h-[96px] p-3 "
                                            placeholder="Type resolution details..."
                                            value={description}
                                            onChange={(e) => handleBottomDescriptionChange(e.target.value)}
                                        />
                                    </div>
                                )}
                            </div>
                        )}

                        {/* AFTER TIMELINE: Verify + Resolve buttons */}
                        {verifyModalType === "verify"  && (

                            <div className="mt-6 flex items-center justify-end gap-3 border-t pt-4">
                                {data?.status !== "Verified" && (
                                    <button
                                        className=" bg-green-600 retro-btn hover:bg-green-700"
                                        onClick={handleVerify}>
                                        Verify
                                    </button>
                                )}

                                {/* SHOW RESOLVE ONLY IF NOT (Standalone/Completed/Missed WITH NO clock-in/out) */}
                                {!(
                                    ["Standalone", "Completed", "Missed"].includes(data?.status) &&
                                    !data?.clockInTime &&
                                    !data?.clockOutTime
                                ) && (
                                    <button
                                        className={`retro-btn ${
                                            isTyping ? "bg-green-600" : "bg-gray-500"
                                        }`}
                                        onClick={handleResolve}>
                                        {isTyping ? "Save" : "Resolve"}
                                    </button>
                                )}

                            </div>
                        )}
                        
                        {/* AFTER TIMELINE: Requested → show Cancel / Finished / Missed */}
                        {data?.status === "Standalone" && (data?.clockInTime || data?.clockOutTime) &&  (
                            <div className="mt-6 flex items-center justify-end gap-3 border-t pt-4">
                                
                                <button
                                    className="retro-btn bg-red-600 hover:bg-red-700"
                                    onClick={() => updateVisitStatus("Cancelled")}>
                                    Cancel Visit
                                </button>

                                <button
                                    className="retro-btn bg-green-600 hover:bg-green-700"
                                    onClick={() => updateVisitStatus("Completed")}>
                                    Mark as Finished
                                </button>

                                <button
                                    className="retro-btn bg-amber-600 hover:bg-amber-700"
                                    onClick={() => updateVisitStatus("Missed")}>
                                    Mark as Missed
                                </button>

                            </div>
                        )}

                    </section>
                </div>  
            </RetroLargeModal>
        </>
    );
};

const InfoCard = ({ label, value }) => (
    <div className="border table-background-color p-3">
        <p className="text-[11px] uppercase tracking-wide text-gray-700">{label}</p>
        <p className="mt-1 font-medium text-gray-900">{value || "N/A"}</p>
    </div>
);

const PersonCard = ({ role, name }) => (
    <div className="flex items-center gap-3 border  p-3 table-background-color">
        <div className="grid h-10 w-10 place-content-center rounded-full table-background-color font-semibold text-gray-900">
            {name ? name.split(" ").map((n) => n[0]).join("").slice(0, 2).toUpperCase() : "?"}
        </div>
        <div>
            <p className="text-[11px] uppercase tracking-wide text-gray-800">{role}</p>
            <p className="font-medium">{name || "N/A"}</p>
        </div>
    </div>
);

export const AssignCaregiverModal = ({
    data,
    showAssignCaregiver,
    setShowAssignCaregiver,
}) => {

    const [loading, setLoading] = useState(false);
    const [selectedCaregiver, setSelectedCaregiver] = useState();
    const [caregivers, setCaregivers] = useState([]);

    const [ showPopup, setShowPopup] = useState(false);
    const [ showPopupMessage, setShowPopupMessage] = useState('');
    const [ showPopupTitle, setShowPopupTiltle] = useState('');

    const [ confirmPopup, setConfirmPopup] = useState(false);
    const [ confirmPopupMessage, setConfirmPopupMessage] = useState('');
    const [ confirmPopupTitle, setConfirmPopupTiltle] = useState('');

    const handleAsignConfirm = () => {
        if (!selectedCaregiver) {
            setShowPopup(true);
            setShowPopupMessage(`Ensure you select a caregiver to assign the visit to`);
            setShowPopupTiltle('Requested Visit!');
        }else{
            setConfirmPopup(true);
            setConfirmPopupMessage(`Do you want to assign the visit to ${selectedCaregiver?.caregiver?.name}`);
            setConfirmPopupTiltle('Requested Visit!');
        }
    }

    const handleAssign = async() => {
        setLoading(true);
        try{
            const visit_Id = data?.visitCode;
            const caregiverId = selectedCaregiver?.caregiver?.caregiverId;
            const requestBody = { visitStatus: 'Scheduled',caregiver:{caregiverId:caregiverId} };
            console.log('requestBody', JSON.stringify(requestBody, null,4))
            
            const response = await axios.patch(
                `https://api.clockincare.com/Custom/Visit/${visit_Id}`,
                requestBody,
                {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem("token")}`,
                    },
                }
            );
            if(response){
                setConfirmPopup(false);
                setShowPopup(true);
                setShowPopupMessage(`Visit assigned to ${selectedCaregiver?.caregiver?.name} successfully!`);
                setShowPopupTiltle("Requested Visit");
                setShowAssignCaregiver(false);
            }
            
        }catch(error){
            setConfirmPopup(false);
            setShowPopup(true);
            setShowPopupMessage(`unable to assign the visit to ${selectedCaregiver?.caregiver?.name}`);
            setShowPopupTiltle("Requested Visit");
            setShowAssignCaregiver(false);
        }finally{
            setLoading(false)
        }
    };

    const handleFetchCaregivers = async () => {
        setLoading(true);
        try{
            if(!data?.visitCode){
                return;
            }else{
                const response = await axios.get(
                    `https://api.clockincare.com/SYS/sys?visitId=${data.visitCode}&type=REQUEST&desc=gettingCaregiversOfVisit&token=TUn4Ryl%2FajhgmvcDSiDSBIT6FQ%2BrQLylMtUJvSwa1TL6yAlO4fTDfpTfsWVN6U0CzIPF7BY1UUH4vDKEgIo2LZZmUyweQ5vanvb8eVL4E7d9TsgUVkFCs5u5d0xITDAnO0te6xxs15fihOAqjPVOSZnXlohQy%2B6W2Ui%2Ft92Z0733ERn1qyGel%2BeFhcFW9vBkjVdodpdCM9n9ZCsGDPwXbErAwzaSEPRbpW4PZ1gBK4Ue53TXKR20nQqh6rJ%2ByowwXFn%2F%2F1KrkSMiAGu4Gk7g0%2Fn25dJ574s0okrP0gVxHyv9WsmsCjA6jpKbNnY8yC9U%2B7p7vN8gZU6u3bZ0yQZgU38BwVlm5jgg%2BWAVf0NLb9mSK6Ol4FYU2zNK4nXfjCIuYUkIUyZZD6G0FKnc`,
                    {
                        headers: {
                            Authorization: `Bearer ${localStorage.getItem("token")}`,
                        },
                    }
                );

                const rawData = response?.data[0]?.caregiverVisitRequests;
                setCaregivers(rawData);
            }
        }catch(error){
            console.log(error);
        }finally{
            setLoading(false);
        }
    }

    useEffect(() => {
        handleFetchCaregivers();
    },[showAssignCaregiver])

    return (
        <>
            {showPopup && (
                <ToastModal
                    title={showPopupTitle}
                    message={showPopupMessage}
                    onClose={() => setShowPopup(false)}/>
            )}
            {confirmPopup && (
                <ConfirmationModal
                    title={confirmPopupTitle}
                    message={confirmPopupMessage}
                    onSave={handleAssign}
                    onClose={() => setConfirmPopup(false)}/>
            )}
            <RetroModal
                open={showAssignCaregiver}
                onClose={() => setShowAssignCaregiver(false)}
                onSave={handleAsignConfirm}
                title="Assign Caregiver"
                loading={loading}>
                <div className="text-sm">
                    <div className=" text-gray-700 font-medium">
                        Select one caregiver to assign:
                    </div>

                    <div className="border  divide-y">
                        {caregivers?.map((cg) => (
                            <label
                                key={cg.id}
                                className={`flex items-center justify-between p-4 transition cursor-pointer ${
                                    selectedCaregiver?.caregiver?.caregiverId === cg?.caregiver?.caregiverId ? "bg-green-200 border-l-4 border-l-green-900": "hover:bg-gray-50"}`}>
                                <div className="flex items-center gap-4">
                                    <div className="p-2 bg-slate-100 rounded-full">
                                        <User size={18} className="text-slate-700" />
                                    </div>
                                    <div className="flex flex-col">
                                        <span className="font-semibold text-gray-900">
                                            {cg?.caregiver?.name}
                                        </span>
                                        <div className="flex items-center gap-3 text-xs text-gray-600 mt-1">
                                            <span className="flex items-center gap-1">
                                                <Car size={14} className="text-gray-500" />
                                                {cg?.caregiver?.mileage || 'N/A'} mi
                                            </span>
                                            <span className="flex items-center gap-1">
                                                <Clock size={14} className="text-gray-500" />
                                                {cg?.caregiver?.hoursWorked || 'N/A'} hrs
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                <input
                                    type="radio"
                                    name="caregiver"
                                    className="w-5 h-5 accent-slate-700"
                                    checked={selectedCaregiver?.caregiver?.caregiverId === cg.caregiver?.caregiverId}
                                    onChange={() => setSelectedCaregiver(cg)}
                                />
                            </label>
                        ))}
                    </div>
                </div>
            </RetroModal>
        </>
    );
};