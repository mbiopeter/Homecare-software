import React, { useEffect, useState } from "react";
import { Edit3, Save } from "lucide-react";
import { FaMapMarkerAlt } from "react-icons/fa";
import { suggestAddress, detectUserCountry } from "../../../../../utils/mapBox";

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
    street: "Street Address",
    apt: "Apt / Suite (Optional)",
    city: "City",
    state: "State / Region",
    zip: "Postal Code",
    primaryInsurance: "Primary Insurance",
    policyNumber: "Policy Number",
    billingStreet: "Billing Street Address",
    billingCity: "Billing City",
    billingState: "Billing State",
    billingZip: "Billing ZIP",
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
    billingStreet: "123 Main St",
    billingCity: "City",
    billingState: "State",
    billingZip: "ZIP",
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
            street: selectedClient?.street || "",
            apt: selectedClient?.apt || "",
            city: selectedClient?.city || "",
            state: selectedClient?.state || "",
            zip: selectedClient?.zip || "",
            country: selectedClient?.country || "KE", // hidden but used
        },
        insurance: {
            primaryInsurance: selectedClient?.primaryInsurance || "N/A",
            policyNumber: selectedClient?.policyNumber || "N/A",
            billingStreet: selectedClient?.billingStreet || "",
            billingCity: selectedClient?.billingCity || "",
            billingState: selectedClient?.billingState || "",
            billingZip: selectedClient?.billingZip || "",
            country: selectedClient?.billingCountry || "KE", // hidden but used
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

    const [userCountry, setUserCountry] = useState("KE");

    useEffect(() => {
        setProfileData(initializeProfileData());
    }, [selectedClient]);

    useEffect(() => {
        detectUserCountry().then((iso) => {
            if (iso) setUserCountry(iso);
        });
    }, []);

    const fieldKey = (section, field) => `${section}-${field}`;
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
        const countryCode = profileData[section]?.country || userCountry;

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
        if (Array.isArray(types)) {
            if (types.includes("place") || types.includes("locality") || types.includes("localadmin")) {
                city = feature.text || "";
            }
            if (types.includes("region")) {
                state = feature.text || "";
            }
        } else if (typeof types === "string") {
            if (types === "place" || types === "locality") city = feature.text || "";
            if (types === "region") state = feature.text || "";
        }
        (feature.context || []).forEach((c) => {
            if (!city && c.id && c.id.startsWith("place")) city = c.text || city;
            if (!state && c.id && c.id.startsWith("region")) state = c.text || state;
            if (!zip && c.id && c.id.startsWith("postcode")) zip = c.text || zip;
        });

        return { city, state, zip };
    };


    const handleStreetSelect = (feature, section, field) => {
        const key = fieldKey(section, field);
        const newSection = { ...profileData[section] };
        // If feature is address-like, place_name will be a full address. If it's a place, place_name contains "Mombasa, Kenya".
        newSection[field] = feature.place_name || feature.text || newSection[field];

        // Extract city/state/zip robustly and assign to correct fields
        const { city, state, zip } = extractPlaceParts(feature);

        if (section === "insurance") {
            // insurance uses billingCity/billingState/billingZip
            if (city) newSection["billingCity"] = city;
            if (state) newSection["billingState"] = state;
            if (zip) newSection["billingZip"] = zip;
        } else {
            if (city) newSection["city"] = city;
            if (state) newSection["state"] = state;
            if (zip) newSection["zip"] = zip;
        }

        // Save selection
        setProfileData((prev) => ({ ...prev, [section]: newSection }));
        setSelectedFeatureByField((prev) => ({ ...prev, [key]: feature.id || feature.place_name }));
        setStreetErrors((prev) => ({ ...prev, [key]: false }));
        setSuggestions([]);
        setActiveStreetKey("");
    };

    // On blur of a street input: allow closing of suggestions but show error if user didn't pick a suggestion
    const handleStreetBlur = (section, field) => {
        const key = fieldKey(section, field);

        // If user has a value but didn't select from suggestions, show error.
        const value = profileData[section][field];
        const selected = selectedFeatureByField[key];

        // Show error if there is a typed value AND no recorded selected feature for that field
        if (value && !selected) {
            setStreetErrors((prev) => ({ ...prev, [key]: true }));
        } else {
            // clear error if selected
            setStreetErrors((prev) => {
                const next = { ...prev };
                delete next[key];
                return next;
            });
        }

        // close suggestions after small delay so click can register
        setTimeout(() => setSuggestions([]), 150);
        setActiveStreetKey("");
    };

    // Generic change handler for non-street fields
    const handleChange = (section, field, value) => {
        setProfileData((prev) => ({
            ...prev,
            [section]: { ...prev[section], [field]: value },
        }));
    };

    const currentSectionData = profileData[activeSection];

    // if any street error present -> disable save
    const hasErrors = Object.keys(streetErrors).some((k) => streetErrors[k]);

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
                <div className="background-color p-2 border">
                    <h2 className="text-[20px] font-semibold text-gray-700">{sectionLabels[activeSection]}</h2>
                </div>
                

                <div className="grid grid-cols-1">
                    {/*
                        Render all fields for the active section except we hide the country field from the UI
                        (country remains in profileData[section].country for API use).
                    */}
                    {Object.entries(currentSectionData)
                        .filter(([field]) => field !== "country")
                        .map(([field, value]) => {
                            // Determine if this field is one of the street inputs that should get suggestions
                            const isAddressStreet = activeSection === "address" && field === "street";
                            const isBillingStreet = activeSection === "insurance" && field === "billingStreet";
                            const isStreetField = isAddressStreet || isBillingStreet;
                            const key = `${activeSection}-${field}`;
                            const showSuggestions = isStreetField && activeStreetKey === key && suggestions.length > 0;
                            const errorShown = !!streetErrors[key];

                            return (
                                <div key={field} className="p-2 flex items-start">
                                    <span className="w-60 text-sm font-medium text-gray-700">{labelMap[field] || field}:</span>

                                    <div className="flex flex-col w-[70%]">
                                        {edit ? (
                                            <>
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
                                                    className={`retro-input border px-3 py-2 ${errorShown ? "border-red-500" : "border-blue-500"}`}
                                                />

                                                {/* error shown below input (not overlapping) */}
                                                {errorShown && (
                                                    <div className="mt-1 text-red-500 text-xs">
                                                        Select an address from suggestions
                                                    </div>
                                                )}
                                            </>
                                        ) : (
                                            <span className="text-gray-700">{value}</span>
                                        )}

                                        {/* Suggestions dropdown — rendered inside the same column so it lines up under the input */}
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

                {/* Floating Buttons */}
                <div className="fixed bottom-6 right-6 flex flex-col gap-3">
                    <button
                        onClick={() => setEdit(false)}
                        title="Save"
                        disabled={hasErrors}
                        className={`w-12 h-12 flex items-center justify-center border bg-white hover:bg-gray-100 ${hasErrors ? "opacity-50 cursor-not-allowed" : ""}`}>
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
}
