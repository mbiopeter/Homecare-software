import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SearchIcon from "@mui/icons-material/Search";

const notifications = [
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
];

const typeColors = {
    Alert: "bg-red-100 text-red-700 border-red-300",
    Reminder: "bg-blue-100 text-blue-700 border-blue-300",
    Warning: "bg-yellow-100 text-yellow-700 border-yellow-300",
    Overtime: "bg-orange-100 text-orange-700 border-orange-300",
    "Clock Out": "bg-purple-100 text-purple-700 border-purple-300",
    Break: "bg-pink-100 text-pink-700 border-pink-300",
    "Early Clock In": "bg-green-100 text-green-700 border-green-300",
};

const Alerts = () => {
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedDate, setSelectedDate] = useState("");
    const [selectedType, setSelectedType] = useState("All");

    // Extract available alert types dynamically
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

    // Filtering logic
    const filteredNotifications = useMemo(() => {
        return notifications
            .filter(
                (group) =>
                    !selectedDate ||
                    group.date === selectedDate ||
                    new Date(group.date).toISOString().split("T")[0] === selectedDate
            )
            .map((group) => ({
                ...group,
                items: group.items.filter((item) => {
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
                }),
            }))
            .filter((group) => group.items.length > 0);
    }, [searchTerm, selectedDate, selectedType]);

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

    return (
        <div className="w-full bg-gray-50 flex flex-col">
            {/* Sticky Header */}
            <header className="w-full shadow-sm border-b sticky top-10 z-10 background-color">
                <div className="flex flex-wrap items-center justify-between px-8 py-4">
                    <h2 className="text-lg font-semibold text-gray-800 tracking-wide uppercase">
                        Alerts
                    </h2>

                    {/* Filters aligned to right */}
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

                        {/* Date Filter */}
                        <input
                            type="date"
                            value={selectedDate}
                            onChange={(e) => setSelectedDate(e.target.value)}
                            className="px-3 py-2 text-sm border border-gray-400 bg-gray-50 focus:outline-none focus:ring-1 focus:ring-blue-500"
                        />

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
            <main className="flex-grow w-full p-2">
                <div className="w-full space-y-10">
                    <AnimatePresence>
                        {filteredNotifications.map((group) => (
                            <motion.section
                                key={group.date}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0 }}
                                transition={{ duration: 0.3 }}
                            >
                                <h3 className="text-gray-700 text-sm font-medium mb-3 border-l-4 border-blue-600 pl-3 uppercase tracking-wide">
                                    {formatDateLabel(group.date)}
                                </h3>

                                <div className="space-y-3">
                                    {group.items.map((item, index) => {
                                        const type = extractType(item.title);
                                        return (
                                            <div
                                                key={index}
                                                className="p-4 bg-white border border-gray-300 hover:shadow-sm transition-all duration-200"
                                            >
                                                <div className="flex justify-between items-start">
                                                    <h4 className="font-semibold text-gray-800 text-[15px] leading-snug">
                                                        {item.title}
                                                    </h4>
                                                    <span className="text-xs text-gray-500">
                                                        {item.time}
                                                    </span>
                                                </div>
                                                <div className="mt-2 mb-2">
                                                    <span
                                                        className={`inline-block text-xs font-medium px-2 py-1 border ${typeColors[type] || "bg-gray-100 text-gray-700 border-gray-300"}`}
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
                            </motion.section>
                        ))}
                    </AnimatePresence>

                    {filteredNotifications.length === 0 && (
                        <div className="text-center text-gray-500 mt-20">
                            No alerts found.
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
};

export default Alerts;
