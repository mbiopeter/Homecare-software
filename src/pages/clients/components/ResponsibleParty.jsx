import React, { useState, useEffect } from 'react';
import { FormInput, MuiSelectInput } from './InputFields';
import { Delete } from '@mui/icons-material';

const familyRelationships = ['Daughter', 'Son', 'Spouse', 'Parent'];
const poaTypes = ['Medical POA', 'Financial POA', 'General POA', 'Limited POA'];
const contactMethods = ['Phone Call', 'Text Message', 'Email', 'Client Portal'];
const bestTimes = ['Morning (8am - 12pm)', 'Afternoon (12pm - 5pm)', 'Evening (5pm - 8pm)', 'Anytime'];
const frequencies = ['Daily', 'Weekly', 'Bi-weekly', 'Monthly', 'As needed'];

const ResponsiblePartyPop = () => {
    const [clientData, setClientData] = useState({ respParty: [] });
    const [familyMembers, setFamilyMembers] = useState([]);
    const [newFamilyMember, setNewFamilyMember] = useState({ name: '', relationship: '' });
    const [poaDetails, setPoaDetails] = useState({
        name: '', relationship: '', phone: '', expiry: '', type: ''
    });
    const [billingDetails, setBillingDetails] = useState({
        fullName: '', relationship: '', email: '', phone: '', address: ''
    });
    const [communicationPrefs, setCommunicationPrefs] = useState({
        method: '', time: '', frequency: '', instructions: ''
    });
    const [emergencyContacts, setEmergencyContacts] = useState([
        { fullName: '', relationship: '', phone: '', alternatePhone: '' }
    ]);

    const handleAddRespParty = () => {
        setClientData(prev => ({
            ...prev,
            respParty: [
                ...prev.respParty,
                { firstName: '', middleName: '', lastName: '', nickName: '', phone: '', communicationPreference: '' }
            ]
        }));
    };

    const handleRemoveRespParty = (i) => {
        if (i > 0) {
            setClientData(prev => ({
                ...prev,
                respParty: prev.respParty.filter((_, index) => index !== i)
            }));
        }
    };

    const handleRespPartyChange = (i, key, val) => {
        setClientData(prev => {
            const updatedRespParty = [...prev.respParty];
            updatedRespParty[i][key] = val;
            return { ...prev, respParty: updatedRespParty };
        });
    };

    const handleAddFamilyMember = () => {
        if (newFamilyMember.name && newFamilyMember.relationship) {
            setFamilyMembers([...familyMembers, newFamilyMember]);
            setNewFamilyMember({ name: '', relationship: '' });
        }
    };

    const handleRemoveFamilyMember = (index) => {
        setFamilyMembers(familyMembers.filter((_, i) => i !== index));
    };

    const handleFamilyMemberChange = (key, val) => {
        setNewFamilyMember(prev => ({ ...prev, [key]: val }));
    };

    const handleChange = (setter) => (key, val) => {
        setter(prev => ({ ...prev, [key]: val }));
    };

    const handleAddEmergencyContact = () => {
        setEmergencyContacts(prev => [
            ...prev,
            { fullName: '', relationship: '', phone: '', alternatePhone: '' }
        ]);
    };

    const handleRemoveEmergencyContact = (index) => {
        setEmergencyContacts(prev => prev.filter((_, i) => i !== index));
    };

    const handleEmergencyContactChange = (index, key, value) => {
        const updated = [...emergencyContacts];
        updated[index][key] = value;
        setEmergencyContacts(updated);
    };

    const poaFields = [
        { name: 'name', label: 'POA Name', type: 'text', required: true },
        { name: 'relationship', label: 'Relationship', type: 'text' },
        { name: 'phone', label: 'Phone Number', type: 'tel' },
        { name: 'expiry', label: 'Document Expiry Date', type: 'date' },
        { name: 'type', label: 'POA Type', type: 'select', options: poaTypes }
    ];

    const billingFields = [
        { name: 'fullName', label: 'Full Name', type: 'text', required: true },
        { name: 'relationship', label: 'Relationship', type: 'text' },
        { name: 'email', label: 'Email', type: 'email' },
        { name: 'phone', label: 'Phone Number', type: 'tel' },
        { name: 'address', label: 'Billing Address', type: 'textarea' }
    ];

    const commPrefFields = [
        { name: 'method', label: 'Preferred Contact Method', type: 'select', options: contactMethods },
        { name: 'time', label: 'Best Time to Contact', type: 'select', options: bestTimes },
        { name: 'frequency', label: 'Communication Frequency', type: 'select', options: frequencies },
        { name: 'instructions', label: 'Special Instructions', type: 'textarea' }
    ];

    const renderFields = (fields, state, setter) =>
        fields.map(field =>
            field.type === 'select' ? (
                <MuiSelectInput
                    key={field.name}
                    label={field.label}
                    name={field.name}
                    value={state[field.name]}
                    options={field.options}
                    onChange={(name, value) => handleChange(setter)(name, value)}
                    required={field.required}
                />
            ) : (
                <FormInput
                    key={field.name}
                    label={field.label}
                    name={field.name}
                    value={state[field.name]}
                    onChange={e => handleChange(setter)(field.name, e.target.value)}
                    type={field.type}
                    required={field.required}
                />
            )
        );

    useEffect(() => {
        if (clientData.respParty.length === 0) {
            setClientData(prev => ({
                ...prev,
                respParty: [
                    { firstName: '', middleName: '', lastName: '', nickName: '', phone: '', communicationPreference: '' }
                ]
            }));
        }
    }, [clientData.respParty]);

    return (
        <div className="space-y-8 p-4">
            {/* Responsible Party Section */}
            {clientData.respParty.map((party, i) => (
                <div key={i} className="relative border border-gray-300 p-4 rounded grid grid-cols-2 gap-2">
                    {['firstName', 'middleName', 'lastName', 'nickName', 'phone'].map(field => (
                        <FormInput
                            key={field}
                            label={field.replace(/([A-Z])/g, ' $1')}
                            name={field}
                            value={party[field]}
                            onChange={e => handleRespPartyChange(i, field, e.target.value)}
                            required={field !== 'middleName' && field !== 'nickName'}
                        />
                    ))}
                    <FormInput
                        label="Communication Preference"
                        name="communicationPreference"
                        value={party.communicationPreference}
                        onChange={e => handleRespPartyChange(i, 'communicationPreference', e.target.value)}
                    />
                    {i > 0 && (
                        <button
                            onClick={() => handleRemoveRespParty(i)}
                            className="text-red-500 text-sm absolute top-2 right-2"
                        >
                            <Delete />
                        </button>
                    )}
                </div>
            ))}
            <button
                type="button"
                onClick={handleAddRespParty}
                className="px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600 text-sm"
            >
                + Add Responsible Party
            </button>

            {/* Family Members */}
            <section>
                <h3 className="text-lg font-semibold text-gray-700">Family Members & Guardians</h3>
                <div className="flex flex-row justify-between items-center mb-3">
                    <div className="flex flex-row gap-5">
                        <FormInput
                            label="Family Member Name"
                            value={newFamilyMember.name}
                            onChange={(e) => handleFamilyMemberChange('name', e.target.value)}
                        />
                        <MuiSelectInput
                            label="Relationship"
                            value={newFamilyMember.relationship}
                            options={familyRelationships}
                            onChange={(name, value) => handleFamilyMemberChange('relationship', value)}
                        />
                    </div>
                    <button
                        type="button"
                        className="p-3 mt-5 bg-blue-500 text-white rounded hover:bg-blue-600 text-sm"
                        onClick={handleAddFamilyMember}
                    >
                        + Add
                    </button>
                </div>
                <div className="space-y-3">
                    {familyMembers.map((member, idx) => (
                        <div key={idx} className="flex justify-between items-center p-2 border border-gray-400 rounded">
                            <div>
                                <div className="font-semibold text-sm">{member.name}</div>
                                <div className="text-xs text-gray-500">{member.relationship}</div>
                            </div>
                            <button onClick={() => handleRemoveFamilyMember(idx)} className="text-red-500">
                                <Delete fontSize="small" />
                            </button>
                        </div>
                    ))}
                </div>
            </section>

            {/* Power of Attorney Details */}
            <section>
                <h3 className="text-lg font-semibold text-gray-700">Power of Attorney Details</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {renderFields(poaFields, poaDetails, setPoaDetails)}
                </div>
            </section>

            {/* Billing Contact */}
            <section>
                <h3 className="text-lg font-semibold text-gray-700">Billing Contact</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {renderFields(billingFields, billingDetails, setBillingDetails)}
                </div>
            </section>

            {/* Emergency Contact */}
            <section>
                <h3 className="text-lg font-semibold text-gray-700">Emergency Contact Information</h3>
                <div className="bg-red-50 border-l-4 border-red-500 p-3 mb-3 text-xs text-red-700">
                    Please provide at least one emergency contact. This information is crucial for emergency situations.
                </div>
                {emergencyContacts.map((contact, index) => (
                    <div key={index} className="border border-gray-300 rounded-lg p-3 mb-4 bg-gray-50 relative">
                        <div className="flex justify-between items-center mb-2">
                            <h4 className="font-medium text-gray-800 text-sm">
                                {index === 0 ? 'Primary Emergency Contact' : `Secondary Emergency Contact ${index}`}
                            </h4>
                            {index > 0 && (
                                <button
                                    type="button"
                                    className="text-red-500 hover:text-red-700 text-xs"
                                    onClick={() => handleRemoveEmergencyContact(index)}>
                                    <Delete fontSize="small" />
                                </button>
                            )}
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                            <FormInput
                                label="Full Name"
                                value={contact.fullName}
                                onChange={(e) => handleEmergencyContactChange(index, 'fullName', e.target.value)}
                                required
                            />
                            <FormInput
                                label="Relationship"
                                value={contact.relationship}
                                onChange={(e) => handleEmergencyContactChange(index, 'relationship', e.target.value)}
                                required
                            />
                            <FormInput
                                label="Phone Number"
                                type="tel"
                                value={contact.phone}
                                onChange={(e) => handleEmergencyContactChange(index, 'phone', e.target.value)}
                                required
                            />
                            <FormInput
                                label="Alternate Phone"
                                type="tel"
                                value={contact.alternatePhone}
                                onChange={(e) => handleEmergencyContactChange(index, 'alternatePhone', e.target.value)}
                            />
                        </div>
                    </div>
                ))}

                <button
                    type="button"
                    className="text-blue-600 hover:text-blue-800 text-xs mt-2"
                    onClick={handleAddEmergencyContact}>
                    + Add Secondary Contact
                </button>
            </section>

            {/* Communication Preferences */}
            <section>
                <h3 className="text-lg font-semibold text-gray-700">Preferred Communication Mode</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {renderFields(commPrefFields, communicationPrefs, setCommunicationPrefs)}
                </div>
            </section>

        </div>
    );
};

export default ResponsiblePartyPop;
