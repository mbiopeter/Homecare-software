import React, { useState } from 'react';

const initialNotifications = [
    { id: 1, label: "Email: Company news", enabled: true },
    { id: 2, label: "Email: Pay stub ready", enabled: true },
    { id: 3, label: "SMS: Time off updates", enabled: false },
    { id: 4, label: "Push: Security alerts", enabled: true },
];

const NotificationItem = ({ notification, onToggle }) => (
    <div className="flex items-center p-2">
        <input
            type="checkbox"
            id={`notif-${notification.id}`}
            checked={notification.enabled}
            onChange={() => onToggle(notification.id)}
            className="w-4 h-4 text-indigo-600 bg-gray-100 border-gray-300 rounded focus:ring-indigo-500"/>
        <label 
            htmlFor={`notif-${notification.id}`} 
            className="ml-3 text-base text-gray-700 font-medium">
            {notification.label}
        </label>
    </div>
);

const Notifications = () => {
    const [notifications, setNotifications] = useState(initialNotifications);
    const handleToggle = (id) => {
        setNotifications(prev =>
            prev.map(notif =>
                notif.id === id ? { ...notif, enabled: !notif.enabled } : notif
            )
        );
    };

    const handleSave = () => {
        const preferencesToSave = notifications
            .filter(n => n.enabled)
            .map(n => n.label);
            
        console.log("Saving new notification preferences:", preferencesToSave);
        alert("Notification preferences saved successfully!");
    };

    return (
        <div className="background-color shadow-md border text-black">
            
            <h2 className="text-xl font-bold text-gray-800 p-2 border-b">Notifications</h2>

            <div className="space-y-1 mb-6">
                {notifications.map(notif => (
                    <NotificationItem 
                        key={notif.id}
                        notification={notif}
                        onToggle={handleToggle}
                    />
                ))}
            </div>

            <button
                onClick={handleSave}
                className="retro-btn m-4">
                Save
            </button>
        </div>
    );
}

export default Notifications;