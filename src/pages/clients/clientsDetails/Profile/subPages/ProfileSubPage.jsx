import React, { useEffect, useState } from "react";
import { Edit3, Save, Camera  } from "lucide-react";
import { FaMapMarkerAlt } from "react-icons/fa";
import { suggestAddress, detectUserCountry } from "../../../../../utils/mapBox"; 
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import maleAvatar from "../../../../../assets/male.jpg";
import femaleAvatar from "../../../../../assets/female.jpg";


const sectionLabels = {
    bio: "Biographical Information",
    address: "Address Information",
    insurance: "Insurance Details",
    medical: "Medical Information", // <--- NEW Section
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
    street: "Street Address",
    apt: "Apt / Suite (Optional)",
    city: "City",
    state: "State / Region",
    zip: "Postal Code",
    houseNumber: "House Number",
    primaryInsurance: "Primary Insurance",
    policyNumber: "Policy Number",
    billingStreet: "Billing Street Address",
    billingCity: "Billing City",
    billingState: "Billing State",
    billingZip: "Billing ZIP",
    // NEW Medical Fields
    fallRisk: "Fall Risk", 
    code: "Code", 
    dx: "Diagnosis (Dx)", 
    admin: "Admin",
    status: "Status",
    exeStatus: "Execution Status",
    location: "Location",
    class: "Class",
};

const placeholderMap = {
    street: "123 Main St",
    apt: "Apt 4B",
    city: "City",
    state: "State",
    zip: "ZIP",
    houseNumber: "House Number",
    billingStreet: "123 Main St",
    billingCity: "City",
    billingState: "State",
    billingZip: "ZIP",
    // NEW Medical Placeholders
    fallRisk: "High", 
    code: "Full",
    dx: "Dementia • HTN",
};

const COUNTRY_NAMES = { KE: "Kenya", US: "United States", AU: "Australia" };
const fullCountryName = (iso) => COUNTRY_NAMES[iso] || iso || "";

export default function ProfileSubPage({ selectedClient }) {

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
            apt: selectedClient?.apt || "N/A",
            city: selectedClient?.city || "N/A",
            state: selectedClient?.state || "N/A",
            zip: selectedClient?.zip || "N/A",
            houseNumber: selectedClient?.houseNumber || "N/A",
            country: selectedClient?.country || "KE",
        },
        insurance: {
            primaryInsurance: selectedClient?.primaryInsurance || "N/A",
            policyNumber: selectedClient?.policyNumber || "N/A",
            billingStreet: selectedClient?.billingStreet || "",
            billingCity: selectedClient?.billingCity || "",
            billingState: selectedClient?.billingState || "",
            billingZip: selectedClient?.billingZip || "",
            country: selectedClient?.billingCountry || "KE",
        },
        // NEW Medical Info section with default data
        medical: {
            // fallRisk used to be a string; now default to client's value or "High"
            fallRisk: selectedClient?.medical?.fallRisk || "High",
            // code is now a named option (string)
            code: selectedClient?.medical?.code || "Full",
            // dx: keep previous behaviour visible but convert to array for multi-select
            dx: selectedClient?.medical?.dx
                ? // if original was string like "Dementia • HTN", split into array
                    (Array.isArray(selectedClient?.medical?.dx)
                        ? selectedClient?.medical?.dx
                        : String(selectedClient?.medical?.dx).split("•").map((d) => d.trim()))
                : [],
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
    const [activeStreetKey, setActiveStreetKey] = useState("");
    const [streetErrors, setStreetErrors] = useState({});
    const [selectedFeatureByField, setSelectedFeatureByField] = useState({});
    const [baseStreet, setBaseStreet] = useState(""); 
    const [profileImage, setProfileImage] = useState(null);

    const [userCountry, setUserCountry] = useState("US");

    // Options for "code" and for Dx select list (you can expand these)
    const codeOptions = ["Full", "Partial", "None", "Other"];
    const dxOptions = [
        "Dementia",
        "Hypertension",
        "Diabetes",
        "COPD",
        "Asthma",
        "Arthritis",
        "Depression",
    ];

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
            reader.onload = (event) => setProfileImage(event.target.result);
            reader.readAsDataURL(file);
        }
    };

    // New: camera capture handler (uses file input with capture)
    const handleCameraCapture = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (event) => setProfileImage(event.target.result);
            reader.readAsDataURL(file);
        }
    };


    const fieldKey = (section, field) => `${section}-${field}`;
    
    const isStreetFieldCheck = (section, field) => {
        return (section === "address" && field === "street") || (section === "insurance" && field === "billingStreet");
    };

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
        const countryCode = userCountry;
        try {
            const res = await suggestAddress(value, countryCode);
            setSuggestions(res || []);
        } catch (err) {
            setSuggestions([]);
        }
    };

    const extractPlaceParts = (feature) => {
        let city = "";
        let state = "";
        let zip = "";
        const types = feature.place_type || [];
        
        (feature.context || []).forEach((c) => {
            if (!city && c.id && c.id.startsWith("place")) city = c.text || city;
            if (!state && c.id && c.id.startsWith("region")) state = c.text || state;
            if (!zip && c.id && c.id.startsWith("postcode")) zip = c.text || zip;
        });

        if (!city && feature.text && (types.includes("place") || types.includes("locality"))) city = feature.text;
        if (!state && feature.text && types.includes("region")) state = feature.text;


        return { city, state, zip };
    };


    const handleStreetBlur = (section, field) => {
        const key = fieldKey(section, field);
        const value = profileData[section][field];
        const selected = selectedFeatureByField[key];

        if (value && !selected) {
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

    const handleChange = (section, field, value) => {
        setProfileData((prev) => ({
            ...prev,
            [section]: { ...prev[section], [field]: value },
        }));
    };

    const handleStreetSelect = (feature, section, field) => {
        const key = fieldKey(section, field);
        const newSection = { ...profileData[section] };
        newSection[field] = feature.place_name || feature.text || newSection[field];

        if (section === "address" && field === "street") {
            setBaseStreet(newSection[field]);
        }

        const { city, state, zip } = extractPlaceParts(feature);

        if (section === "insurance") {
            if (city) newSection["billingCity"] = city;
            if (state) newSection["billingState"] = state;
            if (zip) newSection["billingZip"] = zip;
        } else {
            if (city) newSection["city"] = city;
            if (state) newSection["state"] = state;
            if (zip) newSection["zip"] = zip;
        }

        setProfileData((prev) => ({ ...prev, [section]: newSection }));
        setSelectedFeatureByField((prev) => ({ ...prev, [key]: feature.id || feature.place_name }));
        setStreetErrors((prev) => ({ ...prev, [key]: false }));
        setSuggestions([]);
        setActiveStreetKey("");
    };

    useEffect(() => {
        const { apt } = profileData.address;
        if (!baseStreet) return;

        const parts = baseStreet.split(",");
        if (parts.length < 2) return;
        const city = parts[0].trim();
        const rest = parts.slice(1).map((p) => p.trim());

        const updatedStreet = apt
            ? [city, apt, ...rest].join(", ")
            : [city, ...rest].join(", ");

        if (profileData.address.street !== updatedStreet) {
            setProfileData((prev) => ({
                ...prev,
                address: {
                    ...prev.address,
                    street: updatedStreet,
                },
            }));
        }
    }, [profileData.address.apt, baseStreet]);


    const currentSectionData = profileData[activeSection];
    const hasErrors = Object.keys(streetErrors).some((k) => streetErrors[k]);

    // ---- NEW: handlers for Diagnosis (Dx) multi-add/remove ----
    const handleDxSelect = (dxValue) => {
        if (!dxValue) return;
        setProfileData((prev) => {
            const existing = prev.medical?.dx || [];
            if (existing.includes(dxValue)) return prev;
            return {
                ...prev,
                medical: {
                    ...prev.medical,
                    dx: [...existing, dxValue],
                },
            };
        });
    };

    const handleDxRemove = (dxValue) => {
        setProfileData((prev) => ({
            ...prev,
            medical: {
                ...prev.medical,
                dx: (prev.medical?.dx || []).filter((d) => d !== dxValue),
            },
        }));
    };

    return (
        <div className="flex flex-col md:flex-row w-full min-h-[71vh] relative">
            {/* Sidebar Navigation */}
            <aside className="w-full md:w-64 border-b md:border-r md:border-l md:ml-1 bg-white sticky top-0 left-0 h-[60vh] md:h-auto">
                <nav className="flex md:flex-col overflow-x-auto md:overflow-y-auto max-h-screen">
                    {/* Maps over all sections including the new 'medical' one */}
                    {Object.keys(sectionLabels).map((section) => (
                        <button
                            key={section}
                            onClick={() => setActiveSection(section)}
                            className={`px-4 py-1 flex flex-row items-center justify-between md:py-3 m-2 text-sm text-nowrap font-medium text-left transition-colors ${
                                activeSection === section
                                    ? " border background-color"
                                    : "text-gray-700 hover:bg-gray-100"
                            }`}>
                            {sectionLabels[section]}
                            <PlayArrowIcon className={`${activeSection === section ? 'text-black' : 'text-gray-700'}`}/>
                        </button>
                    ))}
                </nav>
            </aside>

            {/* Main Content */}
            <main className="flex-1 p-2 relative">
                <div className="background-color p-2 border flex items-center justify-between">
                    <h2 className="text-[20px] font-semibold text-gray-700">{sectionLabels[activeSection]}</h2>

                    {/* Header: Edit/Save button BEFORE country name */}
                    <div className="flex items-center gap-3">
                        <button
                            onClick={() => {
                                // If in edit mode and Save clicked, only save if no street errors
                                if (edit) {
                                    if (!hasErrors) {
                                        // place to run save logic if needed
                                        setEdit(false);
                                    }
                                } else {
                                    setEdit(true);
                                }
                            }}
                            disabled={edit && hasErrors}
                            className={`flex items-center gap-2 retro-btn ${edit && hasErrors ? "opacity-50 cursor-not-allowed" : ""}`}
                        >
                            {edit ? (
                                <>
                                    <Save className="h-4 w-4 text-blue-600" />
                                    <span>Save</span>
                                </>
                            ) : (
                                <>
                                    <Edit3 className="h-4 w-4 text-orange-600" />
                                    <span>Edit</span>
                                </>
                            )}
                        </button>

                        <span className="text-[12px] py-1 px-4 rounded-full border border-gray-200 bg-[#25C11761]   font-bold">{fullCountryName(userCountry)}</span>
                    </div>
                </div>
                <div className="flx flex-row gap-10 w-full">
                    {activeSection === "bio" && (
                        <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-6">
                            {/* Left column: image + upload/camera + name fields */}
                            <div className="flex flex-col items-center md:items-start justify-center p-4">
                                <div className="relative md:w-1/2 flex justify-center group">
                                    <img
                                        src={
                                            profileImage
                                                ? profileImage
                                                : profileData.bio.gender?.toLowerCase() === "female"
                                                    ? femaleAvatar
                                                    : maleAvatar
                                        }
                                        alt="Profile Avatar"
                                        className="w-40 h-40 object-cover m-4 border-4 border-blue-300 shadow-md "
                                    />
                                </div>

                                <div className="flex md:w-1/2 gap-3 mt-2">
                                    <label className="retro-btn">
                                        Upload Image
                                        <input
                                            type="file"
                                            accept="image/*"
                                            className="hidden"
                                            onChange={handleImageUpload}
                                        />
                                    </label>

                                    <label className="retro-btn flex fle-row items-center gap-2">
                                        <Camera className="h-4 w-4" />
                                        Take Photo
                                        <input
                                            type="file"
                                            accept="image/*"
                                            capture="environment"
                                            className="hidden"
                                            onChange={handleCameraCapture}
                                        />
                                    </label>
                                </div>

                                <div className="w-full mt-4">
                                    {["firstName", "middleName", "lastName", "nickName"].map((field) => (
                                        <div key={field} className="w-full md:px-4 py-2 flex flex-row justify-between">
                                            <label className="text-sm font-medium text-gray-700 ">{labelMap[field]}</label>
                                            {edit ? (
                                                <input
                                                    type="text"
                                                    value={profileData.bio[field]}
                                                    onChange={(e) => handleChange("bio", field, e.target.value)}
                                                    className="border border-blue-600 w-1/2 px-3 py-2"
                                                />
                                            ) : (
                                                <div className="w-1/2">
                                                    <span className="text-gray-700">{profileData.bio[field]}</span>
                                                </div>
                                                
                                            )}
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Right column: remaining bio fields (retain suggestion/error logic) */}
                            <div className="grid grid-cols-1">
                                {/* FIX APPLIED HERE: Ensure currentSectionData is not null/undefined */}
                                {currentSectionData && Object.entries(currentSectionData)
                                    .filter(([field]) => field !== "country" && !["firstName", "middleName", "lastName", "nickName"].includes(field))
                                    .map(([field, value]) => {
                                        
                                        const isStreetField = isStreetFieldCheck(activeSection, field);
                                        const key = `${activeSection}-${field}`;
                                        const showSuggestions = isStreetField && activeStreetKey === key && suggestions.length > 0;
                                        const errorShown = !!streetErrors[key];

                                        return (
                                            <div key={field} className="p-2 flex items-start">
                                                <span className="w-60 text-sm font-medium text-gray-700">{labelMap[field] || field}:</span>
                                                <div className="flex flex-col w-[70%]">
                                                    {edit ? (
                                                        <>
                                                            {/* ---------- NEW: Medical field custom editors ---------- */}
                                                            {activeSection === "medical" && field === "fallRisk" ? (
                                                                // Fall Risk is now a select: Low / High
                                                                <select
                                                                    value={value}
                                                                    onChange={(e) => handleChange("medical", "fallRisk", e.target.value)}
                                                                    className="retro-input border px-3 py-2"
                                                                >
                                                                    <option value="Low">Low</option>
                                                                    <option value="High">High</option>
                                                                </select>
                                                            ) : activeSection === "medical" && field === "code" ? (
                                                                // Code is now a select list
                                                                <select
                                                                    value={value}
                                                                    onChange={(e) => handleChange("medical", "code", e.target.value)}
                                                                    className="retro-input border px-3 py-2"
                                                                >
                                                                    {codeOptions.map((opt) => (
                                                                        <option key={opt} value={opt}>
                                                                            {opt}
                                                                        </option>
                                                                    ))}
                                                                </select>
                                                            ) : activeSection === "medical" && field === "dx" ? (
                                                                // Dx: select to add to list + show selected list
                                                                <>
                                                                    <select
                                                                        onChange={(e) => {
                                                                            handleDxSelect(e.target.value);
                                                                            // reset select to placeholder (so same item can be reselected if removed)
                                                                            e.target.selectedIndex = 0;
                                                                        }}
                                                                        className="retro-input border px-3 py-2"
                                                                    >
                                                                        <option value="">Select diagnosis</option>
                                                                        {dxOptions.map((d) => (
                                                                            <option key={d} value={d}>
                                                                                {d}
                                                                            </option>
                                                                        ))}
                                                                    </select>

                                                                    <div className="mt-2 flex flex-wrap gap-2">
                                                                        {(Array.isArray(value) ? value : []).map((dxItem) => (
                                                                            <span key={dxItem} className="px-3 py-1 bg-blue-100 rounded-full text-sm flex items-center gap-2">
                                                                                <span>{dxItem}</span>
                                                                                <button
                                                                                    type="button"
                                                                                    onClick={() => handleDxRemove(dxItem)}
                                                                                    className="text-red-500"
                                                                                    aria-label={`Remove ${dxItem}`}
                                                                                >
                                                                                    ×
                                                                                </button>
                                                                            </span>
                                                                        ))}
                                                                    </div>
                                                                </>
                                                            ) : (
                                                                // ---------- ORIGINAL INPUT BEHAVIOR (unchanged) ----------
                                                                <input
                                                                    type="text"
                                                                    placeholder={placeholderMap[field] || ""}
                                                                    value={value}
                                                                    onChange={(e) =>
                                                                        isStreetField
                                                                            ? handleStreetChange(activeSection, field, e.target.value)
                                                                            : handleChange(activeSection, field, e.target.value)
                                                                    }
                                                                    onFocus={() => isStreetField && setActiveStreetKey(key)}
                                                                    onBlur={() => isStreetField && handleStreetBlur(activeSection, field)}
                                                                    // Only apply red border for street errors
                                                                    className={`retro-input border px-3 py-2 ${isStreetField && errorShown ? "border-red-500" : "border-blue-500"}`}
                                                                />
                                                            )}

                                                            {/* error shown below input (not overlapping) */}
                                                            {errorShown && (
                                                                <div className="mt-1 text-red-500 text-xs">
                                                                    Select an address from suggestions
                                                                </div>
                                                            )}
                                                        </>
                                                    ) : (
                                                        <span className="text-gray-700">{Array.isArray(value) ? value.join(" • ") : value}</span>
                                                    )}

                                                    {/* Suggestions dropdown */}
                                                    {showSuggestions && (
                                                        <ul className="mt-1 w-full max-h-48 overflow-y-auto bg-white border border-gray-300 z-50">
                                                            {suggestions.map((s) => (
                                                                <li
                                                                    key={s.id}
                                                                    className="flex items-center p-2 hover:bg-blue-100 cursor-pointer"
                                                                    onMouseDown={(ev) => {
                                                                        // use onMouseDown to ensure selection before blur
                                                                        ev.preventDefault();
                                                                        handleStreetSelect(s, activeSection, field);
                                                                    }}>
                                                                    <FaMapMarkerAlt className="mr-2 text-blue-500" />
                                                                    <span>{s.place_name}</span>
                                                                </li>
                                                            ))}
                                                        </ul>
                                                    )}
                                                </div>
                                            </div>
                                        );
                                    })}
                            </div>
                        </div>
                    )}

                    {/* Non-bio sections: keep original rendering logic */}
                    {activeSection !== "bio" && (
                        <div className="grid grid-cols-1">
                            {/* FIX APPLIED HERE: Ensure currentSectionData is not null/undefined */}
                            {currentSectionData && Object.entries(currentSectionData)
                                .filter(([field]) => field !== "country")
                                .map(([field, value]) => {
                                    
                                    const isStreetField = isStreetFieldCheck(activeSection, field);
                                    const key = `${activeSection}-${field}`;
                                    const showSuggestions = isStreetField && activeStreetKey === key && suggestions.length > 0;
                                    const errorShown = !!streetErrors[key];

                                    return (
                                        <div key={field} className="p-2 flex items-start">
                                            <span className="w-60 text-sm font-medium text-gray-700">{labelMap[field] || field}:</span>
                                            <div className="flex flex-col w-[70%]">
                                                {edit ? (
                                                    <>
                                                        {/* ---------- NEW: Medical field custom editors ---------- */}
                                                        {activeSection === "medical" && field === "fallRisk" ? (
                                                            // Fall Risk is now a select: Low / High
                                                            <select
                                                                value={value}
                                                                onChange={(e) => handleChange("medical", "fallRisk", e.target.value)}
                                                                className="retro-input border px-3 py-2"
                                                            >
                                                                <option value="Low">Low</option>
                                                                <option value="High">High</option>
                                                            </select>
                                                        ) : activeSection === "medical" && field === "code" ? (
                                                            // Code is now a select list
                                                            <select
                                                                value={value}
                                                                onChange={(e) => handleChange("medical", "code", e.target.value)}
                                                                className="retro-input border px-3 py-2"
                                                            >
                                                                {codeOptions.map((opt) => (
                                                                    <option key={opt} value={opt}>
                                                                        {opt}
                                                                    </option>
                                                                ))}
                                                            </select>
                                                        ) : activeSection === "medical" && field === "dx" ? (
                                                            // Dx: select to add to list + show selected list
                                                            <>
                                                                <select
                                                                    onChange={(e) => {
                                                                        handleDxSelect(e.target.value);
                                                                        // reset select to placeholder (so same item can be reselected if removed)
                                                                        e.target.selectedIndex = 0;
                                                                    }}
                                                                    className="retro-input border px-3 py-2"
                                                                >
                                                                    <option value="">Select diagnosis</option>
                                                                    {dxOptions.map((d) => (
                                                                        <option key={d} value={d}>
                                                                            {d}
                                                                        </option>
                                                                    ))}
                                                                </select>

                                                                <div className="mt-2 flex flex-wrap gap-2">
                                                                    {(Array.isArray(value) ? value : []).map((dxItem) => (
                                                                        <span key={dxItem} className="px-3 py-1 bg-blue-100 rounded-full text-sm flex items-center gap-2">
                                                                            <span>{dxItem}</span>
                                                                            <button
                                                                                type="button"
                                                                                onClick={() => handleDxRemove(dxItem)}
                                                                                className="text-red-500"
                                                                                aria-label={`Remove ${dxItem}`}
                                                                            >
                                                                                ×
                                                                            </button>
                                                                        </span>
                                                                    ))}
                                                                </div>
                                                            </>
                                                        ) : (
                                                            // ---------- ORIGINAL INPUT BEHAVIOR (unchanged) ----------
                                                            <input
                                                                type="text"
                                                                placeholder={placeholderMap[field] || ""}
                                                                value={value}
                                                                onChange={(e) =>
                                                                    isStreetField
                                                                        ? handleStreetChange(activeSection, field, e.target.value)
                                                                        : handleChange(activeSection, field, e.target.value)
                                                                }
                                                                onFocus={() => isStreetField && setActiveStreetKey(key)}
                                                                onBlur={() => isStreetField && handleStreetBlur(activeSection, field)}
                                                                // Only apply red border for street errors
                                                                className={`retro-input border px-3 py-2 ${isStreetField && errorShown ? "border-red-500" : "border-blue-500"}`}
                                                            />
                                                        )}

                                                        {/* error shown below input (not overlapping) */}
                                                        {errorShown && (
                                                            <div className="mt-1 text-red-500 text-xs">
                                                                Select an address from suggestions
                                                            </div>
                                                        )}
                                                    </>
                                                ) : (
                                                    <span className="text-gray-700">{Array.isArray(value) ? value.join(" • ") : value}</span>
                                                )}

                                                {/* Suggestions dropdown */}
                                                {showSuggestions && (
                                                    <ul className="mt-1 w-full max-h-48 overflow-y-auto bg-white border border-gray-300 z-50">
                                                        {suggestions.map((s) => (
                                                            <li
                                                                key={s.id}
                                                                className="flex items-center p-2 hover:bg-blue-100 cursor-pointer"
                                                                onMouseDown={(ev) => {
                                                                    // use onMouseDown to ensure selection before blur
                                                                    ev.preventDefault();
                                                                    handleStreetSelect(s, activeSection, field);
                                                                }}>
                                                                <FaMapMarkerAlt className="mr-2 text-blue-500" />
                                                                <span>{s.place_name}</span>
                                                            </li>
                                                        ))}
                                                    </ul>
                                                )}
                                            </div>
                                        </div>
                                    );
                                })}
                        </div>
                    )}
                </div>

                {/* Floating Buttons REMOVED as requested (edit/save moved to header) */}
            </main>
        </div>
    );
}
