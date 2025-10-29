import React from 'react';

// --- Data Structure ---
const securityData = {
    mfaCoverage: "2/2 enabled",
    activeSessions: "3 active devices",
    devices: "MacBook Pro • Chrome 117, iPhone 15 • App v2.4, Mac Studio • Chrome...",
    ipAllowlist: "73.162.**.**, 10.0.0.0/24"
};

// --- Reusable Info Pair Component ---
const SecurityInfoPair = ({ label, value }) => (
    <div className="flex p-2">
        <span className="w-1/3 text-balck text-sm font-medium">{label}</span>
        <span className="w-2/3 text-balck text-sm font-semibold">{value}</span>
    </div>
);

// --- Main Security Component (HR/Admin View) ---
const Security = () => {
    
    // Placeholder for an action button handler, if one were present (e.g., Manage Devices)
    const handleManageDevices = () => {
        alert("Opening device management interface.");
    };

    return (
        <div className="background-color border text-gray-700">
            
            <div className="flex justify-between p-2 items-center mb-4">
                <h2 className="text-[18px] font-bold text-gray-800">Security</h2>
            </div>

            {/* Security Details List */}
            <div className="space-y-1">
                <SecurityInfoPair 
                    label="MFA Coverage" 
                    value={securityData.mfaCoverage} 
                />
                <SecurityInfoPair 
                    label="Active Sessions" 
                    value={securityData.activeSessions} 
                />
                <SecurityInfoPair 
                    label="Devices" 
                    value={securityData.devices} 
                />
                <SecurityInfoPair 
                    label="IP Allowlist" 
                    value={securityData.ipAllowlist} 
                />
            </div>
        </div>
    );
}

export default Security;