import React, { useState, useMemo, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SearchIcon from "@mui/icons-material/Search";
import { AllAlerts } from "../../api/Alert";
import { handleFetchUserId } from "../../api/admin";
import axios from "axios";

/* const notifications = [
    {
        date: "2024-06-01",
        items: [
            {
                title:
                    "Clock Out Alert – you are late clocking out for your shift ending 3:00 pm",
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
        date: "2024-06-02",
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
        date: "2024-06-03",
        items: [
            {
                title: "Early Clock In Alert – you clocked in 30 minutes early",
                time: "Sent at 8:05 AM",
                details:
                    "You clocked in 30 minutes earlier than your scheduled start time. Adjustments may be applied automatically depending on your shift policy.",
            },
        ],
    },
]; */

const typeColors = {
    Alert: "bg-red-100 text-red-700 border-red-300",
    Reminder: "bg-blue-100 text-blue-700 border-blue-300",
    Warning: "bg-yellow-100 text-yellow-700 border-yellow-300",
    Overtime: "bg-orange-100 text-orange-700 border-orange-300",
    "Clock Out": "bg-purple-100 text-purple-700 border-purple-300",
    Break: "bg-pink-100 text-pink-700 border-pink-300",
    "Early Clock In": "bg-green-100 text-green-700 border-green-300",
};

function formatTime(sentDateTime) {
    if (!sentDateTime) return "";
    const timePart = sentDateTime.split(" ")[1]?.split(".")[0];
    if (!timePart) return "";

    const [hour, minute] = timePart.split(":");
    const date = new Date();
    date.setHours(hour);
    date.setMinutes(minute);

    return date.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
}


const Alerts = () => {
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedType, setSelectedType] = useState("All");
    const [notifications, setNotifications] = useState([]);
    const [userId, setUserId] = useState();
    const [currentDate, setCurrentDate] = useState(() => {
        if (!notifications || notifications.length === 0) {
            return new Date();
        }
        const dates = notifications.map((n) => new Date(n.date));
        return new Date(Math.max(...dates));
    });
    const [currentTime, setCurrentTime] = useState(new Date().toLocaleTimeString());
    const [direction, setDirection] = useState(0); 

    // Live clock
    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentTime(new Date().toLocaleTimeString());
        }, 1000);
        return () => clearInterval(timer);
    }, []);


    useEffect(() => {
        const load = async () => {
            const currentId = await handleFetchUserId();
            setUserId(currentId);
        };

        load();
    }, []);
    const [markAsRead, setMarkasread] = useState(false);

    useEffect(() => {
        const fetchAlerts = async () => {
            try {
                const data = await AllAlerts(userId);
                if (!data || data.length === 0) return;
                const notifications = data[0].userNotifications || [];
                // Group by date
                const grouped = notifications.reduce((acc, item) => {
                    const dateOnly = item.sentDateTime.split(" ")[0];
                    if (!acc[dateOnly]) {
                        acc[dateOnly] = [];
                    }
                    acc[dateOnly].push({
                        id:item.userNotificationId,
                        title: item.title,
                        isSeen: item.isSeen,
                        time: `Sent at ${formatTime(item.sentDateTime)}`,
                        details: item.details,
                    });
                    return acc;
                }, {});

                // Convert grouped object → array format
                const finalFormatted = Object.keys(grouped).map((date) => ({
                    date,
                    items: grouped[date],
                }));
                setMarkasread(!markAsRead);
                setNotifications(finalFormatted);

            } catch (err) {
                console.error("Error formatting alerts", err);
            }
        };

        fetchAlerts();
    }, [userId]);

    const markAllAsRead = async () => {
        
        try {
            const unreadIds = notifications
                .flatMap(group => group.items)
                .filter(item => !item.isSeen) 
                .map(item => item.id);
            console.log('func called', unreadIds)
            if (unreadIds.length === 0) return;
            await Promise.all(
                unreadIds.map(id =>
                    axios.patch(
                        `https://api.clockincare.com/UserNotification/${id}`,
                        { isSeen: true },
                        {
                            headers: {
                                Authorization: `Bearer ${localStorage.getItem("token")}`,
                            },
                        }
                    )
                )
            );
            setNotifications(prev =>
                prev.map(group => ({
                    ...group,
                    items: group.items.map(item =>
                        unreadIds.includes(item.id) ? { ...item, isSeen: true } : item
                    ),
                }))
            );
            console.log('marked as read')
        } catch (error) {
            console.error("Error marking all as read:", error);
        }
    };

    useEffect(() => {
        markAllAsRead();
    },[markAsRead])

    // Extract all alert types dynamically
    const allTypes = useMemo(() => {
        const types = new Set();
        notifications.forEach((group) => {
            group.items.forEach((item) => {
                const match = item.title.match(
                    /\b(Alert|Reminder|Warning|Overtime|Clock Out|Break|Shift|Early Clock In)\b/i
                );
                if (match) types.add(match[0]);
            });
        });
        return ["All", ...Array.from(types)];
    }, []);

    // Filter notifications for current date
    const filteredNotifications = useMemo(() => {
        const targetDateStr = currentDate?.toISOString().split("T")[0];
        const matchedGroup = notifications?.find((n) => n.date === targetDateStr);

        if (!matchedGroup) return [];

        const filteredItems = matchedGroup.items.filter((item) => {
            const lower = searchTerm.toLowerCase();
            const matchesSearch =
                !searchTerm ||
                item.title.toLowerCase().includes(lower) ||
                item.details.toLowerCase().includes(lower) ||
                item.time.toLowerCase().includes(lower);

            const matchesType =
                selectedType === "All" ||
                item.title.toLowerCase().includes(selectedType.toLowerCase());

            return matchesSearch && matchesType;
        });

        return filteredItems.length > 0 ? [{ ...matchedGroup, items: filteredItems }] : [];
    }, [currentDate, searchTerm, selectedType]);

    // Change date and set animation direction
    const changeDate = (unit, delta) => {
        const newDate = new Date(currentDate);
        if (unit === "day") newDate.setDate(newDate.getDate() + delta);
        if (unit === "month") newDate.setMonth(newDate.getMonth() + delta);
        if (unit === "year") newDate.setFullYear(newDate.getFullYear() + delta);
        setDirection(delta); // +1 => slide from right, -1 => slide from left
        setCurrentDate(newDate);
    };

    const formatDateLabel = (dateStr) => {
        const date = new Date(dateStr);
        return date.toLocaleDateString("en-US", {
            day: "numeric",
            month: "short",
            year: "numeric",
        });
    };

    const extractType = (title) => {
        const match = title.match(
            /\b(Alert|Reminder|Warning|Overtime|Clock Out|Break|Shift|Early Clock In)\b/i
        );
        return match ? match[0] : "General";
    };

    // Variants for directional slide animation
    const variants = {
        enter: (direction) => ({
            x: direction > 0 ? 100 : -100,
            opacity: 0,
        }),
        center: {
            x: 0,
            opacity: 1,
        },
        exit: (direction) => ({
            x: direction > 0 ? -100 : 100,
            opacity: 0,
        }),
    };

    return (
        <div className="w-full bg-gray-50 flex flex-col px-2">
            {/* Header */}
            <header className="w-full shadow-sm border-b border-r border-l sticky top-10 z-10 background-color">
                <div className="flex flex-wrap items-center justify-between px-2 py-2">
                    <div className="flex flex-row gap-1 items-center">
                        <h2 className="text-lg font-semibold text-gray-800 tracking-wide uppercase">
                            Alerts
                        </h2>
                        <span className="text-blue-600 text-sm font-medium">
                            ({currentTime})
                        </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 justify-end">
                        {/* Search Input */}
                        <div className="relative w-64">
                            <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
                            <input
                                type="text"
                                placeholder="Search alerts..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full pl-10 pr-4 py-2 text-sm border border-gray-400 focus:ring-1 focus:ring-blue-500 focus:outline-none bg-gray-50"
                            />
                        </div>

                        {/* Date Navigation */}
                        <div className="flex items-center gap-3 text-sm">
                            <div className="flex items-center gap-1">
                                <button
                                    onClick={() => changeDate("day", -1)}
                                    className="retro-btn px-2">
                                    ◀
                                </button>
                                <span>Day: {currentDate.getDate()}</span>
                                <button
                                    onClick={() => changeDate("day", 1)}
                                    className="retro-btn px-2">
                                    ▶
                                </button>
                            </div>
                            <div className="flex items-center gap-1">
                                <button
                                    onClick={() => changeDate("month", -1)}
                                    className="retro-btn px-2">
                                    ◀
                                </button>
                                <span>Month: {currentDate.getMonth() + 1}</span>
                                <button
                                    onClick={() => changeDate("month", 1)}
                                    className="retro-btn px-2">
                                    ▶
                                </button>
                            </div>
                            <div className="flex items-center gap-1">
                                <button
                                    onClick={() => changeDate("year", -1)}
                                    className="retro-btn px-2">
                                    ◀
                                </button>
                                <span>Year: {currentDate.getFullYear()}</span>
                                <button
                                    onClick={() => changeDate("year", 1)}
                                    className="retro-btn px-2">
                                    ▶
                                </button>
                            </div>
                        </div>

                        {/* Type Filter */}
                        <select
                            value={selectedType}
                            onChange={(e) => setSelectedType(e.target.value)}
                            className="px-3 py-2 text-sm border border-gray-400 bg-gray-50 focus:outline-none focus:ring-1 focus:ring-blue-500"
                        >
                            {allTypes.map((type, idx) => (
                                <option key={idx} value={type}>
                                    {type}
                                </option>
                            ))}
                        </select>
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main className="flex-grow w-full h-[80vh] py-2 overflow-y-auto">
                <div className="relative w-full h-full">
                    <AnimatePresence custom={direction} mode="wait">
                        <motion.div
                            key={currentDate.toISOString()}
                            custom={direction}
                            variants={variants}
                            initial="enter"
                            animate="center"
                            exit="exit"
                            transition={{ duration: 0.4, ease: "easeInOut" }}
                            className="absolute w-full space-y-10">
                            {filteredNotifications.length > 0 ? (
                                filteredNotifications.map((group) => (
                                    <section key={group.date}>
                                        <h3 className="text-gray-700 text-sm font-medium mb-3 border-l-4 border-blue-600 pl-3 uppercase tracking-wide">
                                            {formatDateLabel(group.date)}
                                        </h3>

                                        <div className="space-y-3">
                                            {group.items.map((item, index) => {
                                                const type = extractType(item.title);
                                                return (
                                                    <div
                                                        key={index}
                                                        className="p-4 bg-white border border-gray-300 transition-all duration-200">
                                                        <div className="flex justify-between items-start">
                                                            <h4 className="font-semibold text-gray-800 text-[15px] leading-snug">
                                                                {item.title}
                                                            </h4>
                                                            <span className="text-xs text-blue-600">
                                                                {item.time}
                                                            </span>
                                                        </div>
                                                        <div className="mt-2 mb-2">
                                                            <span
                                                                className={`inline-block text-xs font-medium px-2 py-1 border ${
                                                                    typeColors[type] ||
                                                                    "bg-gray-100 text-gray-700 border-gray-300"
                                                                }`}
                                                            >
                                                                {type}
                                                            </span>
                                                        </div>
                                                        <p className="text-sm text-gray-600 leading-relaxed">
                                                            {item.details}
                                                        </p>
                                                    </div>
                                                );
                                            })}
                                        </div>
                                    </section>
                                ))
                            ) : (
                                <div className="text-center text-gray-500 mt-20">
                                    No alerts found for {formatDateLabel(currentDate)}.
                                </div>
                            )}
                        </motion.div>
                    </AnimatePresence>
                </div>
            </main>
        </div>
    );
};

export default Alerts;
