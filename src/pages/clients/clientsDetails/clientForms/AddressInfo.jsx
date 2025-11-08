import React, { useEffect, useState } from "react";
import { FaMapMarkerAlt } from "react-icons/fa";
import { suggestAddress, detectUserCountry } from "../../../../utils/mapBox";

const InputField = ({
    label,
    name,
    value,
    onChange,
    placeholder = "",
    onFocus,
    onBlur,
    error,
    required
}) => (
    <div className="flex flex-col space-y-1 relative">
        <label htmlFor={name} className="text-sm font-semibold text-gray-800">
            {label}
        </label>
        <input
            type="text"
            id={name}
            name={name}
            value={value || ""}
            placeholder={placeholder}
            onChange={(e) => onChange(name, e.target.value)}
            onFocus={onFocus}
            onBlur={onBlur}
            required={required}
            className={`w-full border px-2 py-1 text-sm focus:outline-none ${
                error ? "border-red-500" : "border-gray-400 focus:border-black"
            }`}
        />
        {error && (
            <span className="text-xs text-red-500 mt-1">
                Please select an address from suggestions.
            </span>
        )}
    </div>
);

const AddressInfo = ({ formData, setCollectedFormData, handleNestedChange }) => {
    const [userAddress, setUserAddress] = useState(formData || {});
    const [suggestions, setSuggestions] = useState([]);
    const [activeField, setActiveField] = useState("");
    const [streetError, setStreetError] = useState(false);
    const [selectedFeature, setSelectedFeature] = useState(null);
    const [userCountry, setUserCountry] = useState("US");

    // Detect user's country
    useEffect(() => {
        detectUserCountry().then((iso) => {
            if (iso) {
                setUserCountry(iso);
                setUserAddress((prev) => ({ ...prev, country: iso }));
            }
        });
    }, []);

    // ✅ Safely sync local userAddress to parent collectedFormData
    useEffect(() => {
        if (setCollectedFormData) {
            setCollectedFormData((prev) => ({
                ...prev,
                addressInfo: userAddress
            }));
        }
    }, [userAddress, setCollectedFormData]);

    const handleAddressChange = (name, value) => {
        setUserAddress((prev) => ({ ...prev, [name]: value }));
        handleNestedChange(name, value);
    };

    // Handle street input changes (Mapbox)
    const handleStreetChange = async (name, value) => {
        handleAddressChange(name, value);
        setStreetError(false);
        setSelectedFeature(null);
        setActiveField(name);

        if (!value || value.length < 3) {
            setSuggestions([]);
            return;
        }

        try {
            const res = await suggestAddress(value, userCountry);
            setSuggestions(res || []);
        } catch (err) {
            console.error("Address suggestion failed:", err);
            setSuggestions([]);
        }
    };

    // Extract place info from Mapbox
    const extractField = (context, typePrefix) => {
        const item = context.find((c) => c.id.startsWith(typePrefix));
        return item ? item.text : "";
    };

    // When a suggestion is selected, autofill city/state/zip
    const handleStreetSelect = (feature) => {
        const { place_name, text, context = [] } = feature;
        const city = extractField(context, "place") || extractField(context, "locality");
        const state = extractField(context, "region");
        const postalCode = extractField(context, "postcode");

        const updatedAddress = {
            ...userAddress,
            street: place_name || text,
            city: city || userAddress.city,
            state: state || userAddress.state,
            postalCode: postalCode || userAddress.postalCode
        };

        setUserAddress(updatedAddress);
        setSelectedFeature(feature);
        setStreetError(false);
        setSuggestions([]);
        setActiveField("");
    };

    const handleStreetBlur = () => {
        if (!selectedFeature && userAddress.street?.length > 3) {
            setStreetError(true);
        }
        setTimeout(() => setSuggestions([]), 150);
    };

    return (
        <section className="space-y-4 relative">
            <h2 className="text-xl font-semibold border-b border-gray-400 pb-1 flex items-center justify-between">
                Address Information
                <span className="text-sm font-normal text-gray-500">
                    Country: {userCountry}
                </span>
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 relative">
                <div className="relative">
                    <InputField
                        label="Street Address"
                        name="street"
                        required={true}
                        value={userAddress.street}
                        placeholder="123 Main St"
                        onChange={handleStreetChange}
                        onFocus={() => setActiveField("street")}
                        onBlur={handleStreetBlur}
                        error={streetError}
                    />

                    {activeField === "street" && suggestions.length > 0 && (
                        <ul className="absolute z-50 w-full mt-1 bg-white border border-gray-300 max-h-48 overflow-y-auto">
                            {suggestions.map((s) => (
                                <li
                                    key={s.id}
                                    className="flex items-center p-2 hover:bg-blue-100 cursor-pointer"
                                    onMouseDown={(e) => {
                                        e.preventDefault();
                                        handleStreetSelect(s);
                                    }}
                                >
                                    <FaMapMarkerAlt className="mr-2 text-blue-500" />
                                    <span>{s.place_name}</span>
                                </li>
                            ))}
                        </ul>
                    )}
                </div>

                <InputField
                    label="Apartment / Suite"
                    name="apartment"
                    value={userAddress.apartment}
                    placeholder="Apt 4B"
                    required={true}
                    onChange={handleAddressChange}
                />
                <InputField
                    label="City"
                    name="city"
                    value={userAddress.city}
                    placeholder="City"
                    required={true}
                    onChange={handleAddressChange}
                />
                <InputField
                    label="State / Province"
                    name="state"
                    value={userAddress.state}
                    required={true}
                    placeholder="State"
                    onChange={handleAddressChange}
                />
                <InputField
                    label="Postal Code / Zip"
                    name="postalCode"
                    required={true}
                    value={userAddress.postalCode}
                    placeholder="ZIP"
                    onChange={handleAddressChange}
                />
                <InputField
                    label="Country"
                    name="country"
                    value={userAddress.country || userCountry}
                    placeholder="Country"
                    required={true}
                    onChange={handleAddressChange}
                />
            </div>
        </section>
    );
};

export default AddressInfo;
