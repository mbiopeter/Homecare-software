import { useContext, useEffect, useRef, useState } from 'react';
import ClearIcon from '@mui/icons-material/Clear';
import dayjs from 'dayjs';
import axios from 'axios';
import { ToastContainer, toast } from 'react-toastify';
import "react-toastify/dist/ReactToastify.css";
import { ItemsContext } from '../../api/FetchContextApi';
import { RepeatOneSharp } from '@mui/icons-material';
import { ToastModal } from '../../components/ToastModal';
import { RetroLargeModal, RetroModal } from '../../components/RetroModal';
import { User, Car, Clock } from "lucide-react";

const reasonsForModification = [
    'Patient condition change',
    'Caregiver availability',
    'New medications/treatments',
    'Patient relocation',
    'Caregiver/family feedback',
];

const CategorySelector = () => {
    const [selected, setSelected] = useState("");

    const options = {
        Family: [
            "John Doe",
            "Jane Doe",
            "Michael Smith",
            "Emily Johnson",
            "Sarah Brown",
        ],
        Physician: [
            "Dr. Robert Wilson",
            "Dr. Lisa Carter",
            "Dr. David Thompson",
            "Dr. Karen Lee",
        ],
        Nurse: [
            "Nurse Olivia Davis",
            "Nurse Ethan Martinez",
            "Nurse Sophia Taylor",
            "Nurse Benjamin Clark",
        ],
        Others: [
            "Alex Rivera",
            "Morgan Price",
            "Jordan Gray",
            "Casey Patel",
        ],
    };

    return (
        <div className="flex flex-col gap-4 p-4 border w-full">
            {/* Radio Buttons */}
            <div className="flex flex-wrap gap-6">
                {Object.keys(options).map((category) => (
                    <label
                        key={category}
                        className="flex items-center gap-2 cursor-pointer text-black">
                        <input
                            type="radio"
                            name="category"
                            value={category}
                            checked={selected === category}
                            onChange={(e) => setSelected(e.target.value)}
                            className="text-blue-600 h-4 w-4 focus:ring-blue-500"
                        />
                        {category}
                    </label>
                ))}
            </div>

            {/* Select Dropdown */}
            {selected && (
                <div className="transition-all duration-200">
                    <label className="block text-black mb-1">
                        Choose a {selected}<span className='text-red-600'>*</span> :
                    </label>
                    <select
                        className="w-full retro-input py-2">
                        <option value="">-- Select {selected} --</option>
                        {options[selected].map((name) => (
                            <option key={name} value={name}>
                                {name}
                            </option>
                        ))}
                    </select>
                </div>
            )}
        </div>
    );
};


export const OpenVisits = ({ showOpenVisits, setShowOpenVisits, type}) => {
    const [showPopup, setShowPopup] = useState(false);
    const {visitTypes, allCaregivers, allClients, setInitialVisits,shiftTemplates  } = useContext(ItemsContext);
    const [isStandalone, setIsStandalone] = useState(false);
    const today = new Date().toISOString().split('T')[0];
    const [services, setServices] = useState([]);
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
        inheritAdls: true,
        isPayable: true,
        isBillable: true,
    });

    const requestBody = {
        reasonForModification: formData.reason || null,
        vService: {
            vServiceId: formData.service || null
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

                //setInitialVisits(prevVisits => [...prevVisits, newVisit]);
                setShowPopup(true);
                setShowOpenVisits(false);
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
                title='Visit Schedule successfully opened!'
                message={`Visit opened on ${formData.date} for ${formData.shift} Shift starting at ${formData.startTime} to ${formData.endTime} `}
                onClose={() => setShowPopup(false)}
            />}
            <RetroModal open={showOpenVisits} onClose={() => setShowOpenVisits(false)} onSave={handleSave} title={`Create ${isStandalone ? 'Standalone': 'Reguler'} Visit`}>
                {/* Visit Type Selector */}
                <div className="flex flex-row justify-between w-full px-3 py-4">

                    <div className="flex items-center space-x-6">
                        <label className="flex items-center space-x-2 cursor-pointer">
                            <input
                                type="radio"
                                name="visitType"
                                value="standalone"
                                checked={isStandalone === true}
                                onChange={() => setIsStandalone(true)}
                                className="w-4 h-4 accent-slate-700 cursor-pointer"
                            />
                            <span className="text-sm text-black">Standalone Visit</span>
                        </label>

                        <label className="flex items-center space-x-2 cursor-pointer">
                            <input
                                type="radio"
                                name="visitType"
                                value="regular"
                                checked={isStandalone === false}
                                onChange={() => setIsStandalone(false)}
                                className="w-4 h-4 accent-slate-700 cursor-pointer"
                            />
                            <span className="text-sm text-black">Regular Visit</span>
                        </label>
                    </div>
                </div>

                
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

                    {type !== 'clients' &&<label>
                        <div className="mb-1 font-semibold">Client to attend to <span className='text-red-600'>*</span></div>
                        <select
                            name="client"
                            value={formData.client}
                            onChange={handleChange}
                            className="retro-input w-full">
                            {Array.isArray(allClients) && allClients.length > 0 && allClients.map((item, index) => (<option value={item.clientId} key={index}>{item.name}</option>))}
                        </select>
                    </label>}

                    {type !== 'caregivers' && !isStandalone &&<label>
                        <div className="mb-1 font-semibold">Caregiver Name</div>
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
                        <div className="mb-1 font-semibold">Standalone Description<span className='text-red-600'>*</span></div>
                        <textarea className='retro-input w-full' placeholder='eg: Doctor to attend the client for checkup'></textarea>
                    </label>}
                    {isStandalone &&<CategorySelector />}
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
            <RetroModal open={showVisitsModification} onClose={() => setShowVisitsModification(false)} onSave={handleSave} title={`Modify ${isStandalone ? 'Standalone': 'Reguler'} Visit`}>
                {/* Visit Type Selector */}
                <div className="flex flex-row justify-between w-full border px-3 py-4">
                    <span className="text-sm font-medium text-black mb-2">Select Visit Type:</span>

                    <div className="flex items-center space-x-6">
                        <label className="flex items-center space-x-2 cursor-pointer">
                            <input
                                type="radio"
                                name="visitType"
                                value="standalone"
                                checked={isStandalone === true}
                                onChange={() => setIsStandalone(true)}
                                className="w-4 h-4 accent-slate-700 cursor-pointer"
                            />
                            <span className="text-sm text-black">Standalone Visit</span>
                        </label>

                        <label className="flex items-center space-x-2 cursor-pointer">
                            <input
                                type="radio"
                                name="visitType"
                                value="regular"
                                checked={isStandalone === false}
                                onChange={() => setIsStandalone(false)}
                                className="w-4 h-4 accent-slate-700 cursor-pointer"
                            />
                            <span className="text-sm text-black">Regular Visit</span>
                        </label>
                    </div>
                </div>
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
                        <div className="mb-1 font-semibold">Standalone Description<span className='text-red-600'>*</span></div>
                        <textarea className='retro-input w-full' placeholder='eg: Doctor to attend the client for checkup'></textarea>
                    </label>}

                    {isStandalone &&<CategorySelector />}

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



export const VisitDetailsModal = ({
    data,
    verifyModalType,
    showVisitDetails,
    setShowVisitDetails,
}) => {
    const { allCaregivers, allClients, visitTypes } = useContext(ItemsContext);

    const [showResolveOptions, setShowResolveOptions] = useState(false);
    const [checkedItems, setCheckedItems] = useState([]);
    const [descriptions, setDescriptions] = useState({});
    const [showPopup, setShowPopup] = useState(false);
    const [showPopupTitle, setShowPopupTiltle] = useState('');
    const [showPopupMessage, setShowPopupMessage] = useState('');
    const [isTyping, setIsTyping] = useState(false);

    const toggleCheckbox = (item) => {
        setCheckedItems((prev) =>
            prev.includes(item)
                ? prev.filter((i) => i !== item)
                : [...prev, item]
        );
    };

    const handleDescriptionChange = (item, value) => {
        setDescriptions((prev) => ({ ...prev, [item]: value }));
        setIsTyping(value.trim().length > 0);
    };

    const handleResolve = () => {
        if (!showResolveOptions) {
            setShowResolveOptions(true);
            return;
        }

        if (isTyping) {
            console.log("Resolution sent:", { checkedItems, descriptions });
            setShowVisitDetails(false);
        }
    };

    const getLabel = (list, key, id, labelKey = "name") =>
        list?.find((item) => item[key] === id)?.[labelKey] || "N/A";

    const displayValue = (value) => (value ? value : "N/A");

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

    const handlePrint = () => window.print();

    return (
        <>
            {showPopup && (
                <ToastModal
                    title={showPopupTitle}
                    message={showPopupMessage}
                    onClose={() => setShowPopup(false)}
                />
            )}

            <RetroLargeModal
                open={showVisitDetails}
                onClose={() => setShowVisitDetails(false)}
                title="Visit Details"
                onPrint={handlePrint}
            >
                {/* STATUS DISPLAY */}
                <div className="flex justify-end mb-4">
                    <span className="inline-flex items-center gap-1 rounded-full bg-gray-100 px-2.5 py-1 text-xs font-medium text-gray-700 ring-1 ring-gray-300">
                        <span className={`h-1.5 w-1.5 rounded-full ${data?.type === "Verified" ? "bg-green-500" : "bg-yellow-500"}`} />
                        {data?.type || "Pending"}
                    </span>
                </div>

                {/* MAIN DETAILS GRID */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-sm">
                    <InfoCard label="Date" value={displayValue(data?.date)} />
                    <InfoCard label="Shift" value={displayValue(data?.shiftType?.code)} />
                    <InfoCard
                        label="Time Window"
                        value={`${formatTime(data?.startingTime)} → ${formatTime(data?.endingTime)}`}
                    />
                    <InfoCard
                        label="Visit Type"
                        value={getLabel(visitTypes, "visitTypeId", data?.visitType?.visitTypeId, "label")}
                    />
                </div>

                {/* SECONDARY DETAILS */}
                <div className="mt-5 grid grid-cols-1 lg:grid-cols-3 gap-5 text-sm">
                    {/* LEFT */}
                    <div className="lg:col-span-2 rounded-xl border border-gray-300 bg-white p-4">
                        <h3 className="text-sm font-semibold mb-3">Schedule & Logistics</h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3">
                            <InfoCard label="Service" value={displayValue(data?.service)} />
                            <InfoCard label="Mileage" value={displayValue(data?.totalMillage)} />
                            <InfoCard
                                label="Travel Duration"
                                value={
                                    data?.travelTimeInMinutes
                                        ? `${data.travelTimeInMinutes} min`
                                        : "N/A"
                                }
                            />
                        </div>
                    </div>

                    {/* RIGHT */}
                    <div className="rounded-xl border border-gray-300 bg-white p-4">
                        <h3 className="text-sm font-semibold mb-3">People</h3>
                        <div className="space-y-3">
                            <PersonCard
                                role="Client"
                                name={getLabel(allClients, "clientId", data?.clientId)}
                            />
                            <PersonCard
                                role="Caregiver"
                                name={getLabel(allCaregivers, "caregiverId", data?.caregiverId)}
                            />
                        </div>
                    </div>
                </div>

                {/* NOTES */}
                <div className="mt-6 rounded-xl border border-gray-300 bg-white p-4">
                    <h3 className="text-sm font-semibold">Notes</h3>
                    <p className="mt-2 text-sm text-gray-700">
                        {data?.reasonForModification || "No notes provided."}
                    </p>
                </div>

                {/* RESOLUTION */}
                {showResolveOptions && (
                    <div className="mt-6 border-t pt-4">
                        <div className="font-semibold mb-3">Resolve Options:</div>
                        {["Mileage", "Expenses", "Notes"].map((item) => (
                            <div key={item} className="mb-4">
                                <label className="flex items-center gap-2 cursor-pointer">
                                    <input
                                        type="checkbox"
                                        className="accent-gray-700"
                                        checked={checkedItems.includes(item)}
                                        onChange={() => toggleCheckbox(item)}
                                    />
                                    <span>{item}</span>
                                </label>
                                {checkedItems.includes(item) && (
                                    <textarea
                                        className="retro-input w-full mt-2"
                                        placeholder={`Describe the ${item.toLowerCase()} resolution...`}
                                        value={descriptions[item] || ""}
                                        onChange={(e) =>
                                            handleDescriptionChange(item, e.target.value)
                                        }
                                    />
                                )}
                            </div>
                        ))}
                    </div>
                )}

                {/* FOOTER ACTIONS */}
                {verifyModalType === "verify" && (
                    <div className="flex justify-end gap-3 mt-8 border-t pt-4">
                        {data?.type !== "Verified" && (
                            <button
                                className="rounded-md bg-green-600 px-4 py-2 text-sm font-medium text-white hover:bg-green-700"
                                onClick={handleVerify}
                            >
                                Verify
                            </button>
                        )}
                        <button
                            className={`rounded-md px-4 py-2 text-sm font-medium text-white ${
                                isTyping ? "bg-green-600" : "bg-gray-500"
                            }`}
                            onClick={handleResolve}
                        >
                            {isTyping ? "Send" : "Resolve"}
                        </button>
                    </div>
                )}
            </RetroLargeModal>
        </>
    );
};

/* Reusable InfoCard */
const InfoCard = ({ label, value }) => (
    <div className="border border-gray-300 bg-gray-50 p-3">
        <p className="text-[11px] uppercase tracking-wide text-gray-500">{label}</p>
        <p className="mt-1 font-medium text-gray-800">{value || "N/A"}</p>
    </div>
);

/* Reusable PersonCard */
const PersonCard = ({ role, name }) => (
    <div className="flex items-center gap-3 border border-gray-300 p-3 bg-gray-50">
        <div className="grid h-10 w-10 place-content-center rounded-full bg-gray-200 font-semibold text-gray-700">
            {name ? name.split(" ").map((n) => n[0]).join("").slice(0, 2).toUpperCase() : "?"}
        </div>
        <div>
            <p className="text-[11px] uppercase tracking-wide text-gray-500">{role}</p>
            <p className="font-medium">{name || "N/A"}</p>
        </div>
    </div>
);


export const AssignCaregiverModal = ({
    data,
    showAssignCaregiver,
    setShowAssignCaregiver,
}) => {
    // Dummy caregiver data
    const dummyCaregivers = [
        { id: 1, name: "Sarah Johnson", mileage: 12.5, hoursWorked: 8 },
        { id: 2, name: "Michael Brown", mileage: 7.8, hoursWorked: 6 },
        { id: 3, name: "Olivia Martinez", mileage: 15.2, hoursWorked: 10 },
        { id: 4, name: "James Lee", mileage: 9.4, hoursWorked: 7 },
    ];

    const [selectedCaregiver, setSelectedCaregiver] = useState(null);

    

    const handleAssign = () => {
        if (!selectedCaregiver) return;
        console.log("Assigned caregiver:", selectedCaregiver);
        setShowAssignCaregiver(false);
    };

    return (
        <RetroModal
            open={showAssignCaregiver}
            onClose={() => setShowAssignCaregiver(false)}
            title="Assign Caregiver">
            <div className="text-sm">
                <div className=" text-gray-700 font-medium">
                    Select one caregiver to assign:
                </div>

                <div className="border  divide-y">
                    {dummyCaregivers.map((cg) => (
                        <label
                            key={cg.id}
                            className={`flex items-center justify-between p-4 transition cursor-pointer ${
                                selectedCaregiver?.id === cg.id ? "bg-green-200 border-l-4 border-l-green-900": "hover:bg-gray-50"}`}>
                            <div className="flex items-center gap-4">
                                <div className="p-2 bg-slate-100 rounded-full">
                                    <User size={18} className="text-slate-700" />
                                </div>
                                <div className="flex flex-col">
                                    <span className="font-semibold text-gray-900">
                                        {cg.name}
                                    </span>
                                    <div className="flex items-center gap-3 text-xs text-gray-600 mt-1">
                                        <span className="flex items-center gap-1">
                                            <Car size={14} className="text-gray-500" />
                                            {cg.mileage} mi
                                        </span>
                                        <span className="flex items-center gap-1">
                                            <Clock size={14} className="text-gray-500" />
                                            {cg.hoursWorked}h
                                        </span>
                                    </div>
                                </div>
                            </div>

                            <input
                                type="radio"
                                name="caregiver"
                                className="w-5 h-5 accent-slate-700"
                                checked={selectedCaregiver?.id === cg.id}
                                onChange={() => setSelectedCaregiver(cg)}
                            />
                        </label>
                    ))}
                </div>
            </div>
        </RetroModal>
    );
};