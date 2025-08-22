import React, { useState } from 'react';
import ClearIcon from '@mui/icons-material/Clear';

const AddAttributes = ({ showAddAttributes, setShowAddAttributes }) => {
    const [title, setTitle] = useState('');
    const [date, setDate] = useState('');
    const [customAttributes, setCustomAttributes] = useState('');
    const [lifestyleHobbies, setLifestyleHobbies] = useState('');
    const [carePreferences, setCarePreferences] = useState('');
    const [preferredMeals, setPreferredMeals] = useState('');
    const [exerciseRoutine, setExerciseRoutine] = useState('');
    const [allergyInfo, setAllergyInfo] = useState('');

    const handleSave = () => {
        const payload = {
            title,
            date,
            customAttributes,
            lifestyleHobbies,
            carePreferences,
            preferredMeals,
            exerciseRoutine,
            allergyInfo,
        };
        console.log('Attributes Payload:', JSON.stringify(payload, null, 4));
    };

    return (
        <div className={`fixed inset-0 bg-[#ffffff09] z-9999 bg-opacity-50 flex justify-end items-start transition-opacity duration-500 ${showAddAttributes ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
            <div className={`h-full bg-white shadow-lg overflow-y-auto flex flex-col transition-all ease-linear duration-300 ${showAddAttributes ? 'w-full sm:w-1/2 md:w-1/3' : 'w-0'}`}>
                
                {/* Header */}
                <div className='w-full flex gap-2 items-center p-2 bg-[#4D4D4DFF]'>
                    <ClearIcon className='text-white cursor-pointer' onClick={() => setShowAddAttributes(false)} />
                    <h6 className='text-white text-nowrap'>Add Attributes</h6>
                </div>

                {/* Form Fields */}
                <div className='overflow-x-hidden'>

                    {/* Title */}
                    <div className='flex flex-col gap-1 p-4'>
                        <label className='text-[12px] text-gray-700'>Title</label>
                        <input
                            type="text"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            className='border py-2 text-[14px] border-gray-200 px-2 rounded outline-none'
                        />
                    </div>

                    {/* Date */}
                    <div className='flex flex-col gap-1 p-4'>
                        <label className='text-[12px] text-gray-700'>Date</label>
                        <input
                            type="date"
                            value={date}
                            onChange={(e) => setDate(e.target.value)}
                            className='border py-2 text-[14px] border-gray-200 px-2 rounded outline-none'
                        />
                    </div>

                    {/* Custom Attributes */}
                    <div className='flex flex-col gap-1 p-4'>
                        <label className='text-[12px] text-gray-700'>Custom Attributes</label>
                        <textarea
                            value={customAttributes}
                            onChange={(e) => setCustomAttributes(e.target.value)}
                            className='border h-20 resize-none py-2 text-[14px] border-gray-200 px-2 rounded outline-none'
                        ></textarea>
                    </div>

                    {/* Lifestyle & Hobbies */}
                    <div className='flex flex-col gap-1 p-4'>
                        <label className='text-[12px] text-gray-700'>Lifestyle & Hobbies</label>
                        <textarea
                            value={lifestyleHobbies}
                            onChange={(e) => setLifestyleHobbies(e.target.value)}
                            className='border h-20 resize-none py-2 text-[14px] border-gray-200 px-2 rounded outline-none'
                        ></textarea>
                    </div>

                    {/* Care Preferences */}
                    <div className='flex flex-col gap-1 p-4'>
                        <label className='text-[12px] text-gray-700'>Care Preferences</label>
                        <textarea
                            value={carePreferences}
                            onChange={(e) => setCarePreferences(e.target.value)}
                            className='border h-20 resize-none py-2 text-[14px] border-gray-200 px-2 rounded outline-none'
                        ></textarea>
                    </div>

                    {/* Preferred Meals */}
                    <div className='flex flex-col gap-1 p-4'>
                        <label className='text-[12px] text-gray-700'>Preferred Meals</label>
                        <textarea
                            value={preferredMeals}
                            onChange={(e) => setPreferredMeals(e.target.value)}
                            className='border h-20 resize-none py-2 text-[14px] border-gray-200 px-2 rounded outline-none'
                        ></textarea>
                    </div>

                    {/* Exercise Routine */}
                    <div className='flex flex-col gap-1 p-4'>
                        <label className='text-[12px] text-gray-700'>Exercise Routine</label>
                        <textarea
                            value={exerciseRoutine}
                            onChange={(e) => setExerciseRoutine(e.target.value)}
                            className='border h-20 resize-none py-2 text-[14px] border-gray-200 px-2 rounded outline-none'
                        ></textarea>
                    </div>

                    {/* Allergy Info */}
                    <div className='flex flex-col gap-1 p-4'>
                        <label className='text-[12px] text-gray-700'>Allergy Information</label>
                        <textarea
                            value={allergyInfo}
                            onChange={(e) => setAllergyInfo(e.target.value)}
                            className='border h-20 resize-none py-2 text-[14px] border-gray-200 px-2 rounded outline-none'
                        ></textarea>
                    </div>
                </div>

                {/* Footer Buttons */}
                <div className="w-full p-4 shadow border-t border-t-gray-200 flex items-center justify-between">
                    <button
                        onClick={() => setShowAddAttributes(false)}
                        className='w-25 p-2 bg-gray-200 hover:bg-gray-100 transition-all ease-linear duration-500 rounded border-2 border-gray-300 text-[13px] text-gray-700 cursor-pointer'>
                        Cancel
                    </button>
                    <button
                        onClick={handleSave}
                        className='w-25 p-2 bg-gray-200 hover:bg-gray-100 transition-all ease-linear duration-500 rounded border-dotted border-2 border-gray-300 text-[13px] text-gray-700 cursor-pointer'>
                        Save
                    </button>
                </div>
            </div>
        </div>
    );
};

export default AddAttributes;
