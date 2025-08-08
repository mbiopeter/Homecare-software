import React, { useState, useEffect } from 'react';
import { FormInput, MuiSelectInput } from './InputFields';
import { Delete } from '@mui/icons-material';

const familyRelationships = ['Daughter', 'Son', 'Spouse', 'Parent'];
const poaTypes = ['Medical POA', 'Financial POA', 'General POA', 'Limited POA'];
const contactMethods = ['Phone Call', 'Text Message', 'Email', 'Client Portal'];
const bestTimes = ['Morning (8am - 12pm)', 'Afternoon (12pm - 5pm)', 'Evening (5pm - 8pm)', 'Anytime'];
const frequencies = ['Daily', 'Weekly', 'Bi-weekly', 'Monthly', 'As needed'];

const ResponsiblePartyPop = ({ setClientData, finishedMedications, responsibleData = {},  errors = {} }) => {
    const [powerOfAntonyAsClient, setPowerOfAntonyAsClient] = useState(false);

    const [familyMembers, setFamilyMembers] = useState(responsibleData.familyMembers || []);
    const [newFamilyMember, setNewFamilyMember] = useState({
        firstName: '', middleName: '', lastName: '', phone: '', email: '', relationship: ''
    });

    const [poaDetails, setPoaDetails] = useState(responsibleData.powerOfAntony || {
        name: '', relationship: '', phone: '', email: '', expiry: '', type: ''
    });

    const [billingDetails, setBillingDetails] = useState(responsibleData.billingDetails || {
        fullName: '', relationship: '', email: '', phone: '', address: ''
    });

    const [communicationPrefs, setCommunicationPrefs] = useState(responsibleData.communicationPrefs || {
        method: '', time: '', frequency: '', instructions: ''
    });

    const [emergencyContacts, setEmergencyContacts] = useState(
        responsibleData.emergencyContacts?.length
            ? responsibleData.emergencyContacts
            : [{
                fullName: '', relationship: '', phone: '', alternatePhone: '', street: '', city: '', state: '', zip: ''
            }]
    );

    // Input handlers
    const handleInputChange = (setter) => (e) => {
        const { name, value } = e.target;
        setter((prev) => ({ ...prev, [name]: value }));
    };

    const handleSelectChange = (setter) => (name, value) => {
        setter((prev) => ({ ...prev, [name]: value }));
    };

    const handleFamilyChange = (e) => {
        const { name, value } = e.target;
        setNewFamilyMember((prev) => ({ ...prev, [name]: value }));
    };

    const addFamilyMember = () => {
        const { firstName, lastName, relationship } = newFamilyMember;
        if (firstName && lastName && relationship) {
            setFamilyMembers((prev) => [...prev, newFamilyMember]);
            setNewFamilyMember({ firstName: '', middleName: '', lastName: '', phone: '', email: '', relationship: '' });
        }
    };

    const removeFamilyMember = (index) => {
        setFamilyMembers((prev) => prev.filter((_, i) => i !== index));
    };

    const addEmergencyContact = () => {
        setEmergencyContacts((prev) => [
            ...prev,
            { fullName: '', relationship: '', phone: '', alternatePhone: '', street: '', city: '', state: '', zip: '' }
        ]);
    };

    const removeEmergencyContact = (index) => {
        setEmergencyContacts((prev) => prev.filter((_, i) => i !== index));
    };

    const updateEmergencyContact = (index, field, value) => {
        setEmergencyContacts((prev) =>
            prev.map((contact, i) =>
                i === index ? { ...contact, [field]: value } : contact
            )
        );
    };

    useEffect(() => {
        setClientData((prev) => ({
            ...prev,
            responsibleParty: {
                familyMembers,
                powerOfAntony: poaDetails,
                billingDetails,
                communicationPrefs,
                emergencyContacts
            }
        }));
    }, [finishedMedications, familyMembers, poaDetails, billingDetails, communicationPrefs, emergencyContacts]);

    const renderFields = (fields, state, setState) =>
        fields.map((field) =>
            field.type === 'select' ? (
                <MuiSelectInput
                    key={field.name}
                    label={field.label}
                    name={field.name}
                    value={state[field.name]}
                    options={field.options}
                    onChange={(name, value) => handleSelectChange(setState)(name, value)}
                    required={field.required}
                    error={errors?.[field.name]}
                />
            ) : (
                <FormInput
                    key={field.name}
                    label={field.label}
                    name={field.name}
                    value={state[field.name]}
                    onChange={handleInputChange(setState)}
                    type={field.type}
                    required={field.required}
                    error={errors?.[field.name]}
                />
            )
        );

    const poaFields = [
        { name: 'name', label: 'POA Name', type: 'text', required: true },
        { name: 'relationship', label: 'Relationship', type: 'text',required: true  },
        { name: 'phone', label: 'Phone Number', type: 'tel',required: true  },
        { name: 'email', label: 'Email', type: 'email',required: true  },
        { name: 'expiry', label: 'Document Expiry Date', type: 'date',required: true  },
        { name: 'type', label: 'POA Type', type: 'select', options: poaTypes,required: true  }
    ];

    const billingFields = [
        { name: 'fullName', label: 'Full Name', type: 'text', required: true },
        { name: 'relationship', label: 'Relationship', type: 'text',required: true  },
        { name: 'email', label: 'Email', type: 'email',required: true  },
        { name: 'phone', label: 'Phone Number', type: 'tel',required: true  },
        { name: 'address', label: 'Billing Address', type: 'textarea',required: true  }
    ];

    const commPrefFields = [
        { name: 'method', label: 'Preferred Contact Method', type: 'select', options: contactMethods },
        { name: 'time', label: 'Best Time to Contact', type: 'select', options: bestTimes },
        { name: 'frequency', label: 'Communication Frequency', type: 'select', options: frequencies },
        { name: 'instructions', label: 'Special Instructions', type: 'textarea' }
    ];

    return (
        <div className="space-y-8 p-4">
            {/* Family Members */}
            <fieldset className="border border-gray-300 p-3 rounded">
                <legend className="text-sm font-semibold text-gray-700 px-1">Family Members & Guardians</legend>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-3">
                    <FormInput label="First Name" name="firstName" value={newFamilyMember.firstName} onChange={handleFamilyChange} />
                    <FormInput label="Middle Name" name="middleName" value={newFamilyMember.middleName} onChange={handleFamilyChange} />
                    <FormInput label="Last Name" name="lastName" value={newFamilyMember.lastName} onChange={handleFamilyChange} />
                    <MuiSelectInput label="Relationship" name="relationship" value={newFamilyMember.relationship} options={familyRelationships} onChange={(name, value) => handleSelectChange(setNewFamilyMember)(name, value)} />
                    <FormInput label="Phone" name="phone" type="tel" value={newFamilyMember.phone} onChange={handleFamilyChange} />
                    <FormInput label="Email" name="email" type="email" value={newFamilyMember.email} onChange={handleFamilyChange} />
                </div>
                <button type="button" className="p-3 bg-blue-500 text-white rounded hover:bg-blue-600 text-sm" onClick={addFamilyMember}>+ Add</button>

                <div className="space-y-3 mt-4">
                    {familyMembers.map((member, idx) => (
                        <div key={idx} className="flex justify-between items-start p-2 border border-gray-400 rounded">
                            <div className="text-sm space-y-1">
                                <div className="font-semibold">{member.firstName} {member.middleName} {member.lastName}</div>
                                <div className="text-gray-500">{member.relationship}</div>
                                {member.phone && <div>📞 {member.phone}</div>}
                                {member.email && <div>✉️ {member.email}</div>}
                            </div>
                            <button onClick={() => removeFamilyMember(idx)} className="text-red-500">
                                <Delete fontSize="small" />
                            </button>
                        </div>
                    ))}
                </div>
            </fieldset>

            {/* Power of Attorney */}
            <fieldset className="border border-gray-300 p-3 rounded">
                <legend className="text-sm font-semibold text-gray-700 px-1">Power of Attorney Details</legend>
                <div className="flex flex-row gap-4 py-4">
                    <input type="checkbox" checked={powerOfAntonyAsClient} onChange={() => setPowerOfAntonyAsClient(!powerOfAntonyAsClient)} />
                    <span className="text-[14px] text-gray-700 font-bold">Same as client</span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {renderFields(poaFields, poaDetails, setPoaDetails)}
                </div>
            </fieldset>

            {/* Billing + Communication */}
            <fieldset className="border border-gray-300 p-3 rounded">
                <legend className="text-sm font-semibold text-gray-700 px-1">Billing Contact</legend>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {renderFields(billingFields, billingDetails, setBillingDetails)}
                </div>
                <fieldset className="grid grid-cols-2 gap-4 p-4 border rounded border-gray-300 mt-3">
                    <legend className="text-[14px] font-semibold text-gray-700">Preferred Communication Mode</legend>
                    {renderFields(commPrefFields, communicationPrefs, setCommunicationPrefs)}
                </fieldset>
            </fieldset>

            {/* Emergency Contacts */}
            <fieldset>
                <legend className="text-sm font-semibold text-gray-700 px-1">Emergency Contact Information</legend>
                <div className="bg-red-50 border-l-4 border-red-500 p-3 mb-3 text-xs text-red-700">
                    Please provide at least one emergency contact. This information is crucial for emergency situations.
                </div>

                {emergencyContacts.map((contact, index) => (
                    <fieldset key={index} className="border border-gray-300 rounded-lg p-3 mb-4 bg-gray-50 relative">
                        <legend className="text-sm font-semibold text-gray-700 px-1">
                            {index === 0 ? 'Primary Emergency Contact' : `Secondary Emergency Contact ${index}`}
                        </legend>
                        <div className="flex justify-end items-center mb-2">
                            {index > 0 && (
                                <button type="button" className="text-red-500 hover:text-red-700 text-xs" onClick={() => removeEmergencyContact(index)}>
                                    <Delete fontSize="small" />
                                </button>
                            )}
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                            <FormInput label="Full Name" value={contact.fullName} onChange={(e) => updateEmergencyContact(index, 'fullName', e.target.value)} />
                            <FormInput label="Relationship" value={contact.relationship} onChange={(e) => updateEmergencyContact(index, 'relationship', e.target.value)} />
                            <FormInput label="Phone Number" type="tel" value={contact.phone} onChange={(e) => updateEmergencyContact(index, 'phone', e.target.value)} />
                            <FormInput label="Alternate Phone" type="tel" value={contact.alternatePhone} onChange={(e) => updateEmergencyContact(index, 'alternatePhone', e.target.value)} />
                        </div>
                    </fieldset>
                ))}
                <button type="button" className="text-blue-600 hover:text-blue-800 text-xs mt-2" onClick={addEmergencyContact}>
                    + Add Secondary Contact
                </button>
            </fieldset>
        </div>
    );
};

export default ResponsiblePartyPop;
