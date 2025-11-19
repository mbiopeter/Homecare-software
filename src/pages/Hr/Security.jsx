import React from 'react';

const securityData = {
    mfaCoverage: "2/2 enabled",
    activeSessions: "3 active devices",
    devices: "MacBook Pro • Chrome 117, iPhone 15 • App v2.4, Mac Studio • Chrome...",
    ipAllowlist: "73.162.**.**, 10.0.0.0/24"
};

const SecurityInfoPair = ({ label, value }) => (
    <div className="flex p-2">
        <span className="w-1/3 text-balck text-sm font-medium">{label}</span>
        <span className="w-2/3 text-balck text-sm font-semibold">{value}</span>
    </div>
);

const Security = () => {
    const handleManageDevices = () => {
        alert("Opening device management interface.");
    };

    return (
        <div className="background-color border m-2 text-gray-700">
            
            <div className="flex justify-between border-b table-background-color p-2 items-center mb-4">
                <h2 className="text-[18px] font-bold text-gray-800">Security</h2>
            </div>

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