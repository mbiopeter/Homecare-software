import React, { useState } from 'react';
import CloseIcon from '@mui/icons-material/Close';

const NewAdlForm = ({ isOpen, onClose, onSubmit }) => {
    const [formData, setFormData] = useState({
        date: '',
        bathing: 'No',
        dressing: 'No',
        toileting: 'No',
        feeding: 'No',
        mobilitySupport: 'No',
        adlNotes: ''
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit(formData);
        onClose();
    };

    if (!isOpen) return null;

    return (
        <div className="relative bg-white rounded-lg shadow-lg max-w-lg w-full overflow-y-auto z-[10000]">
            <div className="flex justify-between items-center p-4 bg-gray-100 border-b border-gray-300">
                <h2 className="text-lg font-semibold text-gray-800">Add New ADL Entry</h2>
                <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
                    <CloseIcon />
                </button>
            </div>
            
            <div className="p-[20px]">
                <form onSubmit={handleSubmit}>
                    <div className="mb-4">
                        <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
                        <input
                            type="date"
                            name="date"
                            value={formData.date}
                            onChange={handleChange}
                            required
                            className="w-full p-2 border border-gray-300 rounded"
                        />
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4 mb-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Assisted with Bathing?</label>
                            <select
                                name="bathing"
                                value={formData.bathing}
                                onChange={handleChange}
                                className="w-full p-2 border border-gray-300 rounded"
                            >
                                <option value="Yes">Yes</option>
                                <option value="No">No</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Assisted with Dressing?</label>
                            <select
                                name="dressing"
                                value={formData.dressing}
                                onChange={handleChange}
                                className="w-full p-2 border border-gray-300 rounded"
                            >
                                <option value="Yes">Yes</option>
                                <option value="No">No</option>
                            </select>
                        </div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4 mb-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Assisted with Toileting?</label>
                            <select
                                name="toileting"
                                value={formData.toileting}
                                onChange={handleChange}
                                className="w-full p-2 border border-gray-300 rounded"
                            >
                                <option value="Yes">Yes</option>
                                <option value="No">No</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Assisted with Feeding?</label>
                            <select
                                name="feeding"
                                value={formData.feeding}
                                onChange={handleChange}
                                className="w-full p-2 border border-gray-300 rounded"
                            >
                                <option value="Yes">Yes</option>
                                <option value="No">No</option>
                            </select>
                        </div>
                    </div>
                    
                    <div className="mb-4">
                        <label className="block text-sm font-medium text-gray-700 mb-1">Mobility Support Provided?</label>
                        <select
                            name="mobilitySupport"
                            value={formData.mobilitySupport}
                            onChange={handleChange}
                            className="w-full p-2 border border-gray-300 rounded"
                        >
                            <option value="Yes">Yes</option>
                            <option value="No">No</option>
                        </select>
                    </div>
                    
                    <div className="mb-6">
                        <label className="block text-sm font-medium text-gray-700 mb-1">ADL Notes</label>
                        <textarea
                            name="adlNotes"
                            value={formData.adlNotes}
                            onChange={handleChange}
                            rows="3"
                            className="w-full p-2 border border-gray-300 rounded"
                            placeholder="Enter notes about the ADL assistance..."
                        />
                    </div>
                    
                    <div className="flex justify-end space-x-2">
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-4 py-2 border border-gray-300 rounded text-gray-700 hover:bg-gray-50"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                        >
                            Save
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default NewAdlForm;