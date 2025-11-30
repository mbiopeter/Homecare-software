import React, { useContext, useState } from 'react';
import AddAlertIcon from '@mui/icons-material/AddAlert';
import DeleteIcon from '@mui/icons-material/Delete';
import InfoIcon from '@mui/icons-material/Info';
import WarningIcon from '@mui/icons-material/Warning';
import ErrorIcon from '@mui/icons-material/Error';
import ClearIcon from '@mui/icons-material/Clear';
import { useParams } from 'react-router-dom';
import { RetroModal } from '../../components/RetroModal';
import { ToastModal } from '../../components/ToastModal';
import axios from 'axios';
import { getGlobalCaregiverDetails, getGlobalClientDetails, VisitsContext } from '../../api/FetchContextApi';
import { useEffect } from 'react';
import { ConfirmationModal } from '../../components/ConfirmationModal';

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

const AllAlerts = async (userId, userName = 'Unknown') => {
    try {
        const response = await axios.get(
            `https://api.clockincare.com/SYS/sys?userID=${userId}&desc=FetchingUserNotificationsByUserId&token=8BNR07ZWn1uNledBWI5dVa3Y2GuU1z0xk%2FtUgsFScS3v17X3yiy5o%2BxSPsuvEgDYMND1e%2F87bVMyt%2FFVHisq258eOH7ZlTp0xqu7pwFjfeXDlZ19C%2FG3Ucf6uDjIl6T2FbBKrshEIRkA18Gx2bPSLccgEp8ZjARonVhZqgDS3d09ikSVBB9mPbcjvVzSRMMZTTdo%2B2TuZKjyO5I7%2Bz1ZWNBP%2BwXjQas9o%2F6wa6YXL62mfFP%2B8mNEN50x0ghUYt32rvkrKp%2B62h3HL0JRyLqsBN%2BS8B3lQ4TaIuU4cfrKLuRmXDMHLy4b83MNQ4b0AgCK8bv94Ex38vKgvNWzKOKs8Auf%2BvdMgEkxcbWnGFQXdtUhIz3dYH9tURnT%2Fijq`,
            {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem('token')}`
                }
            }
        );

        const rawData = response.data; 
        if (!Array.isArray(rawData) || !rawData.length) return [];

        const notifications = rawData[0].userNotifications || [];

        const formattedAlerts = notifications.map((item, index) => ({
            id: item.userNotificationId, 
            type: 'info',
            title: item.title,
            description: item.details,
            date: item.sentDateTime.split(' ')[0],
            time: item.time || item.sentDateTime.split(' ')[1],
            status: item.isSeen ? 'read' : 'unread',
            name: userName
        }));

        return formattedAlerts;

    } catch (error) {
        console.error('Failed to fetch user alerts:', error);
        return [];
    }
};

const ClientAlertPage = () => {
    const [alerts, setAlerts] = useState([]);
    const [showModal, setShowModal] = useState(false);

    const addAlert = (newAlert) => {
        const alert = { id: Date.now(), ...newAlert };
        setAlerts((prev) => [alert, ...prev]);
    };

    const { clientId, clientName } = useParams();
    const[showPopUp, setShowPopUp] = useState(false);
    const[popUpTitle, setPopUpTitle] = useState('');
    const[popUpMessage, setPopUpMessage] = useState('');

    const[showConfirmModal, setShowConfirmModal] = useState(false);
    const[confirmationHeader, setConfirmationHeader] = useState('');
    const[confirmationMessage, setConfirmationMessage] = useState('');
    const[selectedId,setselectedId] = useState();

    const handleDelete = (id) => {
        setselectedId(id);
        setShowConfirmModal(true);
        setConfirmationHeader('Delete');
        setConfirmationMessage('Do you want to delete these alert, action cannot be undone!')
    }
    const handleActualDelete = async () => {
        try{
            if(!selectedId){
                return;
            }
            const response = await axios.delete(`https://api.clockincare.com/UserNotification/${selectedId}`, {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem('token')}`
                }
            });
            if(response){
                setAlerts((prev) => prev.filter((a) => a.id !== selectedId));
                setShowPopUp(true);
                setPopUpTitle("Alert");
                setPopUpMessage("Alert deleted successfully!");
            }            
        } catch(error){
            console.log(error);
            setShowPopUp(true);
            setPopUpTitle("Alert");
            setPopUpMessage("Unable to delete Alert at the moment!");
        }

    };
    const { fetchCaregiversDetails } = useContext(VisitsContext);

    useEffect(() => {
        fetchCaregiversDetails();
    },[clientId])

    const allClientDetails = getGlobalClientDetails();

    const [selectedClient, setSelectedClient] = useState({});

    useEffect(() => {
        const Client = allClientDetails?.find((c) => String(c.clientId) === String(clientId));
        setSelectedClient(Client?.user?.userId || {});
    }, [clientId, allClientDetails]);

    useEffect(() => {
        const fetch = async() => {
            const alertsdata = await AllAlerts(selectedClient, clientName);
            setAlerts(alertsdata);
        }
        fetch(clientId);
    },[selectedClient, clientId])

    const markAsRead = (id) => {
        setAlerts((prev) =>
        prev.map((a) =>
            a.id === id && a.status === 'unread' ? { ...a, status: 'read' } : a
        )
        );
    };

    return (
        <>
            {showPopUp && <ToastModal
                title={popUpTitle}
                message={popUpMessage}
                onClose={() => setShowPopUp(false)}
            />}
                {showConfirmModal &&<ConfirmationModal
                    title={confirmationHeader}
                    message={confirmationMessage}
                    onClose={() => setShowConfirmModal(false)}
                    onSave={ () =>{
                        handleActualDelete();
                        setShowConfirmModal(false);
                    }}
                    setShowConfirmModal={setShowConfirmModal}
                />}
            <div className="w-full mx-auto p-2">
                <div className="flex items-center justify-between mb-2">
                    <h2 className="text-[16px] font-bold text-gray-800">Client Alerts</h2>
                    <button
                    onClick={() => setShowModal(true)}
                    className="retro-btn flex items-center gap-2">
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
                            className={`flex items-start gap-3 border  p-4 background-color  relative ${alert.status === 'unread' ? 'border-blue-400' : 'border-black'}`}>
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
                                    className="absolute top-2 right-2 text-gray-900 hover:text-red-500">
                                    <DeleteIcon fontSize="small" />
                                </button>
                            </div>
                        ))
                    )}
                </div>

                <AlertNotificationModal showModal={showModal} setShowModal={setShowModal} onSave={addAlert}/>
            </div>
        </>
    );
};

export default ClientAlertPage;


const AlertNotificationModal = ({ showModal, setShowModal, onSave }) => {
    const { clientId, clientName } = useParams();
    const decodedName = decodeURIComponent(clientName);
    const[showPopUp, setShowPopUp] = useState(false);
    const[popUpTitle, setPopUpTitle] = useState('');
    const[popUpMessage, setPopUpMessage] = useState('');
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
        if (errors[field]) {
            setErrors((prev) => ({ ...prev, [field]: null }));
        }
    };

    const { fetchCaregiversDetails } = useContext(VisitsContext);

    useEffect(() => {
        fetchCaregiversDetails();
    },[clientId])

    const allClientDetails = getGlobalClientDetails();

    const [selectedClient, setSelectedClient] = useState({});

    useEffect(() => {
        const Client = allClientDetails?.find((c) => String(c.clientId) === String(clientId));
        setSelectedClient(Client?.user?.userId || {});
    }, [clientId, allClientDetails]);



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

    const[loading, setLoading] = useState(false);
    const handleSubmit = async (e) => {
        if (!validateForm()) return;
        setLoading(true);
        try {
            const payload = {
                title: form.title,
                time: form.time,
                details: form.description,
                sentDateTime: new Date().toISOString().replace('Z', '').split('.')[0],
                isSeen: false,
                user: {
                    userId:selectedClient
                }
            };

            console.log("Submitting to /UserNotification:", JSON.stringify(payload, null, 4));

            const response = await axios.post(
                "https://api.clockincare.com/UserNotification",
                payload,
                {
                    headers: {
                        "Content-Type": "application/json",
                        "Authorization": `Bearer ${localStorage.getItem('token')}`
                    }
                }
            );

            if(response.data){
                const savedData = {
                    id: response.data.userNotificationId || null,
                    type: form.type || 'info', 
                    title: response.data.title,
                    description: response.data.details,
                    date: form.date || new Date().toISOString().split('T')[0],
                    time: response.data.time || form.time,
                    status: response.data.isSeen ? 'read' : 'unread',
                    name: decodedName
                };
                onSave(savedData);
                setForm({
                    title: '',
                    description: '',
                    date: '',
                    time: '',
                    type: 'info',
                    status: 'unread',
                    name: decodedName,
                });
                setShowPopUp(true);
                setPopUpTitle("Alert");
                setPopUpMessage("Alert sent successfully!");
                setShowModal(false);
            }
        } catch (err) {
            console.log(err);
            setShowPopUp(true);
            setPopUpTitle("Alert");
            setPopUpMessage("Failed to save alert. Please try again later.");
        } finally{
            setLoading(false);
        }
    };


    return (
        <>
            {showPopUp && <ToastModal
                title={popUpTitle}
                message={popUpMessage}
                onClose={() => setShowPopUp(false)}
            />}
            <RetroModal open={showModal} onSave={handleSubmit} loading={loading} onClose={() => setShowModal(false)} title="Alerts">
                {/* Form */}
                <form onSubmit={handleSubmit} className="flex flex-col flex-grow p-4 space-y-3 text-sm">
                    <div className="flex flex-col gap-1">
                        <label className="text-gray-600">Title<span className='text-red-700'> *</span></label>
                        <input
                            type="text"
                            value={form.title}
                            onChange={(e) => handleChange('title', e.target.value)}
                            className={`retro-input ${errors.title && 'border-red-500'}`}
                        />
                        {errors.title && <span className='text-red-500 text-[12px]'>{errors.title}</span>}
                    </div>

                    <div className="flex flex-col gap-1">
                        <label className="text-gray-600">Description<span className='text-red-700'> *</span></label>
                        <textarea
                            value={form.description}
                            onChange={(e) => handleChange('description', e.target.value)}
                            rows={2}
                            className={`retro-input ${errors.description && 'border-red-500'}`}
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
                                className={`retro-input ${errors.date && 'border-red-500'}`}
                            />
                            {errors.date && <span className='text-red-500 text-[12px]'>{errors.date}</span>}
                        </div>
                        <div className="flex-1 flex flex-col gap-1">
                            <label className="text-gray-600">Time<span className='text-red-700'> *</span></label>
                            <input
                                type="time"
                                value={form.time}
                                onChange={(e) => handleChange('time', e.target.value)}
                                className={`retro-input ${errors.time && 'border-red-500'}`}
                            />
                            {errors.time && <span className='text-red-500 text-[12px]'>{errors.time}</span>}
                        </div>
                    </div>

                    <div className="flex flex-col gap-1">
                        <label className="text-gray-600">Type</label>
                        <select
                            value={form.type}
                            onChange={(e) => handleChange('type', e.target.value)}
                            className="retro-input">
                            <option value="info">Info</option>
                            <option value="warning">Warning</option>
                            <option value="urgent">Urgent</option>
                        </select>
                    </div>
                </form>
            </RetroModal>
        </>
    );
};