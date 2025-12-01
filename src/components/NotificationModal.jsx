import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, X } from "lucide-react";
import NotificationsIcon from "@mui/icons-material/Notifications";
import { handleFetchUserId } from "../api/admin";
import { AllAlerts } from "../api/Alert";
import axios from "axios";

function formatTime(sentDateTime) {
    if (!sentDateTime) return "";

    const timePart = sentDateTime.split(" ")[1]?.split(".")[0];
    if (!timePart) return "";

    const [hour, minute] = timePart.split(":");
    const date = new Date();
    date.setHours(hour);
    date.setMinutes(minute);

    return date.toLocaleTimeString([], {
        hour: "numeric",
        minute: "2-digit",
    });
}

function formatDate(isoDate) {
    const date = new Date(isoDate);
    const day = date.getDate();
    const year = date.getFullYear();

    const monthNames = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];
    const month = monthNames[date.getMonth()];

    return `${day} ${month} ${year}`;
}


const NotificationModal = ({ isOpen, onClose, user }) => {
    const [selectedNotification, setSelectedNotification] = useState(null);
    const [visibleGroups, setVisibleGroups] = useState(1);

    // Notification data: 12 today, 20 older (10 + 10)
/*     const notifications = [
        {
            date: "19 OCT 2025", // today
            items: Array.from({ length: 12 }).map((_, i) => ({
                title: `Today's Notification #${i + 1}`,
                time: `Sent at ${8 + Math.floor(i / 2)}:${(i % 2) * 30} AM`,
                details: `This is the detail for today's notification number ${i + 1}.`,
            })),
        },
        {
            date: "18 OCT 2025",
            items: Array.from({ length: 10 }).map((_, i) => ({
                title: `Yesterday's Notification #${i + 1}`,
                time: `Sent at ${9 + Math.floor(i / 2)}:${(i % 2) * 30} AM`,
                details: `This is the detail for yesterday's notification number ${i + 1}.`,
            })),
        },
        {
            date: "17 OCT 2025",
            items: Array.from({ length: 10 }).map((_, i) => ({
                title: `Older Notification #${i + 1}`,
                time: `Sent at ${10 + Math.floor(i / 2)}:${(i % 2) * 30} AM`,
                details: `This is the detail for older notification number ${i + 1}.`,
            })),
        },
    ]; */
    const[notifications, setNotifications] = useState([]);
    const[userId, setUserId] = useState();
    useEffect(() => {
        const load = async () => {
            const currentId = await handleFetchUserId();
            setUserId(currentId);
        };

        load();
    }, []);

    useEffect(() => {
        const fetchAlerts = async () => {
            try {
                const data = await AllAlerts(userId);
                const notifications = data?.[0]?.userNotifications ?? [];

                // Group by ISO date (YYYY-MM-DD)
                const grouped = notifications.reduce((acc, item) => {
                    const iso = item.sentDateTime.split(" ")[0]; // "2025-11-30"

                    if (!acc[iso]) acc[iso] = [];

                    acc[iso].push({
                        id:item.userNotificationId,
                        title: item.title,
                        time: `Sent at ${formatTime(item.sentDateTime)}`,
                        details: item.details,
                    });

                    return acc;
                }, {});

                // Convert grouped object → formatted final array
                const finalFormatted = Object.keys(grouped)
                    .sort((a, b) => new Date(b) - new Date(a)) // newest first
                    .map((isoDate) => ({
                        date: formatDate(isoDate),
                        items: grouped[isoDate],
                    }));

                setNotifications(finalFormatted);
            } catch (e) {
                console.error("Error formatting alerts", e);
            }
        };

        fetchAlerts();
    }, [userId]);


    // Limit visible date groups
    const visibleNotifications = notifications.slice(0, visibleGroups);

    const handleSelect = (item) => setSelectedNotification(item);
    const handleBack = () => setSelectedNotification(null);

    // Handle load more groups
    const handleLoadMore = () => {
        if (visibleGroups < notifications.length) {
            setVisibleGroups((prev) => prev + 1);
        }
    };

    const markAsRead = async(id) => {
        try{
            console.log('ID:',id);
        const response = await axios.patch(
            `https://api.clockincare.com/UserNotification/${id}`,{isSeen:true},
            {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem("token")}`,
                },
            }
        );
        if(response.data){
            console.log(response.data);            
        }
        }catch(error){
            console.log(error);
        }
    };

    // Determine button label
    const isShowingAllToday = visibleGroups === 1;
    const hasMore = visibleGroups < notifications.length;
    const buttonLabel = isShowingAllToday ? "Load Previous" : hasMore ? "Load Previous" : "";

    useEffect(() => {
        if (selectedNotification) {
            markAsRead(selectedNotification.id);
        }
    }, [selectedNotification]);

    return (
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 flex justify-end items-start mt-10 mr-0 z-50">
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 50 }}
                        transition={{ duration: 0.3 }}
                        className="relative bg-white shadow-xl border-r-4 border-l border-l-gray-300 w-[520px] h-[95vh] overflow-hidden">
                        {/* Gradient Top Border */}
                        <div
                            className="absolute top-0 left-0 w-full h-[6px] animate-[gradientMove_3s_linear_infinite]"
                            style={{
                                background:"linear-gradient(90deg, #3b82f6, #9333ea, #ec4899, #3b82f6)",
                                backgroundSize: "200% 100%",
                            }}
                        ></div>

                        {/* Header */}
                        <div className="flex justify-between items-center px-5 py-4 border-b border-gray-400">
                            <div className="flex flex-row gap-2 items-center">
                                {selectedNotification &&<button
                                    onClick={handleBack}
                                    className="px-2 py-1 flex flex-row items-center gap-2 rounded-md bg-blue-700 cursor-pointer">
                                    <ArrowLeft className="w-4 h-4 mr-1" />
                                    <span className="text-[12px] font-bold text-white">Back</span>
                                </button>}
                                <h2 className="text-[18px] font-semibold text-gray-800">Alerts</h2>
                            </div>
                            <button
                                onClick={onClose}
                                className="px-2 py-1 flex flex-row items-center gap-2 rounded-md bg-red-700 cursor-pointer">
                                <X className="w-5 h-5 text-white" />
                                <span className="text-[12px] font-bold text-white">Close</span>
                            </button>
                        </div>

                        {/* Body */}
                        <div className="flex-1 overflow-y-auto h-[85vh] p-4">
                            <AnimatePresence mode="wait">
                                {!selectedNotification ? (
                                    <motion.div
                                        key="list-view"
                                        initial={{ opacity: 0, x: 20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, x: -20 }}
                                        transition={{ duration: 0.3 }}
                                        className="space-y-6"
                                    >
                                        {visibleNotifications.map((group, idx) => (
                                            <motion.div
                                                key={group.date}
                                                initial={{ opacity: 0, y: 20 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                exit={{ opacity: 0, y: -10 }}
                                                transition={{ duration: 0.4 }}
                                            >
                                                <h3 className="text-sm font-semibold text-black mb-2">
                                                    {group.date}
                                                </h3>
                                                <div className="space-y-3">
                                                    {group.items.map((item, i) => (
                                                        <motion.div
                                                            key={i}
                                                            initial={{ opacity: 0, y: 10 }}
                                                            animate={{ opacity: 1, y: 0 }}
                                                            exit={{ opacity: 0, y: -10 }}
                                                            transition={{ duration: 0.25 }}
                                                            onClick={() => handleSelect(item)}
                                                            className="p-3 border border-gray-300 rounded-md cursor-pointer transition flex justify-between items-start hover:bg-gray-200"
                                                        >
                                                            <div className="flex items-start gap-2">
                                                                <NotificationsIcon className="w-6 h-6 text-gray-700 mt-1" />
                                                                <div>
                                                                    <p className="text-gray-800 text-sm font-medium leading-snug">
                                                                        {item.title}
                                                                    </p>
                                                                    <p className="text-xs text-gray-500 mt-1">
                                                                        {item.time}
                                                                    </p>
                                                                </div>
                                                            </div>
                                                            <span className="text-gray-400">›</span>
                                                        </motion.div>
                                                    ))}
                                                </div>
                                            </motion.div>
                                        ))}

                                        {/* Load More Button */}
                                        {hasMore && (
                                            <motion.div
                                                initial={{ opacity: 0 }}
                                                animate={{ opacity: 1 }}
                                                transition={{ duration: 0.4 }}
                                                className="flex justify-center mt-6">
                                                <button
                                                    onClick={handleLoadMore}
                                                    className="px-5 py-2 bg-blue-600 text-white text-sm font-semibold rounded-lg shadow hover:bg-blue-700 transition">
                                                    {buttonLabel}
                                                </button>
                                            </motion.div>
                                        )}
                                    </motion.div>
                                ) : (

                                        <motion.div
                                            key="details-view"
                                            initial={{ opacity: 0, x: 20 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            exit={{ opacity: 0, x: -20 }}
                                            transition={{ duration: 0.3 }}
                                            className="space-y-4">
                                            <div className="border border-black p-4 ">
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
