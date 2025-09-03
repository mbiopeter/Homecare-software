import React, { useState } from 'react';
import AddAlertIcon from '@mui/icons-material/AddAlert';
import DeleteIcon from '@mui/icons-material/Delete';
import InfoIcon from '@mui/icons-material/Info';
import WarningIcon from '@mui/icons-material/Warning';
import ErrorIcon from '@mui/icons-material/Error';
import ClearIcon from '@mui/icons-material/Clear';
import { useParams } from 'react-router-dom';

const alertIcons = {
    info: <InfoIcon className="text-blue-500" />,
    warning: <WarningIcon className="text-yellow-500" />,
    urgent: <ErrorIcon className="text-red-500" />,
};

export const initialAlerts = [
    {
        id: 1,
        type: 'info',
        title: 'Early Arrival',
        description: 'Caregiver will arrive 15 minutes early today.',
        date: '2025-07-02',
        time: '08:45',
        status: 'unread',
        name:'Mbio Peter'
    },
    {
        id: 2,
        type: 'urgent',
        title: 'Missed Medication',
        description: 'Client missed 2 doses of medication.',
        date: '2025-07-01',
        time: '12:30',
        status: 'read',
        name:'Mbio Peter'
    },
];

const ClientAlertPage = () => {
    const [alerts, setAlerts] = useState(initialAlerts);
    const [showModal, setShowModal] = useState(false);

    const addAlert = (newAlert) => {
        const alert = { id: Date.now(), ...newAlert };
        setAlerts((prev) => [alert, ...prev]);
    };

    const handleDelete = (id) => {
        setAlerts((prev) => prev.filter((a) => a.id !== id));
    };

    const markAsRead = (id) => {
        setAlerts((prev) =>
        prev.map((a) =>
            a.id === id && a.status === 'unread' ? { ...a, status: 'read' } : a
        )
        );
    };

    return (
        <div className="w-full max-w-7xl mx-auto px-4 py-6">
            <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-gray-800">Client Alerts</h2>
                <button
                onClick={() => setShowModal(true)}
                className="flex items-center gap-1 text-sm bg-blue-600 text-white px-3 py-1.5 rounded hover:bg-blue-700">
                <AddAlertIcon fontSize="small" />
                    Add Notification
                </button>
            </div>

            {/* Alerts Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {alerts.length === 0 ? (
                <p className="text-gray-500 text-sm">No alerts at the moment.</p>
                ) : (
                    alerts.map((alert) => (
                        <div
                        key={alert.id}
                        className={`flex items-start gap-3 border rounded-md p-4 bg-white shadow-sm relative ${alert.status === 'unread' ? 'border-blue-400' : 'border-gray-200'}`}>
                            <div className="mt-1">{alertIcons[alert.type]}</div>
                            <div className="flex-1">
                                <h4 className="font-semibold text-sm text-gray-800">{alert.title}</h4>
                                <p className="text-sm text-gray-600">{alert.description}</p>
                                <p className="text-xs text-gray-500 mt-1">
                                {alert.date} at {alert.time}
                                </p>

                                {alert.status === 'unread' && (
                                <button
                                    onClick={() => markAsRead(alert.id)}
                                    className="mt-1 text-xs text-blue-600 hover:underline">
                                    Mark as Read
                                </button>
                                )}
                            </div>
                            <button
                                onClick={() => handleDelete(alert.id)}
                                className="absolute top-2 right-2 text-gray-400 hover:text-red-500">
                                <DeleteIcon fontSize="small" />
                            </button>
                        </div>
                    ))
                )}
            </div>

            <AlertNotificationModal showModal={showModal} setShowModal={setShowModal} onSave={addAlert}/>
        </div>
    );
};

export default ClientAlertPage;


const AlertNotificationModal = ({ showModal, setShowModal, onSave }) => {
    const { category, clientName } = useParams();
    const decodedName = decodeURIComponent(clientName);

    const [form, setForm] = useState({
        title: '',
        description: '',
        date: '',
        time: '',
        type: 'info',
        status: 'unread',
        name: ''
    });

    const [errors, setErrors] = useState({});

    const handleChange = (field, value) => {
        setForm((prev) => ({ ...prev, [field]: value }));
        // Clear the error for the field being changed
        if (errors[field]) {
            setErrors((prev) => ({ ...prev, [field]: null }));
        }
    };

    const validateForm = () => {
        const newErrors = {};
        let isValid = true;
        if (!form.title.trim()) {
            newErrors.title = 'Title is required.';
            isValid = false;
        }
        if (!form.description.trim()) {
            newErrors.description = 'Description is required.';
            isValid = false;
        }
        if (!form.date) {
            newErrors.date = 'Date is required.';
            isValid = false;
        }
        if (!form.time) {
            newErrors.time = 'Time is required.';
            isValid = false;
        }
        setErrors(newErrors);
        return isValid;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!validateForm()) {
            return;
        }

        // Add the decoded name to the form before saving
        const finalForm = { ...form, name: decodedName };

        // onSave(finalForm);
        console.log(JSON.stringify(finalForm, null, 4));

        setForm({
            title: '',
            description: '',
            date: '',
            time: '',
            type: 'info',
            status: 'unread',
            name: decodedName,
        });
        setShowModal(false);
    };

    return (
        <div className={`fixed inset-0 bg-[#ffffff09] z-[9999] bg-opacity-50 flex justify-end items-start transition-opacity duration-500 ${showModal ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
            <div className={`h-full bg-white shadow-lg overflow-y-auto flex flex-col transition-all ease-linear duration-300 ${showModal ? 'w-full sm:w-1/2 md:w-1/3 lg:w-1/4' : 'w-0'}`}>
                {/* Header */}
                <div className="w-full shadow border-l sticky top-0 bg-[#272727] text-white flex items-center justify-between p-3">
                    <div className="flex items-center gap-1">
                        <ClearIcon
                            className="cursor-pointer"
                            onClick={() => setShowModal(false)}
                        />
                        <h6 className="text-sm font-bold">Create Notification</h6>
                    </div>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="flex flex-col flex-grow p-4 space-y-3 text-sm">
                    <div className="flex flex-col gap-1">
                        <label className="text-gray-600">Title<span className='text-red-700'> *</span></label>
                        <input
                            type="text"
                            value={form.title}
                            onChange={(e) => handleChange('title', e.target.value)}
                            className={`p-1 border rounded-sm outline-blue-500 ${errors.title ? 'border-red-500' : 'border-gray-300'}`}
                        />
                        {errors.title && <span className='text-red-500 text-[12px]'>{errors.title}</span>}
                    </div>

                    <div className="flex flex-col gap-1">
                        <label className="text-gray-600">Description<span className='text-red-700'> *</span></label>
                        <textarea
                            value={form.description}
                            onChange={(e) => handleChange('description', e.target.value)}
                            rows={2}
                            className={`p-1 border rounded-sm outline-blue-500 ${errors.description ? 'border-red-500' : 'border-gray-300'}`}
                        />
                        {errors.description && <span className='text-red-500 text-[12px]'>{errors.description}</span>}
                    </div>

                    <div className="flex gap-2">
                        <div className="flex-1 flex flex-col gap-1">
                            <label className="text-gray-600">Date<span className='text-red-700'> *</span></label>
                            <input
                                type="date"
                                value={form.date}
                                onChange={(e) => handleChange('date', e.target.value)}
                                className={`p-1 border rounded-sm outline-blue-500 ${errors.date ? 'border-red-500' : 'border-gray-300'}`}
                            />
                            {errors.date && <span className='text-red-500 text-[12px]'>{errors.date}</span>}
                        </div>
                        <div className="flex-1 flex flex-col gap-1">
                            <label className="text-gray-600">Time<span className='text-red-700'> *</span></label>
                            <input
                                type="time"
                                value={form.time}
                                onChange={(e) => handleChange('time', e.target.value)}
                                className={`p-1 border rounded-sm outline-blue-500 ${errors.time ? 'border-red-500' : 'border-gray-300'}`}
                            />
                            {errors.time && <span className='text-red-500 text-[12px]'>{errors.time}</span>}
                        </div>
                    </div>

                    <div className="flex flex-col gap-1">
                        <label className="text-gray-600">Type</label>
                        <select
                            value={form.type}
                            onChange={(e) => handleChange('type', e.target.value)}
                            className="p-1 border border-gray-300 rounded-sm outline-blue-500">
                            <option value="info">Info</option>
                            <option value="warning">Warning</option>
                            <option value="urgent">Urgent</option>
                        </select>
                    </div>

                    {/* Footer */}
                    <div className="mt-auto p-4 bg-white sticky bottom-0">
                        <button
                            type="submit"
                            className="w-full bg-blue-600 text-white py-2 rounded text-sm font-semibold hover:bg-blue-700">
                            Save Notification
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};