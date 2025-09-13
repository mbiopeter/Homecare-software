import React, { useState, useEffect } from "react";
import { Edit3, Save } from "lucide-react";

// Define section labels
const sectionLabels = {
    bio: "Biographical Information",
    address: "Address Information",
    insurance: "Insurance Details",
    admin: "Administrative Details",
};

// Human-readable field labels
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
            street: selectedClient?.street || "N/A",
            city: selectedClient?.city || "N/A",
            state: selectedClient?.state || "N/A",
            zip: selectedClient?.zip || "N/A",
        },
        insurance: {
            primaryInsurance: selectedClient?.primaryInsuarance || "N/A",
            policyNumber: selectedClient?.policyNumber || "N/A",
            billingStreet: selectedClient?.billingStreet || "N/A",
            billingCity: selectedClient?.billingCity || "N/A",
            billingState: selectedClient?.billingState || "N/A",
            billingZip: selectedClient?.billingZip || "N/A",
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
    };

    const currentSectionData = profileData[activeSection];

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
            <main className="flex-1 p-6 relative">
                <h2 className="text-xl font-bold mb-6">
                    {sectionLabels[activeSection]}
                </h2>

                {/* Fields */}
                <div className="grid  grid-cols-1  gap-6">
                    {Object.entries(currentSectionData).map(([field, value]) => (
                        <div key={field} className="p-4 bg-white">
                            <label className="block text-sm text-black font-semibold mb-2">
                                {labelMap[field] || field}
                            </label>
                            <input
                                type="text"
                                disabled={!edit}
                                value={value}
                                onChange={(e) =>
                                    handleChange(activeSection, field, e.target.value)
                                }
                                className={`h-10 w-full px-2 border text-sm ${
                                    edit
                                        ? "border-blue-500 text-blue-700 focus:ring-1 focus:ring-blue-500 focus:outline-none"
                                        : "bg-gray-100 text-gray-700"
                                }`}
                            />
                        </div>
                    ))}
                </div>

                {/* Floating Buttons */}
                <div className="fixed bottom-6 right-6 flex flex-col gap-3">
                    <button
                        onClick={() => setEdit(false)}
                        title="Save"
                        className="w-12 h-12 flex items-center justify-center border bg-white hover:bg-gray-100">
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
