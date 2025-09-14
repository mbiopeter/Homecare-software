import React, { useState } from 'react';

const CaregiverAvailability = () => {
    const [availability, setAvailability] = useState([
        { day: 'Monday', available: false, start: '', end: '', overnight: false, travelDistance: '' },
        { day: 'Tuesday', available: false, start: '', end: '', overnight: false, travelDistance: '' },
        { day: 'Wednesday', available: false, start: '', end: '', overnight: false, travelDistance: '' },
        { day: 'Thursday', available: false, start: '', end: '', overnight: false, travelDistance: '' },
        { day: 'Friday', available: false, start: '', end: '', overnight: false, travelDistance: '' },
        { day: 'Saturday', available: false, start: '', end: '', overnight: false, travelDistance: '' },
        { day: 'Sunday', available: false, start: '', end: '', overnight: false, travelDistance: '' },
    ]);

    const [preferences, setPreferences] = useState({
        preferredShift: '',
        maxWeeklyHours: '',
        preferredClients: '',
        region: '',
        maxDistance: '',
        weekendOnly: false,
        notes: '',
    });

    const updateAvailability = (index, field, value) => {
        const updated = [...availability];
        updated[index][field] = value;
        setAvailability(updated);
    };

    return (
        <div className="p-2 w-full h-[72vh] overflow-auto mx-auto space-y-6">
            <div className='w-full flex flex-row items-center justify-end'>
                <button className="retro-btn">
                    Save
                </button>
            </div>

            <section className="border background-color w-full p-2">
                <h2 className="text-[16px] font-semibold text-black border-b  pb-2 mb-4">Weekly Availability</h2>
                <div className="space-y-4">
                    {availability.map((slot, index) => (
                        <div key={slot.day} className="flex flex-wrap items-center gap-4  py-1">
                            <label className="w-24 font-medium text-black">{slot.day}</label>
                            <input
                                type="checkbox"
                                checked={slot.available}
                                onChange={(e) => updateAvailability(index, 'available', e.target.checked)}/>
                            {slot.available && (
                                <div className='flex flex-row gap-2 items-center'>
                                    <input
                                        type="time"
                                        value={slot.start}
                                        onChange={(e) => updateAvailability(index, 'start', e.target.value)}
                                        className=" w-full retro-input"/>
                                    <span className="text-black">to</span>
                                    <input
                                        type="time"
                                        value={slot.end}
                                        onChange={(e) => updateAvailability(index, 'end', e.target.value)}
                                        className="retro-input"/>

                                    <label className="text-sm text-black ml-4">Overnight</label>
                                    <input
                                        type="checkbox"
                                        checked={slot.overnight}
                                        onChange={(e) => updateAvailability(index, 'overnight', e.target.checked)}/>

                                    <label className="text-sm text-black text-nowrap ml-4">Max Distance (mi)</label>
                                    <input
                                        type="number"
                                        value={slot.travelDistance}
                                        onChange={(e) => updateAvailability(index, 'travelDistance', e.target.value)}
                                        className="retro-input "/>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </section>

            <section className="border background-color p-2">
                <h2 className="text-[16px] font-semibold text-black border-b  pb-2 mb-4">Preferences</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div  className='flex flex-row items-center gap-3'>
                        <label className="text-sm text-black">Preferred Shift</label>
                        <select
                            value={preferences.preferredShift}
                            onChange={(e) => setPreferences({ ...preferences, preferredShift: e.target.value })}
                            className="retro-input ">
                            <option value="">Select Shift</option>
                            <option value="Morning">Morning</option>
                            <option value="Afternoon">Afternoon</option>
                            <option value="Evening">Evening</option>
                            <option value="Night">Night</option>
                            <option value="Overnight">Overnight</option>
                        </select>
                    </div>

                    <div className='flex flex-row items-center gap-3'>
                        <label className="text-[14px] text-black">Max Weekly Hours</label>
                        <input
                            type="number"
                            value={preferences.maxWeeklyHours}
                            onChange={(e) => setPreferences({ ...preferences, maxWeeklyHours: e.target.value })}
                            className="retro-input"/>
                    </div>

                    <div  className='flex flex-row items-center gap-3'>
                        <label className="text-sm text-black">Preferred Clients</label>
                        <input
                            type="text"
                            value={preferences.preferredClients}
                            onChange={(e) => setPreferences({ ...preferences, preferredClients: e.target.value })}
                            placeholder="E.g., Seniors, dementia patients, children, etc."
                            className="retro-input"/>
                    </div>

                    <div  className='flex flex-row items-center gap-3'>
                        <label className="text-sm text-black">Preferred Region/Zone</label>
                        <input
                            type="text"
                            value={preferences.region}
                            onChange={(e) => setPreferences({ ...preferences, region: e.target.value })}
                            placeholder="E.g., Downtown, North Side, etc."
                            className="retro-input"/>
                    </div>

                    <div  className='flex flex-row items-center gap-3'>
                        <label className="text-sm text-black">Max Travel Distance (mi)</label>
                        <input
                            type="number"
                            value={preferences.maxDistance}
                            onChange={(e) => setPreferences({ ...preferences, maxDistance: e.target.value })}
                            className="retro-input"/>
                    </div>

                    <div className="flex items-center gap-2 mt-6">
                        <input
                            type="checkbox"
                            checked={preferences.weekendOnly}
                            onChange={(e) => setPreferences({ ...preferences, weekendOnly: e.target.checked })}/>
                            <label className="text-sm text-black">Weekend Only Availability</label>
                    </div>

                    <div className="sm:col-span-2 flex flex-row items-center gap-3">
                        <label className="text-sm text-black">Additional Notes</label>
                        <textarea
                        rows={4}
                        value={preferences.notes}
                        onChange={(e) => setPreferences({ ...preferences, notes: e.target.value })}
                        className="retro-input"
                        placeholder="Any constraints, language preferences, certifications needed for specific clients, etc."/>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default CaregiverAvailability;
