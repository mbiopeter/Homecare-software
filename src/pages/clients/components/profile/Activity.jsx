import React, {useState,useMemo } from 'react'

const activityData = [
    { id: 1, date: "2025-12-02", time: "09:18 AM", type: "visit", icon: "🩺", title: "Completed visit for Mary Johnson", detail: "Clock-out recorded: 09:18 AM · 3.0 hours billed.", meta: "Client: Mary Johnson · Shift: 06:15–09:15" },
    { id: 2, date: "2025-12-02", time: "08:45 AM", type: "note", icon: "📝", title: "Supervisor note added", detail: "“Arrived early and assisted with extra meal prep at client request.”", meta: "By: Jane Smith (RN)" },
    { id: 3, date: "2025-12-02", time: "07:55 AM", type: "schedule", icon: "📅", title: "Schedule updated for Thursday", detail: "Visit with James Martin extended by 1 hour (extra ADL support).", meta: "Effective: Thu, 10:00 AM – 3:00 PM" },
    { id: 4, date: "2025-12-01", time: "04:05 PM", type: "payroll", icon: "💵", title: "Timesheet approved for pay period 11/16–11/30", detail: "32.0 regular hours · 0.0 overtime · 2.5 travel hours.", meta: "Approved by Payroll: R. Turner" },
    { id: 5, date: "2025-12-01", time: "02:32 PM", type: "visit", icon: "🕒", title: "Late clock-in flagged", detail: "Visit with Robert Young – 14 minutes late.", meta: "Exception cleared by Scheduler · No further action." },
    { id: 6, date: "2025-12-01", time: "10:08 AM", type: "compliance", icon: "✅", title: "Infection Control training completed", detail: "Online module via LMS · Score: 96%.", meta: "Renewal due: 12/01/2026" },
    { id: 7, date: "2025-11-29", time: "03:11 PM", type: "profile", icon: "👤", title: "Preferred service radius updated", detail: "Max miles adjusted from 25 to 20.", meta: "Updated by: Scheduler Team" },
    { id: 8, date: "2025-11-29", time: "11:45 AM", type: "compliance", icon: "📄", title: "TB test recorded", detail: "Result: Negative · Next due: 11/29/2026.", meta: "Recorded by: HR/Compliance" },
    { id: 9, date: "2025-11-28", time: "05:20 PM", type: "visit", icon: "🩺", title: "Completed visit for James Martin", detail: "Clock-out: 05:20 PM · 4.0 hours billed.", meta: "Client: James Martin · Shift: 1:15–5:15" },
    { id: 10, date: "2025-11-26", time: "09:05 AM", type: "note", icon: "📝", title: "Internal note: Strong client feedback", detail: "“Hallison consistently arrives on time and communicates changes.”", meta: "By: Client Services" },
    { id: 11, date: "2025-11-24", time: "03:30 PM", type: "schedule", icon: "📅", title: "New recurring schedule created", detail: "Mon/Wed/Fri · 9:00 AM–12:00 PM for Mary Johnson.", meta: "Effective starting 11/25/2025" },
    { id: 12, date: "2025-11-23", time: "01:15 PM", type: "payroll", icon: "💵", title: "Mileage payout processed", detail: "12.4 miles @ $0.65/mile.", meta: "Included in pay period 11/01–11/15" },
];

// Helper hook for debouncing search input
function useDebounce(value, delay) {
    const [debouncedValue, setDebouncedValue] = useState(value);
    React.useEffect(() => {
        const handler = setTimeout(() => {
            setDebouncedValue(value);
        }, delay);
        return () => {
            clearTimeout(handler);
        };
    }, [value, delay]);
    return debouncedValue;
}

const Activity = ({selectedEntity}) => {
    const [timeframe, setTimeframe] = useState('30');
    const [typeFilter, setTypeFilter] = useState('');
    const [searchTerm, setSearchTerm] = useState('');
    const [visibleLimit, setVisibleLimit] = useState(10);

    const debouncedSearchTerm = useDebounce(searchTerm, 200);

    const filteredActivity = useMemo(() => {
        let list = [...activityData];

        const days = parseInt(timeframe, 10);
        if (timeframe !== 'all' && !isNaN(days)) {
            const today = new Date();
            const cutoff = new Date(today);
            cutoff.setDate(today.getDate() - days);
            cutoff.setHours(0, 0, 0, 0);

            list = list.filter(item => {
                const itemDate = new Date(item.date + "T00:00:00");
                return itemDate >= cutoff;
            });
        }

        if (typeFilter) {
            list = list.filter(item => item.type === typeFilter);
        }

        const term = debouncedSearchTerm.trim().toLowerCase();
        if (term) {
            list = list.filter(item => {
                const blob = (item.title + item.detail + item.meta).toLowerCase();
                return blob.includes(term);
            });
        }

        list.sort((a, b) => {
            if (a.date !== b.date) {
                return b.date.localeCompare(a.date);
            }
            return b.time.localeCompare(a.time);
        });

        return list;
    }, [timeframe, typeFilter, debouncedSearchTerm]);

    const loadMore = () => {
        setVisibleLimit(prev => prev + 10);
    };

    const handleFilterChange = (setter) => (e) => {
        setter(e.target.value);
    };

    React.useEffect(() => {
        setVisibleLimit(10);
    }, [timeframe, typeFilter, debouncedSearchTerm]);

    const groupedActivity = useMemo(() => {
        const map = new Map();
        const slice = filteredActivity.slice(0, visibleLimit);

        slice.forEach(item => {
            if (!map.has(item.date)) map.set(item.date, []);
            map.get(item.date).push(item);
        });

        return Array.from(map.entries());
    }, [filteredActivity, visibleLimit]);

    const formatDateLabel = (iso) => {
        const d = new Date(iso + "T00:00:00");
        const today = new Date();
        const yesterday = new Date(today);
        yesterday.setDate(today.getDate() - 1);

        const isSameDay = (d1, d2) => d1.toDateString() === d2.toDateString();

        if (isSameDay(d, today)) return "Today";
        if (isSameDay(d, yesterday)) return "Yesterday";

        return d.toLocaleDateString("en-US", {
            weekday: "short",
            year: "numeric",
            month: "short",
            day: "numeric"
        });
    };

    return (
        <section id="tab-activity" className="tab-panel space-y-4">
            <div className="bg-white border  px-4 py-3 text-[11px]">

                <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between mb-3">
                    <div>
                        <h2 className="text-[11px] font-semibold text-legacy-header uppercase tracking-wide">
                            Recent Activity
                        </h2>
                        <p className="text-[10px] text-legacy-muted">
                            Stream of visits, schedules, payroll, compliance, and profile changes.
                        </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                        {/* Timeframe Filter */}
                        <div>
                            <label className="block text-[10px] text-legacy-muted uppercase font-semibold mb-0.5">
                                Timeframe
                            </label>
                            <select
                                id="timeframeFilter"
                                value={timeframe}
                                onChange={handleFilterChange(setTimeframe)}
                                className="retro-input">
                                <option value="7">Last 7 days</option>
                                <option value="30">Last 30 days</option>
                                <option value="90">Last 90 days</option>
                                <option value="all">All</option>
                            </select>
                        </div>
                        {/* Type Filter */}
                        <div>
                            <label className="block text-[10px] text-legacy-muted uppercase font-semibold mb-0.5">
                                Type
                            </label>
                            <select
                                id="typeFilter"
                                value={typeFilter}
                                onChange={handleFilterChange(setTypeFilter)}
                                className="retro-input">
                                <option value="">All</option>
                                <option value="visit">Visits</option>
                                <option value="schedule">Schedule</option>
                                <option value="payroll">Payroll</option>
                                <option value="compliance">Compliance</option>
                                <option value="profile">Profile/Admin</option>
                                <option value="note">Notes</option>
                            </select>
                        </div>
                        {/* Search Input */}
                        <div>
                            <label className="block text-[10px] text-legacy-muted uppercase font-semibold mb-0.5">
                                Search
                            </label>
                            <input
                                id="activitySearch"
                                type="text"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                placeholder="Client, action, keyword..."
                                className="retro-input"/>
                        </div>
                    </div>
                </div>

                {/* Scrollable list */}
                <div className="border  max-h-[420px] overflow-y-auto">
                    <div id="activityList" className="divide-y divide-legacy-border">
                        {groupedActivity.length === 0 ? (
                            <div className="px-4 py-6 text-center text-[11px] text-legacy-muted">
                                No activity matches the current filters.
                            </div>
                        ) : (
                            groupedActivity.map(([date, items]) => (
                                <div key={date} className="">
                                    {/* Date Group Header */}
                                    <div className="sticky top-0 back-color text-white p-2 border-b flex items-center justify-between z-10">
                                        <div className="text-[10px] font-semibold uppercase tracking-wide text-legacy-muted">
                                            {formatDateLabel(date)}
                                        </div>
                                        <div className="text-[10px] text-legacy-muted">
                                            {items.length} entr{items.length === 1 ? "y" : "ies"}
                                        </div>
                                    </div>

                                    {/* Activity Items */}
                                    {items.map(item => (
                                        <div key={item.id} className="flex gap-3 py-2 p-2 border-b last:border-b-0">
                                            <div className="pt-0.5">
                                                <div className="h-6 w-6 rounded border bg-white flex items-center justify-center text-[12px]">
                                                    {item.icon}
                                                </div>
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <div className="flex items-center justify-between gap-2">
                                                    <div className="flex items-center gap-2 min-w-0">
                                                        <div className="font-semibold text-legacy-header truncate">
                                                            {item.title}
                                                        </div>
                                                        <span className="inline-flex items-center px-1.5 py-0.5 rounded-full border bg-white text-[10px] text-legacy-muted">
                                                            {item.type.charAt(0).toUpperCase() + item.type.slice(1)}
                                                        </span>
                                                    </div>
                                                    <div className="text-[10px] text-legacy-muted whitespace-nowrap">
                                                        {item.time}
                                                    </div>
                                                </div>
                                                <div className="mt-0.5 text-legacy-text">
                                                    {item.detail}
                                                </div>
                                                <div className="mt-0.5 text-[10px] text-legacy-muted">
                                                    {item.meta}
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            ))
                        )}
                    </div>
                </div>

                {/* Footer and Load More */}
                <div className="mt-2 flex items-center justify-between text-[10px] text-legacy-muted">
                    <div>
                        Older items are retained in the audit log and may be archived per policy.
                    </div>
                    <button
                        id="loadMoreBtn"
                        onClick={loadMore}
                        disabled={visibleLimit >= filteredActivity.length}
                        className="text-[10px] retro-btn py-1 disabled:opacity-50">
                        {visibleLimit >= filteredActivity.length ? 'All Activity Loaded' : 'Load older activity'}
                    </button>
                </div>
            </div>
        </section>
    );
};

export default Activity;
