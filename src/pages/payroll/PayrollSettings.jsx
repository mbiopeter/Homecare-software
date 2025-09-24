import React, { useState } from "react";

const PayrollSettings = () => {
    const [caregiverClasses, setCaregiverClasses] = useState([
        { class: "Class A", baseRate: 25, overtimeRate: 37.5 },
        { class: "Class B", baseRate: 30, overtimeRate: 45 },
        { class: "Class C", baseRate: 35, overtimeRate: 52.5 },
    ]);

    const [mileageRate, setMileageRate] = useState(0.65);
    const [interVisitMileageRate, setInterVisitMileageRate] = useState(0.75);
    const [paymentFrequency, setPaymentFrequency] = useState("Biweekly");
    const [overtimeThreshold, setOvertimeThreshold] = useState(40);
    const [holidayMultiplier, setHolidayMultiplier] = useState(1.5);

    const handleRateChange = (index, field, value) => {
        const updated = [...caregiverClasses];
        updated[index][field] = value;
        setCaregiverClasses(updated);
    };

    const handleSave = () => {
        const settings = {
            caregiverClasses,
            mileageRate,
            interVisitMileageRate,
            paymentFrequency,
            overtimeThreshold,
            holidayMultiplier,
        };
        console.log("Payroll Settings Saved:", settings);
        alert("Payroll settings saved successfully!");
    };

    return (
        <div className="p-2 space-y-8 ">
            <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-gray-900 ">
                    Payroll Settings
                </h2>
                <button onClick={handleSave} className="retro-btn">
                    Save Settings
                </button>
            </div>
            {/* Payroll Policies */}
            <div className="border border-black space-y-4">
                <h3 className="text-xl background-color p-2 font-semibold text-gray-900 border-b border-black pb-2">
                    Payroll Policies
                </h3>
                <div className="grid p-2 grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <label className="block font-medium text-gray-900">
                            Payment Frequency
                        </label>
                        <select
                            className="retro-input w-full"
                            value={paymentFrequency}
                            onChange={(e) => setPaymentFrequency(e.target.value)}
                        >
                            <option value="Weekly">Weekly</option>
                            <option value="Biweekly">Biweekly</option>
                            <option value="Monthly">Monthly</option>
                        </select>
                    </div>
                    <div className="space-y-2">
                        <label className="block font-medium text-gray-900">
                            Overtime Threshold (hours/week)
                        </label>
                        <input
                            type="number"
                            className="retro-input w-full"
                            value={overtimeThreshold}
                            onChange={(e) =>
                                setOvertimeThreshold(parseFloat(e.target.value))
                            }
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="block font-medium text-gray-900">
                            Holiday Pay Multiplier
                        </label>
                        <input
                            type="number"
                            step="0.1"
                            className="retro-input w-full"
                            value={holidayMultiplier}
                            onChange={(e) =>
                                setHolidayMultiplier(parseFloat(e.target.value))
                            }
                        />
                    </div>
                </div>
            </div>

            {/* Caregiver Pay Rates */}
            <div className="border border-black  space-y-4">
                <h3 className="text-xl background-color p-2 font-semibold text-gray-900 border-b border-black pb-2">
                    Caregiver Class Pay Rates
                </h3>
                <table className="w-full border border-black text-left">
                    <thead className="table-background-color">
                        <tr className="bg-gray-100 border-b border-black">
                            <th className="p-2 border-r border-black">Class</th>
                            <th className="p-2 border-r border-black">
                                Base Rate ($/hr)
                            </th>
                            <th className="p-2">Overtime Rate ($/hr)</th>
                        </tr>
                    </thead>
                    <tbody className="background-color">
                        {caregiverClasses.map((item, index) => (
                            <tr key={index} className="border-t border-black">
                                <td className="p-2 border-r border-black font-medium">
                                    {item.class}
                                </td>
                                <td className="p-2 border-r border-black">
                                    <input
                                        type="number"
                                        className="retro-input w-full"
                                        value={item.baseRate}
                                        onChange={(e) =>
                                            handleRateChange(
                                                index,
                                                "baseRate",
                                                parseFloat(e.target.value)
                                            )
                                        }
                                    />
                                </td>
                                <td className="p-2">
                                    <input
                                        type="number"
                                        className="retro-input w-full"
                                        value={item.overtimeRate}
                                        onChange={(e) =>
                                            handleRateChange(
                                                index,
                                                "overtimeRate",
                                                parseFloat(e.target.value)
                                            )
                                        }
                                    />
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Mileage Settings */}
            <div className="border border-black space-y-4">
                <h3 className="text-xl font-semibold background-color p-2 text-gray-900 border-b border-black pb-2">
                    Mileage Settings
                </h3>
                <div className="grid grid-cols-2 p-2 gap-6">
                    <div className="space-y-2">
                        <label className="block font-medium text-gray-900">
                            Regular Mileage Rate ($/mile)
                        </label>
                        <input
                            type="number"
                            step="0.01"
                            className="retro-input w-full"
                            value={mileageRate}
                            onChange={(e) =>
                                setMileageRate(parseFloat(e.target.value))
                            }
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="block font-medium text-gray-900">
                            Inter-Visit Mileage Rate ($/mile)
                        </label>
                        <input
                            type="number"
                            step="0.01"
                            className="retro-input w-full"
                            value={interVisitMileageRate}
                            onChange={(e) =>
                                setInterVisitMileageRate(
                                    parseFloat(e.target.value)
                                )
                            }
                        />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PayrollSettings;
