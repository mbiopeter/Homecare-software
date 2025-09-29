import React, { useState, useEffect } from 'react';
import {RetroModal} from '../../../components/RetroModal';

const AvailabilityModal = ({ slot, onSave, showModal, setShowModal }) => {

    const [dayDetails, setDayDetails] = useState(slot);

    useEffect(() => {
        setDayDetails(slot);
    }, [slot]);

    const handleChange = (field, value) => {
        setDayDetails(prev => ({ ...prev, [field]: value }));
    };

    const handleSave = () => {
        if (dayDetails.available && (!dayDetails.start || !dayDetails.end)) {
            alert("Please provide start and end times if the caregiver is available.");
            return;
        }
        onSave(dayDetails);
    };

    return (
        <RetroModal open={showModal} onSave={handleSave} onClose={() => setShowModal(false)} title={`Edit ${slot.day} Availability`}>
            <div className="space-y-4 p-2">
                {/* Availability Checkbox */}
                <div className='flex items-center gap-4'>
                    <label className="w-32 font-medium text-black">Available?</label>
                    <input
                        type="checkbox"
                        checked={dayDetails.available}
                        onChange={(e) => handleChange('available', e.target.checked)}
                        className="h-5 w-5"
                    />
                </div>

                {/* Time Inputs */}
                {dayDetails.available && (
                    <>
                        <div className='flex items-center gap-4'>
                            <label className="w-32 text-black">Start Time</label>
                            <input
                                type="time"
                                value={dayDetails.start}
                                onChange={(e) => handleChange('start', e.target.value)}
                                className="retro-input w-full"
                            />
                        </div>
                        <div className='flex items-center gap-4'>
                            <label className="w-32 text-black">End Time</label>
                            <input
                                type="time"
                                value={dayDetails.end}
                                onChange={(e) => handleChange('end', e.target.value)}
                                className="retro-input w-full"
                            />
                        </div>

                        {/* Overnight Checkbox */}
                        <div className='flex items-center gap-4'>
                            <label className="w-32 text-black">Overnight Shift</label>
                            <input
                                type="checkbox"
                                checked={dayDetails.overnight}
                                onChange={(e) => handleChange('overnight', e.target.checked)}
                                className="h-5 w-5"
                            />
                        </div>
                        
                        {/* Travel Distance */}
                        <div className='flex items-center gap-4'>
                            <label className="w-32 text-black">Max Distance (mi)</label>
                            <input
                                type="number"
                                value={dayDetails.travelDistance}
                                onChange={(e) => handleChange('travelDistance', e.target.value)}
                                className="retro-input w-full"
                            />
                        </div>
                    </>
                )}
                {!dayDetails.available && <p className="text-sm text-gray-500 italic">Toggle 'Available' to enter time slots.</p>}
            </div>
        </RetroModal>
    );
};


const PreferencesModal = ({ data, onSave, setShowModal, showModal }) => {
    const [prefDetails, setPrefDetails] = useState(data);
    useEffect(() => {
        setPrefDetails(data);
    }, [data, showModal]);

    const handleChange = (field, value) => {
        setPrefDetails(prev => ({ ...prev, [field]: value }));
    };

    const handleSave = () => {
        onSave(prefDetails);
    };

    return (
        <RetroModal open={showModal} onSave={handleSave} onClose={() => setShowModal(false)} title="Edit Caregiver Preferences">
            <div className="space-y-4 p-2">
                {/* Preferred Shift */}
                <div>
                    <label className='block text-[14px] text-black mb-1'>Preferred Shift</label>
                    <select
                        value={prefDetails.preferredShift}
                        onChange={(e) => handleChange('preferredShift', e.target.value)}
                        className="retro-input w-full">
                        <option value="">Select Shift</option>
                        <option value="Morning">Morning (AM)</option>
                        <option value="Afternoon">Afternoon (PM)</option>
                        <option value="Night">Night</option>
                        <option value="Overnight">Overnight</option>
                    </select>
                </div>

                {/* Max Weekly Hours */}
                <div>
                    <label className='block text-[14px] text-black mb-1'>Max Weekly Hours</label>
                    <input
                        type="number"
                        value={prefDetails.maxWeeklyHours}
                        onChange={(e) => handleChange('maxWeeklyHours', e.target.value)}
                        className="retro-input w-full"/>
                </div>

                {/* Preferred Clients/Region */}
                <div className='flex gap-4'>
                    <div className='w-1/2'>
                        <label className='block text-[14px] text-black mb-1'>Preferred Region/Zone</label>
                        <input
                            type="text"
                            value={prefDetails.region}
                            onChange={(e) => handleChange('region', e.target.value)}
                            placeholder="e.g. North Side"
                            className="retro-input w-full"/>
                    </div>
                    <div className='w-1/2'>
                        <label className='block text-[14px] text-black mb-1'>Max Travel Distance (mi)</label>
                        <input
                            type="number"
                            value={prefDetails.maxDistance}
                            onChange={(e) => handleChange('maxDistance', e.target.value)}
                            className="retro-input w-full"/>
                    </div>
                </div>

                {/* Weekend Only Checkbox */}
                <div className="flex items-center gap-2 pt-2">
                    <input
                        type="checkbox"
                        checked={prefDetails.weekendOnly}
                        onChange={(e) => handleChange('weekendOnly', e.target.checked)}
                    />
                    <label className="text-sm text-black">Weekend Only Availability</label>
                </div>

                {/* Notes */}
                <div>
                    <label className='block text-[14px] text-black mb-1'>Additional Notes</label>
                    <textarea
                        rows={3}
                        value={prefDetails.notes}
                        onChange={(e) => handleChange('notes', e.target.value)}
                        className="retro-input w-full"
                        placeholder="Any constraints, language preferences, etc."/>
                </div>
            </div>
        </RetroModal>
    );
};


const CaregiverAvailability = () => {
    const initialAvailability = [
        { day: 'Monday', available: true, start: '08:00', end: '17:00', overnight: false, travelDistance: '15' },
        { day: 'Tuesday', available: false, start: '', end: '', overnight: false, travelDistance: '' },
        { day: 'Wednesday', available: true, start: '09:00', end: '13:00', overnight: false, travelDistance: '10' },
        { day: 'Thursday', available: false, start: '', end: '', overnight: false, travelDistance: '' },
        { day: 'Friday', available: true, start: '18:00', end: '06:00', overnight: true, travelDistance: '20' },
        { day: 'Saturday', available: false, start: '', end: '', overnight: false, travelDistance: '' },
        { day: 'Sunday', available: true, start: '09:00', end: '17:00', overnight: false, travelDistance: '15' },
    ];
    const [availability, setAvailability] = useState(initialAvailability);
    const [isAvailModalOpen, setIsAvailModalOpen] = useState(false);
    const [currentSlot, setCurrentSlot] = useState(initialAvailability[0]);
    const [currentSlotIndex, setCurrentSlotIndex] = useState(0);

    const openAvailModal = (slot, index) => {
        setCurrentSlot(slot);
        setCurrentSlotIndex(index);
        setIsAvailModalOpen(true);
    };

    const saveAvailability = (updatedSlot) => {
        const updated = [...availability];
        updated[currentSlotIndex] = updatedSlot;
        setAvailability(updated);
        setIsAvailModalOpen(false);
    };

    // --- PREFERENCES STATE ---
    const initialPreferences = {
        preferredShift: 'Afternoon',
        maxWeeklyHours: '40',
        preferredClients: 'Seniors',
        region: 'North Side',
        maxDistance: '20',
        weekendOnly: false,
        notes: 'Available for short notice shifts.',
    };
    const [preferences, setPreferences] = useState(initialPreferences);
    const [isPrefModalOpen, setIsPrefModalOpen] = useState(false);

    const savePreferences = (updatedData) => {
        setPreferences(updatedData);
        setIsPrefModalOpen(false);
    };

    const collectData = () => {
        const payload = {
            availability,
            preferences,
        };
        console.log('Caregiver Data to Submit:', payload);
    };

    const getAvailabilityStatus = (slot) => {
        if (!slot.available) {
            return { status: 'Unavailable', detail: 'Not available this day.', style: 'bg-red-100 border-red-400 text-red-700' };
        }
        let time = `${slot.start} - ${slot.end}`;
        let notes = [];
        if (slot.overnight) notes.push('Overnight');
        if (slot.travelDistance) notes.push(`${slot.travelDistance} mi max`);
        
        return { 
            status: 'Available', 
            detail: `${time} (${notes.join(', ')})`, 
            style: 'bg-green-100 border-green-400 text-green-700' 
        };
    };

    return (
        <div className="p-2 w-full h-[72vh] overflow-auto mx-auto space-y-6">
            
            {/* Modals */}
            <AvailabilityModal 
                slot={currentSlot}
                onSave={saveAvailability}
                showModal={isAvailModalOpen}
                setShowModal={setIsAvailModalOpen}/>
            <PreferencesModal
                data={preferences}
                onSave={savePreferences}
                showModal={isPrefModalOpen}
                setShowModal={setIsPrefModalOpen}/>


            {/* Weekly Availability Section (Cards) */}
            <section className="border w-full">
                <div className='flex background-color justify-between items-center border-b p-2'>
                    <h2 className="text-[16px] font-semibold text-black">Weekly Availability</h2>
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 p-2">
                    {availability.map((slot, index) => {
                        const status = getAvailabilityStatus(slot);
                        return (
                            <div 
                                key={slot.day} 
                                className={`border p-4 shadow-sm cursor-pointer ${status.style}`}
                                onClick={() => openAvailModal(slot, index)}>
                                <h3 className="font-bold text-lg mb-1">{slot.day}</h3>
                                <p className="text-sm font-semibold">{status.status}</p>
                                <p className="text-xs truncate">{status.detail}</p>
                                <p className="text-xs mt-2 italic text-blue-600">Click to Edit</p>
                            </div>
                        );
                    })}
                </div>
            </section>

            {/* Preferences Section (Single Card Display) */}
            <section className="border ">
                <div className='flex justify-between items-center border-b background-color p-2'>
                    <h2 className="text-[16px] font-semibold text-black">General Preferences</h2>
                    <button
                        onClick={() => setIsPrefModalOpen(true)}
                        className="bg-[#2d21ce] text-white retro-btn text-sm py-1 px-3">
                        Edit Preferences
                    </button>
                </div>
                
                {/* Single, detailed Card for Preferences */}
                <div className="border border-gray-300 rounded-lg shadow-md ">
                    <div className="grid grid-cols-2 gap-4 text-sm">
                        <div className=" p-2 font-semibold text-gray-700">Preferred Shift:</div>
                        <div className=" p-2 text-gray-900">{preferences.preferredShift || 'Any'}</div>
                        
                        <div className=" p-2 font-semibold text-gray-700">Max Weekly Hours:</div>
                        <div className=" p-2 text-gray-900">{preferences.maxWeeklyHours || 'N/A'} hrs</div>

                        <div className=" p-2 font-semibold text-gray-700">Max Distance:</div>
                        <div className=" p-2 text-gray-900">{preferences.maxDistance || 'N/A'} miles</div>
                        
                        <div className=" p-2 font-semibold text-gray-700">Preferred Region:</div>
                        <div className=" p-2 text-gray-900">{preferences.region || 'Any'}</div>
                        
                        <div className=" p-2 font-semibold text-gray-700">Weekend Only:</div>
                        <div className=" p-2 text-gray-900">
                            <span className={`font-bold ${preferences.weekendOnly ? 'text-red-500' : 'text-green-500'}`}>
                                {preferences.weekendOnly ? 'Yes' : 'No'}
                            </span>
                        </div>
                        
                        <div className="font-semibold p-2 text-gray-700">Preferred Clients:</div>
                        <div className="text-gray-900 p-2">{preferences.preferredClients || 'Any'}</div>

                        <div className="font-semibold p-2 text-gray-700 col-span-2 mt-2 border-t pt-2">Notes:</div>
                        <div className="text-gray-900 p-2 italic col-span-2 break-words">{preferences.notes || 'No additional notes provided.'}</div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default CaregiverAvailability;