import React, { useState, useEffect } from "react";
import { Edit3, Save } from "lucide-react";
import {
    suggestCityState,
    suggestPostalCode,
} from "../../../../../utils/mapBox";

const sectionLabels = {
    bio: "Biographical Information",
    address: "Address Information",
    insurance: "Insurance Details",
    admin: "Administrative Details",
};

const labelMap = {
    firstName: "First Name",
    middleName: "Middle Name",
    lastName: "Last Name",
    nickName: "Nickname",
    gender: "Gender",
    dateOfBirth: "Date of Birth",
    age: "Age",
    race: "Race",
    occupation: "Occupation",
    maritalStatus: "Marital Status",
    phone: "Phone",
    email: "Email",
    street: "Street",
    city: "City",
    state: "State",
    zip: "ZIP Code",
    primaryInsurance: "Primary Insurance",
    policyNumber: "Policy Number",
    billingStreet: "Billing Street",
    billingCity: "Billing City",
    billingState: "Billing State",
    billingZip: "Billing ZIP",
    admin: "Admin",
    status: "Status",
    exeStatus: "Execution Status",
    location: "Location",
    class: "Class",
};

const ProfileSubPage = ({ selectedClient }) => {
    const initializeProfileData = () => ({
        bio: {
            firstName: selectedClient?.user?.firstName || "N/A",
            middleName: selectedClient?.user?.middleName || "N/A",
            lastName: selectedClient?.user?.lastName || "N/A",
            nickName: selectedClient?.user?.nickName || "N/A",
            gender: selectedClient?.user?.gender || "N/A",
            dateOfBirth: selectedClient?.user?.dateOfBirth || "N/A",
            age: selectedClient?.user?.age || "N/A",
            race: selectedClient?.race || "N/A",
            occupation: selectedClient?.occupation || "N/A",
            maritalStatus: selectedClient?.maritalStatus || "N/A",
            phone: selectedClient?.phone || "N/A",
            email: selectedClient?.email || "N/A",
        },
        address: {
            street: selectedClient?.street || "",
            city: selectedClient?.city || "",
            state: selectedClient?.state || "",
            zip: selectedClient?.zip || "",
        },
        insurance: {
            primaryInsurance: selectedClient?.primaryInsuarance || "N/A",
            policyNumber: selectedClient?.policyNumber || "N/A",
            billingStreet: selectedClient?.billingStreet || "",
            billingCity: selectedClient?.billingCity || "",
            billingState: selectedClient?.billingState || "",
            billingZip: selectedClient?.billingZip || "",
        },
        admin: {
            admin: selectedClient?.admin || "N/A",
            status: selectedClient?.status || "N/A",
            exeStatus: selectedClient?.exeStatus || "N/A",
            location: selectedClient?.locationX || "N/A",
            class: selectedClient?.classX || "N/A",
        },
    });

    const [edit, setEdit] = useState(false);
    const [profileData, setProfileData] = useState(initializeProfileData());
    const [activeSection, setActiveSection] = useState("bio");
    const [suggestions, setSuggestions] = useState([]);
    const [activeField, setActiveField] = useState("");
    const [errors, setErrors] = useState({});

    useEffect(() => {
        setProfileData(initializeProfileData());
    }, [selectedClient]);

    const handleChange = (section, field, value) => {
        setProfileData((prev) => ({
            ...prev,
            [section]: {
                ...prev[section],
                [field]: value,
            },
        }));

        if (section === "address" || section === "insurance") {
            setActiveField(field);

            // disable suggestions for street + billingStreet
            if (field.toLowerCase().includes("city") || field.toLowerCase().includes("state")) {
                suggestCityState(value).then(setSuggestions);
            } else if (field.toLowerCase().includes("zip")) {
                suggestPostalCode(value).then(setSuggestions);
            } else {
                setSuggestions([]);
            }

            // add validation for suggestion-based fields
            if (
                field.toLowerCase().includes("city") ||
                field.toLowerCase().includes("state") ||
                field.toLowerCase().includes("zip")
            ) {
                setErrors((prev) => ({
                    ...prev,
                    [`${section}.${field}`]: value ? "Select from available options." : "",
                }));
            }
        }
    };

    const handleSelectSuggestion = (feature, section, field) => {
        const newData = { ...profileData[section] };

        if (field.toLowerCase().includes("city")) {
            newData[field] = feature.text || newData[field];
            feature.context?.forEach((c) => {
                if (c.id.startsWith("region"))
                    newData[field.includes("billing") ? "billingState" : "state"] = c.text;
            });
        } else if (field.toLowerCase().includes("state")) {
            newData[field] = feature.text || newData[field];
        } else if (field.toLowerCase().includes("zip")) {
            newData[field] = feature.text || newData[field];
        }

        setProfileData((prev) => ({
            ...prev,
            [section]: newData,
        }));

        // clear error after valid selection
        setErrors((prev) => ({
            ...prev,
            [`${section}.${field}`]: "",
        }));

        setSuggestions([]);
        setActiveField("");
    };

    const currentSectionData = profileData[activeSection];
    const hasErrors = Object.values(errors).some((msg) => msg);

    return (
        <div className="flex flex-col md:flex-row w-full min-h-[71vh] relative">
            {/* Sidebar Navigation */}
            <aside className="w-full md:w-64 border-b md:border-r bg-white sticky top-0 left-0 h-[60vh] md:h-auto">
                <nav className="flex md:flex-col overflow-x-auto md:overflow-y-auto max-h-screen">
                    {Object.keys(sectionLabels).map((section) => (
                        <button
                            key={section}
                            onClick={() => setActiveSection(section)}
                            className={`px-4 py-1 md:py-3 text-sm text-nowrap font-medium text-left transition-colors ${
                                activeSection === section
                                    ? "bg-blue-50 text-blue-600 border-l-4 border-blue-600"
                                    : "text-gray-600 hover:bg-gray-100"
                            }`}>
                            {sectionLabels[section]}
                        </button>
                    ))}
                </nav>
            </aside>

            {/* Main Content */}
            <main className="flex-1 p-2 relative">
                <h2 className="text-xl font-bold mb-2">
                    {sectionLabels[activeSection]}
                </h2>

                <div className="grid grid-cols-1">
                    {Object.entries(currentSectionData).map(([field, value]) => {
                        const fieldKey = `${activeSection}.${field}`;
                        const isAddressOrInsurance =
                            activeSection === "address" || activeSection === "insurance";
                        const showSuggestions =
                            edit &&
                            isAddressOrInsurance &&
                            activeField === field &&
                            suggestions.length > 0;

                        return (
                            <div key={field} className="p-2 flex flex-col relative">
                                <div className="flex items-center">
                                    <span className="w-60 font-semibold text-gray-700">
                                        {labelMap[field] || field}:
                                    </span>
                                    {edit ? (
                                        <input
                                            type="text"
                                            value={value}
                                            onChange={(e) =>
                                                handleChange(activeSection, field, e.target.value)
                                            }
                                            className={`border w-[70%] text-blue-700 retro-input ${
                                                errors[fieldKey] ? "border-red-500" : "border-blue-500"
                                            }`}
                                        />
                                    ) : (
                                        <span className="flex-1 text-gray-700">{value}</span>
                                    )}
                                </div>

                                {/* Suggestions dropdown */}
                                {showSuggestions && (
                                    <ul className="absolute left-60 mt-1 w-[70%] max-h-48 overflow-y-auto bg-white border border-gray-300 z-50">
                                        {suggestions.map((s) => (
                                            <li
                                                key={s.id}
                                                className="p-2 hover:bg-blue-100 cursor-pointer"
                                                onClick={() =>
                                                    handleSelectSuggestion(s, activeSection, field)
                                                }>
                                                {s.place_name}
                                            </li>
                                        ))}
                                    </ul>
                                )}

                                {/* Error message */}
                                {errors[fieldKey] && (
                                    <p className="text-red-500 text-sm mt-1 ml-60">
                                        {errors[fieldKey]}
                                    </p>
                                )}
                            </div>
                        );
                    })}
                </div>

                {/* Floating Buttons */}
                <div className="fixed bottom-6 right-6 flex flex-col gap-3">
                    <button
                        onClick={() => setEdit(false)}
                        title="Save"
                        disabled={hasErrors}
                        className={`w-12 h-12 flex items-center justify-center border bg-white hover:bg-gray-100 ${
                            hasErrors ? "opacity-50 cursor-not-allowed" : ""
                        }`}>
                        <Save className="h-5 w-5 text-blue-600" />
                    </button>
                    <button
                        onClick={() => setEdit(true)}
                        title="Edit"
                        className="w-12 h-12 flex items-center justify-center border bg-white hover:bg-gray-100">
                        <Edit3 className="h-5 w-5 text-orange-600" />
                    </button>
                </div>
            </main>
        </div>
    );
};

export default ProfileSubPage;
