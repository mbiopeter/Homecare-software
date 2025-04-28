import React, { useState } from 'react';
import CloseIcon from '@mui/icons-material/Close';

const NewAttributeCardPop = ({ onClose, onSave }) => {
    const [attributeData, setAttributeData] = useState({
        customAttributes: '',
        lifestyleHobbies: '',
        carePreferences: '',
        preferredMeals: '',
        exerciseRoutine: '',
        allergyInfo: ''
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setAttributeData(prevState => ({
            ...prevState,
            [name]: value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onSave(attributeData);
    };

    return (
        <div className="w-full">
            {/* Header with title and close button */}
            <div className="flex justify-between items-center p-4 border-b border-gray-300">
                <h2 className="text-xl font-semibold text-gray-800">Add New Patient Attributes</h2>
                <button 
                    onClick={onClose} 
                    className="text-gray-500 hover:text-gray-700 transition-colors"
                >
                    <CloseIcon />
                </button>
            </div>

            {/* Form body */}
            <form onSubmit={handleSubmit} className="p-4">
                <div className="space-y-4">
                    {/* Custom Patient Attributes */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Custom Patient Attributes
                        </label>
                        <textarea
                            name="customAttributes"
                            rows="2"
                            value={attributeData.customAttributes}
                            onChange={handleChange}
                            className="w-full p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                            placeholder="Enter patient attributes"
                            required
                        ></textarea>
                    </div>

                    {/* Lifestyle & Hobbies */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Lifestyle & Hobbies
                        </label>
                        <textarea
                            name="lifestyleHobbies"
                            rows="2"
                            value={attributeData.lifestyleHobbies}
                            onChange={handleChange}
                            className="w-full p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                            placeholder="Enter lifestyle and hobbies"
                        ></textarea>
                    </div>

                    {/* Care Preferences */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Care Preferences
                        </label>
                        <textarea
                            name="carePreferences"
                            rows="2"
                            value={attributeData.carePreferences}
                            onChange={handleChange}
                            className="w-full p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                            placeholder="Enter care preferences"
                        ></textarea>
                    </div>

                    {/* Preferred Meal Types */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Preferred Meal Types
                        </label>
                        <textarea
                            name="preferredMeals"
                            rows="2"
                            value={attributeData.preferredMeals}
                            onChange={handleChange}
                            className="w-full p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                            placeholder="Enter preferred meal types"
                        ></textarea>
                    </div>

                    {/* Exercise Routine */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Exercise Routine
                        </label>
                        <textarea
                            name="exerciseRoutine"
                            rows="2"
                            value={attributeData.exerciseRoutine}
                            onChange={handleChange}
                            className="w-full p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                            placeholder="Enter exercise routine"
                        ></textarea>
                    </div>

                    {/* Allergy Information */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Allergy Information
                        </label>
                        <textarea
                            name="allergyInfo"
                            rows="2"
                            value={attributeData.allergyInfo}
                            onChange={handleChange}
                            className="w-full p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                            placeholder="Enter allergy information"
                        ></textarea>
                    </div>
                </div>

                {/* Buttons */}
                <div className="mt-6 flex justify-end space-x-3">
                    <button
                        type="button"
                        onClick={onClose}
                        className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                    >
                        Cancel
                    </button>
                    <button
                        type="submit"
                        className="px-4 py-2 bg-blue-600 border border-transparent rounded-md text-sm font-medium text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                    >
                        Save
                    </button>
                </div>
            </form>
        </div>
    );
};

export default NewAttributeCardPop;