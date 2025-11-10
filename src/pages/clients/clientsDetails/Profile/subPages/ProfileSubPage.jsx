import React, { useEffect, useState } from "react";
import { Edit3, Save, Camera } from "lucide-react";
import { FaMapMarkerAlt } from "react-icons/fa";
import { suggestAddress, detectUserCountry } from "../../../../../utils/mapBox";
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import maleAvatar from "../../../../../assets/male.jpg";
import femaleAvatar from "../../../../../assets/female.jpg";
import { RetroModal } from "../../../../../components/RetroModal";
import { User, Phone, Mail, MapPin, Calendar, Shield } from "lucide-react"; 

const sectionLabels = {
    bio: "Biographical Info",
    address: "Address Info",
    insurance: "Insurance",
    medical: "Medical Info",
    admin: "Administrative Info",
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
    apt: "Apt / Suite",
    city: "City",
    state: "State / Region",
    zip: "Postal Code",
    houseNumber: "House Number",
    primaryInsurance: "Primary Insurance",
    policyNumber: "Policy Number",
    billingStreet: "Billing Street",
    billingCity: "Billing City",
    billingState: "Billing State",
    billingZip: "Billing ZIP",
    fallRisk: "Fall Risk",
    code: "Code",
    dx: "Diagnosis",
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
        medical: {
            fallRisk: selectedClient?.medical?.fallRisk || "High",
            code: selectedClient?.medical?.code || "Full",
            dx: selectedClient?.medical?.dx
                ? Array.isArray(selectedClient?.medical?.dx)
                    ? selectedClient?.medical?.dx
                    : String(selectedClient?.medical?.dx).split("•").map((d) => d.trim())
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

    const [editModalOpen, setEditModalOpen] = useState(false);
    const [profileData, setProfileData] = useState(initializeProfileData());
    const [activeSection, setActiveSection] = useState("bio");
    const [profileImage, setProfileImage] = useState(null);
    const [userCountry, setUserCountry] = useState("US");
    const [suggestions, setSuggestions] = useState([]);
    const [activeStreetKey, setActiveStreetKey] = useState("");
    const [streetErrors, setStreetErrors] = useState({});
    const [selectedFeatureByField, setSelectedFeatureByField] = useState({});
    const [baseStreet, setBaseStreet] = useState("");

    const codeOptions = ["Full", "Partial", "None", "Other"];
    const dxOptions = ["Dementia", "Hypertension", "Diabetes", "COPD", "Asthma", "Arthritis", "Depression"];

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

    const handleChange = (section, field, value) => {
        setProfileData((prev) => ({
            ...prev,
            [section]: { ...prev[section], [field]: value },
        }));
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

        try {
            const res = await suggestAddress(value, userCountry);
            setSuggestions(res || []);
        } catch (err) {
            setSuggestions([]);
        }
    };

    const extractPlaceParts = (feature) => {
        let city = "", state = "", zip = "";
        const types = feature.place_type || [];
        (feature.context || []).forEach((c) => {
            if (!city && c.id?.startsWith("place")) city = c.text || city;
            if (!state && c.id?.startsWith("region")) state = c.text || state;
            if (!zip && c.id?.startsWith("postcode")) zip = c.text || zip;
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

    const handleStreetSelect = (feature, section, field) => {
        const key = fieldKey(section, field);
        const newSection = { ...profileData[section] };
        newSection[field] = feature.place_name || feature.text || newSection[field];

        if (section === "address" && field === "street") setBaseStreet(newSection[field]);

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

    // --- Dx handlers ---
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

    const currentSectionData = profileData[activeSection];
    const hasErrors = Object.keys(streetErrors).length > 0;

    return (
        <div className="flex flex-col w-full min-h-[70vh] py-4">

            {/* Top Card */}
            <div className="bg-white border shadow-sm p-3 mt-5 flex gap-4 text-sm font-sans max-w-lg mx-auto">
                <div className="flex flex-col items-center">
                    <div className="w-28 h-32 bg-gray-200 border border-gray-400">
                        <img
                            src={profileImage || (profileData.bio.gender?.toLowerCase() === "female" ? femaleAvatar : maleAvatar)}
                            alt="Profile Silhouette"
                            className="w-full h-full object-cover"/>
                    </div>
                    <label className="text-blue-600 text-xs mt-1 cursor-pointer">
                        [Change Photo]
                        <input 
                            type="file" 
                            accept="image/*" 
                            className="hidden" 
                            onChange={handleImageUpload}/>
                    </label>
                </div>

                {/* Information Section */}
                <div className="flex-1 flex flex-col">
                    <h2 className="text-xl font-bold uppercase mb-2">
                        {profileData.bio.lastName}, {profileData.bio.firstName}
                    </h2>
                    <div className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1">
                        <div className="font-semibold whitespace-nowrap">Birthday:</div>
                        <div className="ml-2">{profileData.bio.dateOfBirth}</div>
                        <div className="font-semibold whitespace-nowrap">Primary Phone:</div>
                        <div className="ml-2">{profileData.bio.phone}</div>
                        <div className="font-semibold whitespace-nowrap">Race:</div>
                        <div className="ml-2">{profileData.bio.race}</div>
                        <div className="font-semibold whitespace-nowrap">Email:</div>
                        <div className="ml-2">{profileData.bio.email}</div>
                    </div>
                </div>
            </div>

            {/* Horizontal Navigation */}
            <div className='w-full sticky top-0 z-3 mt-5 flex justify-between overflow-x-auto whitespace-nowrap retro-tab-container flex-row'>
                <div>
                    {Object.keys(sectionLabels).map((section) => (
                        <button
                            key={section}
                            onClick={() => setActiveSection(section)}
                            className={`px-4 py-2 mr-2 text-sm font-medium border-b-2 transition-colors ${activeSection === section ? "retro-tab-active" : "retro-tab-inactive"}`}>
                            {sectionLabels[section]}
                        </button>
                    ))}
                </div>
                <button
                    onClick={() => setEditModalOpen(true)}
                    className="flex items-center gap-2 retro-btn"
                    disabled={hasErrors}>
                    <Edit3 className="h-4 w-4 text-orange-600" /> Edit
                </button>
            </div>

            {/* Section Info Display */}
            <div className="mt-2 grid grid-cols-1 md:grid-cols-3 p-2 gap-4">
                {currentSectionData &&
                    Object.entries(currentSectionData)
                        .filter(([key]) => key !== "country")
                        .map(([field, value]) => {

                            const iconMap = {
                                firstName: <User className="w-4 h-4 text-blue-500" />,
                                middleName: <User className="w-4 h-4 text-blue-500" />,
                                lastName: <User className="w-4 h-4 text-blue-500" />,
                                nickName: <User className="w-4 h-4 text-blue-500" />,
                                phone: <Phone className="w-4 h-4 text-green-500" />,
                                email: <Mail className="w-4 h-4 text-red-500" />,
                                street: <MapPin className="w-4 h-4 text-indigo-500" />,
                                city: <MapPin className="w-4 h-4 text-indigo-500" />,
                                state: <MapPin className="w-4 h-4 text-indigo-500" />,
                                zip: <MapPin className="w-4 h-4 text-indigo-500" />,
                                dateOfBirth: <Calendar className="w-4 h-4 text-yellow-500" />,
                                age: <Calendar className="w-4 h-4 text-yellow-500" />,
                                primaryInsurance: <Shield className="w-4 h-4 text-purple-500" />,
                                policyNumber: <Shield className="w-4 h-4 text-purple-500" />,
                            };

                            const icon = iconMap[field] || <User className="w-4 h-4 text-gray-700" />;

                            return (
                                <div
                                    key={field}
                                    className="flex items-center p-3 bg-white border gap-2">
                                    <div className="flex-shrink-0">{icon}</div>
                                    <div className="flex flex-col">
                                        <span className="text-xs font-semibold uppercase text-gray-800">
                                            {labelMap[field] || field}
                                        </span>
                                        <span className="text-sm font-semibold text-gray-900">
                                            {Array.isArray(value) ? value.join(", ") : value || "—"}
                                        </span>
                                    </div>
                                </div>
                            );
                        })}
            </div>



            {/* Retro Modal */}
            <RetroModal
                open={editModalOpen}
                onClose={() => setEditModalOpen(false)}
                title={`Edit ${sectionLabels[activeSection]}`}
                large
                onSave={() => setEditModalOpen(false)}>
                <div className="grid grid-cols-1 gap-6">

                    {currentSectionData && Object.entries(currentSectionData)
                        .filter(([key]) => key !== "country")
                        .map(([field, value]) => {
                            const isStreetField = isStreetFieldCheck(activeSection, field);
                            const keyField = `${activeSection}-${field}`;
                            const showSuggestions = isStreetField && activeStreetKey === keyField && suggestions.length > 0;
                            const errorShown = !!streetErrors[keyField];

                            return (
                                <div key={field} className="flex flex-col">
                                    <span className="text-sm text-gray-900">{labelMap[field]}</span>

                                    {/* Inputs */}
                                    {activeSection === "medical" && field === "fallRisk" ? (
                                        <select
                                            value={value}
                                            onChange={(e) => handleChange("medical", "fallRisk", e.target.value)}>
                                            <option value="Low">Low</option>
                                            <option value="High">High</option>
                                        </select>
                                    ) : activeSection === "medical" && field === "code" ? (
                                        <select
                                            value={value}
                                            onChange={(e) => handleChange("medical", "code", e.target.value)}
                                            className="retro-input border px-3 py-2">
                                            {codeOptions.map((opt) => (
                                                <option key={opt} value={opt}>{opt}</option>
                                            ))}
                                        </select>
                                    ) : activeSection === "medical" && field === "dx" ? (
                                        <>
                                            <select
                                                onChange={(e) => { handleDxSelect(e.target.value); e.target.selectedIndex=0; }}
                                                className="retro-input border px-3 py-2">
                                                <option value="">Select diagnosis</option>
                                                {dxOptions.map((d) => <option key={d} value={d}>{d}</option>)}
                                            </select>
                                            <div className="mt-2 flex flex-wrap gap-2">
                                                {(Array.isArray(value)?value:[]).map(dxItem => (
                                                    <span key={dxItem} className="px-3 py-1 bg-blue-100 rounded-full text-sm flex items-center gap-2">
                                                        <span>{dxItem}</span>
                                                        <button type="button" onClick={() => handleDxRemove(dxItem)} className="text-red-500">×</button>
                                                    </span>
                                                ))}
                                            </div>
                                        </>
                                    ) : (
                                        <input
                                            type="text"
                                            value={value}
                                            onChange={(e) =>
                                                isStreetField ? handleStreetChange(activeSection, field, e.target.value)
                                                : handleChange(activeSection, field, e.target.value)
                                            }
                                            onFocus={() => isStreetField && setActiveStreetKey(keyField)}
                                            onBlur={() => isStreetField && handleStreetBlur(activeSection, field)}
                                            className={`retro-input border px-3 py-2 ${isStreetField && errorShown ? "border-red-500" : "border-blue-500"}`}
                                        />
                                    )}

                                    {/* Suggestions */}
                                    {showSuggestions && (
                                        <ul className="mt-1 w-full max-h-48 overflow-y-auto bg-white border border-gray-300 z-50">
                                            {suggestions.map((s) => (
                                                <li
                                                    key={s.id}
                                                    className="flex items-center p-2 hover:bg-blue-100 cursor-pointer"
                                                    onMouseDown={(ev) => { ev.preventDefault(); handleStreetSelect(s, activeSection, field); }}>
                                                    <FaMapMarkerAlt className="mr-2 text-blue-500" />
                                                    <span>{s.place_name}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    )}

                                    {errorShown && <div className="mt-1 text-red-500 text-xs">Select an address from suggestions</div>}
                                </div>
                            );
                        })
                    }
                </div>
            </RetroModal>
        </div>
    );
}
