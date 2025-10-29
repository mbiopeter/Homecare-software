import React, { useState } from 'react';

// --- Data Structure ---
const initialSettings = {
    companyName: "Tekobliss Inc.",
    payrollSchedule: "Biweekly",
    requireMFA: false,
    ipAllowlist: "73.162.**.**, 10.0.0.0/24"
};

// --- Main Settings Component (HR Admin View) ---
const SettingsPage = () => {
    const [settings, setSettings] = useState(initialSettings);

    // Handler for all input changes
    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setSettings(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    // Handler for the Save button
    const handleSave = () => {
        // In a real application, this would send the updated settings to the backend
        console.log("Saving settings:", settings);
        alert("Company settings updated successfully!");
    };

    return (
        <div className="background-color border text-gray-700">
            <div className='flex p-2 border-b flex-row items-center justify-between'>
                <h2 className="text-[18px] font-bold text-gray-800 mb-6">Settings</h2>
                <button
                    onClick={handleSave}
                    className="retro-btn">
                    Save
                </button>

            </div>
            

            <div className="grid grid-cols-2 p-2 gap-x-12 gap-y-6">
                <div>
                    <h3 className="text-[16px] font-semibold text-gray-800 mb-4 pb-1">Company</h3>
                    <div className="mb-6">
                        <label htmlFor="companyName" className="text-sm font-medium text-gray-700 block mb-1">
                            Name
                        </label>
                        <input
                            type="text"
                            id="companyName"
                            name="companyName"
                            value={settings.companyName}
                            onChange={handleChange}
                            className="retro-input w-full"
                        />
                    </div>
                    
                    {/* Payroll Schedule */}
                    <div>
                        <label htmlFor="payrollSchedule" className="text-sm font-medium text-gray-700 block mb-1">
                            Payroll Schedule
                        </label>
                        <select
                            id="payrollSchedule"
                            name="payrollSchedule"
                            value={settings.payrollSchedule}
                            onChange={handleChange}
                            className="retro-input w-full"
                        >
                            <option value="Biweekly">Biweekly</option>
                            <option value="Weekly">Weekly</option>
                            <option value="Monthly">Monthly</option>
                        </select>
                    </div>
                </div>

                
                {/* --- Security Section --- */}
                <div className='p-2'>
                    <h3 className="text-lg font-semibold text-gray-800 mb-4 pb-1">Security</h3>
                    
                    {/* Require MFA Checkbox */}
                    <div className="flex items-center mb-6">
                        <input
                            type="checkbox"
                            id="requireMFA"
                            name="requireMFA"
                            checked={settings.requireMFA}
                            onChange={handleChange}
                            className="retro-input w-full"
                        />
                        <label htmlFor="requireMFA" className="ml-3 text-sm font-medium text-gray-700">
                            Require MFA for all employees
                        </label>
                    </div>

                    {/* IP Allowlist */}
                    <div className='p-2'>
                        <label htmlFor="ipAllowlist" className="text-sm font-medium text-gray-700 block mb-1">
                            IP Allowlist
                        </label>
                        <textarea
                            id="ipAllowlist"
                            name="ipAllowlist"
                            value={settings.ipAllowlist}
                            onChange={handleChange}
                            rows="4"
                            className="retro-input w-full"
                        />
                    </div>
                </div>
            </div>
        </div>
    );
}

export default SettingsPage;