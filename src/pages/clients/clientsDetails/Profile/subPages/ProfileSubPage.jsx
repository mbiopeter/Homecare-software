import React, { useState } from 'react';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import SaveIcon from '@mui/icons-material/Save';

const initialProfileData = {
    bio: {
        firstName: "John",
        middleName: "Allen",
        lastName: "Doe",
        nickName: "Johnny",
        gender: "Male",
        dateOfBirth: "1985-04-12",
        age: "40",
        race: "Caucasian",
        occupation: "Software Engineer",
        maritalStatus: "Married",
        phone: "+1 (555) 123-4567",
        email: "john.doe@example.com"
    },
    address: {
        street: "123 Elm Street",
        city: "Springfield",
        state: "IL",
        zip: "62704"
    },
    insurance: {
        primaryInsurance: "Blue Cross Blue Shield",
        policyNumber: "BCBS123456789",
        billingStreet: "456 Oak Avenue",
        billingCity: "Springfield",
        billingState: "IL",
        billingZip: "62705"
    },
    admin: {
        admin: "Jane Smith",
        status: "Active",
        exeStatus: "Approved",
        location: "Main Clinic - Springfield",
        class: "Premium"
    }
};

const sectionLabels = {
    bio: "Biographical Information",
    address: "Address",
    insurance: "Insurance & Billing Information",
    admin: "Administrative Details"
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
    class: "Class"
};

const ProfileSubPage = () => {
    const [edit, setEdit] = useState(false);
    const [profileData, setProfileData] = useState(initialProfileData);

    const handleChange = (section, field, value) => {
        setProfileData(prev => ({
        ...prev,
        [section]: {
            ...prev[section],
            [field]: value
        }
        }));
    };

    return (
        <div className="flex flex-col gap-5 p-4">
            {Object.entries(profileData).map(([section, fields]) => (
                <fieldset key={section} className="w-full border border-gray-300 rounded-md p-4">
                    <legend className="text-sm text-gray-700 font-bold px-2">{sectionLabels[section]}</legend>
                    <div className="flex flex-wrap gap-4">
                        {Object.entries(fields).map(([field, value]) => (
                        <div key={field} className="flex flex-col min-w-[200px]">
                            <label className="text-sm text-gray-600 mb-1">{labelMap[field] || field}</label>
                            <input
                                disabled={!edit}
                                value={value}
                                onChange={e => handleChange(section, field, e.target.value)}
                                className={`p-2 text-sm rounded border ${edit ? "border-blue-500" : "border-gray-300 cursor-not-allowed"} outline-none`}
                                type="text"/>
                        </div>
                        ))}
                    </div>
                </fieldset>
            ))}

            {/* Floating Edit & Save Buttons */}
            <div className="fixed bottom-10 right-15 flex flex-col gap-3">
                <div
                    className="h-10 w-10 rounded-full bg-[#3f0aff] cursor-pointer flex items-center justify-center p-2"
                    onClick={() => setEdit(false)}
                    title="Save">
                    <SaveIcon className="text-white" fontSize="medium" />
                </div>
                <div
                    className="h-10 w-10 rounded-full bg-[#ffd20a] cursor-pointer flex items-center justify-center p-2"
                    onClick={() => setEdit(true)}
                    title="Edit">
                    <EditOutlinedIcon className="text-white" fontSize="medium" />
                </div>
            </div>
        </div>
    );
};

export default ProfileSubPage;
