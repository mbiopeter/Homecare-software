import React, { useState } from 'react';

// --- Data Structure ---
const auditLogData = [
    { 
        id: 1, 
        action: "Approved time off for EMP-2051-12", 
        timestamp: "2025-10-18 10:02", 
        user: "HR Admin" 
    },
    { 
        id: 2, 
        action: "Updated compensation for EMP-2048-73", 
        timestamp: "2025-10-17 16:40", 
        user: "HR Admin" 
    },
];

const AuditLogRow = ({ entry }) => (
    <div className="flex justify-between items-center py-3 border-b px-2 last:border-b-0 text-sm">
        <div className="text-gray-700 font-medium">{entry.action}</div>
        <div className="text-right text-xs text-gray-500">
            <span className="font-semibold">{entry.timestamp}</span>
            <span> • {entry.user}</span>
        </div>
    </div>
);

const Audit = () => {
    const [searchTerm, setSearchTerm] = useState('');

    // Filtered list logic (basic search on action description)
    const filteredLogs = auditLogData.filter(log => 
        log.action.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="background-color border m-2 text-gray-700">
            
            <div className="flex table-background-color  p-2 justify-between border-b items-center mb-6">
                <h2 className="text-[18px] font-bold text-gray-800">Audit Log</h2>
                
                <input
                    type="text"
                    placeholder="Search..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="retro-input"
                />
            </div>

            {/* Audit Log List */}
            <div className="mt-2 space-y-1">
                {filteredLogs.length > 0 ? (
                    filteredLogs.map(log => (
                        <AuditLogRow key={log.id} entry={log} />
                    ))
                ) : (
                    <p className="text-center py-8 text-gray-500 italic">No audit events match your search criteria.</p>
                )}
            </div>

        </div>
    );
}

export default Audit;