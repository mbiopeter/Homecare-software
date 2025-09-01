import React, { useState } from 'react';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import SaveIcon from '@mui/icons-material/Save';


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

const ProfileSubPage = ({selectedClient}) => {
    const initialProfileData = {
        bio: {
            firstName: selectedClient?.user?.firstName || 'N/A',
            middleName: selectedClient?.user?.middleName || 'N/A',
            lastName: selectedClient?.user?.lastName || 'N/A',
            nickName: selectedClient?.user?.nickName || 'N/A',
            gender:  selectedClient?.user?.gender || 'N/A',
            dateOfBirth:  selectedClient?.user?.dateOfBirth || 'N/A',
            age:  selectedClient?.user?.age || 'N/A',
            race:  selectedClient?.race || 'N/A',
            occupation:  selectedClient?.occupation || 'N/A',
            maritalStatus: selectedClient?.maritalStatus || 'N/A',
            phone:  selectedClient?.phone || 'N/A',
            email: selectedClient?.email || 'N/A',
        },
        address: {
            street: selectedClient?.street || 'N/A',
            city: selectedClient?.city || 'N/A',
            state: selectedClient?.state || 'N/A',
            zip: selectedClient?.zip || 'N/A'
        },
        insurance: {
            primaryInsurance: selectedClient?.primaryInsuarance || 'N/A',
            policyNumber: selectedClient?.policyNumber || 'N/A',
            billingStreet: selectedClient?.billingStreet || 'N/A',
            billingCity: selectedClient?.billingCity || 'N/A',
            billingState: selectedClient?.billingState || 'N/A',
            billingZip: selectedClient?.billingZip || 'N/A'
        },
        admin: {
            admin: selectedClient?.admin || 'N/A',
            status: selectedClient?.status || 'N/A',
            exeStatus: selectedClient?.exeStatus || 'N/A',
            location: selectedClient?.locationX || 'N/A',
            class: selectedClient?.classX || 'N/A'
        }
    };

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
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-3 px-4 py-1">
            {Object.entries(profileData).map(([section, fields]) => (
                <div key={section} className="w-full border border-gray-200 shadow rounded-md p-4 md:max-h-50 overflow-auto">
                    <span className="text-sm text-gray-700 font-bold">{sectionLabels[section]}</span>
                    <div className="flex flex-wrap gap-2 pt-3">
                        {Object.entries(fields).map(([field, value]) => (
                        <div key={field} className="flex flex-col  w-full">
                            <label className="text-sm text-[#3B5998] mb-1">{labelMap[field] || field}</label>
                            <input disabled={!edit} value={value} onChange={e => handleChange(section, field, e.target.value)} className={` text-sm rounded border ${edit ? "border-blue-500 p-2" : "border-none py-2 "} outline-none`}type="text"/>
                        </div>
                        ))}
                    </div>
                </div>
            ))}

            {/* Floating Edit & Save Buttons */}
            <div className="fixed bottom-10 right-15 flex flex-col gap-3">
                <div className="h-10 w-10 rounded-full bg-[#3B5998] cursor-pointer flex items-center justify-center p-2" onClick={() => setEdit(false)}itle="Save">
                    <SaveIcon className="text-white" fontSize="medium" />
                </div>
                <div className="h-10 w-10 rounded-full bg-[#ffd20a] cursor-pointer flex items-center justify-center p-2" onClick={() => setEdit(true)}title="Edit">
                    <EditOutlinedIcon className="text-white" fontSize="medium" />
                </div>
            </div>
        </div>
    );
};

export default ProfileSubPage;
