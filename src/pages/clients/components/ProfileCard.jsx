import React, { useEffect, useState } from 'react';
import { MuiSelectInput, FormInput } from './InputFields';
import { MapPin } from 'lucide-react';
import { suggestAddress, detectUserCountry } from '../../../utils/mapBox';

const profileFields = [
    // Biographical Info
    { name: 'firstName', label: 'First Name', type: 'text', required: true },
    { name: 'middleName', label: 'Middle Name', type: 'text' },
    { name: 'lastName', label: 'Last Name', type: 'text', required: true },
    { name: 'nickName', label: 'Nick Name', type: 'text' },
    { name: 'gender', label: 'Gender', type: 'select', options: ['Male', 'Female', 'Other'], required: true },
    { name: 'dateOfBirth', label: 'Date of Birth', type: 'date', required: true },
    { name: 'age', label: 'Age', type: 'number', required: true },
    { name: 'race', label: 'Race', type: 'select', options: ['American', 'Asian', 'African', 'Latin'] },
    { name: 'occupation', label: 'Occupation', type: 'text' },
    { name: 'maritalStatus', label: 'Marital Status', type: 'select', options: ['Married', 'Single', 'Others'] },
    { name: 'phone', label: 'Phone', type: 'text', required: true },
    { name: 'email', label: 'Email', type: 'email', required: true },

    // Billing Info
    { name: 'primaryInsuarance', label: 'Primary Insurance', type: 'text', required: true },
    { name: 'policyNumber', label: 'Policy Number', type: 'text', required: true },
    { name: 'billingStreet', label: 'Billing Street Address', type: 'text', required: true },
    { name: 'billingAptNo', label: 'Billing Apt No', type: 'text' },
    { name: 'billingCity', label: 'Billing City', type: 'text', required: true },
    { name: 'billingState', label: 'Billing State', type: 'text', required: true },
    { name: 'billingZip', label: 'Billing ZIP Code', type: 'text', required: true },

    // ClockInCare Info
    { name: 'admin', label: 'Admin', type: 'text', required: true },
    { name: 'status', label: 'Status', type: 'select', options: ['Pending', 'Active', 'Assigned', 'Unassigned'], required: true },
    { name: 'exeStatus', label: 'Execution Status', type: 'select', options: ['Pending', 'In Progress', 'Completed'] },
    { name: 'location', label: 'Location', type: 'text' },
    { name: 'class', label: 'Class', type: 'select', options: ['A', 'B', 'C'] },

    // Personal Address
    { name: 'street', label: 'Street Address', type: 'text', required: true },
    { name: 'aptNo', label: 'Apt No', type: 'text' },
    { name: 'city', label: 'City', type: 'text', required: true },
    { name: 'state', label: 'State', type: 'text', required: true },
    { name: 'zip', label: 'ZIP Code', type: 'text', required: true },
];

export const ProfileCardPop = ({ setClientData, profileData = {}, errors = {} }) => {
    const [inputData, setInputData] = useState(() =>
        profileFields.reduce((acc, field) => {
            acc[field.name] = profileData?.[field.name] || '';
            return acc;
        }, {})
    );

    const [suggestions, setSuggestions] = useState([]);
    const [activeField, setActiveField] = useState(null);
    const [userCountry, setUserCountry] = useState('KE');
    const [baseParts, setBaseParts] = useState({ street: null, billingStreet: null });

    useEffect(() => {
        (async () => {
            try {
                const detected = await detectUserCountry();
                if (detected) setUserCountry(detected);
            } catch {}
        })();
    }, []);

    const buildWithApt = (parts = [], apt = '') => {
        if (!parts || parts.length === 0) return apt ? apt : '';
        const trimmed = parts.map(p => p.trim());
        if (!apt) return trimmed.join(', ');
        const aptStr = String(apt).trim();
        if (!aptStr) return trimmed.join(', ');

        let insertIndex = Math.max(trimmed.length - 1, 1);
        const likelyCity = trimmed.length >= 2 ? trimmed[trimmed.length - 2] : null;
        if (likelyCity) {
            const idx = trimmed.findIndex(p => p.toLowerCase() === likelyCity.toLowerCase());
            if (idx !== -1) insertIndex = idx + 1;
        }

        const newParts = [...trimmed];
        newParts.splice(insertIndex, 0, aptStr);
        return newParts.join(', ');
    };

    const handleChange = async (name, value) => {
        setInputData(prev => {
            const next = { ...prev, [name]: value };

            if (name === 'street') setBaseParts(bp => ({ ...bp, street: null }));
            if (name === 'billingStreet') setBaseParts(bp => ({ ...bp, billingStreet: null }));

            if (name === 'aptNo') {
                const parts = baseParts.street;
                if (parts) {
                    next.street = buildWithApt(parts, value);
                }
            }
            if (name === 'billingAptNo') {
                const parts = baseParts.billingStreet;
                if (parts) {
                    next.billingStreet = buildWithApt(parts, value);
                }
            }
            return next;
        });

        if ((name === 'street' || name === 'billingStreet') && value && value.length > 2) {
            try {
                const results = await suggestAddress(value, userCountry);
                setSuggestions(results);
                setActiveField(name);
            } catch {
                setSuggestions([]);
                setActiveField(null);
            }
        } else {
            setSuggestions([]);
            setActiveField(null);
        }
    };

    const handleSelectSuggestion = (suggestion, field) => {
        const context = suggestion.context || [];
        let city = '';
        let state = '';
        let zip = '';

        if (suggestion.place_type.includes('place')) city = suggestion.text;
        if (suggestion.place_type.includes('region')) state = suggestion.text;
        if (!city) city = context.find(c => c.id.includes('place'))?.text || '';
        if (!state) state = context.find(c => c.id.includes('region'))?.text || '';
        zip = context.find(c => c.id.includes('postcode'))?.text || '';

        const parts = suggestion.place_name.split(',').map(p => p.trim()).filter(Boolean);

        if (field === 'street') {
            setBaseParts(bp => ({ ...bp, street: parts }));
            const finalStreet = buildWithApt(parts, inputData.aptNo);
            setInputData(prev => ({ ...prev, street: finalStreet, city: city || prev.city, state: state || prev.state, zip: zip || prev.zip }));
        }
        if (field === 'billingStreet') {
            setBaseParts(bp => ({ ...bp, billingStreet: parts }));
            const finalBilling = buildWithApt(parts, inputData.billingAptNo);
            setInputData(prev => ({ ...prev, billingStreet: finalBilling, billingCity: city || prev.billingCity, billingState: state || prev.billingState, billingZip: zip || prev.billingZip }));
        }

        setSuggestions([]);
        setActiveField(null);
    };

    useEffect(() => {
        setClientData(prev => ({ ...prev, profile: inputData }));
    }, [inputData, setClientData]);

    const renderFields = fieldNames =>
        profileFields.filter(f => fieldNames.includes(f.name)).map(field =>
            field.type === 'select' ? (
                <MuiSelectInput
                    key={field.name}
                    label={field.label}
                    name={field.name}
                    value={inputData[field.name]}
                    options={field.options}
                    onChange={(name, value) => handleChange(name, value)}
                    required={field.required}
                    error={errors?.[field.name]}
                />
            ) : (
                <div key={field.name} className="relative">
                    <FormInput
                        label={field.label}
                        name={field.name}
                        value={inputData[field.name]}
                        onChange={e => handleChange(field.name, e.target.value)}
                        type={field.type}
                        required={field.required}
                        error={errors?.[field.name]}
                    />
                    {suggestions.length > 0 &&
                        activeField === field.name &&
                        (field.name === 'street' || field.name === 'billingStreet') && (
                            <ul className="absolute top-full left-0 mt-1 w-full max-h-48 overflow-y-auto bg-white border border-gray-300 z-50 shadow">
                                {suggestions.map(s => (
                                    <li
                                        key={s.id}
                                        className="flex items-center gap-2 p-2 hover:bg-blue-100 cursor-pointer text-sm"
                                        onClick={() => handleSelectSuggestion(s, field.name)}
                                    >
                                        <MapPin className="w-4 h-4 text-gray-500" />
                                        {s.place_name}
                                    </li>
                                ))}
                            </ul>
                        )}
                </div>
            )
        );

    return (
        <div className="grid grid-cols-2 gap-4">
            {/* Biographical Info */}
            <fieldset className="col-span-2 grid grid-cols-2 gap-4 p-4 border">
                <legend className="text-sm font-semibold text-gray-700 px-1">Biographical Information</legend>
                {renderFields(['firstName','middleName','lastName','nickName','gender','dateOfBirth','age','race','occupation','maritalStatus','phone','email'])}
            </fieldset>

            {/* Address */}
            <fieldset className="col-span-2 grid grid-cols-2 gap-4 p-4 border">
                <legend className="text-sm font-semibold text-gray-700 px-1">Address</legend>
                {renderFields(['street','aptNo','city','state','zip'])}
            </fieldset>

            {/* Billing Information */}
            <fieldset className="col-span-2 grid grid-cols-2 gap-4 p-4 border">
                <legend className="text-sm font-semibold text-gray-700 px-1">Billing Information</legend>
                {renderFields(['primaryInsuarance','policyNumber','billingStreet','billingAptNo','billingCity','billingState','billingZip'])}
            </fieldset>

            {/* ClockInCare Info */}
            <fieldset className="col-span-2 grid grid-cols-2 gap-4 p-4 border">
                <legend className="text-sm font-semibold text-gray-700 px-1">ClockInCare Information</legend>
                {renderFields(['admin','status','exeStatus','location','class'])}
            </fieldset>
        </div>
    );
};
