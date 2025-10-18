import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Clock, ArrowLeft, X } from "lucide-react";
import NotificationsIcon from '@mui/icons-material/Notifications';

const NotificationModal = ({isOpen, onClose }) => {
    const [selectedNotification, setSelectedNotification] = useState(null);

    const notifications = [
        {
            date: "1 JUN 2024",
            items: [
                {
                    title: "Clock Out Alert – you are late clocking out for your shift ending 3:00 pm",
                    time: "Sent at 2:58 PM",
                    details:
                        "You were late clocking out for your scheduled shift which ended at 3:00 PM. Please ensure to clock out on time to avoid future discrepancies.",
                },
                {
                    title: "Break Alert – you missed your scheduled break at 11:00 am",
                    time: "Sent at 11:15 AM",
                    details:
                        "You missed your scheduled break at 11:00 AM. Regular breaks are important for your health and productivity.",
                },
            ],
        },
        {
            date: "2 JUN 2024",
            items: [
                {
                    title: "Shift Reminder – your shift starts at 9:00 am tomorrow",
                    time: "Sent at 4:30 PM",
                    details:
                        "This is a reminder that your next shift begins at 9:00 AM tomorrow. Please ensure you are logged in and ready before your shift starts.",
                },
                {
                    title: "Overtime Alert – you have been working overtime today",
                    time: "Sent at 5:45 PM",
                    details:
                        "You have exceeded your scheduled working hours for today. Please review your time logs to confirm accuracy.",
                },
            ],
        },
        {
            date: "3 JUN 2024",
            items: [
                {
                    title: "Early Clock In Alert – you clocked in 30 minutes early",
                    time: "Sent at 8:05 AM",
                    details:
                        "You clocked in 30 minutes earlier than your scheduled start time. Adjustments may be applied automatically depending on your shift policy.",
                },
            ],
        },
    ];

    const handleSelect = (item) => setSelectedNotification(item);
    const handleBack = () => setSelectedNotification(null);

    return (
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 flex justify-end items-start mt-10 mr-0 z-50">
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 50 }}
                        transition={{ duration: 0.3 }}
                        className="relative bg-white shadow-xl border-r-4 border-l border-l-gray-300  w-[520px] h-[95vh] overflow-hidden ">
                        <div className="absolute top-0 z-51 left-0 w-full h-[6px] animate-[gradientMove_3s_linear_infinite]"
                            style={{background: "linear-gradient(90deg, #3b82f6, #9333ea, #ec4899, #3b82f6)",
                            backgroundSize: "200% 100%",}}>
                        </div>
                        {/* Header */}
                        <div className="flex justify-between items-center px-5 py-4 border-b border-gray-400 background-color">
                            <h2 className="text-[18px] font-semibold text-gray-800">Alerts</h2>
                            <div className="flex items-center gap-2">
                                <button
                                    onClick={onClose}
                                    className="px-2 py-1 flex flex-row items-center gap-2 rounded-md bg-red-700 cursor-pointer"
                                    aria-label="Close modal">
                                    <X className="w-5 h-5 text-white" />
                                    <span className="text-[12px] font-bold">Close</span>
                                </button>
                            </div>
                        </div>

                        {/* Body */}
                        <div className="flex-1 overflow-y-auto no-scrollbar p-4">
                            <AnimatePresence mode="wait">
                                {!selectedNotification ? (
                                    <motion.div
                                        key="list-view"
                                        initial={{ opacity: 0, x: 20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, x: -20 }}
                                        transition={{ duration: 0.3 }}
                                        className="space-y-6">
                                        {notifications.map((group, idx) => (
                                            <div key={idx}>
                                                <h3 className="text-sm font-semibold text-black mb-2">
                                                    {group.date}
                                                </h3>
                                                <div className="space-y-3">
                                                    {group.items.map((item, i) => (
                                                        <div
                                                            key={i}
                                                            onClick={() => handleSelect(item)}
                                                            className="p-3 border border-gray-300 rounded-md cursor-pointer transition flex justify-between items-start hover:bg-gray-200">
                                                            <div className="flex items-start gap-2">
                                                                <NotificationsIcon className="w-6 h-6 text-gray-700  mt-1" />
                                                                <div>
                                                                    <p className="text-gray-800 text-sm font-medium leading-snug">
                                                                        {item.title}
                                                                    </p>
                                                                    <p className="text-xs text-gray-500 mt-1">
                                                                        {item.time}
                                                                    </p>
                                                                </div>
                                                            </div>
                                                            <span className="text-gray-400">{'›'}</span>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        ))}
                                    </motion.div>
                                ) : (
                                    <motion.div
                                        key="details-view"
                                        initial={{ opacity: 0, x: 20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, x: -20 }}
                                        transition={{ duration: 0.3 }}
                                        className="space-y-4">
                                        <button
                                            onClick={handleBack}
                                            className="flex items-center text-gray-600 hover:text-gray-800 mb-2"
                                        >
                                            <ArrowLeft className="w-4 h-4 mr-1" /> Back
                                        </button>
                                        <div className="retro-shadow border background-color p-4">
                                            <h3 className="text-lg font-semibold text-gray-800 mb-2">
                                                {selectedNotification.title}
                                            </h3>
                                            <p className="text-sm text-gray-500 mb-4">
                                                {selectedNotification.time}
                                            </p>
                                            <p className="text-gray-700 leading-relaxed">
                                                {selectedNotification.details}
                                            </p>
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
};

export default NotificationModal;
