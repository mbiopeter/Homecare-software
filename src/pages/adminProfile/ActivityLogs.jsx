import React, { useState } from 'react';

const activityLogData = [
    { 
        id: 1, 
        action: "Updated profile photo", 
        timestamp: "2025-10-30 14:15", 
        user: "Self" 
    },
    { 
        id: 2, 
        action: "Viewed paystub 2025-10-15", 
        timestamp: "2025-10-29 11:30", 
        user: "Self" 
    },
    { 
        id: 3, 
        action: "Time off request submitted", 
        timestamp: "2025-10-28 09:00", 
        user: "Self" 
    },
    { 
        id: 4, 
        action: "Password changed", 
        timestamp: "2025-10-25 18:22", 
        user: "System" 
    },
];

const ActivityLogRow = ({ entry }) => (
    <div className="flex justify-between items-center py-3 px-2 border-b last:border-b-0 text-sm">
        <div className="text-gray-700 font-medium flex-1 mr-4">{entry.action}</div>
        <div className="text-right text-xs text-gray-500 min-w-[150px]">
            <span className="font-semibold">{entry.timestamp}</span>
            <span> • {entry.user}</span>
        </div>
    </div>
);

const ActivityLogs = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const filteredLogs = activityLogData.filter(log => 
        log.action.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="background-color shadow-xl border text-text">
            <div className="flex table-background-color justify-between items-center back-color border-b p-2">
                <h2 className="text-lg font-bold text-white">Activity Logs</h2>
                
                <input
                    type="text"
                    placeholder="Search actions..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="retro-input py-1"
                />
            </div>

            {/* Activity Log List */}
            <div className="mt-2 space-y-1">
                {filteredLogs.length > 0 ? (
                    filteredLogs.map(log => (
                        <ActivityLogRow key={log.id} entry={log} />
                    ))
                ) : (
                    <p className="text-center py-8 text-gray-500 italic">No activities match your search criteria.</p>
                )}
            </div>

        </div>
    );
}

export default ActivityLogs;