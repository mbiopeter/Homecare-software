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
        <div className="py-6 w-full h-[72vh] overflow-auto px-10 mx-auto space-y-6">
            <div className='w-full flex flex-row items-center justify-end'>
                <button className="bg-[#2b2279] text-white px-4 py-2 cursor-pointer rounded text-sm hover:bg-blue-700">
                    Save
                </button>
            </div>

            <section className="border border-gray-200 shadow-md p-4 rounded">
                <h2 className="text-[16px] font-semibold text-gray-700 border-b border-b-gray-300 pb-2 mb-4">Weekly Availability</h2>
                <div className="space-y-4">
                    {availability.map((slot, index) => (
                        <div key={slot.day} className="flex flex-wrap items-center gap-4 bg-gray-100 py-1">
                            <label className="w-24 font-medium text-gray-600">{slot.day}</label>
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
                                        className="border w-[150px] text-gray-700 border-gray-300 outline-blue-400 p-2 rounded  "/>
                                    <span className="text-gray-500">to</span>
                                    <input
                                        type="time"
                                        value={slot.end}
                                        onChange={(e) => updateAvailability(index, 'end', e.target.value)}
                                        className="border p-2 w-[150px] rounded text-gray-700 border-gray-300 outline-blue-400"/>

                                    <label className="text-sm text-gray-500 ml-4">Overnight</label>
                                    <input
                                        type="checkbox"
                                        checked={slot.overnight}
                                        onChange={(e) => updateAvailability(index, 'overnight', e.target.checked)}/>

                                    <label className="text-sm text-gray-500 ml-4">Max Distance (mi)</label>
                                    <input
                                        type="number"
                                        value={slot.travelDistance}
                                        onChange={(e) => updateAvailability(index, 'travelDistance', e.target.value)}
                                        className="border w-[150px] p-2 rounded text-gray-700 border-gray-300 outline-blue-400 "/>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </section>

            <section className="border border-gray-200 shadow-md p-4 rounded">
                <h2 className="text-[16px] font-semibold text-gray-700 border-b border-b-gray-300 pb-2 mb-4">Preferences</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                        <label className="text-sm text-gray-600">Preferred Shift</label>
                        <select
                            value={preferences.preferredShift}
                            onChange={(e) => setPreferences({ ...preferences, preferredShift: e.target.value })}
                            className="border p-2 w-full rounded border-gray-300">
                            <option value="">Select Shift</option>
                            <option value="Morning">Morning</option>
                            <option value="Afternoon">Afternoon</option>
                            <option value="Evening">Evening</option>
                            <option value="Night">Night</option>
                            <option value="Overnight">Overnight</option>
                        </select>
                    </div>

                    <div>
                        <label className="text-[14px] text-gray-600">Max Weekly Hours</label>
                        <input
                            type="number"
                            value={preferences.maxWeeklyHours}
                            onChange={(e) => setPreferences({ ...preferences, maxWeeklyHours: e.target.value })}
                            className="border p-2 w-full rounded border-gray-300 text-gray-700  outline-blue-400"/>
                    </div>

                    <div>
                        <label className="text-sm text-gray-600">Preferred Clients</label>
                        <input
                            type="text"
                            value={preferences.preferredClients}
                            onChange={(e) => setPreferences({ ...preferences, preferredClients: e.target.value })}
                            placeholder="E.g., Seniors, dementia patients, children, etc."
                            className="border p-2 w-full rounded text-gray-700 border-gray-300 outline-blue-400"/>
                    </div>

                    <div>
                        <label className="text-sm text-gray-600">Preferred Region/Zone</label>
                        <input
                            type="text"
                            value={preferences.region}
                            onChange={(e) => setPreferences({ ...preferences, region: e.target.value })}
                            placeholder="E.g., Downtown, North Side, etc."
                            className="border p-2 w-full rounded text-gray-700 border-gray-300 outline-blue-400"/>
                    </div>

                    <div>
                        <label className="text-sm text-gray-600">Max Travel Distance (mi)</label>
                        <input
                            type="number"
                            value={preferences.maxDistance}
                            onChange={(e) => setPreferences({ ...preferences, maxDistance: e.target.value })}
                            className="border p-2 w-full rounded text-gray-700 border-gray-300 outline-blue-400"/>
                    </div>

                    <div className="flex items-center gap-2 mt-6">
                        <input
                            type="checkbox"
                            checked={preferences.weekendOnly}
                            onChange={(e) => setPreferences({ ...preferences, weekendOnly: e.target.checked })}/>
                            <label className="text-sm text-gray-600">Weekend Only Availability</label>
                    </div>

                    <div className="sm:col-span-2">
                        <label className="text-sm text-gray-600">Additional Notes</label>
                        <textarea
                        rows={4}
                        value={preferences.notes}
                        onChange={(e) => setPreferences({ ...preferences, notes: e.target.value })}
                        className="border p-2 w-full rounded text-gray-700 border-gray-300 outline-blue-400"
                        placeholder="Any constraints, language preferences, certifications needed for specific clients, etc."/>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default CaregiverAvailability;
