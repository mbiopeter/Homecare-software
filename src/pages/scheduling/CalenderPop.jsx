import { useEffect, useState } from 'react';
import ClearIcon from '@mui/icons-material/Clear';
import dayjs from 'dayjs';
import axios from 'axios';

export const OpenVisits = ({ showOpenVisits, setShowOpenVisits,allCaregivers,allClients }) => {
    const [formData, setFormData] = useState({
        reason: '',
        date: '2019-09-28',
        startTime: '01:30',
        endTime: '08:30',
        client: 'Charles II, Ray',
        caregiver: 'Wayne, John',
        service: '3-5 HR: Elite Care Service: $22.00 per hour',
    });

    const requestBody = {
        reasonForModification: formData.reason || null,
        service: formData.service || null,
        visitId: null,
        startingTime: formData.date && formData.startTime ? `${formData.date}T${formData.startTime}:00` : null,
        endingTime: formData.date && formData.endTime ? `${formData.date}T${formData.endTime}:00`: null,
        clockInTime: formData.date && formData.startTime ? `${formData.date}T${formData.startTime}:00`: null,
        clockOutTime: formData.date && formData.endTime ? `${formData.date}T${formData.endTime}:00` : null,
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
        caregiver: { caregiverId: formData.caregiver || null},
        client: {clientId: formData.client || null},
        aDLs: [],
        vitals: [],
        visitScheduleHistorys: [],
        visitAlerts: [],
        clockInQuestions: [],
        clockOutQuestions: [],
    };


    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };
    const[loading,setLoading] = useState(false);
    const handleSave = async () => {
        setLoading(true);
        try{
            const reponse = await axios.post('https://api.clockincare.com/Visit', requestBody, {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem('token')}`
                }
            });
            console.log('Visit saved successfully:', reponse.data);
        }catch (error) {
            console.error('Failed to save visit:', error);
        }finally{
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
                    <button onClick={handleSave} className='px-2 py-1 text-[12px] cursor-pointer font-bold bg-blue-700 text-white rounded-[2px]'>SAVE</button>
                </div>

                <div className='p-4 flex flex-col gap-4 text-[14px]'>
                    <label>
                        <div className="mb-1 font-semibold">Reason for modification</div>
                        <input
                            type="text"
                            name="reason"
                            value={formData.reason}
                            onChange={handleChange}
                            className="w-full outline-none border border-gray-300 rounded px-2 py-1"/>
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

                    <div className="flex gap-2">
                        <label className="w-1/2">
                            <div className="mb-1 font-semibold">Start</div>
                            <input
                                type="time"
                                name="startTime"
                                value={formData.startTime}
                                onChange={handleChange}
                                className="w-full border outline-none border-gray-300 rounded px-2 py-1"/>
                        </label>
                        <label className="w-1/2">
                            <div className="mb-1 font-semibold">End</div>
                            <input
                                type="time"
                                name="endTime"
                                value={formData.endTime}
                                onChange={handleChange}
                                className="w-full border outline-none border-gray-300 rounded px-2 py-1"/>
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
                            <option>3-5 HR: Elite Care Service: $22.00 per hour</option>
                        </select>
                    </label>
                </div>
            </div>
        </div>
    );
};


function calculateVisitDuration(startTime, endTime) {
    if (!startTime || !endTime) return '';

    const [startHours, startMinutes] = startTime.split(':').map(Number);
    const [endHours, endMinutes] = endTime.split(':').map(Number);

    const startDate = new Date(0, 0, 0, startHours, startMinutes);
    const endDate = new Date(0, 0, 0, endHours, endMinutes);

    let diffMs = endDate - startDate;

    if (diffMs < 0) {
        diffMs += 24 * 60 * 60 * 1000;
    }

    const diffMinutes = Math.floor(diffMs / 60000);
    const hours = Math.floor(diffMinutes / 60);
    const minutes = diffMinutes % 60;

    return `${hours}h ${minutes}m`;
}


export const VisitsModification = ({ showVisitsModification, setShowVisitsModification, data, type ,allCaregivers,allClients}) => {
    const [formData, setFormData] = useState({
        reason: '',
        date: data && data.date,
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

    useEffect(() => {
        const visitDuration = calculateVisitDuration(formData.startTime, formData.endTime);
        setFormData(prev => ({ ...prev, visitDuration }));
    }, [formData.startTime, formData.endTime]);
    const visitTypes=['REGULAR','PRN','FOLLOW_UP', 'WELLNESS', 'HOSPICE']
    const requestBody = {
        reasonForModification: formData.reason || null,
        service: formData.careType || null,
        visitId: null,
        startingTime: formData.date && formData.startTime ? `${formData.date}T${formData.startTime}:00` : null,
        endingTime: formData.date && formData.endTime ? `${formData.date}T${formData.endTime}:00` : null,
        clockInTime: formData.date && formData.startTime ? `${formData.date}T${formData.startTime}:00` : null,
        clockOutTime: formData.date && formData.endTime ? `${formData.date}T${formData.endTime}:00` : null,
        visitStatus: "SCHEDULED",
        visitType: formData.type || "REGULAR",
        visitNotes: null,
        wasLate: false,
        isNoShow: false,
        mileage: formData.millage !== '' ? parseFloat(formData.millage) : null,
        extraExpensesUSD: null,
        isBilled: false,
        isPaid: false,
        ratePerHour: null,
        travelTimeInMinutes: formData.travelDuration !== '' ? parseInt(formData.travelDuration) : null,
        carePlan: null,
        caregiver: {caregiverId: formData.caregiver || null},
        client: {clientId: formData.client || null},
        aDLs: [],
        vitals: [],
        visitScheduleHistorys: [],
        visitAlerts: [],
        clockInQuestions: [],
        clockOutQuestions: [],
    };


    useEffect(() => {
        if (data) {
            const [startTime, endTime] = data.time
            .split('–')
            .map(timeStr => convertTo24Hour(timeStr.trim()));
    
            setFormData({
            reason: '',
            date: data.date || '',
            startTime: startTime || '',
            endTime: endTime || '',
            client: data.client || '',
            caregiver: data.caregiver || '',
            careType: data.careType || '',
            millage: data.millage?.toString() || '',
            visitDuration: data.visitDuration || '',
            travelDuration: data.travelDuration || '',
            type: data.type || '',
            });
        }
    }, [data]);

    const convertTo24Hour = (timeStr) => {
        const [time, modifier] = timeStr.split(' ');
        let [hours, minutes] = time.split(':').map(Number);
    
        if (modifier === 'PM' && hours !== 12) hours += 12;
        if (modifier === 'AM' && hours === 12) hours = 0;
    
        return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}`;
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const[loading,setLoading] = useState(false);
    const handleSave = async () => {
        setLoading(true);
        try{
            const reponse = await axios.patch(`https://api.clockincare.com/Visit${requestBody.visitId}`, requestBody, {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem('token')}`
                }
            });
            console.log('Visit saved successfully:', reponse.data);
        }catch (error) {
            console.error('Failed to save visit:', error);
        }finally{
            setLoading(false);
        }
    };

    return (
        <div className={`fixed inset-0 bg-[#ffffff09] z-9999 bg-opacity-50 flex justify-end items-start transition-opacity duration-500 ${showVisitsModification ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
            <div className={`h-full bg-white shadow-lg  overflow-y-auto flex flex-col transition-all ease-linear duration-300 ${showVisitsModification ? 'w-full sm:w-1/2 md:w-1/4' : 'w-0'}`}>
            <div className='w-full shadow-lg border-l sticky top-0 right-0 border-l-gray-200 flex flex-row gap-2 items-center justify-between p-2 bg-[#272727FF]'>
                <div className='flex flex-row gap-1 items-center'>
                <ClearIcon className='text-white cursor-pointer p-1' onClick={() => setShowVisitsModification(false)} />
                <h6 className='text-white text-nowrap text-[14px] font-bold'>Visit Details</h6>
                </div>
                <button onClick={handleSave} className='px-2 py-1 text-[12px] cursor-pointer font-bold bg-blue-700 text-white rounded-[2px]'>SAVE</button>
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
                            { Array.isArray(allCaregivers) && allCaregivers.length > 0 && allCaregivers.map((item, index) => (<option value={item.caregiverId} key={index}>{item.name}</option>))}
                        </select>
                    </label>}
    
                {type === undefined &&<label>
                        <div className="mb-1 font-semibold">Client</div>
                        <select
                            name="client"
                            value={formData.client}
                            onChange={handleChange}
                            className="w-full border outline-none border-gray-300 rounded px-2 py-1">
                            {Array.isArray(allClients) && allClients.length > 0 && allClients.map((item, index) => (<option value={item.clientId} key={index}>{item.name}</option>))}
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
                    onChange={handleChange}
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
                        name="client"
                        value={formData.type}
                        onChange={handleChange}
                        className="w-full border outline-none border-gray-300 rounded px-2 py-1">
                        {visitTypes.length > 0 && visitTypes.map((item, index) => (<option value={item} key={index}>{item}</option>))}
                    </select>
                </label>
            </div>
            </div>
        </div>
    );
};