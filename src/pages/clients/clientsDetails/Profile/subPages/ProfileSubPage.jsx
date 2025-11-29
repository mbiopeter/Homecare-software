import React, { useEffect, useState } from "react";
import { RetroModal } from "../../../../../components/RetroModal";
import maleAvatar from "../../../../../assets/male.jpg";
import femaleAvatar from "../../../../../assets/female.jpg";
import { suggestAddress, detectUserCountry } from "../../../../../utils/mapBox";
import { useParams } from "react-router-dom";
import axios from "axios";
import { ToastModal } from "../../../../../components/ToastModal";
import Loader from "../../../../../components/Loader";

const sectionLabels = {
    bio: "Basics",
    address: "Address",
    insurance: "Insurance",
    medical: "Medical",
    admin: "Administrative",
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
    phone: "Primary Phone",
    email: "Email",
    street: "Street Address",
    apt: "Apt / Suite",
    city: "City",
    state: "State / Region",
    zip: "ZIP",
    primaryInsurance: "Primary Insurance",
    policyNumber: "Policy Number",
    billingStreet: "Billing Street",
    billingCity: "Billing City",
    billingState: "Billing State",
    billingZip: "Billing ZIP",
    allergies: "Allergies",
    primaryPhysician: "Primary Physician",
    fallRisk: "Fall Risk",
    code: "Code",
    dx: "Diagnosis",
    admin: "Admin",
    status: "Status",
    exeStatus: "Execution Status",
    location: "Location",
    class: "Class",
};

export default function ProfileSubPage({ selectedClient }) {
    const [newAllergy, setNewAllergy] = useState("");
    const {clientId} = useParams();
    const [newDx, setNewDx] = useState("");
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
            apt: selectedClient?.apartmentNumber || "",
            city: selectedClient?.city || "",
            state: selectedClient?.state || "",
            zip: selectedClient?.zip || "",
            country: selectedClient?.country || "US",
        },
        insurance: {
            primaryInsurance: selectedClient?.primaryInsurance || "N/A",
            policyNumber: selectedClient?.policyNumber || "N/A",
            billingStreet: selectedClient?.billingStreet || "",
            billingCity: selectedClient?.billingCity || "",
            billingState: selectedClient?.billingState || "",
            billingZip: selectedClient?.billingZip || "",
            country: selectedClient?.billingCountry || "US",
        },
        medical: {        
            primaryPhysician: selectedClient?.clientHealthHistory?.primaryPhysician || "N/A",
            dx: selectedClient?.clientHealthHistory?.dx || [],
            fallRisk: selectedClient?.clientHealthHistory?.fallRisk || "Low",
            code: selectedClient?.code || "",
            allergies: (selectedClient?.clientHealthHistory?.allergys || []).map(a => a.allergicTo),
        },
        admin: {
            admin: selectedClient?.admin || "N/A",
            status: selectedClient?.status || "N/A",
            exeStatus: selectedClient?.exeStatus || "N/A",
            location: selectedClient?.locationX || "N/A",
            class: selectedClient?.classX || "N/A",
        },
    });

    const [profileData, setProfileData] = useState(initializeProfileData());
    const [editModalSection, setEditModalSection] = useState(null);
    const [profileImage, setProfileImage] = useState(null);
    const [userCountry, setUserCountry] = useState("US");
    const [suggestions, setSuggestions] = useState([]);
    const [activeStreetKey, setActiveStreetKey] = useState("");
    const [streetErrors, setStreetErrors] = useState({});
    const [selectedFeatureByField, setSelectedFeatureByField] = useState({});
    const [showBioSection, setShowBioSection] = useState(false);

    useEffect(() => {
        setProfileData(initializeProfileData());
    }, [selectedClient]);

    useEffect(() => {
        detectUserCountry().then((iso) => {
            if (iso) setUserCountry(iso);
        });
    }, []);

    const handleImageUpload = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = async (event) => {
                setProfileImage(event.target.result);
                await handleSave(file,reader.result);
            };
            reader.readAsDataURL(file );
        }
    };


    const [ImageLoading, setImageLoading] = useState(false);

    const handleSave = async (file, base64) => {
        if (!file) {
            console.log("No image uploaded");
            return;
        }

        try {
            setImageLoading(true);
            const token = localStorage.getItem("token");
            if (!token) throw new Error("Authorization token not found.");

            const fileName = file.name;
            const fileExtension = file.name.split(".").pop();
            const fileType = file.type;
            const fileSize = file.size;

            // clean base64
            const fileBase64 = base64.split(",")[1];

            const requestBody ={
                fileName,
                fileExtension:fileExtension,
                fileData: fileBase64,
                fileType,
                fileSizeInBytes: fileSize.toString(),
                tag: "ProfilePhoto",
                description: "",
                user: { clientId }
            }
            console.log('requestBody:', JSON.stringify(requestBody, null, 4));

            const upload = await axios.post(
                "https://api.clockincare.com/UserAttachment",
                requestBody,
                { headers: { Authorization: `Bearer ${token}` } }
            );

            const id = upload.data?.userAttachmentId;
            if (!id) throw new Error("No userAttachmentId returned");
            console.log('id:',id)
            await axios.patch(
                `https://api.clockincare.com/User/${clientId}`,
                { profilePath: `/attachmentBytes/UserAttachment/${id}` },
                { headers: { Authorization: `Bearer ${token}` } }
            );
        } catch (err) {
            console.log(err);
        } finally {
            setImageLoading(false);
        }
    };


    const handleFetchImage = async () => {
        try {
            const response = await axios.get(
                'https://api.clockincare.com/SYS/sys?desc=gettingCurrentLoggedInUserProfilePath&token=kjX097htDfv8t%2BNlq4jbhAxPMJob5REOxq81CMrSRQ%2ByAqYTcOhnzYR63qxi7RYHICtIvYGi3bPhR6q9I1FU9fHm0NDGlWHgF5%2B%2FV%2B0x3j0%2FEVD6nIeUuaMz2WCVsXX5J0u7lQOuo1iJK%2FNLAHSUGtzzcfwnRZT1KeMqEdUW%2FcQ2u%2FKIQUv%2FWPOBeEAyCwA3cz%2BTpq%2BbY6r7M0T6TAspLmnFUG5rimvDF3G79tyxn1c4Ux1cJA%3D%3D',
                {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem('token')}`
                    }
                }
            );
            if (!response.data || response.data.length === 0 || !response.data[0].profilePath) {
                return null;
            }

            const userImagePath = response.data[0].profilePath;
            const imageResponse = await axios.get(
                `https://api.clockincare.com${userImagePath}`,
                {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem('token')}`
                    },
                    responseType: 'blob' 
                }
            );
            const imageUrl = URL.createObjectURL(imageResponse.data);
            return imageUrl;

        } catch (error) {
            console.error('Failed to fetch image:', error);
            return null;
        }
    };

    useEffect(() => {

        const fetchImageData  = async () => {
            const imageUrl = await handleFetchImage();
            if (imageUrl) {
                setProfileImage(imageUrl);
            }
        };
        
        fetchImageData();
    }, []);

    const handleChange = (section, field, value) => {
        setProfileData((prev) => ({
            ...prev,
            [section]: { ...prev[section], [field]: value },
        }));
    };

    const fieldKey = (section, field) => `${section}-${field}`;

    const isStreetField = (section, field) =>
        (section === "address" && field === "street") ||
        (section === "insurance" && field === "billingStreet");

    const handleStreetChange = async (section, field, value) => {
        const key = fieldKey(section, field);
        setProfileData((prev) => ({
            ...prev,
            [section]: { ...prev[section], [field]: value },
        }));
        setSelectedFeatureByField((prev) => {
            const next = { ...prev };
            delete next[key];
            return next;
        });
        setStreetErrors((prev) => ({ ...prev, [key]: false }));
        setActiveStreetKey(key);

        if (!value || value.length < 3) {
            setSuggestions([]);
            return;
        }

        try {
            const res = await suggestAddress(value, userCountry);
            setSuggestions(res || []);
        } catch (err) {
            setSuggestions([]);
        }
    };

    const extractPlaceParts = (feature) => {
        let city = "", state = "", zip = "";
        (feature.context || []).forEach((c) => {
            if (!city && c.id?.startsWith("place")) city = c.text;
            if (!state && c.id?.startsWith("region")) state = c.text;
            if (!zip && c.id?.startsWith("postcode")) zip = c.text;
        });
        return { city, state, zip };
    };

    const handleStreetSelect = (feature, section, field) => {
        const key = fieldKey(section, field);
        const newSection = { ...profileData[section] };
        newSection[field] = feature.place_name || feature.text;
        const { city, state, zip } = extractPlaceParts(feature);

        if (section === "address") {
            if (city) newSection.city = city;
            if (state) newSection.state = state;
            if (zip) newSection.zip = zip;
        } else {
            if (city) newSection.billingCity = city;
            if (state) newSection.billingState = state;
            if (zip) newSection.billingZip = zip;
        }

        setProfileData((prev) => ({ ...prev, [section]: newSection }));
        setSelectedFeatureByField((prev) => ({ ...prev, [key]: feature.id || feature.place_name }));
        setStreetErrors((prev) => ({ ...prev, [key]: false }));
        setSuggestions([]);
        setActiveStreetKey("");
    };

    const handleStreetBlur = (section, field) => {
        const key = fieldKey(section, field);
        const value = profileData[section][field];
        if (value && !selectedFeatureByField[key]) {
            setStreetErrors((prev) => ({ ...prev, [key]: true }));
        } else {
            setStreetErrors((prev) => {
                const next = { ...prev };
                delete next[key];
                return next;
            });
        }
        setTimeout(() => setSuggestions([]), 150);
        setActiveStreetKey("");
    };

    const openModal = (section) => setEditModalSection(section);
    const closeModal = () => setEditModalSection(null);

    const handleAddMultiSelect = (section, field, value) => {
        setProfileData((prev) => ({
            ...prev,
            [section]: {
                ...prev[section],
                [field]: Array.from(new Set([...prev[section][field], value])),
            },
        }));
    };

    const handleRemoveMultiSelect = (section, field, value) => {
        setProfileData((prev) => ({
            ...prev,
            [section]: {
                ...prev[section],
                [field]: prev[section][field].filter((v) => v !== value),
            },
        }));
    };

    const cleanObject = (obj) => {
        if (!obj || typeof obj !== 'object') return obj;

        return Object.entries(obj).reduce((acc, [key, value]) => {
            if (Array.isArray(value)) {
                // Clean arrays recursively
                const cleanedArray = value
                    .map(item => (typeof item === 'object' ? cleanObject(item) : item))
                    .filter(item => item !== null && item !== undefined && item !== '' && item !== 'N/A');
                if (cleanedArray.length > 0) acc[key] = cleanedArray;
            } else if (typeof value === 'object') {
                const cleanedValue = cleanObject(value);
                if (cleanedValue && Object.keys(cleanedValue).length > 0) acc[key] = cleanedValue;
            } else if (value !== null && value !== undefined && value !== '' && value !== 'N/A') {
                acc[key] = value;
            }
            return acc;
        }, {});
    };

    const generateRequestBody = (profileData) => {
        const reqBody = {
            firstName: profileData.bio.firstName,
            middleName: profileData.bio.middleName,
            lastName: profileData.bio.lastName,
            nickName: profileData.bio.nickName,
            gender: profileData.bio.gender,
            dateOfBirth: profileData.bio.dateOfBirth,
            age: profileData.bio.age,
            race: profileData.bio.race,
            occupation: profileData.bio.occupation,
            maritalStatus: profileData.bio.maritalStatus,
            phone: profileData.bio.phone,
            email: profileData.bio.email,

            street: profileData.address.street,
            apartmentNumber: profileData.address.apt,
            city: profileData.address.city,
            state: profileData.address.state,
            zip: profileData.address.zip,
            country: profileData.address.country,

            insuranceProvider: profileData.insurance.primaryInsurance,
            insurancePolicyNumber: profileData.insurance.policyNumber,
            billingStreet: profileData.insurance.billingStreet,
            billingCity: profileData.insurance.billingCity,
            billingState: profileData.insurance.billingState,
            billingZip: profileData.insurance.billingZip,
            billingCountry: profileData.insurance.country,

            clientHealthHistory: {
                allergys: (profileData.medical.allergies || []).map(a => ({ allergicTo: a }))
            },
            clientMedicalDiagnosiss: (profileData.medical.dx || []).map(d => ({
                code: d.code || profileData.medical.code,
                description: d.description || d
            })),
            fallRisk: profileData.medical.fallRisk,
            admin: profileData.admin.admin,
            status: profileData.admin.status,
            locationX: profileData.admin.location,
            exeStatus: profileData.admin.exeStatus,
            classX: profileData.admin.class,
        };

        return cleanObject(reqBody);
    };


    const[loading, setLoading] = useState(false);
    const[showPopUp, setShowPopUp] = useState(false);
    const[popUpTitle, setPopUpTitle] = useState('');
    const[popUpMessage, setPopUpMessage] = useState('');

    const handleSaveEdits = async(e) => {
        setLoading(true);
        try{
            const reqBody = generateRequestBody(profileData);
            console.log('requestBody:',JSON.stringify(reqBody, null, 4));

            const response = await axios.patch(`https://api.clockincare.com/Client/${clientId}`,reqBody, {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem('token')}`
                }
            });
            if(response){
                setShowPopUp(true);
                setPopUpTitle('Client Form');
                setPopUpMessage('Client information updated successfully!');
            }
        }catch(error){
            console.log('error updating client',error);
            setShowPopUp(true);
            setPopUpTitle('Client Form');
            setPopUpMessage('Unable to update client information!');
        }finally{
            setLoading(false);
        }
        
    };

    return (
        <>
            {showPopUp &&<ToastModal
                title={popUpTitle}
                message={popUpMessage}
                onClose={() => setShowPopUp(false)}
            />}
            <div className="mx-auto">
                <section className="win-window animate-pop p-4 flex gap-6 items-start relative">
                    <div className="w-[120px] h-[150px] flex items-center justify-center relative border-2 border-gray-500 overflow-hidden">
                        {ImageLoading ? <Loader type="blue" />:<img
                            src={
                                profileImage ||
                                (profileData.bio.gender?.toLowerCase() === "female"
                                    ? femaleAvatar
                                    : maleAvatar)
                            }
                            alt="Profile"
                            className="w-full h-full object-cover"
                        />}
                        <div className="flex flex-col absolute left-0 w-full bottom-0 ">
                            <label className="text-center text-xs cursor-pointer bg-black/60 hover:bg-black/80 transition duration-600 text-white w-full py-1">
                                Upload from Files
                                <input
                                type="file"
                                accept="image/*"
                                className="hidden"
                                onChange={handleImageUpload}
                                />
                            </label>

                            <label className="text-center text-xs cursor-pointer bg-black/60 hover:bg-black/80 transition duration-600 text-white w-full py-1">
                                Take Photo
                                <input
                                type="file"
                                accept="image/*"
                                capture="environment"
                                className="hidden"
                                onChange={handleImageUpload}
                                />
                            </label>
                        </div>
                    </div>

                    <div className="flex-1 flex flex-col justify-between">
                        <div>
                            <h2 className="text-2xl flex flex-row items-center font-semibold">
                                {profileData.bio.lastName}, {profileData.bio.firstName}
                                <div className="flex items-center gap-2 pl-5">
                                    <button className="flex items-center px-2 gap-1 bg-[#1aa13770] border border-[#1aa137] rounded-sm">
                                        <span className="p-[3px] rounded-full bg-purple-700" />
                                        <span className="text-gray-700 text-sm">Code: Full</span>
                                    </button>
                                    <button className="flex items-center px-2 gap-1 bg-[#98a11a70] border border-[#a1811a] rounded-sm">
                                        <span className="text-gray-700 text-sm">
                                            Fall Risk: {profileData.medical.fallRisk}
                                        </span>
                                    </button>
                                </div>
                            </h2>
                            <div className="text-sm text-black">
                                DOB: {profileData.bio.dateOfBirth} • Age: {profileData.bio.age} • Gender:{" "}
                                {profileData.bio.gender}
                            </div>
                            <div className="text-sm text-black">PHONE: {profileData.bio.phone}</div>
                            <div className="text-sm text-black">ADDRESS: {profileData.address.street ? `${profileData.address.city}, ${profileData.address.apt}, ${profileData.address.state}, 4${profileData.address.zip}, ${profileData.address.country}`: 'N/A'}</div>
                            <div className="text-sm text-black">RACE: {profileData.bio.race}</div>
                            <div className="text-sm text-black">DX: {profileData.medical.dx.join(" • ") || 'N/A'}</div>
                            <div className="text-sm text-black">ALLERGIES: {profileData.medical.allergies.join(" • ") || 'N/A'}</div>
                        </div>

                        <div className="absolute hidden right-4 top-10 md:flex flex-col gap-2">
                            <button
                                className="retro-btn back-color text-white w-50"
                                onClick={() => openModal("bio")}>
                                Edit Bio
                            </button>
                            <button
                                className="retro-btn w-50 gray"
                                onClick={() => setShowBioSection((prev) => !prev)}>
                                {showBioSection ? "Hide Bio" : "Show Bio"}
                            </button>
                        </div>
                    </div>
                </section>

                {showBioSection && (
                    <div className="p-4 space-y-2">
                        <div className="retro-tab-container bg-slate-300 py-2">
                            <strong>Biographical Information</strong>
                        </div>
                        <div className="bg-white retro-tab-container p-3 text-sm grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-2">
                            {Object.entries(profileData.bio).map(([field, value]) => (
                                <React.Fragment key={field}>
                                    <div className="k">{labelMap[field] || field}</div>
                                    <div>{value}</div>
                                </React.Fragment>
                            ))}
                        </div>
                    </div>
                )}

                {["address", "insurance", "medical", "admin"].map((section) => (
                    <div key={section} className="win-window p-2 space-y-1">
                        <div className="retro-tab-container bg-slate-300 flex justify-between items-center">
                            <strong>{sectionLabels[section]}</strong>
                            <button className="retro-btn" onClick={() => openModal(section)}>
                                Edit
                            </button>
                        </div>

                        {section === "address" ? (
                            <div className="bg-white retro-tab-container p-3 text-sm">
                                {profileData.address.street
                                    ? `${profileData.address.city}, ${profileData.address.apt}, ${profileData.address.state}, ${profileData.address.zip}, ${profileData.address.country}`
                                    : "N/A"}
                            </div>
                        ) : section === "insurance" ? (
                            <div className="bg-white retro-tab-container p-3 text-sm">
                                <div>Primary Insurance: {profileData.insurance.primaryInsurance}</div>
                                <div>Policy Number: {profileData.insurance.policyNumber}</div>
                                <div>Billing address: 
                                    {profileData.insurance.billingStreet
                                        ? ` ${profileData.insurance.billingCity}, ${profileData.insurance.billingState}, ${profileData.insurance.billingZip}, ${profileData.insurance.country}`
                                        : "N/A"}
                                </div>
                            </div>
                        ) : (
                            <div className="bg-white retro-tab-container p-3 text-sm grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-2">
                                {Object.entries(profileData[section])
                                    .filter(([key]) => key !== "country")
                                    .map(([field, value]) => (
                                        <React.Fragment key={field}>
                                            <div className="k">{labelMap[field] || field}</div>
                                            <div className="flex flex-wrp items-center flex-wrap">{Array.isArray(value) ? value.join(" • ") : value}</div>
                                        </React.Fragment>
                                    ))}
                            </div>
                        )}
                    </div>
                ))}

                {editModalSection && (
                    <RetroModal
                        open={!!editModalSection}
                        onClose={closeModal}
                        title={`Edit ${sectionLabels[editModalSection]}`}
                        large
                        loading={loading}
                        onSave={handleSaveEdits}>
                        <div className="grid grid-cols-1 gap-4">
                            {Object.entries(profileData[editModalSection])
                                .filter(([key]) => key !== "country")
                                .map(([field, value]) => {
                                    const key = fieldKey(editModalSection, field);

                                    if (isStreetField(editModalSection, field)) {
                                        return (
                                            <div key={field} className="relative flex flex-col gap-1">
                                                <span className="text-sm">{labelMap[field]}</span>
                                                <input
                                                    type="text"
                                                    value={value}
                                                    onChange={(e) =>
                                                        handleStreetChange(
                                                            editModalSection,
                                                            field,
                                                            e.target.value
                                                        )
                                                    }
                                                    onBlur={() =>
                                                        handleStreetBlur(editModalSection, field)
                                                    }
                                                    className={`retro-input border px-3 py-2 w-full ${
                                                        streetErrors[key]
                                                            ? "border-red-500"
                                                            : "border-blue-500"
                                                    }`}
                                                />
                                                {activeStreetKey === key && suggestions.length > 0 && (
                                                    <ul className="absolute z-50 top-full left-0 w-full bg-white border border-gray-300 max-h-40 overflow-auto">
                                                        {suggestions.map((s) => (
                                                            <li
                                                                key={s.id}
                                                                className="px-2 py-1 cursor-pointer hover:bg-gray-100"
                                                                onMouseDown={() =>
                                                                    handleStreetSelect(
                                                                        s,
                                                                        editModalSection,
                                                                        field
                                                                    )
                                                                }>
                                                                {s.place_name || s.text}
                                                            </li>
                                                        ))}
                                                    </ul>
                                                )}
                                            </div>
                                        );
                                    }

                                    if (editModalSection === "medical") {
                                        return (
                                            <>
                                                {field === "allergies" && (
                                                    <div key={field} className="flex flex-col gap-2">
                                                        <span className="text-sm">{labelMap[field]}</span>
                                                        <div className="flex flex-wrap gap-4 mb-2">
                                                            {value.map((item) => (
                                                                <div
                                                                    key={item}
                                                                    className="flex items-center bg-blue-400 px-2 py-1 border">
                                                                    {item}
                                                                    <button
                                                                        className="ml-1 text-red-400 font-bold"
                                                                        onClick={() =>
                                                                            handleRemoveMultiSelect(
                                                                                editModalSection,
                                                                                field,
                                                                                item
                                                                            )
                                                                        }>
                                                                        ×
                                                                    </button>
                                                                </div>
                                                            ))}
                                                        </div>
                                                        <div className="flex gap-2">
                                                            <input
                                                                type="text"
                                                                value={newAllergy}
                                                                onChange={(e) => setNewAllergy(e.target.value)}
                                                                className="retro-input border px-3 py-2 w-full"
                                                                placeholder="Add new allergy"
                                                            />
                                                            <button
                                                                type="button"
                                                                onClick={() => {
                                                                    if (newAllergy) {
                                                                        handleAddMultiSelect(
                                                                            editModalSection,
                                                                            field,
                                                                            newAllergy
                                                                        );
                                                                        setNewAllergy("");
                                                                    }
                                                                }}
                                                                className="retro-btn px-3">
                                                                Add
                                                            </button>
                                                        </div>
                                                    </div>
                                                )}

                                                {field === "dx" && (
                                                    <div key={field} className="flex flex-col gap-2">
                                                        <span className="text-sm">{labelMap[field]}</span>
                                                        <div className="flex flex-wrap gap-4 mb-2">
                                                            {value.map((item) => (
                                                                <div
                                                                    key={item}
                                                                    className="flex items-center bg-green-400 px-2 py-1 border">
                                                                    {item}
                                                                    <button
                                                                        className="ml-1 text-red-400 font-bold"
                                                                        onClick={() =>
                                                                            handleRemoveMultiSelect(
                                                                                editModalSection,
                                                                                field,
                                                                                item
                                                                            )
                                                                        }>
                                                                        ×
                                                                    </button>
                                                                </div>
                                                            ))}
                                                        </div>
                                                        <div className="flex gap-2">
                                                            <input
                                                                type="text"
                                                                value={newDx}
                                                                onChange={(e) => setNewDx(e.target.value)}
                                                                className="retro-input border px-3 py-2 w-full"
                                                                placeholder="Add new diagnosis"
                                                            />
                                                            <button
                                                                type="button"
                                                                onClick={() => {
                                                                    if (newDx) {
                                                                        handleAddMultiSelect(
                                                                            editModalSection,
                                                                            field,
                                                                            newDx
                                                                        );
                                                                        setNewDx("");
                                                                    }
                                                                }}
                                                                className="retro-btn px-3">
                                                                Add
                                                            </button>
                                                        </div>
                                                    </div>
                                                )}

                                                {field === "fallRisk" && (
                                                    <div key={field} className="flex flex-col">
                                                        <span className="text-sm">{labelMap[field]}</span>
                                                        <select
                                                            value={value}
                                                            onChange={(e) =>
                                                                handleChange(editModalSection, field, e.target.value)
                                                            }
                                                            className="retro-input border border-blue-500 px-3 py-2">
                                                            <option value="Low">Low</option>
                                                            <option value="High">High</option>
                                                        </select>
                                                    </div>
                                                )}

                                                {field === "code" && (
                                                    <div key={field} className="flex flex-col">
                                                        <span className="text-sm">{labelMap[field]}</span>
                                                        <input
                                                            type="text"
                                                            value={value}
                                                            onChange={(e) =>
                                                                handleChange(editModalSection, field, e.target.value)
                                                            }
                                                            className="retro-input border px-3 py-2 border-blue-500 w-full"/>
                                                    </div>
                                                )}
                                            </>
                                        );
                                    }

                                    return (
                                        <div key={field} className="flex flex-col">
                                            <span className="text-sm text-gray-900">{labelMap[field]}</span>
                                            <input
                                                type="text"
                                                value={value}
                                                onChange={(e) =>
                                                    handleChange(editModalSection, field, e.target.value)
                                                }
                                                className="retro-input border px-3 py-2 border-blue-500 w-full"
                                            />
                                        </div>
                                    );
                                })}
                        </div>
                    </RetroModal>
                )}
            </div>
        </>
    );
}
